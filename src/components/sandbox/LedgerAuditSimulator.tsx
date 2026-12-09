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
  LEDGER_DEFAULT_AUDIT_TIMESTAMP,
  SYNTHETIC_LEDGER_RECORDS,
  type SandboxSectionCopy,
} from "@/data/sandbox-mock-data";
import { runLedgerReconciliation } from "@/lib/sandbox-engine";
import type { SupportedLocale } from "@/types/project";
import type { LedgerSimulationResult } from "@/types/sandbox";

export interface LedgerAuditSimulatorProps {
  locale: SupportedLocale;
  copy: SandboxSectionCopy["moduleB"];
  simulationBanner: string;
}

export function LedgerAuditSimulator({
  locale,
  copy,
  simulationBanner,
}: LedgerAuditSimulatorProps) {
  const [auditResult, setAuditResult] = useState<LedgerSimulationResult | null>(
    null,
  );
  const [copied, setCopied] = useState(false);

  const handleReset = () => {
    setAuditResult(null);
    setCopied(false);
  };

  const handleRunAudit = () => {
    const result = runLedgerReconciliation(
      SYNTHETIC_LEDGER_RECORDS,
      LEDGER_DEFAULT_AUDIT_TIMESTAMP,
    );
    setAuditResult(result);
    setCopied(false);
  };

  const handleCopyReport = async () => {
    if (!auditResult) return;
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(auditResult.reportJson);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
    }
  };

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

        {/* Synthetic Dataset & Formula Header */}
        <div className="relative flex flex-col justify-between gap-4 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/70"
          />
          <p className="pl-1.5 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
            {copy.syntheticDatasetNote}
          </p>
          <div className="shrink-0 rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/35 bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs shadow-inner">
            <span className="text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
              {copy.formulaLabel}{" "}
            </span>
            <span className="font-semibold text-[var(--accent-gold)]">
              {copy.formulaExpression}
            </span>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-4 py-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleRunAudit}
            >
              {copy.runAuditButton}
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={!auditResult}
              onClick={handleCopyReport}
            >
              {copied ? copy.copiedFeedback : copy.copyReportButton}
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

          <div aria-live="polite" className="shrink-0">
            <TelemetryBadge variant={auditResult ? "warning" : "neutral"}>
              {auditResult ? copy.stateCompleteBadge : copy.stateIdleBadge}
            </TelemetryBadge>
          </div>
        </div>

        {/* Synthetic Records Table */}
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

          <div className="overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]">
            <table className="w-full min-w-[640px] border-collapse text-left font-mono text-xs">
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
                {SYNTHETIC_LEDGER_RECORDS.map((rawRecord) => {
                  const reconciled = auditResult?.reconciledRecords.find(
                    (r) => r.record_id === rawRecord.record_id,
                  );
                  const isFlagged =
                    reconciled?.status === "DISCREPANCY_FLAGGED";

                  return (
                    <tr
                      key={rawRecord.record_id}
                      className={`align-top transition-colors duration-150 ${
                        isFlagged
                          ? "bg-[var(--status-warning-dim)] shadow-[inset_2px_0_0_var(--status-warning)]"
                          : "hover:bg-[var(--bg-surface)]/55"
                      }`}
                    >
                      <td className="px-4 py-3.5 font-semibold text-[var(--text-primary)]">
                        <div className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              isFlagged
                                ? "bg-[var(--status-warning)]"
                                : reconciled
                                  ? "bg-[var(--status-operational)]"
                                  : "bg-[var(--border-active)]"
                            }`}
                          />
                          <span>{rawRecord.record_id}</span>
                        </div>
                        <div className="mt-1 pl-3.5 font-sans text-[11px] font-normal leading-relaxed text-[var(--text-muted)]">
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
                                ? "text-[var(--status-warning)]"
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
                            variant={isFlagged ? "warning" : "operational"}
                          >
                            {isFlagged
                              ? copy.statusDiscrepancy
                              : copy.statusMatched}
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
        </div>

        {/* Reconciliation Summary & JSON Report */}
        <div aria-live="polite">
          {auditResult ? (
            <div className="grid gap-5 lg:grid-cols-12">
              {/* Summary Metrics Card */}
              <div className="relative flex flex-col gap-4 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5 lg:col-span-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent"
                />

                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
                  />
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                    {copy.summaryHeading}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                  />
                </div>

                <dl className="grid gap-2.5 font-mono text-xs">
                  <div className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-2.5">
                    <dt className="text-[11px] text-[var(--text-muted)]">
                      {copy.totalRecordsLabel}
                    </dt>
                    <dd className="tabular-nums font-semibold text-[var(--text-primary)]">
                      {auditResult.report.summary.total_records}
                    </dd>
                  </div>

                  <div className="relative flex items-center justify-between gap-3 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-2.5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-0.5 bg-[var(--status-operational)]/75"
                    />
                    <dt className="pl-1 text-[11px] text-[var(--text-muted)]">
                      {copy.matchedCountLabel}
                    </dt>
                    <dd className="tabular-nums font-semibold text-[var(--status-operational)]">
                      {auditResult.report.summary.matched_count}
                    </dd>
                  </div>

                  <div className="relative flex items-center justify-between gap-3 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--status-warning)]/45 bg-[var(--status-warning-dim)] px-3.5 py-2.5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-0.5 bg-[var(--status-warning)]"
                    />
                    <dt className="pl-1 text-[11px] font-medium text-[var(--status-warning)]">
                      {copy.discrepancyCountLabel}
                    </dt>
                    <dd className="tabular-nums font-semibold text-[var(--status-warning)]">
                      {auditResult.report.summary.discrepancy_count}{" "}
                      (SYN-REC-1003)
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-2.5">
                    <dt className="text-[11px] text-[var(--text-muted)]">
                      {copy.totalVarianceLabel}
                    </dt>
                    <dd className="tabular-nums font-semibold text-[var(--status-warning)]">
                      $
                      {auditResult.report.summary.total_absolute_variance.toFixed(
                        2,
                      )}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3.5 py-2.5">
                    <dt className="text-[11px] text-[var(--text-muted)]">
                      {copy.auditTimestampLabel}
                    </dt>
                    <dd className="tabular-nums text-[11px] text-[var(--text-secondary)]">
                      {auditResult.auditTimestamp}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* JSON Audit Report Card */}
              <div className="flex flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 px-4 py-3">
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
                    onClick={handleCopyReport}
                  >
                    {copied ? copy.copiedFeedback : copy.copyReportButton}
                  </Button>
                </div>

                <div className="flex-1 p-3.5 sm:p-4">
                  <pre className="max-h-72 overflow-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 p-3.5 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                    <code>{auditResult.reportJson}</code>
                  </pre>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-dashed border-[var(--border-active)] bg-[var(--bg-obsidian)] px-5 py-7 text-center">
              <span
                aria-hidden="true"
                className="h-2 w-2 rotate-45 border border-[var(--accent-gold)]/70 bg-[var(--accent-gold-dim)]"
              />
              <p className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                {copy.promptRunAudit}
              </p>
            </div>
          )}
        </div>
      </PanelBody>

      <PanelFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/65 px-5 py-3.5 sm:px-7">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
          />
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {"MODE: SIMULATION // DATASET: 5 SYNTHETIC RECORDS"}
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
