import { type ChildProcess, spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createServer } from 'node:net';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

function getAvailablePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const srv = createServer();
    srv.listen(0, '127.0.0.1', () => {
      const address = srv.address();
      if (address && typeof address === 'object') {
        const port = address.port;
        srv.close((err) => (err ? reject(err) : resolve(port)));
      } else {
        srv.close();
        reject(new Error('Unable to allocate ephemeral port'));
      }
    });
    srv.on('error', reject);
  });
}

async function waitForServerReady(
  baseUrl: string,
  timeoutMs = 20_000,
): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${baseUrl}/en`, { redirect: 'manual' });
      if (res.status === 200) {
        return;
      }
    } catch {
      // Wait and retry while server boots
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for production server at ${baseUrl}`);
}

const hasProductionBuild = existsSync(join(process.cwd(), '.next', 'BUILD_ID'));

describe.skipIf(!hasProductionBuild)(
  'Step 8 — Live Production Server CSP, Nonce Hydration & Endpoint Verification',
  () => {
    let serverProcess: ChildProcess | null = null;
    let baseUrl = '';

    beforeAll(async () => {
      const port = await getAvailablePort();
      baseUrl = `http://127.0.0.1:${port}`;
      const nextBin = join(
        process.cwd(),
        'node_modules',
        'next',
        'dist',
        'bin',
        'next',
      );

      serverProcess = spawn(
        process.execPath,
        [nextBin, 'start', '-p', String(port), '-H', '127.0.0.1'],
        {
          cwd: process.cwd(),
          env: {
            ...process.env,
            NODE_ENV: 'production',
          },
          stdio: 'pipe',
        },
      );

      await waitForServerReady(baseUrl);
    }, 30_000);

    afterAll(async () => {
      if (serverProcess && !serverProcess.killed) {
        serverProcess.kill('SIGTERM');
        await new Promise((r) => setTimeout(r, 300));
        if (!serverProcess.killed) {
          serverProcess.kill('SIGKILL');
        }
      }
    });

    it('serves unique per-request CSP nonces and injects matching nonce onto 100% of production hydration <script> tags', async () => {
      const routes = [
        { path: '/en', expectedLang: 'en' },
        { path: '/ms', expectedLang: 'ms' },
        { path: '/en/projects', expectedLang: 'en' },
        { path: '/en/security', expectedLang: 'en' },
        { path: '/ms/security', expectedLang: 'ms' },
        { path: '/en/contact', expectedLang: 'en' },
      ];

      const seenNonces = new Set<string>();

      for (const route of routes) {
        const res = await fetch(`${baseUrl}${route.path}`);
        expect(res.status).toBe(200);

        const csp = res.headers.get('content-security-policy');
        expect(csp).toBeTruthy();
        expect(csp!).not.toContain("'unsafe-eval'");
        expect(csp!).toContain("'strict-dynamic'");
        expect(csp!).toContain("frame-ancestors 'none'");

        // Verify security headers on live HTTP response
        expect(res.headers.get('strict-transport-security')).toBe(
          'max-age=31536000',
        );
        expect(res.headers.get('x-content-type-options')).toBe('nosniff');
        expect(res.headers.get('referrer-policy')).toBe(
          'strict-origin-when-cross-origin',
        );
        expect(res.headers.get('x-frame-options')).toBe('DENY');
        expect(res.headers.get('x-powered-by')).toBeNull();

        // Dynamic SSR with per-request nonce must not be publicly CDN cached
        const cacheControl = res.headers.get('cache-control') || '';
        expect(cacheControl).toContain('no-store');

        const nonceMatch = csp!.match(/'nonce-([A-Za-z0-9+/_-]+={0,2})'/);
        expect(nonceMatch?.[1]).toBeTruthy();
        const headerNonce = nonceMatch![1]!;
        expect(seenNonces.has(headerNonce)).toBe(false);
        seenNonces.add(headerNonce);

        const html = await res.text();
        expect(html).toContain(`lang="${route.expectedLang}"`);

        // Extract EVERY <script ...> opening tag and prove 100% carry nonce="<headerNonce>"
        const scriptOpenTags = html.match(/<script\b[^>]*>/gi) ?? [];
        expect(scriptOpenTags.length).toBeGreaterThan(3);

        for (const tag of scriptOpenTags) {
          expect(tag).toContain(`nonce="${headerNonce}"`);
        }

        // Extract any <style ...> tags and verify they also carry nonce="<headerNonce>"
        const styleOpenTags = html.match(/<style\b[^>]*>/gi) ?? [];
        for (const styleTag of styleOpenTags) {
          expect(styleTag).toContain(`nonce="${headerNonce}"`);
        }

        // Confirm zero inline style="..." HTML attributes in SSR markup that would violate style-src
        const inlineStyleAttributes = html.match(/\sstyle="/gi) ?? [];
        expect(inlineStyleAttributes).toEqual([]);
      }

      // Verify root redirect / -> /en also carries security headers
      const rootRes = await fetch(`${baseUrl}/`, { redirect: 'manual' });
      expect([307, 308]).toContain(rootRes.status);
      expect(rootRes.headers.get('location')).toContain('/en');
      expect(rootRes.headers.get('x-content-type-options')).toBe('nosniff');
    }, 20_000);

    it('serves _next/static CSS/JS chunks, RSC client navigation payloads, and live /api/resume/* form requests cleanly', async () => {
      const homeRes = await fetch(`${baseUrl}/en`);
      const html = await homeRes.text();

      const cssHrefMatch = html.match(/href="(\/_next\/static\/[^"]+\.css)"/);
      expect(cssHrefMatch?.[1]).toBeTruthy();
      const cssRes = await fetch(`${baseUrl}${cssHrefMatch![1]}`);
      expect(cssRes.status).toBe(200);
      expect(cssRes.headers.get('x-content-type-options')).toBe('nosniff');

      const jsSrcMatch = html.match(/src="(\/_next\/static\/[^"]+\.js)"/);
      expect(jsSrcMatch?.[1]).toBeTruthy();
      const jsRes = await fetch(`${baseUrl}${jsSrcMatch![1]}`);
      expect(jsRes.status).toBe(200);
      expect(jsRes.headers.get('x-content-type-options')).toBe('nosniff');

      // Client-side navigation RSC flight request
      const rscRes = await fetch(`${baseUrl}/en/security`, {
        headers: {
          RSC: '1',
        },
      });
      expect(rscRes.status).toBe(200);
      expect(rscRes.headers.get('content-type')).toContain('text/x-component');

      // Live Executive Brief API request -> verify -> status flow with Origin enforcement
      const reqRes = await fetch(`${baseUrl}/api/resume/request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Origin: baseUrl,
        },
        body: JSON.stringify({
          name: 'Production Smoke Reviewer',
          email: 'smoke-test@example.com',
          locale: 'en',
        }),
      });
      expect(reqRes.status).toBe(200);
      expect(reqRes.headers.get('cache-control')).toBe('no-store, max-age=0');
      const reqJson = (await reqRes.json()) as {
        ok: boolean;
        requestId: string;
        statusToken: string;
        mockVerificationCodePreview: string;
      };
      expect(reqJson.ok).toBe(true);

      const verifyRes = await fetch(`${baseUrl}/api/resume/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Origin: baseUrl,
        },
        body: JSON.stringify({
          requestId: reqJson.requestId,
          token: reqJson.mockVerificationCodePreview,
          locale: 'en',
        }),
      });
      expect(verifyRes.status).toBe(200);
      const verifyJson = (await verifyRes.json()) as {
        ok: boolean;
        status: string;
      };
      expect(verifyJson.ok).toBe(true);
      expect(verifyJson.status).toBe('QUEUED');

      const statusRes = await fetch(
        `${baseUrl}/api/resume/status?requestId=${encodeURIComponent(reqJson.requestId)}&locale=en`,
        {
          method: 'GET',
          headers: {
            Origin: baseUrl,
            'x-resume-status-token': reqJson.statusToken,
          },
        },
      );
      expect(statusRes.status).toBe(200);
      const statusJson = (await statusRes.json()) as {
        ok: boolean;
        status: string;
      };
      expect(statusJson.ok).toBe(true);
      expect(statusJson.status).toBe('QUEUED');

      // Cross-origin POST must be blocked with 403
      const blockedRes = await fetch(`${baseUrl}/api/resume/request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Origin: 'https://malicious-site.example',
          'Sec-Fetch-Site': 'cross-site',
        },
        body: JSON.stringify({
          name: 'Blocked Cross Origin',
          email: 'blocked@example.com',
        }),
      });
      expect(blockedRes.status).toBe(403);
    }, 20_000);
  },
);
