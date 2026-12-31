"use client";

import { useState } from "react";
import {
  Container,
  Section,
  SectionHeader,
  TelemetryBadge,
} from "@/components/ui";
import {
  getSandboxCopy,
  type SandboxLabTabId,
} from "@/data/sandbox-mock-data";
import type { SupportedLocale } from "@/types/project";
import { GuardrailSimulator } from "./GuardrailSimulator";
import { LedgerAuditSimulator } from "./LedgerAuditSimulator";
import { QfxRiskSimulator } from "./QfxRiskSimulator";

export interface SandboxShellProps {
  locale: SupportedLocale;
}

const TAB_ORDER: SandboxLabTabId[] = [
  "module-a-qfx",
  "module-b-ledger",
  "module-c-guardrail",
];

function LabCircuitVisual({ ariaLabel }: { ariaLabel: string }) {
  return (
    <svg
      viewBox="0 0 340 150"
      role="img"
      aria-label={ariaLabel}
      className="h-auto w-full max-w-md"
      fill="none"
    >
      <title>{ariaLabel}</title>

      {/* Circuit base traces */}
      <g className="sandbox-circuit-base">
        <path d="M18 75 H78" />
        <path d="M262 75 H322" />
        <path d="M170 24 V48" />
        <path d="M170 102 V126" />
        <path d="M78 75 C104 75 104 42 130 42 H142" />
        <path d="M198 42 H210 C236 42 236 75 262 75" />
        <path d="M78 75 C104 75 104 108 130 108 H142" />
        <path d="M198 108 H210 C236 108 236 75 262 75" />
      </g>

      {/* Animated signal pulses */}
      <path d="M18 75 H78" className="sandbox-circuit-flow" />
      <path
        d="M78 75 C104 75 104 42 130 42 H142"
        className="sandbox-circuit-flow sandbox-circuit-delay-1"
      />
      <path
        d="M198 42 H210 C236 42 236 75 262 75"
        className="sandbox-circuit-flow sandbox-circuit-flow-cyan sandbox-circuit-delay-2"
      />
      <path
        d="M78 75 C104 75 104 108 130 108 H142"
        className="sandbox-circuit-flow sandbox-circuit-flow-cyan"
      />
      <path
        d="M198 108 H210 C236 108 236 75 262 75"
        className="sandbox-circuit-flow sandbox-circuit-delay-1"
      />
      <path d="M262 75 H322" className="sandbox-circuit-flow sandbox-circuit-delay-2" />

      {/* Terminal nodes */}
      <circle cx="18" cy="75" r="4" className="sandbox-node-pulse" fill="var(--accent-gold)" />
      <circle cx="322" cy="75" r="4" className="sandbox-node-pulse" fill="var(--accent-cyan)" />

      {/* Outer ring + core */}
      <circle
        cx="170"
        cy="75"
        r="42"
        stroke="var(--border-active)"
        strokeDasharray="4 6"
        className="portal-ring"
      />
      <circle
        cx="170"
        cy="75"
        r="30"
        stroke="var(--accent-gold)"
        strokeOpacity="0.55"
        className="sandbox-core-pulse"
      />
      <rect
        x="149"
        y="54"
        width="42"
        height="42"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent-gold)"
        strokeWidth="1.4"
      />
      <path
        d="M159 75 L167 83 L182 66"
        stroke="var(--accent-gold)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Small status nodes */}
      <circle cx="170" cy="24" r="3.5" fill="var(--accent-gold)" className="sandbox-node-pulse" />
      <circle cx="170" cy="126" r="3.5" fill="var(--accent-cyan)" className="sandbox-node-pulse" />
      <circle cx="136" cy="42" r="2.5" fill="var(--accent-gold)" />
      <circle cx="136" cy="108" r="2.5" fill="var(--accent-cyan)" />
      <circle cx="204" cy="42" r="2.5" fill="var(--accent-cyan)" />
      <circle cx="204" cy="108" r="2.5" fill="var(--accent-gold)" />
    </svg>
  );
}

