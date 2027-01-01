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
  LEDGER_DEFAULT_AUDIT_TIMESTAMP,
  SYNTHETIC_LEDGER_CLEAN_RECORDS,
  SYNTHETIC_LEDGER_RECORDS,
  type SandboxSectionCopy,
} from "@/data/sandbox-mock-data";
import { runLedgerReconciliation } from "@/lib/sandbox-engine";
import type { SupportedLocale } from "@/types/project";
import type {
  LedgerSimulationResult,
  SyntheticLedgerRecord,
} from "@/types/sandbox";
import { SandboxAccordion } from "./SandboxAccordion";
import { SandboxVerdictBanner } from "./SandboxVerdictBanner";

export interface LedgerAuditSimulatorProps {
  locale: SupportedLocale;
  copy: SandboxSectionCopy["moduleB"];
  sharedCopy: SandboxSectionCopy;
  simulationBanner?: string;
  onVerdictToneChange?: (tone: "success" | "danger" | "neutral") => void;
}

type LedgerScenario = "seeded" | "clean";

export function LedgerAuditSimulator({
  locale,
  copy,
  sharedCopy,
  onVerdictToneChange,
}: LedgerAuditSimulatorProps) {
  const [scenario, setScenario] = useState<LedgerScenario>("seeded");
  const [auditResult, setAuditResult] = useState<LedgerSimulationResult | null>(
    null,
  );
  const [activePreset, setActivePreset] = useState<LedgerScenario | null>(null);
  const [copied, setCopied] = useState(false);
  const [runCount, setRunCount] = useState(0);
  const [resetNotice, setResetNotice] = useState(0);

  useEffect(() => {
    if (!resetNotice) return;
    const timer = window.setTimeout(() => setResetNotice(0), 1800);
    return () => window.clearTimeout(timer);
  }, [resetNotice]);

  const recordsFor = (target: LedgerScenario): SyntheticLedgerRecord[] =>
    target === "clean"
      ? SYNTHETIC_LEDGER_CLEAN_RECORDS
      : SYNTHETIC_LEDGER_RECORDS;

  const runAudit = (target: LedgerScenario) => {
    const result = runLedgerReconciliation(
      recordsFor(target),
      LEDGER_DEFAULT_AUDIT_TIMESTAMP,
    );
    setScenario(target);
    setAuditResult(result);
    setCopied(false);
    setRunCount((prev) => prev + 1);
  };

  const handlePreset = (target: LedgerScenario) => {
    setActivePreset(target);
    runAudit(target);
  };

  const handleRunAudit = () => {
    setActivePreset(scenario);
    runAudit(scenario);
  };

  const handleReset = () => {
    setScenario("seeded");
    setAuditResult(null);
    setActivePreset(null);
    setCopied(false);
    setResetNotice((prev) => prev + 1);
  };

  const handleCopyReport = async () => {
    if (!auditResult) return;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(auditResult.reportJson);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
    }
  };

  const reconcileRecord = (rawRecord: SyntheticLedgerRecord) =>
    auditResult?.reconciledRecords.find(
      (record) => record.record_id === rawRecord.record_id,
    );

  const records = recordsFor(scenario);
  const hasDiscrepancy =
    (auditResult?.report.summary.discrepancy_count ?? 0) > 0;

  const totalRecords = auditResult?.report.summary.total_records ?? 0;
  const matchedCount = auditResult?.report.summary.matched_count ?? 0;
  const matchedPct =
    totalRecords > 0 ? Math.round((matchedCount / totalRecords) * 100) : 0;

  useEffect(() => {
    if (!auditResult) {
      onVerdictToneChange?.("neutral");
      return;
    }
    onVerdictToneChange?.(hasDiscrepancy ? "danger" : "success");
  }, [auditResult, hasDiscrepancy, onVerdictToneChange]);

  const statusLabel = (
    status: "MATCHED" | "DISCREPANCY_FLAGGED" | "PENDING",
  ) =>
    status === "MATCHED"
      ? copy.statusMatched
      : status === "DISCREPANCY_FLAGGED"
        ? copy.statusDiscrepancy
        : copy.statusPending;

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
            {copy.syntheticDatasetNote}
          </p>
        </div>

        {/* Presets + Actions */}
        <div className="flex flex-col gap-4 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
          <div className="flex flex-col gap-3">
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
              {[
                { key: "seeded" as const, label: copy.presetSeeded },
                { key: "clean" as const, label: copy.presetClean },
              ].map((preset) => {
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

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                variant="primary"
                size="md"
                className="min-h-[44px] px-5 font-semibold"
                onClick={handleRunAudit}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5"
                  fill="currentColor"
                >
                  <path d="M4 2.5v11l9-5.5-9-5.5Z" />
                </svg>
                {copy.runAuditButton}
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

            <div aria-live="polite" className="shrink-0">
              <TelemetryBadge variant={auditResult ? "operational" : "neutral"}>
                {auditResult ? copy.stateCompleteBadge : copy.stateIdleBadge}
              </TelemetryBadge>
            </div>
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
        </div>

        {/* Verdict Banner */}
        {auditResult ? (
          <SandboxVerdictBanner
            key={runCount}
            tone={hasDiscrepancy ? "danger" : "success"}
            label={sharedCopy.verdictLabel}
            verdict={
              hasDiscrepancy
                ? sharedCopy.verdictDiscrepancy
                : sharedCopy.verdictMatched
            }
            headline={
              hasDiscrepancy
                ? copy.verdictHeadlineDiscrepancy
                : copy.verdictHeadlineMatched
            }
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
                    hasDiscrepancy ? "gauge-fill-danger" : "gauge-fill-safe"
                  }`}
                  strokeDasharray={`${matchedPct} 100`}
                />
              </svg>
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  {copy.matchedCountLabel}
                </p>
                <p className="tabular-nums mt-0.5 font-display text-lg font-semibold text-[var(--text-primary)]">
                  {matchedCount} / {totalRecords}
                </p>
              </div>
            </div>
            <dl className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-3.5 py-3">
                <dt className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                  {copy.totalRecordsLabel}
                </dt>
                <dd className="tabular-nums mt-1 text-lg font-semibold text-[var(--text-primary)]">
                  {auditResult.report.summary.total_records}
                </dd>
              </div>
              <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-3.5 py-3">
                <dt className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                  {copy.matchedCountLabel}
                </dt>
                <dd className="tabular-nums mt-1 text-lg font-semibold text-[var(--status-operational)]">
                  {auditResult.report.summary.matched_count}
                </dd>
              </div>
              <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-3.5 py-3">
                <dt className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                  {copy.discrepancyCountLabel}
                </dt>
                <dd
                  className={`tabular-nums mt-1 text-lg font-semibold ${
                    hasDiscrepancy
                      ? "text-[var(--status-blocked)]"
                      : "text-[var(--status-operational)]"
                  }`}
                >
                  {auditResult.report.summary.discrepancy_count}
                </dd>
              </div>
              <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/55 bg-[var(--bg-elevated)] px-3.5 py-3">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]"
                />
                <div className="pl-1">
                  <dt className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                    {copy.totalVarianceLabel}
                  </dt>
                  <dd className="tabular-nums mt-1 text-lg font-semibold text-[var(--accent-gold)]">
                    $
                    {auditResult.report.summary.total_absolute_variance.toFixed(
                      2,
                    )}
                  </dd>
                </div>
              </div>
            </dl>
          </SandboxVerdictBanner>
        ) : (
          <SandboxVerdictBanner
            tone="neutral"
            label={sharedCopy.verdictLabel}
            verdict={sharedCopy.verdictReady}
            headline={copy.promptRunAudit}
          />
        )}

        {/* Dataset Table */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
            />
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
              {copy.tableHeading}
            </span>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
            />
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] md:block">
            <table className="w-full min-w-[680px] border-collapse text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  <th className="px-4 py-3 font-semibold">
                    {copy.colRecordId}
                  </th>
                  <th className="px-4 py-3 font-semibold">{copy.colTier}</th>
                  <th className="px-4 py-3 text-right font-semibold">
                    {copy.colSourceBalance}
                  </th>
                  <th className="px-4 py-3 text-right font-semibold">
                    {copy.colStoredBalance}
                  </th>
                  <th className="px-4 py-3 text-right font-semibold">
                    {copy.colVariance}
                  </th>
                  <th className="px-4 py-3 font-semibold">{copy.colStatus}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {records.map((rawRecord) => {
                  const reconciled = reconcileRecord(rawRecord);
                  const isFlagged =
                    reconciled?.status === "DISCREPANCY_FLAGGED";

                  return (
                    <tr
                      key={rawRecord.record_id}
                      className={`align-top transition-colors duration-150 ${
                        isFlagged
                          ? "bg-[var(--status-blocked-dim)] shadow-[inset_2px_0_0_var(--status-blocked)]"
                          : "hover:bg-[var(--bg-surface)]/55"
                      }`}
                    >
                      <td className="px-4 py-3.5 font-semibold text-[var(--text-primary)]">
                        <div className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              isFlagged
                                ? "bg-[var(--status-blocked)]"
                                : reconciled
                                  ? "bg-[var(--status-operational)]"
                                  : "bg-[var(--border-active)]"
                            }`}
                          />
                          <span>{rawRecord.record_id}</span>
                        </div>
                        <div className="mt-1 pl-3.5 font-sans text-[11px] leading-relaxed font-normal text-[var(--text-muted)]">
                          {locale === "ms"
                            ? rawRecord.seeded_note_ms
                            : rawRecord.seeded_note_en}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap text-[var(--text-secondary)]">
                        <span className="inline-block rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 px-2 py-0.5 text-[11px]">
                          {rawRecord.account_tier_label}
                        </span>
                      </td>
                      <td className="tabular-nums px-4 py-3.5 text-right whitespace-nowrap text-[var(--text-primary)]">
                        ${rawRecord.source_balance.toFixed(2)}
                      </td>
                      <td className="tabular-nums px-4 py-3.5 text-right whitespace-nowrap text-[var(--text-primary)]">
                        ${rawRecord.stored_balance.toFixed(2)}
                      </td>
                      <td className="tabular-nums px-4 py-3.5 text-right font-semibold whitespace-nowrap">
                        {reconciled ? (
                          <span
                            className={
                              isFlagged
                                ? "text-[var(--status-blocked)]"
                                : "text-[var(--status-operational)]"
                            }
                          >
                            ${reconciled.variance.toFixed(2)}
                          </span>
                        ) : (
                          <span className="text-[var(--text-muted)]">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {reconciled ? (
                          <TelemetryBadge
                            variant={isFlagged ? "blocked" : "operational"}
                          >
                            {statusLabel(reconciled.status)}
                          </TelemetryBadge>
                        ) : (
                          <TelemetryBadge variant="neutral">
                            {copy.statusPending}
                          </TelemetryBadge>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <ul className="grid gap-2.5 md:hidden">
            {records.map((rawRecord) => {
              const reconciled = reconcileRecord(rawRecord);
              const isFlagged = reconciled?.status === "DISCREPANCY_FLAGGED";
              return (
                <li
                  key={rawRecord.record_id}
                  className={`flex flex-col gap-2.5 rounded-[var(--radius-sm)] border p-3.5 font-mono text-xs ${
                    isFlagged
                      ? "border-[var(--status-blocked)]/50 bg-[var(--status-blocked-dim)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {rawRecord.record_id}
                    </span>
                    {reconciled ? (
                      <TelemetryBadge
                        variant={isFlagged ? "blocked" : "operational"}
                      >
                        {statusLabel(reconciled.status)}
                      </TelemetryBadge>
                    ) : (
                      <TelemetryBadge variant="neutral">
                        {copy.statusPending}
                      </TelemetryBadge>
                    )}
                  </div>
                  <p className="font-sans text-[11px] leading-relaxed text-[var(--text-muted)]">
                    {locale === "ms"
                      ? rawRecord.seeded_note_ms
                      : rawRecord.seeded_note_en}
                  </p>
                  <dl className="grid grid-cols-3 gap-2 text-[11px]">
                    <div>
                      <dt className="text-[9px] tracking-wider text-[var(--text-muted)] uppercase">
                        {copy.colSourceBalance}
                      </dt>
                      <dd className="tabular-nums mt-0.5 text-[var(--text-primary)]">
                        ${rawRecord.source_balance.toFixed(2)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[9px] tracking-wider text-[var(--text-muted)] uppercase">
                        {copy.colStoredBalance}
                      </dt>
                      <dd className="tabular-nums mt-0.5 text-[var(--text-primary)]">
                        ${rawRecord.stored_balance.toFixed(2)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[9px] tracking-wider text-[var(--text-muted)] uppercase">
                        {copy.colVariance}
                      </dt>
                      <dd
                        className={`tabular-nums mt-0.5 font-semibold ${
                          isFlagged
                            ? "text-[var(--status-blocked)]"
                            : reconciled
                              ? "text-[var(--status-operational)]"
                              : "text-[var(--text-muted)]"
                        }`}
                      >
                        {reconciled
                          ? `$${reconciled.variance.toFixed(2)}`
                          : "—"}
                      </dd>
                    </div>
                  </dl>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Collapsible Formula & JSON Report */}
        <SandboxAccordion title={sharedCopy.accordionShowLabel}>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                {copy.formulaLabel}
              </span>
              <span className="rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/35 bg-[var(--bg-surface)] px-2.5 py-1 font-semibold text-[var(--accent-gold)]">
                {copy.formulaExpression}
              </span>
            </div>

            {auditResult ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"
                    />
                    {copy.jsonReportHeading}
                  </span>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="min-h-[44px] px-3"
                    onClick={handleCopyReport}
                  >
                    {copied ? copy.copiedFeedback : copy.copyReportButton}
                  </Button>
                </div>
                <pre className="max-h-80 overflow-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 p-3.5 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
                  <code>{auditResult.reportJson}</code>
                </pre>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {copy.auditTimestampLabel}: {auditResult.auditTimestamp}
                </p>
              </>
            ) : (
              <p className="rounded-[var(--radius-sm)] border border-dashed border-[var(--border-active)] bg-[var(--bg-surface)]/60 px-3.5 py-3 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
                {copy.promptRunAudit}
              </p>
            )}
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
