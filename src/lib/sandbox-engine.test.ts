import { describe, expect, it } from "vitest";
import {
  GUARDRAIL_BURST_SIMULATION_COUNT,
  GUARDRAIL_PRESET_CASES,
  LEDGER_DEFAULT_AUDIT_TIMESTAMP,
  QFX_DEFAULT_INPUT,
  QFX_PRESET_INPUTS,
  SYNTHETIC_LEDGER_CLEAN_RECORDS,
  SYNTHETIC_LEDGER_RECORDS,
} from "@/data/sandbox-mock-data";
import {
  evaluateGuardrailInput,
  evaluateQfxRiskSimulation,
  runLedgerReconciliation,
  simulateGuardrailBurst,
} from "@/lib/sandbox-engine";

describe("QFX risk engine", () => {
  it("accepts the safe 1% XAUUSD default preset", () => {
    const result = evaluateQfxRiskSimulation(QFX_DEFAULT_INPUT);
    expect(result.validationStatus).toBe("PASS");
    expect(result.riskDecision).toBe("APPROVED");
    expect(result.reasonCode).toBe("APPROVED_WITHIN_POLICY");
    expect(result.metrics.steppedPositionSizeLots).toBeGreaterThan(0);
  });

  it("rejects the over-risk 8% preset", () => {
    const result = evaluateQfxRiskSimulation(QFX_PRESET_INPUTS.highRiskReject);
    expect(result.riskDecision).toBe("REJECTED");
    expect(result.reasonCode).toBe("RISK_PERCENT_EXCEEDS_CAP");
  });

  it("rejects a malformed schema payload", () => {
    const result = evaluateQfxRiskSimulation(QFX_PRESET_INPUTS.schemaFail);
    expect(result.validationStatus).toBe("FAIL");
    expect(result.riskDecision).toBe("REJECTED");
    expect(result.reasonCode).toBe("SCHEMA_INVALID_PAYLOAD");
  });

  it("is deterministic across repeated runs", () => {
    const first = evaluateQfxRiskSimulation(QFX_PRESET_INPUTS.validEur);
    const second = evaluateQfxRiskSimulation(QFX_PRESET_INPUTS.validEur);
    expect(first).toEqual(second);
  });
});

describe("MIB ledger audit", () => {
  it("flags the deliberately seeded discrepancy", () => {
    const result = runLedgerReconciliation(
      SYNTHETIC_LEDGER_RECORDS,
      LEDGER_DEFAULT_AUDIT_TIMESTAMP,
    );
    expect(result.report.summary.total_records).toBe(5);
    expect(result.report.summary.matched_count).toBe(4);
    expect(result.report.summary.discrepancy_count).toBe(1);
    expect(result.report.summary.total_absolute_variance).toBeCloseTo(224.5, 2);
    expect(result.report.summary.audit_outcome).toBe("ATTENTION_REQUIRED");
  });

  it("matches every record on the clean control dataset", () => {
    const result = runLedgerReconciliation(
      SYNTHETIC_LEDGER_CLEAN_RECORDS,
      LEDGER_DEFAULT_AUDIT_TIMESTAMP,
    );
    expect(result.report.summary.matched_count).toBe(5);
    expect(result.report.summary.discrepancy_count).toBe(0);
    expect(result.report.summary.total_absolute_variance).toBe(0);
    expect(result.report.summary.audit_outcome).toBe("CLEAN");
  });
});

describe("Input security guardrail", () => {
  it("approves a clean operational query", () => {
    const preset = GUARDRAIL_PRESET_CASES.find(
      (item) => item.id === "valid-query",
    );
    expect(preset).toBeDefined();
    const result = evaluateGuardrailInput({ rawInput: preset!.sampleInput });
    expect(result.httpCode).toBe(200);
    expect(result.allowed).toBe(true);
    expect(result.category).toBe("CLEAN_OPERATIONAL_QUERY");
  });

  it("blocks a SQL injection signature", () => {
    const preset = GUARDRAIL_PRESET_CASES.find(
      (item) => item.id === "sqli-pattern",
    );
    expect(preset).toBeDefined();
    const result = evaluateGuardrailInput({ rawInput: preset!.sampleInput });
    expect(result.httpCode).toBe(403);
    expect(result.allowed).toBe(false);
    expect(result.category).toBe("SQL_INJECTION_SIGNATURE");
  });

  it("demonstrates the burst rate limit", () => {
    const result = simulateGuardrailBurst(
      "Check system status for node MY-01",
      GUARDRAIL_BURST_SIMULATION_COUNT,
    );
    expect(result.httpCode).toBe(429);
    expect(result.allowed).toBe(false);
    expect(result.category).toBe("BURST_THROTTLE_DEMO");
  });

  it("rejects empty input with a localized rationale", () => {
    const result = evaluateGuardrailInput({ rawInput: "   " });
    expect(result.httpCode).toBe(400);
    expect(result.explanationEn.length).toBeGreaterThan(0);
    expect(result.explanationMs.length).toBeGreaterThan(0);
  });
});
