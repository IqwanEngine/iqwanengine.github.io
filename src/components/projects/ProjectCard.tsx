import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  LinkButton,
  TelemetryBadge,
} from '@/components/ui';
import { STATUS_BADGE_VARIANTS } from '@/data/projects';
import { buildLocalePath } from '@/lib/i18n';
import type {
  CaseStudiesSectionLabels,
  CaseStudy,
  SupportedLocale,
} from '@/types/project';

export interface ProjectCardProps {
  locale: SupportedLocale;
  study: CaseStudy;
  labels: CaseStudiesSectionLabels;
}

export function ProjectCard({ locale, study, labels }: ProjectCardProps) {
  const statusVariant = STATUS_BADGE_VARIANTS[study.status];
  const statusText = labels.statusLabels[study.status];

  return (
    <Card surface="surface" className="flex h-full flex-col">
      <CardHeader className="space-y-3 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase">
            {study.code}
          </span>
          <TelemetryBadge variant={statusVariant}>{statusText}</TelemetryBadge>
        </div>
        <CardTitle className="text-lg leading-snug">{study.shortTitle}</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-0">
        <div className="space-y-3">
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {study.summary}
          </p>
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            <span className="font-mono text-[10px] tracking-wider uppercase">
              {labels.audienceLabel}:{' '}
            </span>
            {study.audience}
          </p>
        </div>

        <ul className="flex flex-wrap gap-1.5 pt-1" aria-label={study.shortTitle}>
          {study.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
            >
              {tag}
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="border-t border-[var(--border-hairline)] pt-4">
        <LinkButton
          href={`${buildLocalePath(locale, '/projects')}#${study.id}`}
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
