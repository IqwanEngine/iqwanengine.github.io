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

  return (
    <Panel className="border-[var(--border-active)] bg-[var(--bg-surface)]">
      <PanelHeader
        title={`${copy.code} — ${copy.title}`}
        meta={
          <TelemetryBadge variant="gold">{copy.simulationBadge}</TelemetryBadge>
        }
      />

      <PanelBody className="space-y-6">
        {/* Mandatory Simulation Mode Banner */}
        <div
          role="note"
          className="rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/45 bg-[var(--accent-gold-dim)] px-3.5 py-2.5 font-mono text-xs text-[var(--accent-gold)]"
        >
          {simulationBanner}
        </div>

        <div className="space-y-1.5">
          <h3 className="text-lg font-semibold text-[var(--text-primary)]">
            {copy.title}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {copy.subtitle}
          </p>
        </div>

        {/* Explicit Mock Instrument / Non-Broker Disclaimer */}
        <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
          {copy.nonBrokerDisclaimer}
        </div>

        {/* Execution Gate Pipeline Diagram */}
        <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-3.5">
          <div className="mb-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
            {copy.pipelineFlowHeading}
          </div>
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {copy.pipelineSteps.map((step, index) => (
              <li key={step} className="flex items-center gap-2">
                <span className="rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[var(--text-primary)]">
                  {step}
                </span>
                {index < copy.pipelineSteps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="text-[var(--accent-gold)]"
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
          <div className="space-y-5 lg:col-span-6">
            {/* Repeatable Scenario Presets */}
            <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
              <div className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                {copy.presetsLabel}
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => applyPreset(QFX_DEFAULT_INPUT)}
                >
                  {copy.presetValidXau}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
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
              className="space-y-4 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4"
            >
              <div className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                {copy.controlsHeading}
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="qfx-symbol"
                    className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {copy.instrumentLabel}
                  </label>
                  <select
                    id="qfx-symbol"
                    value={formState.symbol}
                    onChange={(e) =>
                      handleSymbolChange(e.target.value as QfxSymbol)
                    }
                    className="w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
                  >
                    <option value="XAUUSD">XAUUSD (Mock Gold)</option>
                    <option value="EURUSD">EURUSD (Mock FX)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="qfx-action"
                    className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {copy.actionLabel}
                  </label>
                  <select
                    id="qfx-action"
                    value={formState.action}
                    onChange={(e) =>
                      handleActionChange(e.target.value as QfxOrderAction)
                    }
                    className="w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
                  >
                    <option value="BUY_LIMIT">BUY_LIMIT</option>
                    <option value="SELL_LIMIT">SELL_LIMIT</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="qfx-balance"
                    className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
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
                    className="tabular-nums w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="qfx-risk-percent"
                    className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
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
                    className="tabular-nums w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="qfx-entry-price"
                    className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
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
                    className="tabular-nums w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="qfx-stop-loss"
                    className="mb-1.5 block font-mono text-xs text-[var(--text-secondary)]"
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
                    className="tabular-nums w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
                  />
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-1">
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
                  className="mt-0.5 h-4 w-4 accent-[var(--accent-gold)]"
                />
                <label
                  htmlFor="qfx-schema-fail-toggle"
                  className="font-mono text-xs text-[var(--text-secondary)]"
                >
                  {copy.schemaFailToggleLabel}
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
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
            <div className="space-y-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
              <div className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                {copy.assumptionsHeading}
              </div>

              <div className="space-y-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 font-mono text-xs">
                <div className="text-[var(--text-muted)]">
                  {copy.formulaRiskTitle}
                </div>
                <div className="text-[var(--text-primary)]">
                  {copy.formulaRiskExpression}
                </div>
                <div className="pt-1 text-[var(--text-muted)]">
                  {copy.formulaLotTitle}
                </div>
                <div className="text-[var(--text-primary)]">
                  {copy.formulaLotExpression}
                </div>
              </div>

              <dl className="grid gap-2 font-mono text-xs sm:grid-cols-2">
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.specSymbolLabel}
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[var(--text-primary)]">
                    {spec.displayName}
                  </dd>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.specContractLabel}
                  </dt>
                  <dd className="mt-0.5 text-[var(--text-primary)]">
                    {spec.contractSizeLabel[locale]}
                  </dd>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.specTickPipLabel}
                  </dt>
                  <dd className="mt-0.5 text-[var(--text-primary)]">
                    {spec.tickOrPipLabel[locale]}
                  </dd>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.specValuePerUnitLabel}
                  </dt>
                  <dd className="tabular-nums mt-0.5 text-[var(--text-primary)]">
                    ${spec.valuePerPriceUnitPerLotUsd.toLocaleString("en-US")} /
                    lot
                  </dd>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.specLotStepLabel}
                  </dt>
                  <dd className="tabular-nums mt-0.5 text-[var(--text-primary)]">
                    Step {spec.lotStep.toFixed(2)} | Min{" "}
                    {spec.minLot.toFixed(2)} | Max {spec.maxLot.toFixed(2)}
                  </dd>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.specRiskCapLabel}
                  </dt>
                  <dd className="tabular-nums mt-0.5 text-[var(--accent-gold)]">
                    ≤ {result.metrics.maxAllowedRiskPercent.toFixed(2)}%
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Output Metrics, Payload JSON, Event Log */}
          <div className="space-y-5 lg:col-span-6" aria-live="polite">
            {/* Gate Verdicts & Calculated Metrics */}
            <div className="space-y-4 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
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
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.riskAmountLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-base font-semibold text-[var(--text-primary)]">
                    ${result.metrics.riskAmountUsd.toFixed(2)}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.stopDistanceLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-base font-semibold text-[var(--text-primary)]">
                    {result.metrics.stopDistancePriceUnits.toFixed(
                      spec.priceDecimalPlaces,
                    )}{" "}
                    <span className="text-xs font-normal text-[var(--text-secondary)]">
                      ({result.metrics.stopDistanceTicksOrPips} ticks/pips)
                    </span>
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.rawPositionSizeLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-base font-semibold text-[var(--text-secondary)]">
                    {result.metrics.rawPositionSizeLots.toFixed(4)} lots
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-elevated)] p-3">
                  <dt className="text-[11px] text-[var(--accent-gold)]">
                    {copy.steppedPositionSizeLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-base font-semibold text-[var(--accent-gold)]">
                    {result.metrics.steppedPositionSizeLots.toFixed(2)} lots
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 sm:col-span-2">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.effectiveRiskLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    ${result.metrics.effectiveRiskAmountUsd.toFixed(2)} USD
                  </dd>
                </div>
              </dl>
            </div>

            {/* Synthetic Webhook Payload */}
            <div className="space-y-2.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
              <div className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                {copy.payloadHeading}
              </div>
              <pre className="overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                <code>{JSON.stringify(result.payload, null, 2)}</code>
              </pre>
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                {copy.simulatedLatencyNote}
              </p>
            </div>

            {/* Sanitized Event Log */}
            <div className="space-y-2.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
              <div className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                {copy.eventLogHeading}
              </div>
              <ul className="space-y-2 font-mono text-xs">
                {result.eventLog.map((entry, idx) => (
                  <li
                    key={`${entry.step}-${idx}`}
                    className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[var(--text-primary)]">
                        [{entry.step}] {entry.code}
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
                    <p className="mt-1.5 leading-relaxed text-[var(--text-secondary)]">
                      {locale === "ms" ? entry.detailMs : entry.detailEn}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </PanelBody>

      <PanelFooter className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-[var(--text-muted)]">
          {`MODE: ${result.mode} // CREDENTIAL: ${result.payload.credential}`}
        </span>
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
