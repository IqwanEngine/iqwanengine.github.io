// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/security/SecurityHero.tsx
// Purpose: Human-First Security Hero with Animated Shield & 4-Layer Flow
// ==========================================
import { Container, Panel, PanelBody, Section, TelemetryBadge } from "@/components/ui";
import type { SecurityPostureContent } from "@/data/security-posture";

export interface SecurityHeroProps {
  content: SecurityPostureContent;
  compact?: boolean;
}

export function SecurityHero({ content, compact = false }: SecurityHeroProps) {
  const Heading = compact ? "h2" : "h1";

  return (
    <Section
      spacing="default"
      className="relative isolate overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_15%_0%,rgba(229,185,76,0.10),transparent_45%)]"
      />

      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Copy */}
          <div className="flex flex-col gap-3 lg:col-span-6">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--accent-gold)] uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-gold)]"
              />
              {content.eyebrow}
            </p>

            <Heading className="text-2xl leading-[1.15] font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
              {content.title}
            </Heading>

            <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {content.description}
            </p>

            <div className="pt-1">
              <TelemetryBadge variant="operational">
                {content.badge}
              </TelemetryBadge>
            </div>
          </div>

          {/* Shield + 4-Layer Flow */}
          <div className="lg:col-span-6">
            <Panel className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_24px_70px_-32px_rgba(0,0,0,0.75)]">
              <PanelBody className="relative flex flex-col gap-4 p-4 sm:p-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent"
                />

                <div className="flex items-center gap-4">
                  <svg
                    viewBox="0 0 120 120"
                    aria-hidden="true"
                    className="h-20 w-20 shrink-0 sm:h-24 sm:w-24"
                    fill="none"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      stroke="var(--border-active)"
                      strokeWidth="1"
                      strokeDasharray="4 6"
                      className="portal-ring"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="42"
                      stroke="var(--accent-gold)"
                      strokeWidth="1"
                      className="security-shield-pulse"
                    />
                    <path
                      d="M60 26 L86 36 V60 C86 76 75 88 60 94 C45 88 34 76 34 60 V36 L60 26 Z"
                      fill="var(--bg-elevated)"
                      stroke="var(--accent-gold)"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                    <rect
                      x="50"
                      y="55"
                      width="20"
                      height="16"
                      rx="3"
                      fill="var(--bg-obsidian)"
                      stroke="var(--accent-gold)"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M54 55 V50 a6 6 0 0 1 12 0 V55"
                      stroke="var(--accent-gold)"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <circle cx="60" cy="63" r="1.8" fill="var(--accent-gold)" />
                  </svg>

                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      {content.hero.flowLabel}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                      {content.boundaryNoticeTitle}
                    </p>
                  </div>
                </div>

                <ol className="flex flex-col gap-2">
                  {content.hero.flowLayers.map((layer, index) => (
                    <li
                      key={layer.id}
                      className="relative flex items-center gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/80 px-3 py-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--accent-gold)]/30 bg-[var(--accent-gold-dim)]"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)] security-step-dot security-step-${index + 1}`}
                        />
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] font-semibold tracking-wide text-[var(--text-primary)] sm:text-xs">
                          {layer.label}
                        </p>
                        <p className="text-[11px] leading-relaxed text-[var(--text-muted)] sm:text-xs">
                          {layer.caption}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="shrink-0 font-mono text-[11px] text-[var(--accent-gold)]/70"
                      >
                        {index < content.hero.flowLayers.length - 1 ? "↓" : "✓"}
                      </span>
                    </li>
                  ))}
                </ol>
              </PanelBody>
            </Panel>
          </div>
        </div>
      </Container>
    </Section>
  );
}
