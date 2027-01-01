// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/home/PortalCards.tsx
// Purpose: Three Floating 3D Monolith Portals with Animated Rings
// ==========================================
import Link from "next/link";
import { Container, Section } from "@/components/ui";
import type { Messages } from "@/data/messages";
import { buildLocalePath } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";

type PortalId = "projects" | "sandbox" | "security";

function PortalIcon({ id }: { id: PortalId }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className="h-9 w-9 shrink-0 drop-shadow-[0_0_18px_rgba(229,185,76,0.25)]"
      fill="none"
    >
      <circle
        cx="20"
        cy="20"
        r="16"
        stroke="var(--border-active)"
        strokeWidth="1"
        strokeDasharray="3 5"
        className="portal-ring"
      />
      <circle
        cx="20"
        cy="20"
        r="11"
        stroke="var(--accent-gold)"
        strokeOpacity="0.4"
        strokeWidth="1"
      />
      <circle
        cx="20"
        cy="20"
        r="18.5"
        stroke="var(--accent-cyan)"
        strokeOpacity="0.16"
        strokeWidth="0.8"
      />

      {id === "projects" ? (
        <g
          stroke="var(--accent-gold)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 13.5 26.5 17 20 20.5 13.5 17 20 13.5Z" />
          <path d="M13.5 21 20 24.5 26.5 21" />
          <path d="M13.5 24.5 20 28 26.5 24.5" />
        </g>
      ) : null}

      {id === "sandbox" ? (
        <g>
          <circle
            cx="20"
            cy="20"
            r="3"
            fill="var(--accent-gold)"
            className="portal-dot"
          />
          <path
            d="M16 16.5a5.5 5.5 0 0 0 0 7M24 16.5a5.5 5.5 0 0 1 0 7"
            stroke="var(--accent-gold)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      ) : null}

      {id === "security" ? (
        <g>
          <path
            d="M20 13.5 25.5 15.5v4.2c0 3.1-2.1 5.6-5.5 6.8-3.4-1.2-5.5-3.7-5.5-6.8v-4.2L20 13.5Z"
            stroke="var(--accent-gold)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle
            cx="20"
            cy="20"
            r="1.5"
            fill="var(--accent-gold)"
            className="portal-dot"
          />
        </g>
      ) : null}
    </svg>
  );
}

export interface PortalCardsProps {
  locale: SupportedLocale;
  messages: Messages["homePage"]["portals"];
}

export function PortalCards({ locale, messages }: PortalCardsProps) {
  const hrefs: Record<PortalId, string> = {
    projects: buildLocalePath(locale, "/projects"),
    sandbox: buildLocalePath(locale, "/sandbox"),
    security: buildLocalePath(locale, "/security"),
  };

  return (
    <Section
      spacing="default"
      className="relative isolate overflow-hidden bg-[var(--bg-obsidian)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-72 bg-[radial-gradient(ellipse_at_50%_100%,rgba(56,189,248,0.10),transparent_65%)]"
      />

      <Container className="space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[var(--accent-gold)] uppercase">
            {messages.eyebrow}
          </p>
          <h2 className="section-display text-[var(--text-primary)]">
            {messages.title}
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            {messages.description}
          </p>
        </div>

        <div className="scene-3d">
          <div className="grid gap-4 md:grid-cols-3">
            {messages.items.map((item, index) => (
              <Link
                key={item.id}
                href={hrefs[item.id]}
                className="group aurora-ring glass-3d monolith-card monolith-card-deep relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:p-5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(229,185,76,0.14),transparent_68%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="flex items-center justify-between gap-3">
                  <PortalIcon id={item.id} />
                  <span className="font-mono text-[9px] font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                    {`0${index + 1} // PORTAL`}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-semibold tracking-tight text-[var(--text-primary)] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                    {item.description}
                  </p>
                </div>

                <span className="mt-auto inline-flex items-center justify-between gap-2 border-t border-white/8 pt-3 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
                  <span>{item.cta}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1.5"
                  >
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
