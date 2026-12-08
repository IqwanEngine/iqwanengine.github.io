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

        {/* Synthetic Dataset & Formula Header */}
        <div className="flex flex-col justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:flex-row sm:items-center">
          <p className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
            {copy.syntheticDatasetNote}
          </p>
          <div className="shrink-0 rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs">
            <span className="text-[var(--text-muted)]">
              {copy.formulaLabel}{" "}
            </span>
            <span className="font-semibold text-[var(--accent-gold)]">
              {copy.formulaExpression}
            </span>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-3.5">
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

          <div aria-live="polite">
            <TelemetryBadge variant={auditResult ? "warning" : "neutral"}>
              {auditResult ? copy.stateCompleteBadge : copy.stateIdleBadge}
            </TelemetryBadge>
          </div>
        </div>

        {/* Synthetic Records Table */}
        <div className="space-y-2.5">
          <div className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
            {copy.tableHeading}
          </div>

          <div className="overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]">
            <table className="w-full border-collapse text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]">
                  <th className="px-3.5 py-2.5 font-semibold">
                    {copy.colRecordId}
                  </th>
                  <th className="px-3.5 py-2.5 font-semibold">
                    {copy.colTier}
                  </th>
                  <th className="px-3.5 py-2.5 text-right font-semibold">
                    {copy.colSourceBalance}
                  </th>
                  <th className="px-3.5 py-2.5 text-right font-semibold">
                    {copy.colStoredBalance}
                  </th>
                  <th className="px-3.5 py-2.5 text-right font-semibold">
                    {copy.colVariance}
                  </th>
                  <th className="px-3.5 py-2.5 font-semibold">
                    {copy.colStatus}
                  </th>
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
                      className={
                        isFlagged
                          ? "bg-[var(--status-warning-dim)]"
                          : "hover:bg-[var(--bg-surface)]"
                      }
                    >
                      <td className="px-3.5 py-3 font-semibold text-[var(--text-primary)]">
                        <div>{rawRecord.record_id}</div>
                        <div className="mt-0.5 text-[11px] font-normal text-[var(--text-muted)]">
                          {locale === "ms"
                            ? rawRecord.seeded_note_ms
                            : rawRecord.seeded_note_en}
                        </div>
                      </td>
                      <td className="px-3.5 py-3 text-[var(--text-secondary)]">
                        {rawRecord.account_tier_label}
                      </td>
                      <td className="tabular-nums px-3.5 py-3 text-right text-[var(--text-primary)]">
                        ${rawRecord.source_balance.toFixed(2)}
                      </td>
                      <td className="tabular-nums px-3.5 py-3 text-right text-[var(--text-primary)]">
                        ${rawRecord.stored_balance.toFixed(2)}
                      </td>
                      <td className="tabular-nums px-3.5 py-3 text-right font-semibold">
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
                      <td className="px-3.5 py-3">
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
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 lg:col-span-5">
                <div className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                  {copy.summaryHeading}
                </div>

                <dl className="grid gap-2.5 font-mono text-xs">
                  <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5">
                    <dt className="text-[var(--text-muted)]">
                      {copy.totalRecordsLabel}
                    </dt>
                    <dd className="tabular-nums font-semibold text-[var(--text-primary)]">
                      {auditResult.report.summary.total_records}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5">
                    <dt className="text-[var(--text-muted)]">
                      {copy.matchedCountLabel}
                    </dt>
                    <dd className="tabular-nums font-semibold text-[var(--status-operational)]">
                      {auditResult.report.summary.matched_count}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--status-warning)]/45 bg-[var(--status-warning-dim)] px-3 py-2.5">
                    <dt className="text-[var(--status-warning)]">
                      {copy.discrepancyCountLabel}
                    </dt>
                    <dd className="tabular-nums font-semibold text-[var(--status-warning)]">
                      {auditResult.report.summary.discrepancy_count}{" "}
                      (SYN-REC-1003)
                    </dd>
                  </div>

                  <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5">
                    <dt className="text-[var(--text-muted)]">
                      {copy.totalVarianceLabel}
                    </dt>
                    <dd className="tabular-nums font-semibold text-[var(--status-warning)]">
                      $
                      {auditResult.report.summary.total_absolute_variance.toFixed(
                        2,
                      )}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5">
                    <dt className="text-[var(--text-muted)]">
                      {copy.auditTimestampLabel}
                    </dt>
                    <dd className="tabular-nums text-[var(--text-secondary)]">
                      {auditResult.auditTimestamp}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-2.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--text-secondary)] uppercase">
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

                <pre className="max-h-72 overflow-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                  <code>{auditResult.reportJson}</code>
                </pre>
              </div>
            </div>
          ) : (
            <div className="rounded-[var(--radius-sm)] border border-dashed border-[var(--border-active)] bg-[var(--bg-obsidian)] px-4 py-6 text-center font-mono text-xs text-[var(--text-secondary)]">
              {copy.promptRunAudit}
            </div>
          )}
        </div>
      </PanelBody>

      <PanelFooter className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-[var(--text-muted)]">
          {"MODE: SIMULATION // DATASET: 5 SYNTHETIC RECORDS"}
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
