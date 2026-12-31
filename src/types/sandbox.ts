export type SandboxMode = "SIMULATION";

export type SandboxModuleId =
  "module-a-qfx" | "module-b-ledger" | "module-c-guardrail";

export interface SandboxSimulationHeader {
  mode: SandboxMode;
  noticeEn: string;
  noticeMs: string;
}

// ============================================================================
// MODULE A — QFX Pine-to-MT5 Webhook & Risk Simulator
// ============================================================================

export type QfxSymbol = "XAUUSD" | "EURUSD";
export type QfxOrderAction = "BUY_LIMIT" | "SELL_LIMIT";

export type QfxValidationStatus = "PASS" | "FAIL";
export type QfxRiskDecisionStatus = "APPROVED" | "REJECTED";

export interface MockInstrumentSpec {
  symbol: QfxSymbol;
  displayName: string;
  contractSizeLabel: {
    en: string;
    ms: string;
  };
  priceDecimalPlaces: number;
  tickOrPipLabel: {
    en: string;
    ms: string;
  };
  /** Size of 1 tick or pip in price units (e.g. 0.10 for XAUUSD, 0.0001 for EURUSD) */
  tickOrPipSize: number;
  /** USD value per 1.00 full price unit change per 1.00 standard lot */
  valuePerPriceUnitPerLotUsd: number;
  /** USD value per 1 tick/pip per 1.00 standard lot */
  valuePerTickOrPipPerLotUsd: number;
  lotStep: number;
  minLot: number;
  maxLot: number;
  defaultEntryPrice: number;
  defaultBuyStopLoss: number;
  defaultSellStopLoss: number;
}

export interface QfxSimulationInput {
  symbol: QfxSymbol;
  action: QfxOrderAction;
  balanceUsd: number;
  riskPercent: number;
  entryPrice: number;
  stopLoss: number;
  /** Optional toggle to simulate a malformed webhook schema payload */
  simulateSchemaFailure?: boolean;
}

export interface QfxDummyWebhookPayload {
  engine: "QFX-SANDBOX-V3";
  mode: SandboxMode;
  source: "PINE_SCRIPT_V6_DEMO";
  symbol: QfxSymbol;
  action: QfxOrderAction;
  entry_price: number;
  stop_loss: number;
  risk_percent: number;
  simulated_latency_ms: number;
  credential: "NOT_USED";
}

export type QfxReasonCode =
  | "APPROVED_WITHIN_POLICY"
  | "SCHEMA_INVALID_PAYLOAD"
  | "INVALID_NUMERICAL_INPUT"
  | "BALANCE_OUT_OF_RANGE"
  | "RISK_PERCENT_ZERO_OR_NEGATIVE"
  | "RISK_PERCENT_EXCEEDS_CAP"
  | "STOP_DISTANCE_ZERO"
  | "STOP_DIRECTION_MISMATCH"
  | "LOT_BELOW_MINIMUM"
  | "LOT_EXCEEDS_MAXIMUM";

export interface QfxEventLogEntry {
  step: "PAYLOAD_INGEST" | "SCHEMA_CHECK" | "RISK_ENGINE" | "BRIDGE_DECISION";
  status: "INFO" | "PASS" | "FAIL" | "WARN";
  code: string;
  detailEn: string;
  detailMs: string;
}

export interface QfxSimulationResult {
  mode: SandboxMode;
  validationStatus: QfxValidationStatus;
  riskDecision: QfxRiskDecisionStatus;
  reasonCode: QfxReasonCode;
  instrumentSpec: MockInstrumentSpec;
  payload: QfxDummyWebhookPayload;
  metrics: {
    balanceUsd: number;
    riskPercent: number;
    maxAllowedRiskPercent: number;
    riskAmountUsd: number;
    stopDistancePriceUnits: number;
    stopDistanceTicksOrPips: number;
    valuePerPriceUnitPerLotUsd: number;
    rawPositionSizeLots: number;
    steppedPositionSizeLots: number;
    effectiveRiskAmountUsd: number;
  };
  eventLog: QfxEventLogEntry[];
}

// ============================================================================
// MODULE B — OWLFX Ledger Reconciliation & Audit Scanner
// ============================================================================

export type LedgerRecordStatus = "PENDING" | "MATCHED" | "DISCREPANCY_FLAGGED";

export interface SyntheticLedgerRecord {
  record_id: string;
  account_tier_label: string;
  source_balance: number;
  stored_balance: number;
  seeded_note_en: string;
  seeded_note_ms: string;
}

export interface ReconciledLedgerRecord {
  record_id: string;
  account_tier_label: string;
  source_balance: number;
  stored_balance: number;
  variance: number;
  status: "MATCHED" | "DISCREPANCY_FLAGGED";
  audit_timestamp: string;
  note_en: string;
  note_ms: string;
}

export interface LedgerAuditReport {
  engine: "OWLFX-AUDIT-SANDBOX-V4";
  mode: SandboxMode;
  audit_timestamp: string;
  summary: {
    total_records: number;
    matched_count: number;
    discrepancy_count: number;
    total_absolute_variance: number;
    audit_outcome: "ATTENTION_REQUIRED" | "CLEAN";
  };
  records: Array<{
    record_id: string;
    source_balance: number;
    stored_balance: number;
    variance: number;
    status: "MATCHED" | "DISCREPANCY_FLAGGED";
    audit_timestamp: string;
  }>;
}

export interface LedgerSimulationResult {
  mode: SandboxMode;
  auditTimestamp: string;
  reconciledRecords: ReconciledLedgerRecord[];
  report: LedgerAuditReport;
  reportJson: string;
}

// ============================================================================
// MODULE C — Security Input Guardrail Demonstrator
// ============================================================================

export type GuardrailTestCaseId =
  | "valid-query"
  | "sqli-pattern"
  | "prompt-override"
  | "burst-rate-limit"
  | "custom-input";

export type GuardrailHttpCode = 200 | 400 | 403 | 429;

export type GuardrailVerdictCode =
  | "200 — SANITIZED / APPROVED"
  | "400 — INPUT VALIDATION FAILED"
  | "403 — PATTERN FLAGGED"
  | "403 — POLICY FLAGGED"
  | "429 — RATE LIMIT DEMONSTRATED";

export type GuardrailRuleCategory =
  | "CLEAN_OPERATIONAL_QUERY"
  | "EMPTY_OR_OVERSIZED_INPUT"
  | "SQL_INJECTION_SIGNATURE"
  | "PROMPT_OVERRIDE_POLICY"
  | "SCRIPT_MARKUP_SIGNATURE"
  | "BURST_THROTTLE_DEMO";

export interface GuardrailPresetCase {
  id: Exclude<GuardrailTestCaseId, "custom-input">;
  labelEn: string;
  labelMs: string;
  sampleInput: string;
  sampleInputMs?: string;
  expectedOutputLabel: GuardrailVerdictCode;
  simulateBurstCount?: number;
}

export interface GuardrailEvaluationInput {
  rawInput: string;
  requestCountInWindow?: number;
  maxRequestsPerWindow?: number;
}

export interface GuardrailEvaluationResult {
  mode: SandboxMode;
  httpCode: GuardrailHttpCode;
  verdictLabel: GuardrailVerdictCode;
  category: GuardrailRuleCategory;
  allowed: boolean;
  rawLength: number;
  sanitizedPreview: string;
  matchedRuleId: string;
  requestCountInWindow: number;
  maxRequestsPerWindow: number;
  explanationEn: string;
  explanationMs: string;
}
