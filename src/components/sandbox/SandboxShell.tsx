"use client";

import { useState } from "react";
import {
  Button,
  Container,
  Section,
  SectionHeader,
  TelemetryBadge,
} from "@/components/ui";
import { getSandboxCopy } from "@/data/sandbox-mock-data";
import type { SupportedLocale } from "@/types/project";
import type { SandboxModuleId } from "@/types/sandbox";
import { GuardrailSimulator } from "./GuardrailSimulator";
import { LedgerAuditSimulator } from "./LedgerAuditSimulator";
import { QfxRiskSimulator } from "./QfxRiskSimulator";

export interface SandboxShellProps {
  locale: SupportedLocale;
}

type SandboxViewFilter = "all" | SandboxModuleId;

export function SandboxShell({ locale }: SandboxShellProps) {
  const copy = getSandboxCopy(locale);
  const [activeFilter, setActiveFilter] = useState<SandboxViewFilter>("all");
  const [resetSignal, setResetSignal] = useState<number>(0);

  const handleResetAll = () => {
    setActiveFilter("all");
    setResetSignal((prev) => prev + 1);
  };

  const tabItems: Array<{ id: SandboxViewFilter; label: string }> = [
    { id: "all", label: copy.tabs.showAll },
    { id: "module-a-qfx", label: copy.tabs.moduleA },
    { id: "module-b-ledger", label: copy.tabs.moduleB },
    { id: "module-c-guardrail", label: copy.tabs.moduleC },
  ];

  const showModuleA = activeFilter === "all" || activeFilter === "module-a-qfx";
  const showModuleB =
    activeFilter === "all" || activeFilter === "module-b-ledger";
  const showModuleC =
    activeFilter === "all" || activeFilter === "module-c-guardrail";

  return (
    <Section
      id="sandbox"
      spacing="default"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
    >
      <Container className="space-y-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={copy.eyebrow}
            title={copy.title}
            description={copy.description}
          />
          <div className="flex flex-wrap items-center gap-3">
            <TelemetryBadge variant="gold">
              {copy.globalSimulationBadge}
            </TelemetryBadge>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleResetAll}
            >
              {copy.resetAllButton}
            </Button>
          </div>
        </div>

        {/* Global Isolation & Simulation Banner */}
        <div className="rounded-[var(--radius-md)] border border-[var(--accent-gold)]/50 bg-[var(--bg-surface)] p-4">
          <div className="font-mono text-xs font-semibold text-[var(--accent-gold)]">
            {copy.simulationModeBanner}
          </div>
          <div className="mt-1.5 font-mono text-xs text-[var(--text-secondary)]">
            {copy.noNetworkGuarantee}
          </div>
        </div>

        {/* Accessible Module Filter Bar */}
        <div
          role="toolbar"
          aria-label={copy.moduleTabsLabel}
          className="flex flex-wrap items-center gap-2 border-b border-[var(--border-hairline)] pb-4"
        >
          {tabItems.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(tab.id)}
                className={`cursor-pointer rounded-[var(--radius-sm)] border px-3.5 py-2 font-mono text-xs tracking-wider transition-colors ${
                  isSelected
                    ? "border-[var(--accent-gold)] bg-[var(--accent-gold-dim)] font-semibold text-[var(--accent-gold)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Sandbox Modules */}
        <div className="space-y-8">
          {showModuleA ? (
            <div id="sandbox-module-a">
              <QfxRiskSimulator
                key={`qfx-${resetSignal}`}
                locale={locale}
                copy={copy.moduleA}
                simulationBanner={copy.simulationModeBanner}
              />
            </div>
          ) : null}

          {showModuleB ? (
            <div id="sandbox-module-b">
              <LedgerAuditSimulator
                key={`ledger-${resetSignal}`}
                locale={locale}
                copy={copy.moduleB}
                simulationBanner={copy.simulationModeBanner}
              />
            </div>
          ) : null}

          {showModuleC ? (
            <div id="sandbox-module-c">
              <GuardrailSimulator
                key={`guardrail-${resetSignal}`}
                locale={locale}
                copy={copy.moduleC}
                simulationBanner={copy.simulationModeBanner}
              />
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
