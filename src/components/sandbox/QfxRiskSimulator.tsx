"use client";

import { useState } from "react";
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
  type SandboxSectionCopy,
} from "@/data/sandbox-mock-data";
import { evaluateQfxRiskSimulation } from "@/lib/sandbox-engine";
import type { SupportedLocale } from "@/types/project";
import type {
  QfxOrderAction,
  QfxSimulationInput,
  QfxSymbol,
} from "@/types/sandbox";

export interface QfxRiskSimulatorProps {
  locale: SupportedLocale;
  copy: SandboxSectionCopy["moduleA"];
  simulationBanner: string;
}

export function QfxRiskSimulator({
  locale,
  copy,
  simulationBanner,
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

  const applyPreset = (preset: QfxSimulationInput) => {
    setFormState({ ...preset });
    setBalanceInput(String(preset.balanceUsd));
    setRiskInput(String(preset.riskPercent));
    setEntryInput(String(preset.entryPrice));
    setStopInput(String(preset.stopLoss));
  };

  const handleSymbolChange = (newSymbol: QfxSymbol) => {
    const spec = MOCK_INSTRUMENT_SPECS[newSymbol];
    const nextStop =
      formState.action === "BUY_LIMIT"
        ? spec.defaultBuyStopLoss
        : spec.defaultSellStopLoss;
    applyPreset({
      ...formState,
      symbol: newSymbol,
      entryPrice: spec.defaultEntryPrice,
      stopLoss: nextStop,
    });
  };

  const handleActionChange = (newAction: QfxOrderAction) => {
    const spec = MOCK_INSTRUMENT_SPECS[formState.symbol];
    const nextStop =
      newAction === "BUY_LIMIT"
        ? spec.defaultBuyStopLoss
        : spec.defaultSellStopLoss;
    applyPreset({
      ...formState,
      action: newAction,
      entryPrice: spec.defaultEntryPrice,
      stopLoss: nextStop,
    });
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
  };

  const result = evaluateQfxRiskSimulation(formState);
  const spec = result.instrumentSpec;

  const isValidationPass = result.validationStatus === "PASS";
  const isRiskApproved = result.riskDecision === "APPROVED";

  const gateAccentLine =
    isValidationPass && isRiskApproved
      ? "via-[var(--status-operational)]/55"
      : "via-red-500/60";

  return (
    <Panel className="overflow-hidden border-[var(--border-active)] bg-[var(--bg-surface)] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]">
      <PanelHeader
        title={`${copy.code} — ${copy.title}`}
        meta={
          <TelemetryBadge variant="gold">{copy.simulationBadge}</TelemetryBadge>
        }
      />

      <PanelBody className="relative flex flex-col gap-6 overflow-hidden p-5 sm:p-7">
        {/* Top Specular Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/45 to-transparent"
        />

        {/* Mandatory Simulation Mode Banner */}
        <div
          role="note"
          className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-dim)] px-4 py-3"
        >
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]"
          />
          <div className="flex items-start gap-2.5 pl-1">
            <span
              aria-hidden="true"
              className="relative mt-1 flex h-2 w-2 shrink-0"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-gold)] opacity-55" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-gold)]" />
            </span>
            <p className="font-mono text-xs leading-relaxed text-[var(--accent-gold)]">
              {simulationBanner}
            </p>
          </div>
        </div>

        {/* Module Header */}
        <div className="max-w-3xl space-y-2">
          <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
            {copy.title}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {copy.subtitle}
          </p>
        </div>

        {/* Explicit Mock Instrument / Non-Broker Disclaimer */}
        <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-4 py-3">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-0.5 bg-[var(--border-active)]"
          />
          <div className="flex items-start gap-2.5 pl-1">
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]/80"
            />
            <p className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
              {copy.nonBrokerDisclaimer}
            </p>
          </div>
        </div>

        {/* Execution Gate Pipeline Diagram */}
        <div className="flex flex-col gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
            />
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
              {copy.pipelineFlowHeading}
            </span>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
            />
          </div>

          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {copy.pipelineSteps.map((step, index) => (
              <li key={step} className="flex items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[var(--text-primary)] shadow-sm">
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
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Controls & Explicit Assumptions */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Repeatable Scenario Presets */}
            <div className="flex flex-col gap-3.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
                />
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                  {copy.presetsLabel}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                />
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => applyPreset(QFX_DEFAULT_INPUT)}
                >
                  {copy.presetValidXau}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() =>
                    applyPreset({
                      symbol: "EURUSD",
                      action: "SELL_LIMIT",
                      balanceUsd: 10_000,
                      riskPercent: 1.5,
                      entryPrice: 1.085,
                      stopLoss: 1.087,
                      simulateSchemaFailure: false,
                    })
                  }
                >
                  {copy.presetValidEur}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() =>
                    applyPreset({
                      ...QFX_DEFAULT_INPUT,
                      riskPercent: 3.5,
                      simulateSchemaFailure: false,
                    })
                  }
                >
                  {copy.presetHighRiskReject}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() =>
                    applyPreset({
                      ...QFX_DEFAULT_INPUT,
                      simulateSchemaFailure: true,
                    })
                  }
                >
                  {copy.presetSchemaFail}
                </Button>
              </div>
            </div>

            {/* Interactive Parameter Form */}
            <form
              onSubmit={handleEvaluateSubmit}
              className="flex flex-col gap-4 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5"
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
                />
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                  {copy.controlsHeading}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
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
                    className="w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] transition-colors focus:border-[var(--accent-gold)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]/40"
                  >
                    <option value="XAUUSD">XAUUSD (Mock Gold)</option>
                    <option value="EURUSD">EURUSD (Mock FX)</option>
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
                    className="w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] transition-colors focus:border-[var(--accent-gold)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]/40"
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
                      setFormState((prev) => ({
                        ...prev,
                        balanceUsd: Number(val),
                      }));
                    }}
                    className="tabular-nums w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] transition-colors focus:border-[var(--accent-gold)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]/40"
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
                      setFormState((prev) => ({
                        ...prev,
                        riskPercent: Number(val),
                      }));
                    }}
                    className="tabular-nums w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] transition-colors focus:border-[var(--accent-gold)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]/40"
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
                      setFormState((prev) => ({
                        ...prev,
                        entryPrice: Number(val),
                      }));
                    }}
                    className="tabular-nums w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] transition-colors focus:border-[var(--accent-gold)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]/40"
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
                      setFormState((prev) => ({
                        ...prev,
                        stopLoss: Number(val),
                      }));
                    }}
                    className="tabular-nums w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] transition-colors focus:border-[var(--accent-gold)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]/40"
                  />
                </div>
              </div>

              <label
                htmlFor="qfx-schema-fail-toggle"
                className="flex cursor-pointer items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 px-3.5 py-2.5 transition-colors hover:border-[var(--border-active)]"
              >
                <input
                  id="qfx-schema-fail-toggle"
                  type="checkbox"
                  checked={Boolean(formState.simulateSchemaFailure)}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      simulateSchemaFailure: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-gold)]"
                />
                <span className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                  {copy.schemaFailToggleLabel}
                </span>
              </label>

              <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-3.5">
                <Button type="submit" variant="primary" size="sm">
                  {copy.runButton}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => applyPreset(QFX_DEFAULT_INPUT)}
                >
                  {copy.resetButton}
                </Button>
              </div>
            </form>

            {/* Explicit Formula & Mock Contract Specification Card */}
            <div className="flex flex-col gap-4 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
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
                    {spec.displayName}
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
                    Step {spec.lotStep.toFixed(2)} | Min{" "}
                    {spec.minLot.toFixed(2)} | Max {spec.maxLot.toFixed(2)}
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
          </div>

          {/* Right Column: Output Metrics, Payload JSON, Event Log */}
          <div className="flex flex-col gap-5 lg:col-span-6" aria-live="polite">
            {/* Gate Verdicts & Calculated Metrics */}
            <div className="relative flex flex-col gap-4 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
              {/* Dynamic Verdict Specular Hairline */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${gateAccentLine} to-transparent`}
              />

              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border-hairline)] pb-3.5">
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
                    {copy.validationLabel}: {result.validationStatus}
                  </TelemetryBadge>
                  <TelemetryBadge
                    variant={isRiskApproved ? "operational" : "blocked"}
                  >
                    {copy.riskCheckLabel}: {result.riskDecision}
                  </TelemetryBadge>
                </div>
              </div>

              <dl className="grid gap-3 font-mono text-xs sm:grid-cols-2">
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-3">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.riskAmountLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-base font-semibold text-[var(--text-primary)]">
                    ${result.metrics.riskAmountUsd.toFixed(2)}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-3">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.stopDistanceLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-base font-semibold text-[var(--text-primary)]">
                    {result.metrics.stopDistancePriceUnits.toFixed(
                      spec.priceDecimalPlaces,
                    )}{" "}
                    <span className="text-[11px] font-normal text-[var(--text-secondary)]">
                      ({result.metrics.stopDistanceTicksOrPips} ticks/pips)
                    </span>
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-3">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.rawPositionSizeLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-base font-semibold text-[var(--text-secondary)]">
                    {result.metrics.rawPositionSizeLots.toFixed(4)} lots
                  </dd>
                </div>

                <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/55 bg-[var(--bg-elevated)] px-3.5 py-3 shadow-[0_0_24px_-14px_rgba(212,175,55,0.45)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]"
                  />
                  <div className="pl-1">
                    <dt className="text-[10px] font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                      {copy.steppedPositionSizeLabel}
                    </dt>
                    <dd className="tabular-nums mt-1 text-base font-semibold text-[var(--accent-gold)]">
                      {result.metrics.steppedPositionSizeLots.toFixed(2)} lots
                    </dd>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-3 sm:col-span-2">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.effectiveRiskLabel}
                  </dt>
                  <dd className="tabular-nums text-sm font-semibold text-[var(--text-primary)]">
                    ${result.metrics.effectiveRiskAmountUsd.toFixed(2)} USD
                  </dd>
                </div>
              </dl>
            </div>

            {/* Synthetic Webhook Payload */}
            <div className="flex flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 px-4 py-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"
                  />
                  {copy.payloadHeading}
                </span>
              </div>

              <div className="flex flex-col gap-3 p-4">
                <pre className="overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 p-3.5 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                  <code>{JSON.stringify(result.payload, null, 2)}</code>
                </pre>
                <p className="font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                  {copy.simulatedLatencyNote}
                </p>
              </div>
            </div>

            {/* Sanitized Event Log */}
            <div className="flex flex-col gap-3.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
                />
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                  {copy.eventLogHeading}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                />
              </div>

              <ul className="flex flex-col gap-2.5 font-mono text-xs">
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
                      className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-3.5 py-3"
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
                      <p className="mt-1.5 pl-1.5 font-sans text-xs leading-relaxed text-[var(--text-secondary)]">
                        {locale === "ms" ? entry.detailMs : entry.detailEn}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </PanelBody>

      <PanelFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/65 px-5 py-3.5 sm:px-7">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
          />
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {`MODE: ${result.mode} // CREDENTIAL: ${result.payload.credential}`}
          </span>
        </div>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => applyPreset(QFX_DEFAULT_INPUT)}
        >
          {copy.resetButton}
        </Button>
      </PanelFooter>
    </Panel>
  );
}
