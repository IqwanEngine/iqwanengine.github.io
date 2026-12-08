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
  GUARDRAIL_BURST_SIMULATION_COUNT,
  GUARDRAIL_MAX_INPUT_LENGTH,
  GUARDRAIL_MAX_REQUESTS_PER_WINDOW,
  GUARDRAIL_PRESET_CASES,
  type SandboxSectionCopy,
} from "@/data/sandbox-mock-data";
import {
  evaluateGuardrailInput,
  simulateGuardrailBurst,
} from "@/lib/sandbox-engine";
import type { SupportedLocale } from "@/types/project";
import type {
  GuardrailEvaluationResult,
  GuardrailPresetCase,
  GuardrailTestCaseId,
} from "@/types/sandbox";

export interface GuardrailSimulatorProps {
  locale: SupportedLocale;
  copy: SandboxSectionCopy["moduleC"];
  simulationBanner: string;
}

const DEFAULT_PRESET = GUARDRAIL_PRESET_CASES[0]!;

export function GuardrailSimulator({
  locale,
  copy,
  simulationBanner,
}: GuardrailSimulatorProps) {
  const [activeCaseId, setActiveCaseId] =
    useState<GuardrailTestCaseId>("valid-query");
  const [inputText, setInputText] = useState<string>(
    DEFAULT_PRESET.sampleInput,
  );
  const [requestCounter, setRequestCounter] = useState<number>(1);
  const [result, setResult] = useState<GuardrailEvaluationResult>(() =>
    evaluateGuardrailInput({
      rawInput: DEFAULT_PRESET.sampleInput,
      requestCountInWindow: 1,
      maxRequestsPerWindow: GUARDRAIL_MAX_REQUESTS_PER_WINDOW,
    }),
  );

  const handleReset = () => {
    setActiveCaseId("valid-query");
    setInputText(DEFAULT_PRESET.sampleInput);
    setRequestCounter(1);
    setResult(
      evaluateGuardrailInput({
        rawInput: DEFAULT_PRESET.sampleInput,
        requestCountInWindow: 1,
        maxRequestsPerWindow: GUARDRAIL_MAX_REQUESTS_PER_WINDOW,
      }),
    );
  };

  const handleSelectPreset = (preset: GuardrailPresetCase) => {
    setActiveCaseId(preset.id);
    setInputText(preset.sampleInput);

    if (preset.simulateBurstCount) {
      setRequestCounter(preset.simulateBurstCount);
      setResult(
        simulateGuardrailBurst(preset.sampleInput, preset.simulateBurstCount),
      );
      return;
    }

    setRequestCounter(1);
    setResult(
      evaluateGuardrailInput({
        rawInput: preset.sampleInput,
        requestCountInWindow: 1,
        maxRequestsPerWindow: GUARDRAIL_MAX_REQUESTS_PER_WINDOW,
      }),
    );
  };

  const handleCustomEvaluate = (event: React.FormEvent) => {
    event.preventDefault();
    const nextCount =
      requestCounter >= GUARDRAIL_MAX_REQUESTS_PER_WINDOW
        ? 1
        : requestCounter + 1;
    setActiveCaseId("custom-input");
    setRequestCounter(nextCount);
    setResult(
      evaluateGuardrailInput({
        rawInput: inputText,
        requestCountInWindow: nextCount,
        maxRequestsPerWindow: GUARDRAIL_MAX_REQUESTS_PER_WINDOW,
      }),
    );
  };

  const handleTriggerBurst = () => {
    setActiveCaseId("burst-rate-limit");
    setRequestCounter(GUARDRAIL_BURST_SIMULATION_COUNT);
    setResult(
      simulateGuardrailBurst(
        inputText || DEFAULT_PRESET.sampleInput,
        GUARDRAIL_BURST_SIMULATION_COUNT,
      ),
    );
  };

  const badgeVariant =
    result.httpCode === 200
      ? "operational"
      : result.httpCode === 429
        ? "warning"
        : "blocked";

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

        {/* Explicit UX Demo Only / Not-a-WAF Disclaimer */}
        <div className="rounded-[var(--radius-sm)] border border-[var(--status-warning)]/45 bg-[var(--status-warning-dim)] px-3.5 py-2.5 font-mono text-xs leading-relaxed text-[var(--status-warning)]">
          {copy.uxDemoDisclaimer}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Preset Test Cases & Custom Input */}
          <div className="space-y-5 lg:col-span-6">
            <div className="space-y-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
              <div className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                {copy.presetsHeading}
              </div>

              <div className="grid gap-2.5">
                {GUARDRAIL_PRESET_CASES.map((preset) => {
                  const isSelected = activeCaseId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      aria-pressed={isSelected}
                      className={`w-full cursor-pointer rounded-[var(--radius-sm)] border p-3 text-left font-mono text-xs transition-colors ${
                        isSelected
                          ? "border-[var(--accent-gold)] bg-[var(--bg-elevated)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-active)]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[var(--text-primary)]">
                          {locale === "ms" ? preset.labelMs : preset.labelEn}
                        </span>
                        <span className="text-[11px] text-[var(--accent-gold)]">
                          {preset.expectedOutputLabel}
                        </span>
                      </div>
                      <div className="mt-1.5 truncate text-[11px] text-[var(--text-secondary)]">
                        <code>{preset.sampleInput}</code>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Input Form */}
            <form
              onSubmit={handleCustomEvaluate}
              className="space-y-3.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4"
            >
              <div>
                <label
                  htmlFor="guardrail-custom-input"
                  className="mb-1.5 block font-mono text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {copy.customInputLabel}
                </label>
                <input
                  id="guardrail-custom-input"
                  type="text"
                  maxLength={GUARDRAIL_MAX_INPUT_LENGTH + 40}
                  value={inputText}
                  placeholder={copy.customInputPlaceholder}
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
                />
                <p className="mt-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                  {copy.customInputHelp}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Button type="submit" variant="primary" size="sm">
                  {copy.evaluateButton}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleTriggerBurst}
                >
                  {copy.burstButton}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleReset}
                >
                  {copy.resetButton}
                </Button>
              </div>
            </form>
          </div>

          {/* Right Column: Verdict Output & Mandatory Production Security Boundaries */}
          <div className="space-y-5 lg:col-span-6">
            <div
              aria-live="polite"
              className="space-y-4 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                  {copy.outputHeading}
                </span>
                <TelemetryBadge variant={badgeVariant}>
                  {result.verdictLabel}
                </TelemetryBadge>
              </div>

              <dl className="grid gap-2.5 font-mono text-xs sm:grid-cols-2">
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.httpStatusLabel}
                  </dt>
                  <dd className="tabular-nums mt-0.5 font-semibold text-[var(--text-primary)]">
                    HTTP {result.httpCode}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.ruleCategoryLabel}
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[var(--text-primary)]">
                    {result.category}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.matchedRuleLabel}
                  </dt>
                  <dd className="mt-0.5 text-[var(--accent-gold)]">
                    {result.matchedRuleId}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.windowCounterLabel}
                  </dt>
                  <dd className="tabular-nums mt-0.5 text-[var(--text-primary)]">
                    {result.requestCountInWindow} /{" "}
                    {result.maxRequestsPerWindow} reqs
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 sm:col-span-2">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.sanitizedPreviewLabel}
                  </dt>
                  <dd className="mt-1 break-all font-mono text-xs text-[var(--text-primary)]">
                    <code>{result.sanitizedPreview}</code>
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 sm:col-span-2">
                  <dt className="text-[11px] text-[var(--text-muted)]">
                    {copy.explanationLabel}
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                    {locale === "ms"
                      ? result.explanationMs
                      : result.explanationEn}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Mandatory Production Security Limitations Notice (V4 Section 7.5) */}
            <div className="space-y-3 rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-obsidian)] p-4">
              <div className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                {copy.boundariesHeading}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {copy.boundariesLead}
              </p>
              <ul className="list-inside list-disc space-y-1.5 font-mono text-xs text-[var(--text-primary)]">
                {copy.boundariesBullets.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="border-t border-[var(--border-hairline)] pt-2.5 font-mono text-[11px] text-[var(--text-muted)]">
                {copy.boundariesClosing}
              </p>
            </div>
          </div>
        </div>
      </PanelBody>

      <PanelFooter className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-[var(--text-muted)]">
          {`MODE: ${result.mode} // UX DEMONSTRATION ONLY (NON-WAF)`}
        </span>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={handleReset}
        >
          {copy.resetButton}
        </Button>
      </PanelFooter>
    </Panel>
  );
}
