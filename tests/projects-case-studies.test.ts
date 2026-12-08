import { describe, expect, it } from "vitest";
import { getCaseStudies, getCaseStudiesSectionLabels } from "@/data/projects";

describe("Step 5 engineering case studies & EN/BM parity", () => {
  const enStudies = getCaseStudies("en");
  const msStudies = getCaseStudies("ms");

  it("provides all 4 case studies in both EN and BM with structural parity", () => {
    expect(enStudies).toHaveLength(4);
    expect(msStudies).toHaveLength(4);

    for (let i = 0; i < enStudies.length; i++) {
      const en = enStudies[i]!;
      const ms = msStudies[i]!;

      expect(en.id).toBe(ms.id);
      expect(en.slug).toBe(ms.slug);
      expect(en.status).toBe(ms.status);
      expect(en.architecture.components).toHaveLength(
        ms.architecture.components.length,
      );
      expect(en.architecture.diagrams).toHaveLength(
        ms.architecture.diagrams.length,
      );
      expect(en.controls.items).toHaveLength(ms.controls.items.length);
      expect(en.outcomeAndEvidence.evidenceChecklist).toHaveLength(
        ms.outcomeAndEvidence.evidenceChecklist.length,
      );
      expect(en.outcomeAndEvidence.limitations).toHaveLength(
        ms.outcomeAndEvidence.limitations.length,
      );
    }
  });

  it("prevents fabricated metrics, ROI, uptime, or unverified user-scale claims", () => {
    const serializedAll = JSON.stringify({ enStudies, msStudies });
    const serializedClaims = JSON.stringify(
      [...enStudies, ...msStudies].map((study) => ({
        summary: study.summary,
        outcome: study.outcomeAndEvidence.outcome,
      })),
    );

    expect(serializedAll).not.toMatch(/4,000\s+active\s+users/i);
    expect(serializedAll).not.toMatch(/\b4000\s+active\s+users\b/i);
    expect(serializedAll).not.toMatch(/guaranteed\s+roi/i);
    expect(serializedAll).not.toMatch(/100%\s+uptime/i);
    expect(serializedClaims).not.toMatch(/zero\s+downtime/i);
    expect(serializedClaims).not.toMatch(/high\s+accuracy/i);
    expect(serializedClaims).not.toMatch(/low\s+latency/i);
    expect(serializedClaims).not.toMatch(/profitable/i);
  });

  it("separates QFX local prototype (Ngrok/Task Scheduler) from target Linux VPS + MT5 node topology", () => {
    for (const locale of ["en", "ms"] as const) {
      const qfx = getCaseStudies(locale).find(
        (study) => study.id === "system-02-qfx",
      );
      expect(qfx).toBeDefined();

      const diagramLabels = qfx!.architecture.diagrams.map((d) => d.label);
      expect(diagramLabels).toContain("LOCAL DEVELOPMENT / PROTOTYPE");
      expect(diagramLabels).toContain("TARGET DEPLOYMENT TOPOLOGY");

      const localDiagram = JSON.stringify(qfx!.architecture.diagrams[0]);
      const targetDiagram = JSON.stringify(qfx!.architecture.diagrams[1]);

      expect(localDiagram).toMatch(/Ngrok/i);
      expect(localDiagram).toMatch(/Windows Task Scheduler/i);

      expect(targetDiagram).toMatch(/Linux VPS/i);
      expect(targetDiagram).toMatch(/Docker/i);
      expect(targetDiagram).toMatch(/systemd/i);
      expect(targetDiagram).toMatch(/MT5/i);
      expect(targetDiagram).not.toMatch(/Ngrok/i);

      expect(qfx!.architecture.migrationPath?.rows).toHaveLength(4);
    }
  });

  it("includes all 4 System 04 subprojects with disclaimers and zero leaked internal ports/IPs", () => {
    for (const locale of ["en", "ms"] as const) {
      const system04 = getCaseStudies(locale).find(
        (study) => study.id === "system-04-applied-ai",
      );
      expect(system04).toBeDefined();

      const subprojects = system04!.architecture.subprojects;
      expect(subprojects).toHaveLength(4);
      expect(subprojects!.map((s) => s.id)).toEqual([
        "healthatlas",
        "iqwanstudio",
        "voice-assistant",
        "desktop-telemetry",
      ]);

      for (const sub of subprojects!) {
        expect(sub.disclaimer?.trim().length).toBeGreaterThan(20);
      }

      const serialized = JSON.stringify(system04);
      expect(serialized).not.toMatch(/\b9999\b/);
      expect(serialized).not.toMatch(/192\.168\./);
      expect(serialized).not.toMatch(/127\.0\.0\.1/);
    }
  });

  it("provides complete localized section and status labels in EN and BM", () => {
    const enLabels = getCaseStudiesSectionLabels("en");
    const msLabels = getCaseStudiesSectionLabels("ms");

    expect(Object.keys(enLabels.statusLabels)).toEqual(
      Object.keys(msLabels.statusLabels),
    );
    expect(enLabels.featuredTitle).toBe("Engineering Case Studies");
    expect(msLabels.featuredTitle).toBe("Kajian Kes Kejuruteraan");
  });
});
