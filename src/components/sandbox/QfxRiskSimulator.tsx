"use client";

import { useEffect, useState } from "react";
import {
  Button,
  Panel,
  PanelBody,
  PanelFooter,
  PanelHeader,
  TelemetryBadge,
} from "@/components/ui";
import {
  MOCK_INSTRUMENT_SPECS,
  QFX_DEFAULT_INPUT,
  QFX_PRESET_INPUTS,
  type SandboxSectionCopy,
} from "@/data/sandbox-mock-data";
import { evaluateQfxRiskSimulation } from "@/lib/sandbox-engine";
import type { SupportedLocale } from "@/types/project";
import type {
  QfxOrderAction,
  QfxSimulationInput,
  QfxSymbol,
} from "@/types/sandbox";
import { SandboxAccordion } from "./SandboxAccordion";
import { SandboxVerdictBanner } from "./SandboxVerdictBanner";

export interface QfxRiskSimulatorProps {
  locale: SupportedLocale;
  copy: SandboxSectionCopy["moduleA"];
  sharedCopy: SandboxSectionCopy;
  simulationBanner?: string;
  onVerdictToneChange?: (tone: "success" | "danger" | "neutral") => void;
}

type QfxPresetKey = "validXau" | "validEur" | "highRiskReject" | "schemaFail";

const FIELD_CLASS =
  "min-h-[44px] w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] transition-colors focus:border-[var(--accent-gold)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]/40";

