// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/home/SystemsShowcase.tsx
// Purpose: 3D Perspective Gallery of Deployed Systems
// ==========================================
import Link from "next/link";
import { Container, Section, SectionHeader } from "@/components/ui";
import type { Messages } from "@/data/messages";
import { getPortfolioProjects } from "@/data/portfolioEvidence";
import { buildLocalePath } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";

const SHOWCASE_TARGETS: Array<{
  id: string;
  anchor: string;
  index: string;
  roleEn: string;
  roleMs: string;
}> = [
  {
    id: "owlfx-web",
    anchor: "#system-01-owlfx",
    index: "SYSTEM 01",
    roleEn: "MIB / BROKER OPS",
    roleMs: "MIB / OPERASI BROKER",
  },
  {
    id: "owlalgo-tv",
    anchor: "#system-02-qfx",
    index: "PROJECT 01",
    roleEn: "PINE / QUANT",
    roleMs: "PINE / KUANT",
  },
  {
    id: "iqwanengine-fx",
    anchor: "#system-02-qfx",
    index: "SYSTEM 02",
    roleEn: "EXECUTION BRIDGE",
    roleMs: "JAMBATAN PELAKSANAAN",
  },
  {
    id: "atommota-ecosystem",
    anchor: "#system-03-atommota",
    index: "SYSTEM 03",
    roleEn: "COMMUNITY AI",
    roleMs: "AI KOMUNITI",
  },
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
    return { project, href: `${projectsPath}${target.anchor}`, target };
  }).filter(
    (
      item,
    ): item is {
      project: (typeof projects)[number];
      href: string;
      target: (typeof SHOWCASE_TARGETS)[number];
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
        <div className="h-[24rem] w-[52rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.10)_0%,transparent_70%)] blur-3xl" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-64 bg-[linear-gradient(180deg,transparent,rgba(56,189,248,0.05))]"
      />

      <Container className="space-y-6">
        <SectionHeader
          eyebrow={messages.eyebrow}
          title={messages.title}
          description={messages.description}
        />

        <div className="scene-3d">
          <div className="grid gap-4 md:grid-cols-2">
            {items.map(({ project, href, target }) => {
              const thumbnail = project.images[0]
                ? encodeURI(project.images[0])
                : "";

              return (
                <Link
                  key={project.id}
                  href={href}
                  className="group glass-3d monolith-card monolith-card-deep relative flex h-full flex-col overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/55 to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-100"
                  />

                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/8 bg-[var(--bg-obsidian)]">
                    {thumbnail ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={thumbnail}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                    ) : null}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b14] via-black/10 to-black/35"
                    />

                    <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-md border border-[var(--accent-gold)]/40 bg-black/70 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase backdrop-blur-md">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"
                      />
                      {target.index}
                    </span>

                    <span className="absolute top-3 right-3 inline-flex items-center rounded-md border border-white/15 bg-black/65 px-2 py-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--text-secondary)] uppercase backdrop-blur-md">
                      {project.status}
                    </span>

                    <span className="depth-chip absolute bottom-3 left-3 inline-flex items-center rounded-md border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[var(--accent-cyan)] uppercase backdrop-blur-md">
                      {locale === "ms" ? target.roleMs : target.roleEn}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-2.5 p-3.5 sm:p-4">
                    <h3 className="font-display text-sm leading-snug font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
                      {project.title}
                    </h3>

                    <p className="font-mono text-[10px] leading-relaxed text-[var(--accent-gold)]">
                      {project.metrics}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/80 px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span className="mt-auto inline-flex items-center justify-between gap-2 border-t border-white/8 pt-2.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--text-secondary)] uppercase transition-colors duration-200 group-hover:text-[var(--accent-gold)]">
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
        </div>
      </Container>
    </Section>
  );
}
