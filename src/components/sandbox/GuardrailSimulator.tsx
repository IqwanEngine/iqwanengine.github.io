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
  GuardrailVerdictCode,
} from "@/types/sandbox";
import { SandboxAccordion } from "./SandboxAccordion";
import { SandboxVerdictBanner } from "./SandboxVerdictBanner";

export interface GuardrailSimulatorProps {
  locale: SupportedLocale;
  copy: SandboxSectionCopy["moduleC"];
  sharedCopy: SandboxSectionCopy;
  simulationBanner?: string;
  onVerdictToneChange?: (tone: "success" | "danger" | "neutral") => void;
}

const DEFAULT_PRESET = GUARDRAIL_PRESET_CASES[0]!;
const QUICK_PRESETS = GUARDRAIL_PRESET_CASES.filter(
  (preset) => preset.id !== "burst-rate-limit",
).slice(0, 3);

function evaluateDefault(rawInput: string): GuardrailEvaluationResult {
  return evaluateGuardrailInput({
    rawInput,
    requestCountInWindow: 1,
    maxRequestsPerWindow: GUARDRAIL_MAX_REQUESTS_PER_WINDOW,
  });
}

function resolvePresetInput(
  preset: GuardrailPresetCase,
  locale: SupportedLocale,
): string {
  return locale === "ms"
    ? (preset.sampleInputMs ?? preset.sampleInput)
    : preset.sampleInput;
}