function TabIcon({ id }: { id: SandboxLabTabId }) {
  if (id === "module-a-qfx") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 17l4-4 3 3 5-7 2 3 4-5" />
        <path d="M3 21h18" />
      </svg>
    );
  }
  if (id === "module-b-ledger") {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3l7 3v5c0 4.6-3 8-7 10-4-2-7-5.4-7-10V6l7-3Z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function SandboxShell({ locale }: SandboxShellProps) {
  const copy = getSandboxCopy(locale);
  const [activeTab, setActiveTab] = useState<SandboxLabTabId>("module-a-qfx");

  const simulationBanner = copy.simulationModeBanner;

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
        <div className="h-[26rem] w-[52rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,185,76,0.10)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Container className="flex flex-col gap-6 sm:gap-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={copy.eyebrow}
            title={copy.title}
            description={copy.description}
          />
          <div className="shrink-0">
            <TelemetryBadge variant="gold">
              {copy.globalSimulationBadge}
            </TelemetryBadge>
          </div>
        </div>

        {/* Front Visual Banner */}
        <div className="glass-panel relative overflow-hidden rounded-[var(--radius-lg)] px-4 py-5 sm:px-6 sm:py-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/55 to-transparent"
          />
          <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-8">
            <div className="flex justify-center lg:col-span-5 lg:justify-start">
              <LabCircuitVisual ariaLabel={copy.labVisualAriaLabel} />
            </div>
            <div className="flex flex-col gap-3 lg:col-span-7">
              <p className="text-sm leading-relaxed font-medium text-[var(--text-primary)] sm:text-base">
                {copy.labBanner}
              </p>
              <div
                role="note"
                className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-dim)] px-3.5 py-2.5"
              >
                <span
                  aria-hidden="true"
                  className="relative mt-1 flex h-2 w-2 shrink-0"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-gold)] opacity-55" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-gold)]" />
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[11px] leading-relaxed text-[var(--accent-gold)]">
                    {simulationBanner}
                  </p>
                  <p className="font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                    {copy.noNetworkGuarantee}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Tab Glass Selector */}
        <div
          role="tablist"
          aria-label={copy.tabsLabel}
          className="grid gap-2 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 p-2 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:grid-cols-3"
        >
          {TAB_ORDER.map((tabId) => {
            const tab = copy.tabs[tabId];
            const isActive = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                role="tab"
                id={`sandbox-tab-${tabId}`}
                aria-selected={isActive}
                aria-controls={`sandbox-panel-${tabId}`}
                onClick={() => setActiveTab(tabId)}
                className={`group flex min-h-[44px] cursor-pointer items-start gap-3 rounded-[var(--radius-sm)] border px-3.5 py-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                  isActive
                    ? "border-[var(--accent-gold)]/70 bg-[var(--accent-gold-dim)] text-[var(--accent-gold)] shadow-[0_0_22px_-10px_rgba(229,185,76,0.55)]"
                    : "border-transparent bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-hairline)] hover:bg-[var(--bg-obsidian)]/70 hover:text-[var(--text-primary)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border transition-colors ${
                    isActive
                      ? "border-[var(--accent-gold)]/60 bg-[var(--accent-gold)]/15 text-[var(--accent-gold)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-obsidian)] text-[var(--text-muted)] group-hover:text-[var(--accent-gold)]"
                  }`}
                >
                  <TabIcon id={tabId} />
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span
                    className={`text-sm leading-snug font-semibold tracking-tight ${
                      isActive
                        ? "text-[var(--accent-gold)]"
                        : "text-[var(--text-primary)]"
                    }`}
                  >
                    {tab.title}
                  </span>
                  <span className="text-[11px] leading-relaxed text-[var(--text-secondary)] sm:text-xs">
                    {tab.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* 2-Step Micro Guide */}
        <div
          aria-label={copy.guideLabel}
          className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3"
        >
          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
            {copy.guideLabel}
          </span>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <span className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 px-3 py-2 font-mono text-[11px] text-[var(--text-secondary)]">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--accent-gold)]/45 bg-[var(--accent-gold-dim)] text-[10px] font-semibold text-[var(--accent-gold)]">
                1
              </span>
              {copy.guideStep1}
            </span>
            <span
              aria-hidden="true"
              className="hidden font-mono text-sm text-[var(--accent-gold)]/70 sm:inline"
            >
              →
            </span>
            <span className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/35 bg-[var(--bg-surface)]/70 px-3 py-2 font-mono text-[11px] text-[var(--text-primary)]">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--accent-gold)]/60 bg-[var(--accent-gold)]/20 text-[10px] font-semibold text-[var(--accent-gold)]">
                2
              </span>
              {copy.guideStep2}
            </span>
          </div>
        </div>

        {/* Active Simulator (single panel at a time) */}
        <div
          role="tabpanel"
          id={`sandbox-panel-${activeTab}`}
          aria-labelledby={`sandbox-tab-${activeTab}`}
          className="min-w-0"
        >
          {activeTab === "module-a-qfx" ? (
            <QfxRiskSimulator
              key="module-a-qfx"
              locale={locale}
              copy={copy.moduleA}
              sharedCopy={copy}
              simulationBanner={simulationBanner}
            />
          ) : null}
          {activeTab === "module-b-ledger" ? (
            <LedgerAuditSimulator
              key="module-b-ledger"
              locale={locale}
              copy={copy.moduleB}
              sharedCopy={copy}
              simulationBanner={simulationBanner}
            />
          ) : null}
          {activeTab === "module-c-guardrail" ? (
            <GuardrailSimulator
              key="module-c-guardrail"
              locale={locale}
              copy={copy.moduleC}
              sharedCopy={copy}
              simulationBanner={simulationBanner}
            />
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
