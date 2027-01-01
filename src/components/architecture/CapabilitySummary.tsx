// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/architecture/CapabilitySummary.tsx
// Purpose: 3D Architectural Capability Grid — four institutional engineering pillars
// ==========================================
import {
  Container,
  LinkButton,
  Panel,
  PanelBody,
  PanelHeader,
  Section,
  SectionHeader,
} from "@/components/ui";
import { QuantitativeCoreCanvas } from "@/components/visuals/QuantitativeCoreCanvas";
import type { Messages } from "@/data/messages";
import { buildLocalePath } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";

export interface CapabilitySummaryProps {
  locale: SupportedLocale;
  messages: Messages["homePage"]["capabilities"];
}

export function CapabilitySummary({
  locale,
  messages,
}: CapabilitySummaryProps) {
  return (
    <Section
      spacing="default"
      className="relative isolate overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
    >
      <QuantitativeCoreCanvas
        variant="ambient"
        tone="cyan"
        interactive={false}
        className="-z-10 opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#070b14_0%,rgba(7,11,20,0.72)_35%,rgba(7,11,20,0.86)_100%)]"
      />

      <Container className="space-y-8">
        <SectionHeader
          eyebrow={messages.eyebrow}
          title={messages.title}
          description={messages.description}
        />

        <div className="scene-3d">
          <div className="grid gap-4 md:grid-cols-2">
            {messages.groups.map((group, idx) => (
              <article
                key={group.id}
                className="group glass-3d monolith-card monolith-card-deep relative flex flex-col overflow-hidden rounded-2xl"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/55 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(229,185,76,0.16),transparent_68%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative flex items-start justify-between gap-3 border-b border-white/8 px-4 py-3.5">
                  <div className="flex items-start gap-2.5">
                    <span className="font-display text-3xl leading-none font-semibold tracking-tighter text-[var(--accent-gold)]/85 sm:text-4xl">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="flex flex-col gap-0.5 pt-0.5">
                      <span className="font-mono text-[9px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                        {messages.pillarLabel}{" "}
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-base leading-tight font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                        {group.domain}
                      </h3>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-1 h-2 w-2 shrink-0 rotate-45 bg-[var(--accent-gold)]/80"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-3 px-4 py-4">
                  <div className="space-y-1">
                    <p className="font-mono text-[9px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                      {messages.scopeLabel}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                      {group.scope}
                    </p>
                  </div>

                  <ul className="grid grid-cols-2 gap-1.5">
                    {group.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-start gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/75 px-2 py-1.5 font-mono text-[10px] leading-snug text-[var(--text-secondary)] transition-colors duration-200 group-hover:border-[var(--border-active)] last:odd:col-span-2"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-cyan)]"
                        />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-auto overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 px-3 py-2.5">
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/80 transition-colors duration-200 group-hover:bg-[var(--accent-gold)]"
                    />
                    <div className="space-y-0.5 pl-1.5">
                      <p className="font-mono text-[9px] tracking-[0.16em] text-[var(--accent-gold)] uppercase">
                        {messages.evidenceLabel}
                      </p>
                      <p className="font-mono text-[10px] leading-relaxed text-[var(--text-secondary)]">
                        {group.evidence}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Operating Principles Panel */}
        <div className="relative scene-3d-tight">
          <Panel className="glass-3d rounded-2xl">
            <PanelHeader
              title={messages.principlesEyebrow}
              meta={
                <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-2 py-0.5 font-mono text-[11px] tracking-wider text-[var(--accent-gold)]">
                  01–05
                </span>
              }
            />
            <PanelBody className="relative space-y-5 overflow-hidden p-4 sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/35 to-transparent"
              />

              <h2 className="section-display max-w-2xl text-[var(--text-primary)]">
                {messages.principlesTitle}
              </h2>

              <ol className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-5">
                {messages.principles.map((principle) => (
                  <li
                    key={principle.number}
                    className="group relative flex flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/85 p-2.5 transition-all duration-300 last:odd:col-span-2 hover:-translate-y-1 hover:border-[var(--accent-gold)]/45 hover:bg-[var(--bg-surface)]/50 sm:p-3.5 lg:last:odd:col-span-1"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[var(--accent-gold)]/70 via-[var(--accent-gold)]/30 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    />

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-gold)] sm:text-xs">
                        {principle.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-[var(--border-hairline)] transition-colors duration-200 group-hover:bg-[var(--accent-gold)]/35"
                      />
                    </div>

                    <h3 className="mt-1.5 text-[12px] leading-snug font-semibold tracking-tight text-[var(--text-primary)] sm:mt-2.5 sm:text-[13px]">
                      {principle.title}
                    </h3>
                    <p className="mt-1 text-[10px] leading-relaxed text-[var(--text-secondary)] sm:mt-1.5 sm:text-[11px]">
                      {principle.description}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="flex flex-col gap-4 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
                  />
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    {messages.nextStepLabel}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <LinkButton
                    href={buildLocalePath(locale, "/projects")}
                    variant="primary"
                    size="sm"
                  >
                    {messages.exploreProjectsCta}
                  </LinkButton>
                  <LinkButton
                    href={buildLocalePath(locale, "/security")}
                    variant="secondary"
                    size="sm"
                  >
                    {messages.securityOverviewCta}
                  </LinkButton>
                </div>
              </div>
            </PanelBody>
          </Panel>
        </div>
      </Container>
    </Section>
  );
}