export function QfxRiskSimulator({
  locale,
  copy,
  sharedCopy,
  onVerdictToneChange,
}: QfxRiskSimulatorProps) {
  const [formState, setFormState] = useState<QfxSimulationInput>(() => ({
    ...QFX_DEFAULT_INPUT,
  }));
  const [balanceInput, setBalanceInput] = useState<string>(
    String(QFX_DEFAULT_INPUT.balanceUsd),
  );
  const [riskInput, setRiskInput] = useState<string>(
    String(QFX_DEFAULT_INPUT.riskPercent),
  );
  const [entryInput, setEntryInput] = useState<string>(
    String(QFX_DEFAULT_INPUT.entryPrice),
  );
  const [stopInput, setStopInput] = useState<string>(
    String(QFX_DEFAULT_INPUT.stopLoss),
  );
  const [activePreset, setActivePreset] = useState<QfxPresetKey | null>(
    "validXau",
  );
  const [runCount, setRunCount] = useState(0);
  const [resetNotice, setResetNotice] = useState(0);
  const [copiedReport, setCopiedReport] = useState(false);

  useEffect(() => {
    if (!resetNotice) return;
    const timer = window.setTimeout(() => setResetNotice(0), 1800);
    return () => window.clearTimeout(timer);
  }, [resetNotice]);

  const applyPreset = (
    preset: QfxSimulationInput,
    presetKey: QfxPresetKey | null,
  ) => {
    setFormState({ ...preset });
    setBalanceInput(String(preset.balanceUsd));
    setRiskInput(String(preset.riskPercent));
    setEntryInput(String(preset.entryPrice));
    setStopInput(String(preset.stopLoss));
    setActivePreset(presetKey);
  };

  const handlePreset = (presetKey: QfxPresetKey) => {
    applyPreset(QFX_PRESET_INPUTS[presetKey], presetKey);
    setRunCount((prev) => prev + 1);
  };

  const handleSymbolChange = (newSymbol: QfxSymbol) => {
    const spec = MOCK_INSTRUMENT_SPECS[newSymbol];
    const nextStop =
      formState.action === "BUY_LIMIT"
        ? spec.defaultBuyStopLoss
        : spec.defaultSellStopLoss;
    applyPreset(
      {
        ...formState,
        symbol: newSymbol,
        entryPrice: spec.defaultEntryPrice,
        stopLoss: nextStop,
      },
      null,
    );
  };

  const handleActionChange = (newAction: QfxOrderAction) => {
    const spec = MOCK_INSTRUMENT_SPECS[formState.symbol];
    const nextStop =
      newAction === "BUY_LIMIT"
        ? spec.defaultBuyStopLoss
        : spec.defaultSellStopLoss;
    applyPreset(
      {
        ...formState,
        action: newAction,
        entryPrice: spec.defaultEntryPrice,
        stopLoss: nextStop,
      },
      null,
    );
  };

  const handleEvaluateSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFormState((prev) => ({
      ...prev,
      balanceUsd: Number(balanceInput),
      riskPercent: Number(riskInput),
      entryPrice: Number(entryInput),
      stopLoss: Number(stopInput),
    }));
    setActivePreset(null);
    setRunCount((prev) => prev + 1);
  };

  const handleReset = () => {
    applyPreset(QFX_DEFAULT_INPUT, "validXau");
    setRunCount((prev) => prev + 1);
    setResetNotice((prev) => prev + 1);
  };

  const result = evaluateQfxRiskSimulation(formState);
  const spec = result.instrumentSpec;

  const isValidationPass = result.validationStatus === "PASS";
  const isRiskApproved = result.riskDecision === "APPROVED";
  const isAccepted = isValidationPass && isRiskApproved;

  useEffect(() => {
    onVerdictToneChange?.(isAccepted ? "success" : "danger");
  }, [isAccepted, onVerdictToneChange]);

  const riskCap = result.metrics.maxAllowedRiskPercent;
  const riskQuotaPct = Math.round(
    Math.min(
      1,
      Math.max(0, riskCap > 0 ? result.metrics.riskPercent / riskCap : 0),
    ) * 100,
  );
  const riskWithinCap =
    result.metrics.riskPercent > 0 && result.metrics.riskPercent <= riskCap;

  const handleCopyReport = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      }
    } catch {
      // Clipboard access is optional; feedback still confirms the local report.
    }
    setCopiedReport(true);
    window.setTimeout(() => setCopiedReport(false), 2400);
  };

  const validationLabel = isValidationPass
    ? sharedCopy.statusPass
    : sharedCopy.statusFail;
  const riskDecisionLabel = isRiskApproved
    ? sharedCopy.statusApproved
    : sharedCopy.statusRejected;

  const displayName =
    formState.symbol === "XAUUSD"
      ? copy.specDisplayNameXau
      : copy.specDisplayNameEur;

  const presetButtons: Array<{
    key: QfxPresetKey;
    label: string;
  }> = [
    { key: "validXau", label: copy.presetValidXau },
    { key: "validEur", label: copy.presetValidEur },
    { key: "highRiskReject", label: copy.presetHighRiskReject },
    { key: "schemaFail", label: copy.presetSchemaFail },
  ];

  return (
    <Panel className="glass-3d overflow-hidden rounded-2xl border-[var(--border-active)] bg-[var(--bg-surface)]/75 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]">
      <PanelHeader
        title={`${copy.code} — ${copy.title}`}
        meta={
          <TelemetryBadge variant="gold">{copy.simulationBadge}</TelemetryBadge>
        }
      />

      <PanelBody className="relative flex flex-col gap-5 overflow-hidden p-4 sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/45 to-transparent"
        />

        <div className="max-w-3xl space-y-1.5">
          <h3 className="text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
            {copy.title}
          </h3>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            {copy.subtitle}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3.5 py-2.5">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/75"
          />
          <p className="pl-1.5 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
            {copy.nonBrokerDisclaimer}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Presets + Inputs */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            {/* Quick Preset Chips */}
            <div className="flex flex-col gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
                />
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                  {copy.presetsLabel}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {presetButtons.map((preset) => {
                  const isSelected = activePreset === preset.key;
                  return (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={() => handlePreset(preset.key)}
                      aria-pressed={isSelected}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[11px] font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                        isSelected
                          ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#070b14] shadow-[0_0_18px_-8px_rgba(229,185,76,0.65)]"
                          : "border-[var(--border-active)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]/60 hover:text-[var(--accent-gold)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          isSelected
                            ? "bg-[#070b14]"
                            : "bg-[var(--accent-gold)]/70"
                        }`}
                      />
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Parameter Form */}
            <form
              onSubmit={handleEvaluateSubmit}
              className="flex flex-col gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-3 sm:gap-4 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
                />
                <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase sm:text-[11px]">
                  {copy.controlsHeading}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="qfx-symbol"
                    className="font-mono text-[11px] font-medium tracking-wide text-[var(--text-secondary)]"
                  >
                    {copy.instrumentLabel}
                  </label>
                  <select
                    id="qfx-symbol"
                    value={formState.symbol}
                    onChange={(e) =>
                      handleSymbolChange(e.target.value as QfxSymbol)
                    }
                    className={FIELD_CLASS}
                  >
                    <option value="XAUUSD">{copy.instrumentXauOption}</option>
                    <option value="EURUSD">{copy.instrumentEurOption}</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="qfx-action"
                    className="font-mono text-[11px] font-medium tracking-wide text-[var(--text-secondary)]"
                  >
                    {copy.actionLabel}
                  </label>
                  <select
                    id="qfx-action"
                    value={formState.action}
                    onChange={(e) =>
                      handleActionChange(e.target.value as QfxOrderAction)
                    }
                    className={FIELD_CLASS}
                  >
                    <option value="BUY_LIMIT">BUY_LIMIT</option>
                    <option value="SELL_LIMIT">SELL_LIMIT</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="qfx-balance"
                    className="font-mono text-[11px] font-medium tracking-wide text-[var(--text-secondary)]"
                  >
                    {copy.balanceLabel}
                  </label>
                  <input
                    id="qfx-balance"
                    type="number"
                    step="100"
                    min="100"
                    max="1000000"
                    value={balanceInput}
                    onChange={(e) => {
                      const val = e.target.value;
                      setBalanceInput(val);
                      setActivePreset(null);
                      setFormState((prev) => ({
                        ...prev,
                        balanceUsd: Number(val),
                      }));
                    }}
                    className={`tabular-nums ${FIELD_CLASS}`}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="qfx-risk-percent"
                    className="font-mono text-[11px] font-medium tracking-wide text-[var(--text-secondary)]"
                  >
                    {copy.riskPercentLabel}
                  </label>
                  <input
                    id="qfx-risk-percent"
                    type="number"
                    step="0.1"
                    min="0.1"
                    max="10"
                    value={riskInput}
                    onChange={(e) => {
                      const val = e.target.value;
                      setRiskInput(val);
                      setActivePreset(null);
                      setFormState((prev) => ({
                        ...prev,
                        riskPercent: Number(val),
                      }));
                    }}
                    className={`tabular-nums ${FIELD_CLASS}`}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="qfx-entry-price"
                    className="font-mono text-[11px] font-medium tracking-wide text-[var(--text-secondary)]"
                  >
                    {copy.entryPriceLabel}
                  </label>
                  <input
                    id="qfx-entry-price"
                    type="number"
                    step={spec.tickOrPipSize}
                    value={entryInput}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEntryInput(val);
                      setActivePreset(null);
                      setFormState((prev) => ({
                        ...prev,
                        entryPrice: Number(val),
                      }));
                    }}
                    className={`tabular-nums ${FIELD_CLASS}`}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="qfx-stop-loss"
                    className="font-mono text-[11px] font-medium tracking-wide text-[var(--text-secondary)]"
                  >
                    {copy.stopLossLabel}
                  </label>
                  <input
                    id="qfx-stop-loss"
                    type="number"
                    step={spec.tickOrPipSize}
                    value={stopInput}
                    onChange={(e) => {
                      const val = e.target.value;
                      setStopInput(val);
                      setActivePreset(null);
                      setFormState((prev) => ({
                        ...prev,
                        stopLoss: Number(val),
                      }));
                    }}
                    className={`tabular-nums ${FIELD_CLASS}`}
                  />
                </div>
              </div>

              <label
                htmlFor="qfx-schema-fail-toggle"
                className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 px-3.5 py-2.5 transition-colors hover:border-[var(--border-active)]"
              >
                <input
                  id="qfx-schema-fail-toggle"
                  type="checkbox"
                  checked={Boolean(formState.simulateSchemaFailure)}
                  onChange={(e) => {
                    setActivePreset(null);
                    setFormState((prev) => ({
                      ...prev,
                      simulateSchemaFailure: e.target.checked,
                    }));
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-gold)]"
                />
                <span className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                  {copy.schemaFailToggleLabel}
                </span>
              </label>

              <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-3.5">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="min-h-[44px] px-5 font-semibold"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                  >
                    <path d="M4 2.5v11l9-5.5-9-5.5Z" />
                  </svg>
                  {copy.runButton}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  className="min-h-[44px] px-4"
                  onClick={handleReset}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4.5 8A6 6 0 1 1 5 13.5M4.5 8V4.5M4.5 8H8" />
                  </svg>
                  {copy.resetButton}
                </Button>
              </div>

              <div aria-live="polite" className="min-h-5">
                {resetNotice > 0 ? (
                  <p
                    key={resetNotice}
                    className="sandbox-reset-flash inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/40 bg-[var(--accent-gold-dim)] px-3 py-1.5 font-mono text-[11px] text-[var(--accent-gold)]"
                  >
                    {sharedCopy.resetFeedback}
                  </p>
                ) : null}
              </div>
            </form>
          </div>

          {/* Right: Verdict + Metrics */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-gold)]"
                />
                {copy.outputHeading}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <TelemetryBadge
                  variant={isValidationPass ? "operational" : "blocked"}
                >
                  {copy.validationLabel}: {validationLabel}
                </TelemetryBadge>
                <TelemetryBadge
                  variant={isRiskApproved ? "operational" : "blocked"}
                >
                  {copy.riskCheckLabel}: {riskDecisionLabel}
                </TelemetryBadge>
                <button
                  type="button"
                  onClick={handleCopyReport}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--accent-gold)]/55 hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  {copiedReport
                    ? locale === "ms"
                      ? "✓ Disalin"
                      : "✓ Copied"
                    : locale === "ms"
                      ? "Salin JSON"
                      : "Copy JSON"}
                </button>
              </div>
            </div>

            <div
              className={`glass-3d flex items-center gap-3 rounded-xl border p-3 sm:gap-4 sm:p-4 ${
                riskWithinCap
                  ? "border-[var(--status-operational)]/35"
                  : "border-[var(--status-blocked)]/35"
              }`}
            >
              <svg
                viewBox="0 0 80 80"
                aria-hidden="true"
                className="h-14 w-14 shrink-0 -rotate-90 sm:h-20 sm:w-20"
                fill="none"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  pathLength={100}
                  className="gauge-track"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  pathLength={100}
                  className={`gauge-fill ${
                    riskWithinCap ? "gauge-fill-safe" : "gauge-fill-danger"
                  }`}
                  strokeDasharray={`${riskQuotaPct} 100`}
                />
              </svg>
              <div className="min-w-0">
                <p className="font-mono text-[9px] tracking-[0.14em] text-[var(--text-muted)] uppercase sm:text-[10px]">
                  {copy.riskPercentLabel}
                </p>
                <p className="tabular-nums mt-0.5 font-display text-lg font-semibold text-[var(--text-primary)] sm:mt-1 sm:text-xl">
                  {result.metrics.riskPercent.toFixed(2)}%
                  <span className="ml-1 text-[11px] font-normal text-[var(--text-secondary)] sm:text-xs">
                    / ≤ {riskCap.toFixed(2)}%
                  </span>
                </p>
                <p className="mt-0.5 font-mono text-[9px] leading-relaxed text-[var(--text-muted)] sm:mt-1 sm:text-[10px]">
                  {copy.specRiskCapLabel}
                </p>
              </div>
            </div>

            <SandboxVerdictBanner
              key={runCount}
              tone={isAccepted ? "success" : "danger"}
              label={sharedCopy.verdictLabel}
              verdict={
                isAccepted
                  ? sharedCopy.verdictAccepted
                  : sharedCopy.verdictRejected
              }
              headline={
                isAccepted
                  ? copy.verdictHeadlineAccepted
                  : copy.verdictHeadlineRejected
              }
            >
              <dl className="grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-3.5 py-3">
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.riskAmountLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-lg font-semibold text-[var(--text-primary)]">
                    ${result.metrics.riskAmountUsd.toFixed(2)}
                  </dd>
                </div>

                <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/55 bg-[var(--bg-elevated)] px-3.5 py-3 shadow-[0_0_24px_-14px_rgba(229,185,76,0.45)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]"
                  />
                  <div className="pl-1">
                    <dt className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                      {copy.steppedPositionSizeLabel}
                    </dt>
                    <dd className="tabular-nums mt-1 text-lg font-semibold text-[var(--accent-gold)]">
                      {result.metrics.steppedPositionSizeLots.toFixed(2)}{" "}
                      {sharedCopy.unitLots}
                    </dd>
                  </div>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-3.5 py-3">
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.stopDistanceLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {result.metrics.stopDistancePriceUnits.toFixed(
                      spec.priceDecimalPlaces,
                    )}{" "}
                    <span className="text-[11px] font-normal text-[var(--text-secondary)]">
                      ({result.metrics.stopDistanceTicksOrPips}{" "}
                      {sharedCopy.unitTicksPips})
                    </span>
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-3.5 py-3">
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.effectiveRiskLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    ${result.metrics.effectiveRiskAmountUsd.toFixed(2)}{" "}
                    {sharedCopy.unitUsd}
                  </dd>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-3.5 py-2.5 sm:col-span-2">
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.reasonCodeLabel}
                  </dt>
                  <dd className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                    {result.reasonCode}
                  </dd>
                </div>
              </dl>
            </SandboxVerdictBanner>
          </div>
        </div>

        {/* Collapsible Formula & Technical Log */}
        <SandboxAccordion title={sharedCopy.accordionShowLabel}>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
                />
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                  {copy.assumptionsHeading}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                />
              </div>

              <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-4 py-3 font-mono text-xs">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/75"
                />
                <div className="flex flex-col gap-2.5 pl-1.5">
                  <div>
                    <div className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                      {copy.formulaRiskTitle}
                    </div>
                    <div className="mt-0.5 text-[var(--text-primary)]">
                      {copy.formulaRiskExpression}
                    </div>
                  </div>
                  <div className="border-t border-[var(--border-hairline)] pt-2">
                    <div className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                      {copy.formulaLotTitle}
                    </div>
                    <div className="mt-0.5 text-[var(--accent-gold)]">
                      {copy.formulaLotExpression}
                    </div>
                  </div>
                </div>
              </div>

              <dl className="grid gap-2.5 font-mono text-xs sm:grid-cols-2">
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-3 py-2.5">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.specSymbolLabel}
                  </dt>
                  <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                    {displayName}
                  </dd>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-3 py-2.5">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.specContractLabel}
                  </dt>
                  <dd className="mt-1 text-[var(--text-primary)]">
                    {spec.contractSizeLabel[locale]}
                  </dd>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-3 py-2.5">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.specTickPipLabel}
                  </dt>
                  <dd className="mt-1 text-[var(--text-primary)]">
                    {spec.tickOrPipLabel[locale]}
                  </dd>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-3 py-2.5">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.specValuePerUnitLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-[var(--text-primary)]">
                    ${spec.valuePerPriceUnitPerLotUsd.toLocaleString("en-US")} /
                    lot
                  </dd>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-3 py-2.5">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.specLotStepLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-[var(--text-primary)]">
                    {locale === "ms" ? "Langkah" : "Step"}{" "}
                    {spec.lotStep.toFixed(2)} | Min {spec.minLot.toFixed(2)} |{" "}
                    {locale === "ms" ? "Maks" : "Max"} {spec.maxLot.toFixed(2)}
                  </dd>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/30 bg-[var(--bg-surface)]/85 px-3 py-2.5">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.specRiskCapLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 font-semibold text-[var(--accent-gold)]">
                    ≤ {result.metrics.maxAllowedRiskPercent.toFixed(2)}%
                  </dd>
                </div>
              </dl>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
                  />
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                    {copy.payloadHeading}
                  </span>
                </div>
                <pre className="overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 p-3.5 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
                  <code>{JSON.stringify(result.payload, null, 2)}</code>
                </pre>
                <p className="font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                  {copy.simulatedLatencyNote}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-gold)]"
                    />
                    {copy.pipelineFlowHeading}
                  </span>
                </div>
                <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  {copy.pipelineSteps.map((step, index) => (
                    <li key={step} className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-[var(--text-primary)]">
                        <span className="text-[10px] font-semibold text-[var(--accent-gold)]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{step}</span>
                      </span>
                      {index < copy.pipelineSteps.length - 1 ? (
                        <span
                          aria-hidden="true"
                          className="font-semibold text-[var(--accent-gold)]/80"
                        >
                          →
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ol>

                <div className="mt-2 flex flex-col gap-2.5">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                    {copy.eventLogHeading}
                  </span>
                  <ul className="flex flex-col gap-2 font-mono text-[11px]">
                    {result.eventLog.map((entry, idx) => {
                      const statusBar =
                        entry.status === "PASS"
                          ? "bg-[var(--status-operational)]/80"
                          : entry.status === "FAIL"
                            ? "bg-red-500/80"
                            : "bg-[var(--border-active)]";

                      return (
                        <li
                          key={`${entry.step}-${idx}`}
                          className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-3 py-2.5"
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute inset-y-0 left-0 w-0.5 ${statusBar}`}
                          />
                          <div className="flex flex-wrap items-center justify-between gap-2 pl-1.5">
                            <span className="font-semibold text-[var(--text-primary)]">
                              <span className="text-[var(--accent-gold)]">
                                [{entry.step}]
                              </span>{" "}
                              {entry.code}
                            </span>
                            <TelemetryBadge
                              variant={
                                entry.status === "PASS"
                                  ? "operational"
                                  : entry.status === "FAIL"
                                    ? "blocked"
                                    : "neutral"
                              }
                            >
                              {entry.status}
                            </TelemetryBadge>
                          </div>
                          <p className="mt-1.5 pl-1.5 font-sans text-[11px] leading-relaxed text-[var(--text-secondary)]">
                            {locale === "ms" ? entry.detailMs : entry.detailEn}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </SandboxAccordion>
      </PanelBody>

      <PanelFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/65 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
          />
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {copy.footerNote}
          </span>
        </div>
      </PanelFooter>
    </Panel>
  );
}
