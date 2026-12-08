import json
import re
import subprocess
import sys
import time
import urllib.request

from playwright.sync_api import sync_playwright

PORT = 3456
BASE = f"http://127.0.0.1:{PORT}"


def main() -> int:
    proc = subprocess.Popen(
        ["npx", "next", "start", "-p", str(PORT), "-H", "127.0.0.1"],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        shell=True,
    )

    try:
        for _ in range(40):
            try:
                with urllib.request.urlopen(f"{BASE}/en", timeout=2) as r:
                    if r.status == 200:
                        break
            except Exception:
                time.sleep(0.5)
        else:
            print("SERVER_START_FAILED")
            return 1

        issues = []
        checks = []

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(viewport={"width": 1440, "height": 900})
            page = context.new_page()

            console_errors = []
            page_errors = []
            failed_responses = []

            page.on(
                "console",
                lambda msg: (
                    console_errors.append(f"{page.url}: {msg.text}")
                    if msg.type == "error"
                    else None
                ),
            )
            page.on("pageerror", lambda err: page_errors.append(f"{page.url}: {err}"))
            page.on(
                "response",
                lambda res: (
                    failed_responses.append(f"{res.status} {res.url}")
                    if res.status >= 400 and "/api/resume/" not in res.url
                    else None
                ),
            )

            # 1. Root redirect
            page.goto(f"{BASE}/", wait_until="networkidle")
            checks.append(("root_resolves_to_en", page.url.endswith("/en"), page.url))

            routes = [
                "/en",
                "/ms",
                "/en/projects",
                "/ms/projects",
                "/en/security",
                "/ms/security",
                "/en/contact",
                "/ms/contact",
            ]
            for route in routes:
                r = page.goto(f"{BASE}{route}", wait_until="networkidle")
                expected_lang = "ms" if route.startswith("/ms") else "en"
                actual_lang = page.evaluate("document.documentElement.lang")
                title = page.title()
                desc = page.evaluate(
                    'document.querySelector("meta[name=description]")?.getAttribute("content") || ""'
                )
                canonical = page.evaluate(
                    'document.querySelector("link[rel=canonical]")?.getAttribute("href") || ""'
                )
                hreflang_count = page.evaluate(
                    'document.querySelectorAll("link[rel=alternate][hreflang]").length'
                )
                h1_count = page.evaluate('document.querySelectorAll("h1").length')
                landmarks = page.evaluate(
                    """() => ({
                    header: document.querySelectorAll('header').length,
                    nav: document.querySelectorAll('nav').length,
                    main: document.querySelectorAll('main').length,
                    footer: document.querySelectorAll('footer').length,
                })"""
                )
                heading_levels = page.evaluate(
                    """() => Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).map(h => Number(h.tagName[1]))"""
                )
                skipped = []
                for i in range(1, len(heading_levels)):
                    if heading_levels[i] - heading_levels[i - 1] > 1:
                        skipped.append((heading_levels[i - 1], heading_levels[i]))
                bad_links = page.evaluate(
                    """() => Array.from(document.querySelectorAll('a')).filter(a => {
                    const href = a.getAttribute('href');
                    return !href || href === '#' || href.startsWith('javascript:');
                }).map(a => ({text: a.textContent?.trim(), href: a.getAttribute('href')}))"""
                )

                checks.append((f"route_{route}_200", r.status == 200, r.status))
                checks.append(
                    (f"lang_{route}", actual_lang == expected_lang, actual_lang)
                )
                checks.append(
                    (
                        f"meta_{route}",
                        bool(title and desc and canonical and hreflang_count >= 3),
                        {
                            "title": bool(title),
                            "desc": bool(desc),
                            "canonical": canonical,
                            "hreflangs": hreflang_count,
                        },
                    )
                )
                checks.append((f"h1_{route}", h1_count == 1, h1_count))
                checks.append(
                    (
                        f"landmarks_{route}",
                        landmarks["header"] >= 1
                        and landmarks["nav"] >= 1
                        and landmarks["main"] == 1
                        and landmarks["footer"] >= 1,
                        landmarks,
                    )
                )
                if skipped:
                    issues.append((f"heading_skip_{route}", skipped))
                if bad_links:
                    issues.append((f"bad_links_{route}", bad_links))

            # 2. Check EN <-> BM switcher parity
            page.goto(f"{BASE}/en/projects", wait_until="networkidle")
            page.locator("header a", has_text=re.compile(r"^BM$")).first.click()
            page.wait_for_url("**/ms/projects")
            checks.append(
                (
                    "locale_switch_to_ms_projects",
                    page.url.endswith("/ms/projects"),
                    page.url,
                )
            )
            page.locator("header a", has_text=re.compile(r"^EN$")).first.click()
            page.wait_for_url("**/en/projects")
            checks.append(
                (
                    "locale_switch_back_en_projects",
                    page.url.endswith("/en/projects"),
                    page.url,
                )
            )

            # 3. Check Projects expandable details & case studies
            case_count = page.locator("article").count()
            checks.append(("projects_case_studies_count", case_count >= 4, case_count))
            toggle_btns = page.locator("main button[aria-expanded]")
            if toggle_btns.count() > 0:
                first_btn = toggle_btns.first
                before = first_btn.get_attribute("aria-expanded")
                first_btn.click()
                after = first_btn.get_attribute("aria-expanded")
                checks.append(
                    (
                        "project_expand_toggle",
                        before == "false" and after == "true",
                        (before, after),
                    )
                )

            # 4. Check Sandbox modules on /en
            page.goto(f"{BASE}/en", wait_until="networkidle")
            page.locator('#sandbox-module-a button[type="submit"]').click()
            mod_a_text = page.locator("#sandbox-module-a").inner_text()
            checks.append(
                (
                    "sandbox_a_runs",
                    "APPROVED" in mod_a_text or "REJECTED" in mod_a_text,
                    "ok",
                )
            )

            page.locator(
                "#sandbox-module-b button", has_text="RUN AUDIT RECONCILIATION"
            ).click()
            mod_b_text = page.locator("#sandbox-module-b").inner_text()
            checks.append(
                (
                    "sandbox_b_runs",
                    "DISCREPANCY_FLAGGED" in mod_b_text and "MATCHED" in mod_b_text,
                    "ok",
                )
            )

            page.locator(
                "#sandbox-module-c button", has_text="SQL Injection"
            ).first.click()
            mod_c_text = page.locator("#sandbox-module-c").inner_text()
            checks.append(("sandbox_c_runs", "403" in mod_c_text, "ok"))

            # 5. Check Resume Modal keyboard, focus trap, Escape, validation, submit
            hero_cta = page.locator("button", has_text="DOWNLOAD EXECUTIVE BRIEF").first
            hero_cta.focus()
            page.keyboard.press("Enter")
            modal = page.locator('[role="dialog"]')
            checks.append(("modal_opens", modal.is_visible(), True))

            focus_escaped = False
            for _ in range(15):
                page.keyboard.press("Tab")
                inside = page.evaluate(
                    'Boolean(document.activeElement && document.activeElement.closest("[role=dialog]"))'
                )
                if not inside:
                    focus_escaped = True
                    break
            checks.append(
                ("modal_focus_trap", not focus_escaped, f"escaped={focus_escaped}")
            )

            page.keyboard.press("Escape")
            checks.append(("modal_escape_closes", not modal.is_visible(), True))
            restored = page.evaluate(
                'document.activeElement?.textContent?.includes("DOWNLOAD EXECUTIVE BRIEF")'
            )
            checks.append(("modal_focus_restored", bool(restored), restored))

            # Test Resume Modal full UI submission + mock OTP verify flow
            hero_cta.click()
            page.fill("#executive-brief-name", "QA Reviewer")
            page.fill("#executive-brief-email", "qa-reviewer@example.com")
            page.locator('[role="dialog"] button[type="submit"]').click()
            page.locator("#executive-brief-otp-code").wait_for(
                state="visible", timeout=5000
            )
            use_code_btn = page.locator('[role="dialog"] button', has_text="USE CODE")
            if use_code_btn.count() > 0:
                use_code_btn.click()
                page.locator('[role="dialog"] button[type="submit"]').click()
                page.locator('[role="dialog"]').get_by_text(
                    "MOCK ADAPTER", exact=True
                ).wait_for(state="visible", timeout=5000)
                checks.append(("modal_full_otp_flow", True, "verified_and_sent"))
            else:
                checks.append(("modal_full_otp_flow", False, "missing_use_code"))
            page.keyboard.press("Escape")

            # 6. Check Responsive overflow across Mobile (375), Tablet (768), Desktop (1440)
            for vw, vh in [(375, 812), (768, 1024), (1440, 900)]:
                page.set_viewport_size({"width": vw, "height": vh})
                for route in [
                    "/en",
                    "/ms",
                    "/en/projects",
                    "/en/security",
                    "/en/contact",
                ]:
                    page.goto(f"{BASE}{route}", wait_until="networkidle")
                    overflow = page.evaluate(
                        "document.documentElement.scrollWidth > window.innerWidth"
                    )
                    if overflow:
                        sw = page.evaluate("document.documentElement.scrollWidth")
                        issues.append(
                            (
                                f"overflow_{vw}x{vh}_{route}",
                                f"scrollWidth={sw} > innerWidth={vw}",
                            )
                        )

            # 7. Check Contrast on /en
            page.set_viewport_size({"width": 1440, "height": 900})
            page.goto(f"{BASE}/en", wait_until="networkidle")
            low_contrast = page.evaluate(
                """() => {
                function parseRgb(str) {
                    const m = str.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
                    if (!m) return null;
                    return { r: +m[1], g: +m[2], b: +m[3], a: m[4] !== undefined ? +m[4] : 1 };
                }
                function relLum(c) {
                    const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
                    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
                }
                function getBg(el) {
                    const layers = [];
                    let cur = el;
                    while (cur) {
                        const bg = parseRgb(getComputedStyle(cur).backgroundColor);
                        if (bg && bg.a > 0) {
                            layers.push(bg);
                            if (bg.a >= 0.99) break;
                        }
                        cur = cur.parentElement;
                    }
                    let r = 9, g = 9, b = 11;
                    for (let i = layers.length - 1; i >= 0; i--) {
                        const l = layers[i];
                        r = Math.round(l.r * l.a + r * (1 - l.a));
                        g = Math.round(l.g * l.a + g * (1 - l.a));
                        b = Math.round(l.b * l.a + b * (1 - l.a));
                    }
                    return { r, g, b, a: 1 };
                }
                const failures = [];
                const seen = new Set();
                for (const el of document.querySelectorAll('p, a, button, span, h1, h2, h3, label, li, td, th')) {
                    if (el.getAttribute('aria-hidden') === 'true' || el.closest('[aria-hidden="true"]')) continue;
                    if (!el.offsetParent && el.tagName !== 'BODY') continue;
                    const text = el.textContent?.trim();
                    if (!text || el.children.length > 0) continue;
                    const style = getComputedStyle(el);
                    if (style.opacity === '0' || style.visibility === 'hidden') continue;
                    const fg = parseRgb(style.color);
                    const bg = getBg(el);
                    if (!fg || !bg) continue;
                    const l1 = relLum(fg), l2 = relLum(bg);
                    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
                    const fontSize = parseFloat(style.fontSize);
                    const isBold = parseInt(style.fontWeight, 10) >= 700;
                    const minRatio = (fontSize >= 24 || (fontSize >= 18.66 && isBold)) ? 3.0 : 4.5;
                    if (ratio < minRatio) {
                        const key = style.color + '|' + bg.r + ',' + bg.g + ',' + bg.b;
                        if (!seen.has(key)) {
                            seen.add(key);
                            failures.push({
                                sample: text.slice(0, 40),
                                color: style.color,
                                bg: 'rgb(' + bg.r + ',' + bg.g + ',' + bg.b + ')',
                                ratio: Number(ratio.toFixed(2)),
                                minRatio
                            });
                        }
                    }
                }
                return failures;
            }"""
            )

            # 8. Reduced motion check
            page.emulate_media(reduced_motion="reduce")
            page.goto(f"{BASE}/en", wait_until="networkidle")
            rm_scroll = page.evaluate(
                "getComputedStyle(document.documentElement).scrollBehavior"
            )
            checks.append(("reduced_motion_scroll", rm_scroll == "auto", rm_scroll))

            browser.close()

        print("=== CHECKS ===")
        failed_checks = 0
        for name, ok, detail in checks:
            if not ok:
                failed_checks += 1
            print(f"{'PASS' if ok else 'FAIL'} | {name} | {detail}")
        print("=== ISSUES ===")
        print(json.dumps(issues, indent=2))
        print("=== LOW_CONTRAST ===")
        print(json.dumps(low_contrast, indent=2))
        print("=== CONSOLE_ERRORS ===")
        print(json.dumps(console_errors, indent=2))
        print("=== PAGE_ERRORS ===")
        print(json.dumps(page_errors, indent=2))
        print("=== FAILED_RESPONSES ===")
        print(json.dumps(failed_responses, indent=2))

        if (
            failed_checks
            or issues
            or low_contrast
            or console_errors
            or page_errors
            or failed_responses
        ):
            return 1
        return 0
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=5)
        except Exception:
            proc.kill()


if __name__ == "__main__":
    sys.exit(main())
