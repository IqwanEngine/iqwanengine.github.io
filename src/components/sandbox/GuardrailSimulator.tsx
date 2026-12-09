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

  const verdictAccentLine =
    badgeVariant === "operational"
      ? "via-[var(--status-operational)]/55"
      : badgeVariant === "warning"
        ? "via-[var(--status-warning)]/60"
        : "via-red-500/60";

  const verdictHttpColor =
    badgeVariant === "operational"
      ? "text-[var(--status-operational)]"
      : badgeVariant === "warning"
        ? "text-[var(--status-warning)]"
        : "text-red-400";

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

        {/* Explicit UX Demo Only / Not-a-WAF Disclaimer */}
        <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--status-warning)]/35 bg-[var(--status-warning-dim)] px-4 py-3">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-0.5 bg-[var(--status-warning)]"
          />
          <div className="flex items-start gap-2.5 pl-1">
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-warning)]"
            />
            <p className="font-mono text-xs leading-relaxed text-[var(--status-warning)]">
              {copy.uxDemoDisclaimer}
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Preset Test Cases & Custom Input */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Presets Container */}
            <div className="flex flex-col gap-3.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
                />
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                  {copy.presetsHeading}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                />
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
                      className={`group relative w-full cursor-pointer overflow-hidden rounded-[var(--radius-sm)] border p-3.5 text-left font-mono text-xs transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                        isSelected
                          ? "border-[var(--accent-gold)]/70 bg-[var(--bg-elevated)] shadow-[0_10px_26px_-16px_rgba(212,175,55,0.35)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 hover:border-[var(--border-active)] hover:bg-[var(--bg-surface)]"
                      }`}
                    >
                      {/* Active Left Indicator Bar */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-0 left-0 w-0.5 transition-colors duration-150 ${
                          isSelected
                            ? "bg-[var(--accent-gold)]"
                            : "bg-transparent group-hover:bg-[var(--border-active)]"
                        }`}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 pl-1">
                        <span className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                              isSelected
                                ? "bg-[var(--accent-gold)]"
                                : "bg-[var(--border-active)] group-hover:bg-[var(--text-muted)]"
                            }`}
                          />
                          {locale === "ms" ? preset.labelMs : preset.labelEn}
                        </span>
                        <span
                          className={`rounded-[var(--radius-sm)] border px-2 py-0.5 text-[10px] tracking-wider ${
                            isSelected
                              ? "border-[var(--accent-gold)]/45 bg-[var(--accent-gold)]/12 text-[var(--accent-gold)]"
                              : "border-[var(--border-hairline)] bg-[var(--bg-obsidian)] text-[var(--text-muted)] group-hover:text-[var(--accent-gold)]"
                          }`}
                        >
                          {preset.expectedOutputLabel}
                        </span>
                      </div>

                      <div className="mt-2.5 truncate rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/90 px-2.5 py-1.5 pl-3 text-[11px] text-[var(--text-secondary)]">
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
              className="flex flex-col gap-4 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5"
            >
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="guardrail-custom-input"
                  className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-secondary)] uppercase"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"
                  />
                  {copy.customInputLabel}
                </label>
                <input
                  id="guardrail-custom-input"
                  type="text"
                  maxLength={GUARDRAIL_MAX_INPUT_LENGTH + 40}
                  value={inputText}
                  placeholder={copy.customInputPlaceholder}
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-gold)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]/40"
                />
                <p className="font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                  {copy.customInputHelp}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-3.5">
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
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Live Verdict Telemetry Card */}
            <div
              aria-live="polite"
              className="relative flex flex-col gap-4 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5"
            >
              {/* Dynamic Verdict Specular Hairline */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${verdictAccentLine} to-transparent`}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3.5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-gold)]"
                  />
                  {copy.outputHeading}
                </span>
                <TelemetryBadge variant={badgeVariant}>
                  {result.verdictLabel}
                </TelemetryBadge>
              </div>

              <dl className="grid gap-3 font-mono text-xs sm:grid-cols-2">
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-3">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.httpStatusLabel}
                  </dt>
                  <dd
                    className={`mt-1 text-sm font-semibold tabular-nums ${verdictHttpColor}`}
                  >
                    HTTP {result.httpCode}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-3">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.ruleCategoryLabel}
                  </dt>
                  <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                    {result.category}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-3">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.matchedRuleLabel}
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--accent-gold)]">
                    {result.matchedRuleId}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-3">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.windowCounterLabel}
                  </dt>
                  <dd className="mt-1 font-semibold tabular-nums text-[var(--text-primary)]">
                    {result.requestCountInWindow} /{" "}
                    {result.maxRequestsPerWindow} reqs
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 p-3.5 sm:col-span-2">
                  <dt className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.sanitizedPreviewLabel}
                  </dt>
                  <dd className="mt-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3 py-2 font-mono text-xs break-all text-[var(--text-primary)]">
                    <code>{result.sanitizedPreview}</code>
                  </dd>
                </div>

                <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 p-3.5 sm:col-span-2">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/70"
                  />
                  <div className="pl-1.5">
                    <dt className="text-[10px] tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                      {copy.explanationLabel}
                    </dt>
                    <dd className="mt-1.5 font-sans text-xs leading-relaxed text-[var(--text-secondary)]">
                      {locale === "ms"
                        ? result.explanationMs
                        : result.explanationEn}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Mandatory Production Security Limitations Notice (V4 Section 7.5) */}
            <div className="relative flex flex-col gap-3.5 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/75"
              />

              <div className="flex items-center gap-2.5 pl-1">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
                />
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                  {copy.boundariesHeading}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                />
              </div>

              <p className="pl-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {copy.boundariesLead}
              </p>

              <ul className="space-y-2 pl-1 font-mono text-xs text-[var(--text-primary)]">
                {copy.boundariesBullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]/75"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="border-t border-[var(--border-hairline)] pt-3 pl-1 font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                {copy.boundariesClosing}
              </p>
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
            {`MODE: ${result.mode} // UX DEMONSTRATION ONLY (NON-WAF)`}
          </span>
        </div>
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
