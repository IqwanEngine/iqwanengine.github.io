import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Container,
  LinkButton,
  Panel,
  PanelBody,
  PanelHeader,
  Section,
  SectionHeader,
} from "@/components/ui";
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
      className="relative isolate overflow-hidden bg-[var(--bg-obsidian)]"
    >
      {/* Ambient Telemetry Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[26rem] w-[52rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.09)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Container className="space-y-16">
        {/* Capabilities Matrix */}
        <div>
          <SectionHeader
            eyebrow={messages.eyebrow}
            title={messages.title}
            description={messages.description}
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {messages.groups.map((group, idx) => (
              <Card
                key={group.id}
                surface="surface"
                className="group relative flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-gold)]/45 hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.75)]"
              >
                {/* Top Specular Hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/35 to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                />

                <CardHeader className="space-y-3 border-b border-[var(--border-hairline)] pb-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[var(--accent-gold)]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"
                      />
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
                    />
                  </div>
                  <CardTitle className="text-base tracking-tight text-[var(--text-primary)]">
                    {group.domain}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between gap-5 pt-4 text-sm">
                  {/* Scope */}
                  <div className="space-y-1.5">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      {messages.scopeLabel}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {group.scope}
                    </p>
                  </div>

                  {/* Evidence Callout Box */}
                  <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3.5 py-3">
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/70 transition-colors duration-200 group-hover:bg-[var(--accent-gold)]"
                    />
                    <div className="space-y-1 pl-1">
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                        {messages.evidenceLabel}
                      </p>
                      <p className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                        {group.evidence}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Operating Principles Panel */}
        <div className="relative shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
          <Panel>
            <PanelHeader
              title={messages.principlesEyebrow}
              meta={
                <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-2 py-0.5 font-mono text-[11px] tracking-wider text-[var(--accent-gold)]">
                  01–05
                </span>
              }
            />
            <PanelBody className="relative space-y-7 overflow-hidden p-5 sm:p-7">
              {/* Top Specular Hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/35 to-transparent"
              />

              <h2 className="max-w-2xl text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                {messages.principlesTitle}
              </h2>

              <ol className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
                {messages.principles.map((principle) => (
                  <li
                    key={principle.number}
                    className="group relative flex flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 transition-all duration-200 hover:border-[var(--accent-gold)]/45 hover:bg-[var(--bg-surface)]/40"
                  >
                    {/* Subtle Top Accent on Hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[var(--accent-gold)]/70 via-[var(--accent-gold)]/30 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    />

                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-gold)]">
                        {principle.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-[var(--border-hairline)] transition-colors duration-200 group-hover:bg-[var(--accent-gold)]/35"
                      />
                    </div>

                    <h3 className="mt-3 text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {principle.description}
                    </p>
                  </li>
                ))}
              </ol>

              {/* Footer Action Bar */}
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