export function GuardrailSimulator({
  locale,
  copy,
  sharedCopy,
  onVerdictToneChange,
}: GuardrailSimulatorProps) {
  const defaultInput = resolvePresetInput(DEFAULT_PRESET, locale);
  const [activeCaseId, setActiveCaseId] =
    useState<GuardrailTestCaseId>("valid-query");
  const [inputText, setInputText] = useState<string>(defaultInput);
  const [requestCounter, setRequestCounter] = useState<number>(1);
  const [result, setResult] = useState<GuardrailEvaluationResult>(() =>
    evaluateDefault(defaultInput),
  );
  const [runCount, setRunCount] = useState(0);
  const [resetNotice, setResetNotice] = useState(0);
  const [copiedReport, setCopiedReport] = useState(false);

  useEffect(() => {
    if (!resetNotice) return;
    const timer = window.setTimeout(() => setResetNotice(0), 1800);
    return () => window.clearTimeout(timer);
  }, [resetNotice]);

  const handleReset = () => {
    setActiveCaseId("valid-query");
    setInputText(defaultInput);
    setRequestCounter(1);
    setResult(evaluateDefault(defaultInput));
    setRunCount((prev) => prev + 1);
    setResetNotice((prev) => prev + 1);
  };

  const handleSelectPreset = (preset: GuardrailPresetCase) => {
    const presetInput = resolvePresetInput(preset, locale);
    setActiveCaseId(preset.id);
    setInputText(presetInput);

    if (preset.simulateBurstCount) {
      setRequestCounter(preset.simulateBurstCount);
      setResult(simulateGuardrailBurst(presetInput, preset.simulateBurstCount));
      setRunCount((prev) => prev + 1);
      return;
    }

    setRequestCounter(1);
    setResult(
      evaluateGuardrailInput({
        rawInput: presetInput,
        requestCountInWindow: 1,
        maxRequestsPerWindow: GUARDRAIL_MAX_REQUESTS_PER_WINDOW,
      }),
    );
    setRunCount((prev) => prev + 1);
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
    setRunCount((prev) => prev + 1);
  };

  const handleTriggerBurst = () => {
    setActiveCaseId("burst-rate-limit");
    setRequestCounter(GUARDRAIL_BURST_SIMULATION_COUNT);
    setResult(
      simulateGuardrailBurst(
        inputText || defaultInput,
        GUARDRAIL_BURST_SIMULATION_COUNT,
      ),
    );
    setRunCount((prev) => prev + 1);
  };

  const expectedVerdictText = (code: GuardrailVerdictCode): string => {
    if (code.startsWith("200")) return copy.verdict200;
    if (code.startsWith("400")) return copy.verdict400;
    if (code.startsWith("429")) return copy.verdict429;
    return copy.verdict403;
  };

  const isSafe = result.httpCode === 200;
  const verdictTone = isSafe ? "success" : "danger";
  const explanation =
    locale === "ms" ? result.explanationMs : result.explanationEn;

  useEffect(() => {
    onVerdictToneChange?.(isSafe ? "success" : "danger");
  }, [isSafe, onVerdictToneChange]);

  const windowPct = Math.round(
    Math.min(
      1,
      result.maxRequestsPerWindow > 0
        ? result.requestCountInWindow / result.maxRequestsPerWindow
        : 1,
    ) * 100,
  );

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

        <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--status-warning)]/35 bg-[var(--status-warning-dim)] px-3.5 py-2.5">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-0.5 bg-[var(--status-warning)]"
          />
          <p className="pl-1.5 font-mono text-[11px] leading-relaxed text-[var(--status-warning)]">
            {copy.uxDemoDisclaimer}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Presets + Custom Input */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            <div className="flex flex-col gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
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

              <div className="flex flex-col gap-2">
                {QUICK_PRESETS.map((preset) => {
                  const isSelected = activeCaseId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[44px] w-full cursor-pointer flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border px-3.5 py-2.5 text-left font-mono text-[11px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                        isSelected
                          ? "border-[var(--accent-gold)] bg-[var(--accent-gold-dim)] text-[var(--accent-gold)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 text-[var(--text-secondary)] hover:border-[var(--accent-gold)]/55 hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="flex items-center gap-2 font-semibold">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            isSelected
                              ? "bg-[var(--accent-gold)]"
                              : "bg-[var(--border-active)]"
                          }`}
                        />
                        {locale === "ms" ? preset.labelMs : preset.labelEn}
                      </span>
                      <span className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-2 py-0.5 text-[10px] tracking-wider text-[var(--text-muted)]">
                        {expectedVerdictText(preset.expectedOutputLabel)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleCustomEvaluate}
              className="flex flex-col gap-4 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4"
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
                  className="min-h-[44px] w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-gold)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]/40"
                />
                <p className="font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                  {copy.customInputHelp}
                </p>
              </div>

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
                  onClick={handleTriggerBurst}
                >
                  {copy.burstButton}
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

          {/* Right: Verdict */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-gold)]"
                />
                {copy.outputHeading}
              </span>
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

            <SandboxVerdictBanner
              key={runCount}
              tone={verdictTone}
              label={sharedCopy.verdictLabel}
              verdict={
                isSafe ? sharedCopy.verdictSafe : sharedCopy.verdictBlocked
              }
              headline={explanation}
            >
              <div className="mb-3 flex items-center gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/75 p-3.5">
                <svg
                  viewBox="0 0 80 80"
                  aria-hidden="true"
                  className="h-16 w-16 shrink-0 -rotate-90"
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
                      isSafe ? "gauge-fill-safe" : "gauge-fill-danger"
                    }`}
                    strokeDasharray={`${windowPct} 100`}
                  />
                </svg>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    {copy.windowCounterLabel}
                  </p>
                  <p className="tabular-nums mt-0.5 font-display text-lg font-semibold text-[var(--text-primary)]">
                    {result.requestCountInWindow} /{" "}
                    {result.maxRequestsPerWindow}{" "}
                    <span className="text-xs font-normal text-[var(--text-secondary)]">
                      {copy.windowCounterUnit}
                    </span>
                  </p>
                </div>
              </div>
              <dl className="grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-3.5 py-3">
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.httpStatusLabel}
                  </dt>
                  <dd
                    className={`tabular-nums mt-1 text-lg font-semibold ${
                      isSafe
                        ? "text-[var(--status-operational)]"
                        : "text-[var(--status-blocked)]"
                    }`}
                  >
                    HTTP {result.httpCode}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-3.5 py-3">
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.windowCounterLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-lg font-semibold text-[var(--text-primary)]">
                    {result.requestCountInWindow} /{" "}
                    {result.maxRequestsPerWindow}{" "}
                    <span className="text-[11px] font-normal text-[var(--text-secondary)]">
                      {copy.windowCounterUnit}
                    </span>
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-3.5 py-3">
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.ruleCategoryLabel}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {copy.categoryLabels[result.category]}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-3.5 py-3">
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.matchedRuleLabel}
                  </dt>
                  <dd className="mt-1 font-mono text-xs font-medium text-[var(--accent-gold)]">
                    {result.matchedRuleId}
                  </dd>
                </div>

                <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 p-3.5 sm:col-span-2">
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {copy.sanitizedPreviewLabel}
                  </dt>
                  <dd className="mt-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs break-all text-[var(--text-primary)]">
                    <code>{result.sanitizedPreview}</code>
                  </dd>
                </div>
              </dl>
            </SandboxVerdictBanner>
          </div>
        </div>

        {/* Collapsible Security Boundaries */}
        <SandboxAccordion title={copy.boundariesAccordionLabel}>
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5">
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

            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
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

            <p className="border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
              {copy.boundariesClosing}
            </p>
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
