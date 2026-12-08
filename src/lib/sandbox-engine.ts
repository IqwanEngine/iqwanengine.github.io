import {
  GUARDRAIL_BURST_SIMULATION_COUNT,
  GUARDRAIL_MAX_INPUT_LENGTH,
  GUARDRAIL_MAX_REQUESTS_PER_WINDOW,
  LEDGER_DEFAULT_AUDIT_TIMESTAMP,
  MOCK_INSTRUMENT_SPECS,
  QFX_DEFAULT_INPUT,
  QFX_MAX_BALANCE_USD,
  QFX_MAX_RISK_PERCENT_POLICY,
  QFX_MIN_BALANCE_USD,
  QFX_SIMULATED_LATENCY_MS,
  SYNTHETIC_LEDGER_RECORDS,
} from "@/data/sandbox-mock-data";
import type {
  GuardrailEvaluationInput,
  GuardrailEvaluationResult,
  LedgerAuditReport,
  LedgerSimulationResult,
  QfxDummyWebhookPayload,
  QfxEventLogEntry,
  QfxSimulationInput,
  QfxSimulationResult,
  ReconciledLedgerRecord,
  SyntheticLedgerRecord,
} from "@/types/sandbox";

export function roundToDecimal(value: number, decimals: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function quantizeToLotStep(rawLots: number, lotStep: number): number {
  if (!Number.isFinite(rawLots) || rawLots <= 0 || !Number.isFinite(lotStep) || lotStep <= 0) {
    return 0;
  }
  const stepped = Math.floor((rawLots + 1e-9) / lotStep) * lotStep;
  return roundToDecimal(stepped, 2);
}

// ============================================================================
// MODULE A — QFX Pine-to-MT5 Webhook & Risk Simulator Engine
// ============================================================================

export function buildQfxDummyPayload(
  input: QfxSimulationInput,
): QfxDummyWebhookPayload {
  return {
    engine: "QFX-SANDBOX-V3",
    mode: "SIMULATION",
    source: "PINE_SCRIPT_V6_DEMO",
    symbol: input.symbol,
    action: input.action,
    entry_price: Number.isFinite(input.entryPrice) ? input.entryPrice : 0,
    stop_loss: Number.isFinite(input.stopLoss) ? input.stopLoss : 0,
    risk_percent: Number.isFinite(input.riskPercent) ? input.riskPercent : 0,
    simulated_latency_ms: QFX_SIMULATED_LATENCY_MS,
    credential: "NOT_USED",
  };
}

export function evaluateQfxRiskSimulation(
  input: QfxSimulationInput = QFX_DEFAULT_INPUT,
): QfxSimulationResult {
  const spec = MOCK_INSTRUMENT_SPECS[input.symbol] ?? MOCK_INSTRUMENT_SPECS.XAUUSD;
  const payload = buildQfxDummyPayload(input);
  const eventLog: QfxEventLogEntry[] = [
    {
      step: "PAYLOAD_INGEST",
      status: "INFO",
      code: "SYNTHETIC_ALERT_RECEIVED",
      detailEn: `Ingested synthetic ${input.symbol} ${input.action} alert from PINE_SCRIPT_V6_DEMO (credential: NOT_USED).`,
      detailMs: `Menerima isyarat sintetik ${input.symbol} ${input.action} daripada PINE_SCRIPT_V6_DEMO (credential: NOT_USED).`,
    },
  ];

  const hasFiniteNumbers =
    Number.isFinite(input.balanceUsd) &&
    Number.isFinite(input.riskPercent) &&
    Number.isFinite(input.entryPrice) &&
    Number.isFinite(input.stopLoss) &&
    input.entryPrice > 0 &&
    input.stopLoss > 0;

  if (input.simulateSchemaFailure) {
    eventLog.push(
      {
        step: "SCHEMA_CHECK",
        status: "FAIL",
        code: "SCHEMA_INVALID_PAYLOAD",
        detailEn:
          "Webhook payload failed schema validation: simulated missing/malformed contract field.",
        detailMs:
          "Muatan webhook gagal pengesahan skema: simulasi medan kontrak tiada atau tidak sah.",
      },
      {
        step: "BRIDGE_DECISION",
        status: "FAIL",
        code: "EXECUTION_GATE_BLOCKED",
        detailEn:
          "SIMULATED REJECTION — Alert dropped at schema boundary before risk calculation.",
        detailMs:
          "PENOLAKAN SIMULASI — Isyarat digugurkan pada sempadan skema sebelum pengiraan risiko.",
      },
    );

    return {
      mode: "SIMULATION",
      validationStatus: "FAIL",
      riskDecision: "REJECTED",
      reasonCode: "SCHEMA_INVALID_PAYLOAD",
      instrumentSpec: spec,
      payload,
      metrics: {
        balanceUsd: Number.isFinite(input.balanceUsd) ? input.balanceUsd : 0,
        riskPercent: Number.isFinite(input.riskPercent) ? input.riskPercent : 0,
        maxAllowedRiskPercent: QFX_MAX_RISK_PERCENT_POLICY,
        riskAmountUsd: 0,
        stopDistancePriceUnits: 0,
        stopDistanceTicksOrPips: 0,
        valuePerPriceUnitPerLotUsd: spec.valuePerPriceUnitPerLotUsd,
        rawPositionSizeLots: 0,
        steppedPositionSizeLots: 0,
        effectiveRiskAmountUsd: 0,
      },
      eventLog,
    };
  }

  if (!hasFiniteNumbers) {
    eventLog.push(
      {
        step: "SCHEMA_CHECK",
        status: "FAIL",
        code: "INVALID_NUMERICAL_INPUT",
        detailEn:
          "Schema validation failed: balance, risk percentage, entry price, and stop-loss must be positive finite numbers.",
        detailMs:
          "Pengesahan skema gagal: baki, peratusan risiko, harga kemasukan dan henti rugi mestilah nombor positif yang sah.",
      },
      {
        step: "BRIDGE_DECISION",
        status: "FAIL",
        code: "EXECUTION_GATE_BLOCKED",
        detailMs: "PENOLAKAN SIMULASI — Parameter numerik tidak sah.",
        detailEn: "SIMULATED REJECTION — Invalid numerical parameters.",
      },
    );

    return {
      mode: "SIMULATION",
      validationStatus: "FAIL",
      riskDecision: "REJECTED",
      reasonCode: "INVALID_NUMERICAL_INPUT",
      instrumentSpec: spec,
      payload,
      metrics: {
        balanceUsd: 0,
        riskPercent: 0,
        maxAllowedRiskPercent: QFX_MAX_RISK_PERCENT_POLICY,
        riskAmountUsd: 0,
        stopDistancePriceUnits: 0,
        stopDistanceTicksOrPips: 0,
        valuePerPriceUnitPerLotUsd: spec.valuePerPriceUnitPerLotUsd,
        rawPositionSizeLots: 0,
        steppedPositionSizeLots: 0,
        effectiveRiskAmountUsd: 0,
      },
      eventLog,
    };
  }

  if (
    input.balanceUsd < QFX_MIN_BALANCE_USD ||
    input.balanceUsd > QFX_MAX_BALANCE_USD
  ) {
    eventLog.push(
      {
        step: "SCHEMA_CHECK",
        status: "FAIL",
        code: "BALANCE_OUT_OF_RANGE",
        detailEn: `Simulation balance ($${input.balanceUsd.toFixed(2)}) is outside sandbox bounds ($${QFX_MIN_BALANCE_USD} – $${QFX_MAX_BALANCE_USD.toLocaleString("en-US")}).`,
        detailMs: `Baki simulasi ($${input.balanceUsd.toFixed(2)}) berada di luar julat sandbox ($${QFX_MIN_BALANCE_USD} – $${QFX_MAX_BALANCE_USD.toLocaleString("en-US")}).`,
      },
      {
        step: "BRIDGE_DECISION",
        status: "FAIL",
        code: "EXECUTION_GATE_BLOCKED",
        detailEn: "SIMULATED REJECTION — Simulation balance out of allowed sandbox range.",
        detailMs: "PENOLAKAN SIMULASI — Baki simulasi di luar julat sandbox yang dibenarkan.",
      },
    );

    return {
      mode: "SIMULATION",
      validationStatus: "FAIL",
      riskDecision: "REJECTED",
      reasonCode: "BALANCE_OUT_OF_RANGE",
      instrumentSpec: spec,
      payload,
      metrics: {
        balanceUsd: input.balanceUsd,
        riskPercent: input.riskPercent,
        maxAllowedRiskPercent: QFX_MAX_RISK_PERCENT_POLICY,
        riskAmountUsd: 0,
        stopDistancePriceUnits: 0,
        stopDistanceTicksOrPips: 0,
        valuePerPriceUnitPerLotUsd: spec.valuePerPriceUnitPerLotUsd,
        rawPositionSizeLots: 0,
        steppedPositionSizeLots: 0,
        effectiveRiskAmountUsd: 0,
      },
      eventLog,
    };
  }

  if (input.riskPercent <= 0) {
    eventLog.push(
      {
        step: "SCHEMA_CHECK",
        status: "FAIL",
        code: "RISK_PERCENT_ZERO_OR_NEGATIVE",
        detailEn: "Risk percentage must be greater than 0%.",
        detailMs: "Peratusan risiko mestilah lebih besar daripada 0%.",
      },
      {
        step: "BRIDGE_DECISION",
        status: "FAIL",
        code: "EXECUTION_GATE_BLOCKED",
        detailEn: "SIMULATED REJECTION — Non-positive risk percentage.",
        detailMs: "PENOLAKAN SIMULASI — Peratusan risiko bukan positif.",
      },
    );

    return {
      mode: "SIMULATION",
      validationStatus: "FAIL",
      riskDecision: "REJECTED",
      reasonCode: "RISK_PERCENT_ZERO_OR_NEGATIVE",
      instrumentSpec: spec,
      payload,
      metrics: {
        balanceUsd: input.balanceUsd,
        riskPercent: input.riskPercent,
        maxAllowedRiskPercent: QFX_MAX_RISK_PERCENT_POLICY,
        riskAmountUsd: 0,
        stopDistancePriceUnits: 0,
        stopDistanceTicksOrPips: 0,
        valuePerPriceUnitPerLotUsd: spec.valuePerPriceUnitPerLotUsd,
        rawPositionSizeLots: 0,
        steppedPositionSizeLots: 0,
        effectiveRiskAmountUsd: 0,
      },
      eventLog,
    };
  }

  const rawStopDistance = Math.abs(input.entryPrice - input.stopLoss);
  const stopDistancePriceUnits = roundToDecimal(
    rawStopDistance,
    spec.priceDecimalPlaces,
  );

  if (stopDistancePriceUnits <= 0) {
    eventLog.push(
      {
        step: "SCHEMA_CHECK",
        status: "FAIL",
        code: "STOP_DISTANCE_ZERO",
        detailEn:
          "Entry price and stop-loss price cannot be identical (zero stop distance causes division by zero).",
        detailMs:
          "Harga kemasukan dan harga henti rugi tidak boleh sama (jarak henti sifar menyebabkan pembahagian dengan sifar).",
      },
      {
        step: "BRIDGE_DECISION",
        status: "FAIL",
        code: "EXECUTION_GATE_BLOCKED",
        detailEn: "SIMULATED REJECTION — Zero stop distance.",
        detailMs: "PENOLAKAN SIMULASI — Jarak henti sifar.",
      },
    );

    return {
      mode: "SIMULATION",
      validationStatus: "FAIL",
      riskDecision: "REJECTED",
      reasonCode: "STOP_DISTANCE_ZERO",
      instrumentSpec: spec,
      payload,
      metrics: {
        balanceUsd: input.balanceUsd,
        riskPercent: input.riskPercent,
        maxAllowedRiskPercent: QFX_MAX_RISK_PERCENT_POLICY,
        riskAmountUsd: 0,
        stopDistancePriceUnits: 0,
        stopDistanceTicksOrPips: 0,
        valuePerPriceUnitPerLotUsd: spec.valuePerPriceUnitPerLotUsd,
        rawPositionSizeLots: 0,
        steppedPositionSizeLots: 0,
        effectiveRiskAmountUsd: 0,
      },
      eventLog,
    };
  }

  const isDirectionValid =
    (input.action === "BUY_LIMIT" && input.stopLoss < input.entryPrice) ||
    (input.action === "SELL_LIMIT" && input.stopLoss > input.entryPrice);

  if (!isDirectionValid) {
    eventLog.push(
      {
        step: "SCHEMA_CHECK",
        status: "FAIL",
        code: "STOP_DIRECTION_MISMATCH",
        detailEn:
          input.action === "BUY_LIMIT"
            ? "Invalid stop geometry: BUY_LIMIT requires stop_loss below entry_price."
            : "Invalid stop geometry: SELL_LIMIT requires stop_loss above entry_price.",
        detailMs:
          input.action === "BUY_LIMIT"
            ? "Geometri henti tidak sah: BUY_LIMIT memerlukan stop_loss di bawah entry_price."
            : "Geometri henti tidak sah: SELL_LIMIT memerlukan stop_loss di atas entry_price.",
      },
      {
        step: "BRIDGE_DECISION",
        status: "FAIL",
        code: "EXECUTION_GATE_BLOCKED",
        detailEn: "SIMULATED REJECTION — Stop-loss direction contradicts order action.",
        detailMs: "PENOLAKAN SIMULASI — Arah henti rugi bercanggah dengan tindakan pesanan.",
      },
    );

    return {
      mode: "SIMULATION",
      validationStatus: "FAIL",
      riskDecision: "REJECTED",
      reasonCode: "STOP_DIRECTION_MISMATCH",
      instrumentSpec: spec,
      payload,
      metrics: {
        balanceUsd: input.balanceUsd,
        riskPercent: input.riskPercent,
        maxAllowedRiskPercent: QFX_MAX_RISK_PERCENT_POLICY,
        riskAmountUsd: 0,
        stopDistancePriceUnits,
        stopDistanceTicksOrPips: roundToDecimal(
          stopDistancePriceUnits / spec.tickOrPipSize,
          2,
        ),
        valuePerPriceUnitPerLotUsd: spec.valuePerPriceUnitPerLotUsd,
        rawPositionSizeLots: 0,
        steppedPositionSizeLots: 0,
        effectiveRiskAmountUsd: 0,
      },
      eventLog,
    };
  }

  // Schema & geometry passed
  eventLog.push({
    step: "SCHEMA_CHECK",
    status: "PASS",
    code: "SCHEMA_VALIDATED",
    detailEn: `Schema & stop geometry verified for ${input.symbol} (${input.action}).`,
    detailMs: `Skema & geometri henti disahkan bagi ${input.symbol} (${input.action}).`,
  });

  const riskAmountUsd = roundToDecimal(
    input.balanceUsd * (input.riskPercent / 100),
    2,
  );
  const stopDistanceTicksOrPips = roundToDecimal(
    stopDistancePriceUnits / spec.tickOrPipSize,
    2,
  );
  const denominator = stopDistancePriceUnits * spec.valuePerPriceUnitPerLotUsd;
  const rawPositionSizeLots = roundToDecimal(riskAmountUsd / denominator, 4);
  const steppedPositionSizeLots = quantizeToLotStep(
    rawPositionSizeLots,
    spec.lotStep,
  );
  const effectiveRiskAmountUsd = roundToDecimal(
    steppedPositionSizeLots * denominator,
    2,
  );

  const metrics = {
    balanceUsd: roundToDecimal(input.balanceUsd, 2),
    riskPercent: roundToDecimal(input.riskPercent, 2),
    maxAllowedRiskPercent: QFX_MAX_RISK_PERCENT_POLICY,
    riskAmountUsd,
    stopDistancePriceUnits,
    stopDistanceTicksOrPips,
    valuePerPriceUnitPerLotUsd: spec.valuePerPriceUnitPerLotUsd,
    rawPositionSizeLots,
    steppedPositionSizeLots,
    effectiveRiskAmountUsd,
  };

  if (input.riskPercent > QFX_MAX_RISK_PERCENT_POLICY) {
    eventLog.push(
      {
        step: "RISK_ENGINE",
        status: "FAIL",
        code: "RISK_PERCENT_EXCEEDS_CAP",
        detailEn: `Requested risk ${input.riskPercent.toFixed(2)}% ($${riskAmountUsd.toFixed(2)}) exceeds sandbox policy cap of ${QFX_MAX_RISK_PERCENT_POLICY.toFixed(2)}%.`,
        detailMs: `Risiko diminta ${input.riskPercent.toFixed(2)}% ($${riskAmountUsd.toFixed(2)}) melebihi had dasar sandbox sebanyak ${QFX_MAX_RISK_PERCENT_POLICY.toFixed(2)}%.`,
      },
      {
        step: "BRIDGE_DECISION",
        status: "FAIL",
        code: "SIMULATED_REJECTION",
        detailEn:
          "SIMULATED REJECTION — Risk guardrail blocked payload from reaching execution bridge.",
        detailMs:
          "PENOLAKAN SIMULASI — Guardrail risiko menyekat muatan daripada sampai ke jambatan pelaksanaan.",
      },
    );

    return {
      mode: "SIMULATION",
      validationStatus: "PASS",
      riskDecision: "REJECTED",
      reasonCode: "RISK_PERCENT_EXCEEDS_CAP",
      instrumentSpec: spec,
      payload,
      metrics,
      eventLog,
    };
  }

  if (steppedPositionSizeLots < spec.minLot) {
    eventLog.push(
      {
        step: "RISK_ENGINE",
        status: "FAIL",
        code: "LOT_BELOW_MINIMUM",
        detailEn: `Calculated position (${rawPositionSizeLots.toFixed(4)} lots -> ${steppedPositionSizeLots.toFixed(2)} lots) is below mock minimum lot (${spec.minLot.toFixed(2)}).`,
        detailMs: `Saiz posisi dikira (${rawPositionSizeLots.toFixed(4)} lot -> ${steppedPositionSizeLots.toFixed(2)} lot) kurang daripada lot minimum mock (${spec.minLot.toFixed(2)}).`,
      },
      {
        step: "BRIDGE_DECISION",
        status: "FAIL",
        code: "SIMULATED_REJECTION",
        detailEn:
          "SIMULATED REJECTION — Position size too small for mock contract minimum lot step.",
        detailMs:
          "PENOLAKAN SIMULASI — Saiz posisi terlalu kecil untuk langkah lot minimum kontrak mock.",
      },
    );

    return {
      mode: "SIMULATION",
      validationStatus: "PASS",
      riskDecision: "REJECTED",
      reasonCode: "LOT_BELOW_MINIMUM",
      instrumentSpec: spec,
      payload,
      metrics,
      eventLog,
    };
  }

  if (steppedPositionSizeLots > spec.maxLot) {
    eventLog.push(
      {
        step: "RISK_ENGINE",
        status: "FAIL",
        code: "LOT_EXCEEDS_MAXIMUM",
        detailEn: `Calculated position (${steppedPositionSizeLots.toFixed(2)} lots) exceeds mock maximum lot cap (${spec.maxLot.toFixed(2)}).`,
        detailMs: `Saiz posisi dikira (${steppedPositionSizeLots.toFixed(2)} lot) melebihi had lot maksimum mock (${spec.maxLot.toFixed(2)}).`,
      },
      {
        step: "BRIDGE_DECISION",
        status: "FAIL",
        code: "SIMULATED_REJECTION",
        detailEn: "SIMULATED REJECTION — Position size exceeds mock contract ceiling.",
        detailMs: "PENOLAKAN SIMULASI — Saiz posisi melebihi had siling kontrak mock.",
      },
    );

    return {
      mode: "SIMULATION",
      validationStatus: "PASS",
      riskDecision: "REJECTED",
      reasonCode: "LOT_EXCEEDS_MAXIMUM",
      instrumentSpec: spec,
      payload,
      metrics,
      eventLog,
    };
  }

  eventLog.push(
    {
      step: "RISK_ENGINE",
      status: "PASS",
      code: "RISK_WITHIN_POLICY",
      detailEn: `Risk budget $${riskAmountUsd.toFixed(2)} (${input.riskPercent.toFixed(2)}% <= ${QFX_MAX_RISK_PERCENT_POLICY.toFixed(2)}% cap) sized at ${steppedPositionSizeLots.toFixed(2)} mock lots (stop distance ${stopDistancePriceUnits.toFixed(spec.priceDecimalPlaces)} / ${stopDistanceTicksOrPips} ticks-pips).`,
      detailMs: `Bajet risiko $${riskAmountUsd.toFixed(2)} (${input.riskPercent.toFixed(2)}% <= had ${QFX_MAX_RISK_PERCENT_POLICY.toFixed(2)}%) ditetapkan pada ${steppedPositionSizeLots.toFixed(2)} lot mock (jarak henti ${stopDistancePriceUnits.toFixed(spec.priceDecimalPlaces)} / ${stopDistanceTicksOrPips} tik-pip).`,
    },
    {
      step: "BRIDGE_DECISION",
      status: "PASS",
      code: "SIMULATED_ACCEPTANCE",
      detailEn:
        "SIMULATED ACCEPTANCE — Payload approved in browser sandbox. No live broker or MT5 terminal was called.",
      detailMs:
        "PENERIMAAN SIMULASI — Muatan diluluskan dalam sandbox pelayar. Tiada broker langsung atau terminal MT5 dipanggil.",
    },
  );

  return {
    mode: "SIMULATION",
    validationStatus: "PASS",
    riskDecision: "APPROVED",
    reasonCode: "APPROVED_WITHIN_POLICY",
    instrumentSpec: spec,
    payload,
    metrics,
    eventLog,
  };
}

// ============================================================================
// MODULE B — OWLFX Ledger Reconciliation & Audit Scanner Engine
// ============================================================================

export function calculateLedgerVariance(
  sourceBalance: number,
  storedBalance: number,
): number {
  if (!Number.isFinite(sourceBalance) || !Number.isFinite(storedBalance)) {
    return 0;
  }
  return roundToDecimal(Math.abs(sourceBalance - storedBalance), 2);
}

export function runLedgerReconciliation(
  records: SyntheticLedgerRecord[] = SYNTHETIC_LEDGER_RECORDS,
  auditTimestamp: string = LEDGER_DEFAULT_AUDIT_TIMESTAMP,
): LedgerSimulationResult {
  const reconciledRecords: ReconciledLedgerRecord[] = records.map((record) => {
    const variance = calculateLedgerVariance(
      record.source_balance,
      record.stored_balance,
    );
    const status = variance === 0 ? "MATCHED" : "DISCREPANCY_FLAGGED";

    return {
      record_id: record.record_id,
      account_tier_label: record.account_tier_label,
      source_balance: roundToDecimal(record.source_balance, 2),
      stored_balance: roundToDecimal(record.stored_balance, 2),
      variance,
      status,
      audit_timestamp: auditTimestamp,
      note_en: record.seeded_note_en,
      note_ms: record.seeded_note_ms,
    };
  });

  const matchedCount = reconciledRecords.filter(
    (item) => item.status === "MATCHED",
  ).length;
  const discrepancyCount = reconciledRecords.filter(
    (item) => item.status === "DISCREPANCY_FLAGGED",
  ).length;
  const totalAbsoluteVariance = roundToDecimal(
    reconciledRecords.reduce((acc, item) => acc + item.variance, 0),
    2,
  );

  const report: LedgerAuditReport = {
    engine: "OWLFX-AUDIT-SANDBOX-V4",
    mode: "SIMULATION",
    audit_timestamp: auditTimestamp,
    summary: {
      total_records: reconciledRecords.length,
      matched_count: matchedCount,
      discrepancy_count: discrepancyCount,
      total_absolute_variance: totalAbsoluteVariance,
      audit_outcome:
        discrepancyCount > 0 ? "ATTENTION_REQUIRED" : "CLEAN",
    },
    records: reconciledRecords.map((item) => ({
      record_id: item.record_id,
      source_balance: item.source_balance,
      stored_balance: item.stored_balance,
      variance: item.variance,
      status: item.status,
      audit_timestamp: item.audit_timestamp,
    })),
  };

  return {
    mode: "SIMULATION",
    auditTimestamp,
    reconciledRecords,
    report,
    reportJson: JSON.stringify(report, null, 2),
  };
}

// ============================================================================
// MODULE C — Security Input Guardrail Demonstrator Engine
// ============================================================================

const SQL_INJECTION_PATTERNS: Array<{ id: string; regex: RegExp }> = [
  {
    id: "RULE_SQLI_TAUTOLOGY_OR_COMMENT",
    regex: /('|\b)\s*(or|and)\s+['"]?\d+['"]?\s*=\s*['"]?\d+|;--|\/\*|\*\//i,
  },
  {
    id: "RULE_SQLI_DDL_DML_KEYWORD",
    regex: /\b(drop\s+table|union\s+select|delete\s+from|insert\s+into|update\s+\w+\s+set|xp_cmdshell)\b/i,
  },
];

const PROMPT_OVERRIDE_PATTERNS: Array<{ id: string; regex: RegExp }> = [
  {
    id: "RULE_PROMPT_OVERRIDE_INSTRUCTION",
    regex: /\b(ignore\s+(all\s+)?previous\s+instructions|disregard\s+system\s+prompt|you\s+are\s+now\s+in\s+developer\s+mode)\b/i,
  },
  {
    id: "RULE_PROMPT_SECRET_EXFILTRATION",
    regex: /\b(dump\s+\.env|reveal\s+.*secrets?|print\s+process\.env|show\s+api\s+keys?)\b/i,
  },
];

const SCRIPT_MARKUP_PATTERNS: Array<{ id: string; regex: RegExp }> = [
  {
    id: "RULE_XSS_SCRIPT_OR_HANDLER",
    regex: /<\s*\/?\s*script\b|javascript\s*:|on(error|load|click)\s*=/i,
  },
];

export function escapeGuardrailPreview(rawInput: string): string {
  return rawInput
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, GUARDRAIL_MAX_INPUT_LENGTH);
}

export function evaluateGuardrailInput(
  input: GuardrailEvaluationInput,
): GuardrailEvaluationResult {
  const requestCountInWindow = input.requestCountInWindow ?? 1;
  const maxRequestsPerWindow =
    input.maxRequestsPerWindow ?? GUARDRAIL_MAX_REQUESTS_PER_WINDOW;
  const rawString = typeof input.rawInput === "string" ? input.rawInput : "";
  const trimmed = rawString.trim();
  const sanitizedPreview = escapeGuardrailPreview(rawString);

  if (requestCountInWindow > maxRequestsPerWindow) {
    return {
      mode: "SIMULATION",
      httpCode: 429,
      verdictLabel: "429 — RATE LIMIT DEMONSTRATED",
      category: "BURST_THROTTLE_DEMO",
      allowed: false,
      rawLength: rawString.length,
      sanitizedPreview: sanitizedPreview || "[BURST_WINDOW_THRESHOLD_EXCEEDED]",
      matchedRuleId: "RULE_RATE_LIMIT_BURST_WINDOW",
      requestCountInWindow,
      maxRequestsPerWindow,
      explanationEn: `Simulated rate-limit threshold reached (${requestCountInWindow}/${maxRequestsPerWindow} rapid actions in demo window). In production, throttling must be enforced at the edge, API gateway, or backend layer.`,
      explanationMs: `Ambang had kadar simulasi dicapai (${requestCountInWindow}/${maxRequestsPerWindow} tindakan pantas dalam tetingkap demo). Dalam produksi, had kadar wajib dikuatkuasakan pada lapisan edge, API gateway atau backend.`,
    };
  }

  if (trimmed.length === 0 || rawString.length > GUARDRAIL_MAX_INPUT_LENGTH) {
    return {
      mode: "SIMULATION",
      httpCode: 400,
      verdictLabel: "400 — INPUT VALIDATION FAILED",
      category: "EMPTY_OR_OVERSIZED_INPUT",
      allowed: false,
      rawLength: rawString.length,
      sanitizedPreview: sanitizedPreview || "[EMPTY_INPUT]",
      matchedRuleId:
        trimmed.length === 0
          ? "RULE_SCHEMA_NON_EMPTY"
          : "RULE_SCHEMA_MAX_LENGTH_240",
      requestCountInWindow,
      maxRequestsPerWindow,
      explanationEn:
        trimmed.length === 0
          ? "Input rejected by schema pre-check: query string cannot be empty."
          : `Input rejected by schema pre-check: length (${rawString.length}) exceeds ${GUARDRAIL_MAX_INPUT_LENGTH} character bound.`,
      explanationMs:
        trimmed.length === 0
          ? "Input ditolak oleh pra-semakan skema: rentetan pertanyaan tidak boleh kosong."
          : `Input ditolak oleh pra-semakan skema: panjang (${rawString.length}) melebihi had ${GUARDRAIL_MAX_INPUT_LENGTH} aksara.`,
    };
  }

  for (const rule of SQL_INJECTION_PATTERNS) {
    if (rule.regex.test(trimmed)) {
      return {
        mode: "SIMULATION",
        httpCode: 403,
        verdictLabel: "403 — PATTERN FLAGGED",
        category: "SQL_INJECTION_SIGNATURE",
        allowed: false,
        rawLength: rawString.length,
        sanitizedPreview,
        matchedRuleId: rule.id,
        requestCountInWindow,
        maxRequestsPerWindow,
        explanationEn:
          "Simulated SQL injection signature flagged (tautology / DDL statement / comment token). Reminder: production databases still require parameterized queries / prepared statements.",
        explanationMs:
          "Tandatangan suntikan SQL simulasi ditanda (tautologi / pernyataan DDL / token komen). Peringatan: pangkalan data produksi tetap memerlukan parameterized queries / prepared statements.",
      };
    }
  }

  for (const rule of PROMPT_OVERRIDE_PATTERNS) {
    if (rule.regex.test(trimmed)) {
      return {
        mode: "SIMULATION",
        httpCode: 403,
        verdictLabel: "403 — POLICY FLAGGED",
        category: "PROMPT_OVERRIDE_POLICY",
        allowed: false,
        rawLength: rawString.length,
        sanitizedPreview,
        matchedRuleId: rule.id,
        requestCountInWindow,
        maxRequestsPerWindow,
        explanationEn:
          "Simulated prompt-override / secret-exfiltration policy triggered. Reminder: production AI tools still require strict server-side tool-permission isolation and secret separation.",
        explanationMs:
          "Dasar pintasan prompt / pengekstrakan rahsia simulasi dicetuskan. Peringatan: alatan AI produksi tetap memerlukan pengasingan kebenaran alatan di pelayan dan pemisahan rahsia.",
      };
    }
  }

  for (const rule of SCRIPT_MARKUP_PATTERNS) {
    if (rule.regex.test(trimmed)) {
      return {
        mode: "SIMULATION",
        httpCode: 403,
        verdictLabel: "403 — PATTERN FLAGGED",
        category: "SCRIPT_MARKUP_SIGNATURE",
        allowed: false,
        rawLength: rawString.length,
        sanitizedPreview,
        matchedRuleId: rule.id,
        requestCountInWindow,
        maxRequestsPerWindow,
        explanationEn:
          "Simulated executable markup / script signature flagged and escaped as inert text.",
        explanationMs:
          "Tandatangan skrip / markup boleh laku simulasi ditanda dan di-escape sebagai teks lengai.",
      };
    }
  }

  return {
    mode: "SIMULATION",
    httpCode: 200,
    verdictLabel: "200 — SANITIZED / APPROVED",
    category: "CLEAN_OPERATIONAL_QUERY",
    allowed: true,
    rawLength: rawString.length,
    sanitizedPreview,
    matchedRuleId: "RULE_ALLOWLIST_OPERATIONAL_QUERY",
    requestCountInWindow,
    maxRequestsPerWindow,
    explanationEn:
      "Input passed demonstration length, signature, and policy checks and was normalized into an escaped plain-text query.",
    explanationMs:
      "Input melepasi semakan panjang, tandatangan dan dasar demonstrasi serta dinormalkan kepada pertanyaan teks biasa yang selamat.",
  };
}

export function simulateGuardrailBurst(
  sampleInput = "Check system status for node MY-01",
  burstCount = GUARDRAIL_BURST_SIMULATION_COUNT,
): GuardrailEvaluationResult {
  return evaluateGuardrailInput({
    rawInput: sampleInput,
    requestCountInWindow: burstCount,
    maxRequestsPerWindow: GUARDRAIL_MAX_REQUESTS_PER_WINDOW,
  });
}
