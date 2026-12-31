import { describe, expect, it } from "vitest";
import { getMessages } from "@/data/messages";
import { PRIMARY_NAV_LABELS } from "@/data/navigation";
import { getSandboxCopy } from "@/data/sandbox-mock-data";

function collectKeyPaths(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) =>
      collectKeyPaths(item, `${prefix}[${index}]`),
    );
  }
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(
      ([key, child]) => {
        const path = prefix ? `${prefix}.${key}` : key;
        const childPaths = collectKeyPaths(child, path);
        return childPaths.length > 0 ? childPaths : [path];
      },
    );
  }
  return [prefix];
}

function collectLeafStrings(
  value: unknown,
  prefix = "",
): Array<[string, string]> {
  if (typeof value === "string") {
    return [[prefix, value]];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) =>
      collectLeafStrings(item, `${prefix}[${index}]`),
    );
  }
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(
      ([key, child]) => {
        const path = prefix ? `${prefix}.${key}` : key;
        return collectLeafStrings(child, path);
      },
    );
  }
  return [];
}

describe("EN / BM message parity", () => {
  const en = getMessages("en");
  const ms = getMessages("ms");

  it("has identical message key structures", () => {
    expect(collectKeyPaths(ms).sort()).toEqual(collectKeyPaths(en).sort());
  });

  it("has no empty translated strings", () => {
    const emptyEn = collectLeafStrings(en).filter(([, value]) => !value.trim());
    const emptyMs = collectLeafStrings(ms).filter(([, value]) => !value.trim());
    expect(emptyEn).toEqual([]);
    expect(emptyMs).toEqual([]);
  });

  it("contains no legacy top telemetry strip copy", () => {
    const forbiddenTokens = [
      "SYSTEMS READY",
      "SISTEM SEDIA",
      "REGION: MY / UTC+8",
      "WILAYAH: MY / UTC+8",
      "BUILD: v4.0",
      "BINAAN: v4.0",
    ];
    const leafValues = [
      ...collectLeafStrings(en),
      ...collectLeafStrings(ms),
    ].map(([, value]) => value);
    for (const token of forbiddenTokens) {
      expect(leafValues.some((value) => value.includes(token))).toBe(false);
    }
  });

  it("contains no public mock OTP or unconfigured-provider copy", () => {
    const forbiddenTokens = [
      "SAFE MOCK MODE",
      "GENERATED OTP",
      "not configured",
    ];
    const leafValues = [
      ...collectLeafStrings(en),
      ...collectLeafStrings(ms),
    ].map(([, value]) => value.toLowerCase());
    for (const token of forbiddenTokens) {
      expect(
        leafValues.some((value) => value.includes(token.toLowerCase())),
      ).toBe(false);
    }
  });

  it("keeps header/footer primary nav labels fixed in English", () => {
    expect(PRIMARY_NAV_LABELS).toEqual({
      home: "Home",
      projects: "Projects",
      sandbox: "Sandbox",
      security: "Security",
      contact: "Contact",
    });
  });
});

describe("Sandbox copy parity", () => {
  const en = getSandboxCopy("en");
  const ms = getSandboxCopy("ms");

  it("has identical sandbox copy keys", () => {
    expect(collectKeyPaths(ms).sort()).toEqual(collectKeyPaths(en).sort());
  });

  it("exposes all three lab tabs with titles and descriptions", () => {
    const tabIds = [
      "module-a-qfx",
      "module-b-ledger",
      "module-c-guardrail",
    ] as const;
    for (const tabId of tabIds) {
      expect(en.tabs[tabId].title.length).toBeGreaterThan(0);
      expect(en.tabs[tabId].description.length).toBeGreaterThan(0);
      expect(ms.tabs[tabId].title.length).toBeGreaterThan(0);
      expect(ms.tabs[tabId].description.length).toBeGreaterThan(0);
    }
  });

  it("localizes every verdict keyword for BM", () => {
    for (const key of [
      "verdictAccepted",
      "verdictRejected",
      "verdictMatched",
      "verdictDiscrepancy",
      "verdictSafe",
      "verdictBlocked",
      "resetFeedback",
      "accordionShowLabel",
    ] as const) {
      expect(ms[key]).not.toBe(en[key]);
    }
  });
});
