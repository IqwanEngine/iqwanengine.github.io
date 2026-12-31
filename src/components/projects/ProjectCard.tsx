import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  LinkButton,
  TelemetryBadge,
} from "@/components/ui";
import { buildLocalePath } from "@/lib/i18n";
import { CLEAN_STATUS_VARIANTS } from "./projectMeta";
import type {
  CaseStudiesSectionLabels,
  CaseStudy,
  SupportedLocale,
} from "@/types/project";

export interface ProjectCardProps {
  locale: SupportedLocale;
  study: CaseStudy;
  labels: CaseStudiesSectionLabels;
}

export function ProjectCard({ locale, study, labels }: ProjectCardProps) {
  const statusVariant = CLEAN_STATUS_VARIANTS[study.status];
  const statusText = labels.statusCleanLabels[study.status];

  return (
    <Card
      surface="surface"
      className="group relative flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-gold)]/45 hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.75)]"
    >
      {/* Top Specular Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent opacity-65 transition-opacity duration-200 group-hover:opacity-100"
      />

      <CardHeader className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"
            />
            {study.code}
          </span>
          <TelemetryBadge variant={statusVariant}>{statusText}</TelemetryBadge>
        </div>
        <CardTitle className="text-lg leading-snug tracking-tight text-[var(--text-primary)]">
          {study.shortTitle}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4 pt-4">
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {study.summary}
        </p>

        {/* Audience Telemetry Box */}
        <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3.5 py-2.5">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/70 transition-colors duration-200 group-hover:bg-[var(--accent-gold)]"
          />
          <div className="flex flex-col gap-1 pl-1">
            <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
              {labels.audienceLabel}
            </span>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {study.audience}
            </p>
          </div>
        </div>

        <ul
          className="mt-auto flex flex-wrap gap-1.5 pt-1"
          aria-label={study.shortTitle}
        >
          {study.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors duration-150 group-hover:border-[var(--border-active)]"
            >
              {tag}
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)]/40 pt-4">
        <LinkButton
          href={`${buildLocalePath(locale, "/projects")}#${study.id}`}
          variant="secondary"
          size="sm"
          className="w-full"
        >
          {labels.viewCaseStudyCta}
        </LinkButton>
      </CardFooter>
    </Card>
  );
}
