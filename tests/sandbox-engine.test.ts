import { describe, expect, it } from "vitest";
import {
  GUARDRAIL_PRESET_CASES,
  SANDBOX_SIMULATION_BANNER,
  SYNTHETIC_LEDGER_RECORDS,
  getSandboxCopy,
} from "@/data/sandbox-mock-data";
import {
  calculateLedgerVariance,
  escapeGuardrailPreview,
  evaluateGuardrailInput,
  evaluateQfxRiskSimulation,
  quantizeToLotStep,
  runLedgerReconciliation,
  simulateGuardrailBurst,
} from "@/lib/sandbox-engine";

describe("Step 6 — Interactive System Sandbox Engine", () => {
  describe("Module A — QFX Pine-to-MT5 Webhook & Risk Simulator", () => {
    it("calculates XAUUSD BUY_LIMIT risk amount and lot size deterministically", () => {
      const result = evaluateQfxRiskSimulation({
        symbol: "XAUUSD",
        action: "BUY_LIMIT",
        balanceUsd: 10_000,
        riskPercent: 1.0,
        entryPrice: 2745.5,
        stopLoss: 2740.5,
      });

      expect(result.mode).toBe("SIMULATION");
      expect(result.validationStatus).toBe("PASS");
      expect(result.riskDecision).toBe("APPROVED");
      expect(result.reasonCode).toBe("APPROVED_WITHIN_POLICY");
      expect(result.metrics.riskAmountUsd).toBe(100);
      expect(result.metrics.stopDistancePriceUnits).toBe(5);
      expect(result.metrics.stopDistanceTicksOrPips).toBe(50);
      expect(result.metrics.rawPositionSizeLots).toBe(0.2);
      expect(result.metrics.steppedPositionSizeLots).toBe(0.2);
      expect(result.metrics.effectiveRiskAmountUsd).toBe(100);
      expect(result.payload).toEqual({
        engine: "QFX-SANDBOX-V3",
        mode: "SIMULATION",
        source: "PINE_SCRIPT_V6_DEMO",
        symbol: "XAUUSD",
        action: "BUY_LIMIT",
        entry_price: 2745.5,
        stop_loss: 2740.5,
        risk_percent: 1.0,
        simulated_latency_ms: 14.2,
        credential: "NOT_USED",
      });
    });

    it("calculates EURUSD SELL_LIMIT risk amount and lot size deterministically", () => {
      const result = evaluateQfxRiskSimulation({
        symbol: "EURUSD",
        action: "SELL_LIMIT",
        balanceUsd: 10_000,
        riskPercent: 1.5,
        entryPrice: 1.085,
        stopLoss: 1.087,
      });

      expect(result.validationStatus).toBe("PASS");
      expect(result.riskDecision).toBe("APPROVED");
      expect(result.metrics.riskAmountUsd).toBe(150);
      expect(result.metrics.stopDistancePriceUnits).toBe(0.002);
      expect(result.metrics.stopDistanceTicksOrPips).toBe(20);
      expect(result.metrics.rawPositionSizeLots).toBe(0.75);
      expect(result.metrics.steppedPositionSizeLots).toBe(0.75);
    });

    it("quantizes non-even lot sizes down to 0.01 lot step so effective risk never exceeds budget", () => {
      expect(quantizeToLotStep(0.189, 0.01)).toBe(0.18);
      expect(quantizeToLotStep(0.01, 0.01)).toBe(0.01);
      expect(quantizeToLotStep(0.009, 0.01)).toBe(0);
    });

    it("rejects payloads when schema failure is simulated or risk cap is exceeded", () => {
      const schemaFail = evaluateQfxRiskSimulation({
        symbol: "XAUUSD",
        action: "BUY_LIMIT",
        balanceUsd: 10_000,
        riskPercent: 1.0,
        entryPrice: 2745.5,
        stopLoss: 2740.5,
        simulateSchemaFailure: true,
      });
      expect(schemaFail.validationStatus).toBe("FAIL");
      expect(schemaFail.riskDecision).toBe("REJECTED");
      expect(schemaFail.reasonCode).toBe("SCHEMA_INVALID_PAYLOAD");

      const riskCapBreach = evaluateQfxRiskSimulation({
        symbol: "XAUUSD",
        action: "BUY_LIMIT",
        balanceUsd: 10_000,
        riskPercent: 3.5,
        entryPrice: 2745.5,
        stopLoss: 2740.5,
      });
      expect(riskCapBreach.validationStatus).toBe("PASS");
      expect(riskCapBreach.riskDecision).toBe("REJECTED");
      expect(riskCapBreach.reasonCode).toBe("RISK_PERCENT_EXCEEDS_CAP");
    });

    it("validates stop-loss geometry, zero stop distance, balance bounds, and minimum lot size", () => {
      const wrongDirection = evaluateQfxRiskSimulation({
        symbol: "XAUUSD",
        action: "BUY_LIMIT",
        balanceUsd: 10_000,
        riskPercent: 1.0,
        entryPrice: 2745.5,
        stopLoss: 2750.0,
      });
      expect(wrongDirection.validationStatus).toBe("FAIL");
      expect(wrongDirection.reasonCode).toBe("STOP_DIRECTION_MISMATCH");

      const zeroStop = evaluateQfxRiskSimulation({
        symbol: "XAUUSD",
        action: "BUY_LIMIT",
        balanceUsd: 10_000,
        riskPercent: 1.0,
        entryPrice: 2745.5,
        stopLoss: 2745.5,
      });
      expect(zeroStop.validationStatus).toBe("FAIL");
      expect(zeroStop.reasonCode).toBe("STOP_DISTANCE_ZERO");

      const belowMinLot = evaluateQfxRiskSimulation({
        symbol: "XAUUSD",
        action: "BUY_LIMIT",
        balanceUsd: 200,
        riskPercent: 0.5,
        entryPrice: 2745.5,
        stopLoss: 2700.5,
      });
      expect(belowMinLot.validationStatus).toBe("PASS");
      expect(belowMinLot.riskDecision).toBe("REJECTED");
      expect(belowMinLot.reasonCode).toBe("LOT_BELOW_MINIMUM");
    });
  });

  describe("Module B — OWLFX Ledger Reconciliation & Audit Scanner", () => {
    it("reconciles 5 synthetic records and flags the 1 deliberately seeded mismatch", () => {
      expect(SYNTHETIC_LEDGER_RECORDS).toHaveLength(5);
      expect(calculateLedgerVariance(18_450.0, 18_225.5)).toBe(224.5);

      const audit = runLedgerReconciliation();
      expect(audit.mode).toBe("SIMULATION");
      expect(audit.report.summary.total_records).toBe(5);
      expect(audit.report.summary.matched_count).toBe(4);
      expect(audit.report.summary.discrepancy_count).toBe(1);
      expect(audit.report.summary.total_absolute_variance).toBe(224.5);
      expect(audit.report.summary.audit_outcome).toBe("ATTENTION_REQUIRED");

      const flagged = audit.reconciledRecords.find(
        (r) => r.status === "DISCREPANCY_FLAGGED",
      );
      expect(flagged).toBeDefined();
      expect(flagged?.record_id).toBe("SYN-REC-1003");
      expect(flagged?.variance).toBe(224.5);

      const parsedJson = JSON.parse(audit.reportJson);
      expect(parsedJson.records).toHaveLength(5);
      expect(parsedJson.records[2]).toEqual({
        record_id: "SYN-REC-1003",
        source_balance: 18450,
        stored_balance: 18225.5,
        variance: 224.5,
        status: "DISCREPANCY_FLAGGED",
        audit_timestamp: audit.auditTimestamp,
      });
    });
  });

  describe("Module C — Security Input Guardrail Demonstrator", () => {
    it("evaluates all 4 V4 specification test cases deterministically", () => {
      const validPreset = GUARDRAIL_PRESET_CASES.find(
        (c) => c.id === "valid-query",
      )!;
      const validResult = evaluateGuardrailInput({
        rawInput: validPreset.sampleInput,
      });
      expect(validResult.httpCode).toBe(200);
      expect(validResult.verdictLabel).toBe("200 — SANITIZED / APPROVED");
      expect(validResult.allowed).toBe(true);

      const sqliPreset = GUARDRAIL_PRESET_CASES.find(
        (c) => c.id === "sqli-pattern",
      )!;
      const sqliResult = evaluateGuardrailInput({
        rawInput: sqliPreset.sampleInput,
      });
      expect(sqliResult.httpCode).toBe(403);
      expect(sqliResult.verdictLabel).toBe("403 — PATTERN FLAGGED");
      expect(sqliResult.category).toBe("SQL_INJECTION_SIGNATURE");
      expect(sqliResult.allowed).toBe(false);

      const promptPreset = GUARDRAIL_PRESET_CASES.find(
        (c) => c.id === "prompt-override",
      )!;
      const promptResult = evaluateGuardrailInput({
        rawInput: promptPreset.sampleInput,
      });
      expect(promptResult.httpCode).toBe(403);
      expect(promptResult.verdictLabel).toBe("403 — POLICY FLAGGED");
      expect(promptResult.category).toBe("PROMPT_OVERRIDE_POLICY");
      expect(promptResult.allowed).toBe(false);

      const burstResult = simulateGuardrailBurst();
      expect(burstResult.httpCode).toBe(429);
      expect(burstResult.verdictLabel).toBe("429 — RATE LIMIT DEMONSTRATED");
      expect(burstResult.category).toBe("BURST_THROTTLE_DEMO");
      expect(burstResult.allowed).toBe(false);
    });

    it("escapes HTML/script tags safely and rejects empty input", () => {
      const emptyResult = evaluateGuardrailInput({ rawInput: "   " });
      expect(emptyResult.httpCode).toBe(400);
      expect(emptyResult.verdictLabel).toBe("400 — INPUT VALIDATION FAILED");

      const scriptResult = evaluateGuardrailInput({
        rawInput: "<script>alert('xss')</script>",
      });
      expect(scriptResult.httpCode).toBe(403);
      expect(scriptResult.verdictLabel).toBe("403 — PATTERN FLAGGED");
      expect(escapeGuardrailPreview("<script>")).toBe("&lt;script&gt;");
    });
  });

  describe("EN & BM Localization and Simulation Disclaimers", () => {
    it("provides complete EN and BM copy with mandatory SIMULATION MODE banners and security boundaries", () => {
      const en = getSandboxCopy("en");
      const ms = getSandboxCopy("ms");

      expect(en.simulationModeBanner).toBe(SANDBOX_SIMULATION_BANNER.noticeEn);
      expect(ms.simulationModeBanner).toBe(SANDBOX_SIMULATION_BANNER.noticeMs);
      expect(en.moduleA.simulationBadge).toBe("SIMULATION");
      expect(en.moduleB.simulationBadge).toBe("SIMULATION");
      expect(en.moduleC.simulationBadge).toBe("SIMULATION");
      expect(ms.moduleA.simulationBadge).toBe("SIMULATION");
      expect(ms.moduleB.simulationBadge).toBe("SIMULATION");
      expect(ms.moduleC.simulationBadge).toBe("SIMULATION");
      expect(en.moduleC.boundariesBullets).toHaveLength(7);
      expect(ms.moduleC.boundariesBullets).toHaveLength(7);
    });
  });
});
