// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/security/SecurityHero.tsx
// Purpose: Human-First Security Hero with Animated Shield & 4-Layer Flow
// ==========================================
import {
  Container,
  Panel,
  PanelBody,
  Section,
  TelemetryBadge,
} from "@/components/ui";
import type { SecurityPostureContent } from "@/data/security-posture";
import { SecurityShieldStack } from "./SecurityShieldStack";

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
          <div className="flex flex-col gap-3 lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--accent-gold)] uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-gold)]"
              />
              {content.eyebrow}
            </p>

            <Heading className="page-display text-[var(--text-primary)]">
              {content.title}
            </Heading>

            <p className="max-w-2xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {content.description}
            </p>

            <div className="pt-1">
              <TelemetryBadge variant="operational">
                {content.badge}
              </TelemetryBadge>
            </div>
          </div>

          {/* Interactive floating glass shield + 4-layer flow */}
          <div className="lg:col-span-5">
            <Panel className="glass-3d relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border-white/10">
              <PanelBody className="relative flex flex-col gap-3 p-3.5 sm:p-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/45 to-transparent"
                />

                <div className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-dim)] text-[var(--accent-gold)]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    >
                      <path d="M12 3l7 3v5c0 4.6-3 8-7 10-4-2-7-5.4-7-10V6l7-3Z" />
                      <path d="M9 12l2 2 4-4" strokeLinecap="round" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[9px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      {content.hero.flowLabel}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                      {content.boundaryNoticeTitle}
                    </p>
                  </div>
                </div>

                <SecurityShieldStack layers={content.hero.flowLayers} />
              </PanelBody>
            </Panel>
          </div>
        </div>
      </Container>
    </Section>
  );
}
