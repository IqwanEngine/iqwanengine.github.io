import { describe, expect, it } from "vitest";
import { getMessages } from "@/data/messages";

describe("Step 4 home page copy and telemetry compliance", () => {
  it("uses the exact approved V4 Hero copy in English and Bahasa Melayu", () => {
    const en = getMessages("en");
    const ms = getMessages("ms");

    expect(en.homePage.hero.eyebrow).toBe(
      "SYSTEMS ARCHITECTURE & AUTOMATION // MALAYSIA",
    );
    expect(en.homePage.hero.headline).toBe(
      "Engineering Automation, Quantitative Systems & Applied AI.",
    );
    expect(en.homePage.hero.identityLine).toBe(
      "HAIRUL IQWAN // I.E — IQWANENGINE",
    );
    expect(en.homePage.hero.primaryCta).toBe("EXPLORE SYSTEMS");
    expect(en.homePage.hero.secondaryCta).toBe("DOWNLOAD EXECUTIVE BRIEF");

    expect(ms.homePage.hero.eyebrow).toBe(
      "SENI BINA SISTEM & AUTOMASI // MALAYSIA",
    );
    expect(ms.homePage.hero.headline).toBe(
      "Kejuruteraan Automasi, Sistem Kuantitatif & AI Gunaan.",
    );
    expect(ms.homePage.hero.primaryCta).toBe("TEROKA SISTEM");
    expect(ms.homePage.hero.secondaryCta).toBe("DAPATKAN PROFIL EKSEKUTIF");
  });

  it("uses honest telemetry labels without fake live monitoring", () => {
    const en = getMessages("en");
    const ms = getMessages("ms");

    expect(en.telemetry.statusLabel).toBe("H.I PORTFOLIO");
    expect(en.telemetry.regionLabel).toBe("REGION: MY / UTC+8");
    expect(en.telemetry.buildLabel).toBe("BUILD: v4.0");
    expect(en.telemetry.modeLabel).toBe("MODE: DEMONSTRATION");

    expect(ms.telemetry.statusLabel).toBe("H.I PORTFOLIO");
    expect(ms.telemetry.regionLabel).toBe("WILAYAH: MY / UTC+8");
    expect(ms.telemetry.buildLabel).toBe("BINAAN: v4.0");
    expect(ms.telemetry.modeLabel).toBe("MOD: DEMONSTRASI");
  });

  it("excludes forbidden INDEPENDENT and ALL SYSTEMS NOMINAL claims", () => {
    const serialized = JSON.stringify({
      en: getMessages("en").homePage,
      ms: getMessages("ms").homePage,
      enTelemetry: getMessages("en").telemetry,
      msTelemetry: getMessages("ms").telemetry,
    });

    expect(serialized).not.toMatch(/\bINDEPENDENT\b/i);
    expect(serialized).not.toMatch(/ALL SYSTEMS NOMINAL/i);
  });

  it("provides 6 capability groups and 5 working principles in both locales", () => {
    for (const locale of ["en", "ms"] as const) {
      const msg = getMessages(locale);
      expect(msg.homePage.capabilities.groups).toHaveLength(6);
      expect(msg.homePage.capabilities.principles).toHaveLength(5);

      for (const group of msg.homePage.capabilities.groups) {
        expect(group.domain.trim().length).toBeGreaterThan(0);
        expect(group.scope.trim().length).toBeGreaterThan(0);
        expect(group.evidence.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("defines a categorized topology diagram with disclaimer and text alternative", () => {
    for (const locale of ["en", "ms"] as const) {
      const topology = getMessages(locale).homePage.topology;
      expect(topology.groups).toHaveLength(3);
      for (const group of topology.groups) {
        expect(group.nodes).toHaveLength(4);
      }
      expect(topology.disclaimer.trim().length).toBeGreaterThan(20);
      expect(topology.svgTitle.trim().length).toBeGreaterThan(10);
      expect(topology.svgDescription.trim().length).toBeGreaterThan(30);
      expect(topology.textAlternativeSummary.trim().length).toBeGreaterThan(10);
    }
  });
});
