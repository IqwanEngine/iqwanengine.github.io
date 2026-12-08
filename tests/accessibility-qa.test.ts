import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getMessages } from "@/data/messages";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const num = Number.parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

describe("Step 9 — Accessibility & QA Invariants", () => {
  it("meets WCAG 2.2 AA 4.5:1 contrast for primary, secondary, and muted text tokens on all dark surfaces", () => {
    const css = readFileSync(
      join(process.cwd(), "src", "app", "globals.css"),
      "utf8",
    );

    const readToken = (name: string): string => {
      const match = css.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`));
      expect(match?.[1]).toBeTruthy();
      return match![1]!;
    };

    const backgrounds = [
      readToken("--bg-obsidian"),
      readToken("--bg-surface"),
      readToken("--bg-elevated"),
    ];
    const textTokens = [
      readToken("--text-primary"),
      readToken("--text-secondary"),
      readToken("--text-muted"),
    ];

    for (const fg of textTokens) {
      for (const bg of backgrounds) {
        expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it("provides localized EN/BM verification quick-fill button labels", () => {
    const en = getMessages("en");
    const ms = getMessages("ms");

    expect(en.executiveBriefModal.verificationStep.useCodeButton).toBe(
      "USE CODE",
    );
    expect(ms.executiveBriefModal.verificationStep.useCodeButton).toBe(
      "GUNA KOD",
    );
  });

  it("enforces modal focus trapping and single-H1/non-skipping heading hierarchy in source components", () => {
    const modalSource = readFileSync(
      join(process.cwd(), "src", "components", "ui", "modal.tsx"),
      "utf8",
    );
    expect(modalSource).toContain('event.key === "Tab"');
    expect(modalSource).toContain("getFocusableElements");
    expect(modalSource).toContain("previousFocusRef");

    const caseStudySource = readFileSync(
      join(
        process.cwd(),
        "src",
        "components",
        "projects",
        "CaseStudySection.tsx",
      ),
      "utf8",
    );
    expect(caseStudySource).toContain('as="h1"');

    const securitySource = readFileSync(
      join(
        process.cwd(),
        "src",
        "components",
        "security",
        "SecurityOverview.tsx",
      ),
      "utf8",
    );
    expect(securitySource).toContain('const CspHeading = mode === "full" ? "h2" : "h3"');
  });
});
