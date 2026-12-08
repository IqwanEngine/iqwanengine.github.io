import {
  Container,
  LinkButton,
  Panel,
  PanelBody,
  PanelHeader,
  Section,
  SectionHeader,
  TelemetryBadge,
} from "@/components/ui";
import { getSecurityPostureContent } from "@/data/security-posture";
import { buildLocalePath } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";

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
  const CspHeading = mode === "full" ? "h2" : "h3";
  const CspSubHeading = mode === "full" ? "h3" : "h4";

  return (
    <Section
      id="security"
      spacing={mode === "full" ? "spacious" : "default"}
      className="relative isolate overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
    >
      {/* Ambient Telemetry Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[26rem] w-[52rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.09)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Container className="space-y-12">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          as={mode === "full" ? "h1" : "h2"}
          actions={
            <TelemetryBadge variant="operational">
              {content.badge}
            </TelemetryBadge>
          }
        />

        {/* Honest Trust Boundary Banner */}
        <div
          role="note"
          className="relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--accent-gold)]/35 bg-[var(--bg-surface)] px-5 py-4 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.65)] sm:px-6 sm:py-5"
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

        {/* 4 Security & Privacy Architecture Pillars */}
        <div className="grid gap-5 md:grid-cols-2">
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
              <PanelBody className="relative flex flex-1 flex-col gap-4 p-5 sm:p-6">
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

        {/* CSP Nonce & Dynamic Rendering Trade-Off Panel */}
        <div className="relative shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
          <Panel>
            <PanelHeader
              title={content.cspSection.eyebrow}
              meta={
                <TelemetryBadge variant="gold">
                  {content.cspSection.badge}
                </TelemetryBadge>
              }
            />
            <PanelBody className="relative space-y-6 overflow-hidden p-5 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/35 to-transparent"
              />

              <div className="max-w-3xl space-y-2">
                <CspHeading className="text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                  {content.cspSection.title}
                </CspHeading>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {content.cspSection.summary}
                </p>
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5 lg:col-span-2">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-0.5 bg-[var(--status-operational)]/75"
                  />
                  <div className="space-y-3 pl-1.5">
                    <CspSubHeading className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-primary)] uppercase">
                      {content.cspSection.tradeoffHeading}
                    </CspSubHeading>
                    <ul className="space-y-2.5">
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

                <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/65"
                  />
                  <div className="space-y-2.5 pl-1.5">
                    <CspSubHeading className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                      {content.cspSection.staticAlternativeHeading}
                    </CspSubHeading>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                      {content.cspSection.staticAlternativeBody}
                    </p>
                  </div>
                </div>
              </div>
            </PanelBody>
          </Panel>
        </div>

        {mode === "full" ? (
          <>
            {/* Configured HTTP Security Headers Table */}
            <div className="relative shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
              <Panel>
                <PanelHeader title={content.headersSection.eyebrow} />
                <PanelBody className="relative space-y-5 overflow-hidden p-5 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent"
                  />

                  <div className="max-w-3xl space-y-1.5">
                    <h2 className="text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                      {content.headersSection.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                      {content.headersSection.note}
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]">
                    <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                          <th className="px-4 py-3.5 font-semibold">
                            {content.headersSection.columnHeader}
                          </th>
                          <th className="px-4 py-3.5 font-semibold">
                            {content.headersSection.columnValue}
                          </th>
                          <th className="px-4 py-3.5 font-semibold">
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
                            <td className="px-4 py-3.5 font-mono font-medium whitespace-nowrap text-[var(--accent-gold)]">
                              {row.header}
                            </td>
                            <td className="max-w-xs px-4 py-3.5">
                              <code className="inline-block rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[11px] leading-relaxed break-words text-[var(--text-primary)]">
                                {row.value}
                              </code>
                            </td>
                            <td className="px-4 py-3.5 leading-relaxed text-[var(--text-secondary)]">
                              {row.purpose}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </PanelBody>
              </Panel>
            </div>

            {/* Privacy Minimization & 30-Day Retention */}
            <div className="relative shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
              <Panel>
                <PanelHeader
                  title={content.privacySection.eyebrow}
                  meta={
                    <TelemetryBadge variant="operational">
                      {content.privacySection.badge}
                    </TelemetryBadge>
                  }
                />
                <PanelBody className="relative space-y-5 overflow-hidden p-5 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent"
                  />

                  <h2 className="text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                    {content.privacySection.title}
                  </h2>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {content.privacySection.items.map((item, idx) => (
                      <div
                        key={item.label}
                        className="group relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 transition-colors duration-200 hover:border-[var(--accent-gold)]/40 hover:bg-[var(--bg-surface)]/35 sm:p-5"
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
            </div>

            {/* Supabase Access & RLS Pre-Launch Requirements */}
            <div className="relative shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
              <Panel>
                <PanelHeader
                  title={content.supabaseRlsSection.eyebrow}
                  meta={
                    <TelemetryBadge variant="warning">
                      {content.supabaseRlsSection.badge}
                    </TelemetryBadge>
                  }
                />
                <PanelBody className="relative space-y-5 overflow-hidden p-5 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--status-warning)]/40 to-transparent"
                  />

                  <h2 className="text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                    {content.supabaseRlsSection.title}
                  </h2>

                  <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--status-warning)]/35 bg-[var(--bg-obsidian)] px-4 py-3.5">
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

                  <ul className="grid gap-2.5">
                    {content.supabaseRlsSection.requirements.map((req, idx) => (
                      <li
                        key={req}
                        className="flex items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--accent-gold)]/35"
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
                </PanelBody>
              </Panel>
            </div>

            {/* Verification Status Matrix */}
            <div className="relative shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
              <Panel>
                <PanelHeader title={content.verificationMatrix.eyebrow} />
                <PanelBody className="relative space-y-5 overflow-hidden p-5 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-transparent"
                  />

                  <div className="max-w-3xl space-y-1.5">
                    <h2 className="text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                      {content.verificationMatrix.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {content.verificationMatrix.description}
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]">
                    <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                          <th className="px-4 py-3.5 font-semibold">
                            {content.verificationMatrix.columnLayer}
                          </th>
                          <th className="px-4 py-3.5 font-semibold">
                            {content.verificationMatrix.columnControl}
                          </th>
                          <th className="px-4 py-3.5 font-semibold">
                            {content.verificationMatrix.columnStatus}
                          </th>
                          <th className="px-4 py-3.5 font-semibold">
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
                            <td className="px-4 py-3.5 font-mono font-medium whitespace-nowrap text-[var(--text-primary)]">
                              {row.layer}
                            </td>
                            <td className="px-4 py-3.5 text-[var(--text-secondary)]">
                              {row.control}
                            </td>
                            <td className="px-4 py-3.5 whitespace-nowrap">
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
                            <td className="px-4 py-3.5 leading-relaxed text-[var(--text-muted)]">
                              {row.evidenceNote}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </PanelBody>
              </Panel>
            </div>

            {/* Full Mode Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-6">
              <LinkButton href={homePath} variant="secondary">
                {content.ctas.backHome}
              </LinkButton>
              <div className="flex flex-wrap items-center gap-3">
                <LinkButton href={`${homePath}#sandbox`} variant="ghost">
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
          <div className="relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.65)] sm:px-6">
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
  );
}
