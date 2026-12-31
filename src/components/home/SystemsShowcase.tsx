// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/home/SystemsShowcase.tsx
// Purpose: Compact 2x2 Visual Showcase of Deployed Systems
// ==========================================
import Link from "next/link";
import { Container, Section, SectionHeader } from "@/components/ui";
import type { Messages } from "@/data/messages";
import { getPortfolioProjects } from "@/data/portfolioEvidence";
import { buildLocalePath } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";

const SHOWCASE_TARGETS: Array<{ id: string; anchor: string }> = [
  { id: "owlfx-web", anchor: "#system-01-owlfx" },
  { id: "owlalgo-tv", anchor: "#system-02-qfx" },
  { id: "iqwanengine-fx", anchor: "#system-02-qfx" },
  { id: "atommota-ecosystem", anchor: "#system-03-atommota" },
];

export interface SystemsShowcaseProps {
  locale: SupportedLocale;
  messages: Messages["homePage"]["showcase"];
}

export function SystemsShowcase({ locale, messages }: SystemsShowcaseProps) {
  const projects = getPortfolioProjects(locale);
  const projectsPath = buildLocalePath(locale, "/projects");

  const items = SHOWCASE_TARGETS.map((target) => {
    const project = projects.find((item) => item.id === target.id);
    if (!project) return null;
    return { project, href: `${projectsPath}${target.anchor}` };
  }).filter(
    (
      item,
    ): item is {
      project: (typeof projects)[number];
      href: string;
    } => item !== null,
  );

  return (
    <Section
      id="systems"
      spacing="default"
      className="relative isolate overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[22rem] w-[46rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Container className="space-y-6">
        <SectionHeader
          eyebrow={messages.eyebrow}
          title={messages.title}
          description={messages.description}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {items.map(({ project, href }) => {
            const thumbnail = project.images[0]
              ? encodeURI(project.images[0])
              : "";

            return (
              <Link
                key={project.id}
                href={href}
                className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent-gold)]/55 hover:shadow-[0_22px_48px_-24px_rgba(0,0,0,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/45 to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div className="relative aspect-video w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]">
                  {thumbnail ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={thumbnail}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : null}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20"
                  />

                  <span className="absolute top-3 left-3 inline-flex items-center rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/35 bg-black/70 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-gold)] uppercase backdrop-blur-md">
                    {project.status}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
                  <h3 className="text-sm leading-snug font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
                    {project.title}
                  </h3>

                  <p className="font-mono text-[11px] leading-relaxed text-[var(--accent-gold)]">
                    {project.metrics}
                  </p>

                  <span className="mt-auto inline-flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px] font-semibold tracking-wider text-[var(--text-secondary)] uppercase transition-colors duration-200 group-hover:text-[var(--accent-gold)]">
                    <span>{messages.viewDetailsCta}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
