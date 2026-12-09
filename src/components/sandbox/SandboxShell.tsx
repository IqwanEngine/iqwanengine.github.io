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
      className="relative isolate overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
    >
      {/* Ambient Telemetry Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[26rem] w-[52rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.09)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Container className="flex flex-col gap-8">
        {/* Header & Global Controls */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={copy.eyebrow}
            title={copy.title}
            description={copy.description}
          />
          <div className="flex shrink-0 flex-wrap items-center gap-3">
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
        <div
          role="note"
          className="relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--accent-gold)]/35 bg-[var(--bg-surface)] px-5 py-4 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.65)] sm:px-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]"
          />
          <div className="flex flex-col gap-1.5 pl-1.5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="relative flex h-2 w-2 shrink-0"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-gold)] opacity-55" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-gold)]" />
              </span>
              <span className="font-mono text-xs font-semibold tracking-wide text-[var(--accent-gold)]">
                {copy.simulationModeBanner}
              </span>
            </div>
            <p className="pl-4.5 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
              {copy.noNetworkGuarantee}
            </p>
          </div>
        </div>

        {/* Accessible Module Filter Segmented Toolbar */}
        <div className="border-b border-[var(--border-hairline)] pb-6">
          <div
            role="toolbar"
            aria-label={copy.moduleTabsLabel}
            className="inline-flex w-full flex-wrap items-center gap-1.5 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 shadow-[0_12px_28px_-20px_rgba(0,0,0,0.75)] sm:w-auto"
          >
            {tabItems.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-sm)] border px-3.5 py-2 font-mono text-xs tracking-wider whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:flex-initial ${
                    isSelected
                      ? "border-[var(--accent-gold)]/70 bg-[var(--accent-gold-dim)] font-semibold text-[var(--accent-gold)] shadow-[0_0_16px_-6px_rgba(212,175,55,0.45)]"
                      : "border-transparent bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-hairline)] hover:bg-[var(--bg-obsidian)]/70 hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                      isSelected
                        ? "bg-[var(--accent-gold)]"
                        : "bg-[var(--border-active)]"
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sandbox Modules */}
        <div className="flex flex-col gap-10">
          {showModuleA ? (
            <div id="sandbox-module-a" className="scroll-mt-24">
              <QfxRiskSimulator
                key={`qfx-${resetSignal}`}
                locale={locale}
                copy={copy.moduleA}
                simulationBanner={copy.simulationModeBanner}
              />
            </div>
          ) : null}

          {showModuleB ? (
            <div id="sandbox-module-b" className="scroll-mt-24">
              <LedgerAuditSimulator
                key={`ledger-${resetSignal}`}
                locale={locale}
                copy={copy.moduleB}
                simulationBanner={copy.simulationModeBanner}
              />
            </div>
          ) : null}

          {showModuleC ? (
            <div id="sandbox-module-c" className="scroll-mt-24">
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
