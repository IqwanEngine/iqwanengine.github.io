// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/security/SecurityOverview.tsx
// Purpose: Human-First Security Overview with Collapsible Technical Specs
// ==========================================
import {
  Container,
  LinkButton,
  Panel,
  PanelBody,
  PanelHeader,
  Section,
  TelemetryBadge,
} from "@/components/ui";
import { getSecurityPostureContent } from "@/data/security-posture";
import { buildLocalePath } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";
import { SecurityHero } from "./SecurityHero";

export interface SecurityOverviewProps {
  locale: SupportedLocale;
  mode?: "featured" | "full";
}

export function SecurityOverview({
  locale,
  mode = "full",
}: SecurityOverviewProps) {
  const content = getSecurityPostureContent(locale);
  const homePath = buildLocalePath(locale);
  const sandboxPath = buildLocalePath(locale, "/sandbox");
  const isFull = mode === "full";

  return (
    <>
      <SecurityHero content={content} compact={!isFull} />

      <Section
        id="security"
        spacing="default"
        className="relative isolate overflow-hidden bg-[var(--bg-obsidian)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
        >
          <div className="h-[24rem] w-[48rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] blur-3xl" />
        </div>

        <Container className="space-y-8">
          {/* Honest Trust Boundary Banner */}
          <div
            role="note"
            className="relative overflow-hidden rounded-xl border border-[var(--accent-gold)]/35 bg-[var(--bg-surface)]/70 px-4 py-3.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.65)] sm:px-5 sm:py-4"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/45 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]"
            />
            <div className="space-y-1.5 pl-1.5">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="relative flex h-2 w-2 shrink-0"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-gold)] opacity-55" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-gold)]" />
                </span>
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                  {content.boundaryNoticeTitle}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {content.boundaryNoticeBody}
              </p>
            </div>
          </div>

          {/* Human-First Security Pillars */}
          <section className="space-y-4" aria-labelledby="security-pillars-heading">
            <div className="max-w-2xl space-y-2">
              <h2
                id="security-pillars-heading"
                className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl"
              >
                {content.hero.pillarsHeading}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {content.hero.pillarsIntro}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {content.pillars.map((pillar) => (
                <Panel
                  key={pillar.id}
                  className="group flex h-full flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-gold)]/40 hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.75)]"
                >
                  <PanelHeader
                    title={pillar.title}
                    meta={
                      <TelemetryBadge variant="neutral">
                        {pillar.code}
                      </TelemetryBadge>
                    }
                  />
                  <PanelBody className="relative flex flex-1 flex-col gap-3.5 p-4 sm:p-6">
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pillar.summary}
                    </p>

                    <ul className="flex-1 space-y-2.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
                      {pillar.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-muted)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]/75"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/30 to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                    />
                  </PanelBody>
                </Panel>
              ))}
            </div>
          </section>

          {isFull ? (
            <>
              {/* Privacy & Retention */}
              <Panel>
                <PanelHeader
                  title={content.privacySection.eyebrow}
                  meta={
                    <TelemetryBadge variant="operational">
                      {content.privacySection.badge}
                    </TelemetryBadge>
                  }
                />
                <PanelBody className="relative space-y-4 p-4 sm:p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent"
                  />

                  <h2 className="text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                    {content.privacySection.title}
                  </h2>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {content.privacySection.items.map((item, idx) => (
                      <div
                        key={item.label}
                        className="group relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 transition-colors duration-200 hover:border-[var(--accent-gold)]/40 sm:p-5"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-gold)]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px flex-1 bg-[var(--border-hairline)] transition-colors duration-200 group-hover:bg-[var(--accent-gold)]/35"
                          />
                        </div>
                        <h3 className="mt-3 font-mono text-xs font-semibold text-[var(--text-primary)]">
                          {item.label}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </PanelBody>
              </Panel>

              {/* Collapsible Technical Specs */}
              <details className="group relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/60 shadow-[0_18px_44px_-26px_rgba(0,0,0,0.7)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/35 to-transparent"
                />
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:p-6 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-dim)] text-[var(--accent-gold)]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m9 8-4 4 4 4M15 8l4 4-4 4M13 5l-2 14" />
                      </svg>
                    </span>

                    <span className="block space-y-1">
                      <span className="block font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                        {content.hero.engineersLabel}
                      </span>
                      <span className="block text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                        {content.hero.specsAccordionTitle}
                      </span>
                      <span className="block max-w-2xl text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                        {content.hero.specsAccordionDescription}
                      </span>
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-open:rotate-180"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6l5 5 5-5" />
                    </svg>
                  </span>
                </summary>

                <div className="space-y-5 border-t border-[var(--border-hairline)] p-4 sm:p-6">
                  {/* CSP Architecture */}
                  <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/75"
                    />
                    <div className="space-y-4 pl-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                          {content.cspSection.eyebrow}
                        </p>
                        <TelemetryBadge variant="gold">
                          {content.cspSection.badge}
                        </TelemetryBadge>
                      </div>

                      <div className="max-w-3xl space-y-2">
                        <h3 className="text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
                          {content.cspSection.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                          {content.cspSection.summary}
                        </p>
                      </div>

                      <div className="grid gap-3 lg:grid-cols-3">
                        <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 p-4 lg:col-span-2">
                          <div
                            aria-hidden="true"
                            className="absolute inset-y-0 left-0 w-0.5 bg-[var(--status-operational)]/75"
                          />
                          <div className="space-y-2.5 pl-1.5">
                            <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-primary)] uppercase">
                              {content.cspSection.tradeoffHeading}
                            </h4>
                            <ul className="space-y-2">
                              {content.cspSection.tradeoffPoints.map((point) => (
                                <li
                                  key={point}
                                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-operational)]"
                                  />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 p-4">
                          <div
                            aria-hidden="true"
                            className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/65"
                          />
                          <div className="space-y-2 pl-1.5">
                            <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                              {content.cspSection.staticAlternativeHeading}
                            </h4>
                            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                              {content.cspSection.staticAlternativeBody}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* HTTP Headers */}
                  <div className="space-y-3">
                    <div className="max-w-3xl space-y-1.5">
                      <h3 className="text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
                        {content.headersSection.eyebrow}{" // "}{content.headersSection.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                        {content.headersSection.note}
                      </p>
                    </div>

                    {/* Desktop table */}
                    <div className="hidden overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] md:block">
                      <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                            <th className="px-4 py-3 font-semibold">
                              {content.headersSection.columnHeader}
                            </th>
                            <th className="px-4 py-3 font-semibold">
                              {content.headersSection.columnValue}
                            </th>
                            <th className="px-4 py-3 font-semibold">
                              {content.headersSection.columnPurpose}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-hairline)]">
                          {content.headersSection.rows.map((row) => (
                            <tr
                              key={row.header}
                              className="align-top transition-colors duration-150 hover:bg-[var(--bg-surface)]/45"
                            >
                              <td className="px-4 py-3 font-mono font-medium whitespace-nowrap text-[var(--accent-gold)]">
                                {row.header}
                              </td>
                              <td className="max-w-xs px-4 py-3">
                                <code className="inline-block rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[11px] leading-relaxed break-words text-[var(--text-primary)]">
                                  {row.value}
                                </code>
                              </td>
                              <td className="px-4 py-3 leading-relaxed text-[var(--text-secondary)]">
                                {row.purpose}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile stacked cards */}
                    <ul className="grid gap-2.5 md:hidden">
                      {content.headersSection.rows.map((row) => (
                        <li
                          key={row.header}
                          className="flex flex-col gap-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4"
                        >
                          <p className="font-mono text-xs font-semibold text-[var(--accent-gold)]">
                            {row.header}
                          </p>
                          <code className="block rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-2 font-mono text-[11px] leading-relaxed break-all text-[var(--text-primary)]">
                            {row.value}
                          </code>
                          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                            {row.purpose}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Database RLS Requirements */}
                  <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
                        {content.supabaseRlsSection.title}
                      </h3>
                      <TelemetryBadge variant="warning">
                        {content.supabaseRlsSection.badge}
                      </TelemetryBadge>
                    </div>

                    <div className="mt-3 relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--status-warning)]/35 bg-[var(--bg-surface)]/45 px-3.5 py-3">
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-0.5 bg-[var(--status-warning)]"
                      />
                      <div className="flex items-start gap-3 pl-1">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--status-warning)]"
                        />
                        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                          {content.supabaseRlsSection.honestyBanner}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-3 grid gap-2.5">
                      {content.supabaseRlsSection.requirements.map((req, idx) => (
                        <li
                          key={req}
                          className="flex items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/35 px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 font-mono text-[11px] font-semibold text-[var(--accent-gold)]"
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Verification Matrix */}
                  <div className="space-y-3">
                    <div className="max-w-3xl space-y-1.5">
                      <h3 className="text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
                        {content.verificationMatrix.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {content.verificationMatrix.description}
                      </p>
                    </div>

                    {/* Desktop table */}
                    <div className="hidden overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] md:block">
                      <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                            <th className="px-4 py-3 font-semibold">
                              {content.verificationMatrix.columnLayer}
                            </th>
                            <th className="px-4 py-3 font-semibold">
                              {content.verificationMatrix.columnControl}
                            </th>
                            <th className="px-4 py-3 font-semibold">
                              {content.verificationMatrix.columnStatus}
                            </th>
                            <th className="px-4 py-3 font-semibold">
                              {content.verificationMatrix.columnEvidence}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-hairline)]">
                          {content.verificationMatrix.rows.map((row) => (
                            <tr
                              key={row.id}
                              className="align-top transition-colors duration-150 hover:bg-[var(--bg-surface)]/45"
                            >
                              <td className="px-4 py-3 font-mono font-medium whitespace-nowrap text-[var(--text-primary)]">
                                {row.layer}
                              </td>
                              <td className="px-4 py-3 text-[var(--text-secondary)]">
                                {row.control}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                <TelemetryBadge
                                  variant={
                                    row.status === "VERIFIED_IN_BUILD"
                                      ? "operational"
                                      : "warning"
                                  }
                                >
                                  {row.statusLabel}
                                </TelemetryBadge>
                              </td>
                              <td className="px-4 py-3 leading-relaxed text-[var(--text-muted)]">
                                {row.evidenceNote}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile stacked cards */}
                    <ul className="grid gap-2.5 md:hidden">
                      {content.verificationMatrix.rows.map((row) => (
                        <li
                          key={row.id}
                          className="flex flex-col gap-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                              {row.layer}
                            </span>
                            <TelemetryBadge
                              variant={
                                row.status === "VERIFIED_IN_BUILD"
                                  ? "operational"
                                  : "warning"
                              }
                            >
                              {row.statusLabel}
                            </TelemetryBadge>
                          </div>
                          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                            {row.control}
                          </p>
                          <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                            {row.evidenceNote}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>

              {/* Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-6">
                <LinkButton href={homePath} variant="secondary">
                  {content.ctas.backHome}
                </LinkButton>
                <div className="flex flex-wrap items-center gap-3">
                  <LinkButton href={sandboxPath} variant="ghost">
                    {content.ctas.exploreSandbox}
                  </LinkButton>
                  <LinkButton
                    href={buildLocalePath(locale, "/contact")}
                    variant="ghost"
                  >
                    {content.ctas.contactEnquiry}
                  </LinkButton>
                </div>
              </div>
            </>
          ) : (
            <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 px-4 py-4 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.65)] sm:px-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/35 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/75"
              />
              <div className="flex flex-col gap-4 pl-1.5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {content.supabaseRlsSection.honestyBanner}
                </p>
                <div className="shrink-0">
                  <LinkButton
                    href={buildLocalePath(locale, "/security")}
                    variant="secondary"
                    size="sm"
                  >
                    {content.ctas.viewFullSecurity}
                  </LinkButton>
                </div>
              </div>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
