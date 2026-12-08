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
import {
  STATUS_BADGE_VARIANTS,
  getCaseStudies,
  getCaseStudiesSectionLabels,
} from "@/data/projects";
import { buildLocalePath } from "@/lib/i18n";
import type { CaseStudy, SupportedLocale } from "@/types/project";
import { DataFlowDiagram } from "./DataFlowDiagram";
import { ProjectCard } from "./ProjectCard";

export interface CaseStudySectionProps {
  locale: SupportedLocale;
  mode?: "featured" | "full";
}

export function CaseStudySection({
  locale,
  mode = "full",
}: CaseStudySectionProps) {
  const studies = getCaseStudies(locale);
  const labels = getCaseStudiesSectionLabels(locale);

  if (mode === "featured") {
    return (
      <Section
        id="projects"
        spacing="default"
        className="border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
      >
        <Container className="space-y-8">
          <SectionHeader
            eyebrow={labels.featuredEyebrow}
            title={labels.featuredTitle}
            description={labels.featuredDescription}
          />

          <div className="grid gap-5 md:grid-cols-2">
            {studies.map((study) => (
              <ProjectCard
                key={study.id}
                locale={locale}
                study={study}
                labels={labels}
              />
            ))}
          </div>

          <div className="flex justify-start">
            <LinkButton
              href={buildLocalePath(locale, "/projects")}
              variant="primary"
              size="md"
            >
              {labels.viewAllProjectsCta}
            </LinkButton>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section spacing="default" className="bg-[var(--bg-obsidian)]">
      <Container className="space-y-10">
        <header className="space-y-4">
          <SectionHeader
            eyebrow={labels.pageEyebrow}
            title={labels.pageTitle}
            description={labels.pageDescription}
            as="h1"
          />

          <p className="rounded-[var(--radius-sm)] border border-[rgb(245_158_11_/_35%)] bg-[var(--status-warning-dim)] px-4 py-3 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
            {labels.pageNotice}
          </p>

          <nav
            aria-label={labels.quickJumpLabel}
            className="flex flex-wrap items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3"
          >
            <span className="px-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
              {labels.quickJumpLabel}
            </span>
            {studies.map((study) => (
              <a
                key={study.id}
                href={`#${study.id}`}
                className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                {study.code} · {study.shortTitle}
              </a>
            ))}
          </nav>
        </header>

        <div className="space-y-10">
          {studies.map((study) => (
            <CaseStudyArticle key={study.id} study={study} labels={labels} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

interface CaseStudyArticleProps {
  study: CaseStudy;
  labels: ReturnType<typeof getCaseStudiesSectionLabels>;
}

function CaseStudyArticle({ study, labels }: CaseStudyArticleProps) {
  const statusVariant = STATUS_BADGE_VARIANTS[study.status];
  const statusText = labels.statusLabels[study.status];

  return (
    <article id={study.id} className="scroll-mt-24">
      <Panel>
        <PanelHeader
          title={`${study.code} // ${study.shortTitle}`}
          meta={
            <TelemetryBadge variant={statusVariant}>
              {statusText}
            </TelemetryBadge>
          }
        />

        <PanelBody className="space-y-8">
          {/* Header summary */}
          <div className="space-y-4 border-b border-[var(--border-hairline)] pb-6">
            <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {study.name}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {study.summary}
            </p>
            <div className="grid gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 text-xs sm:grid-cols-2">
              <div>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                  {labels.audienceLabel}
                </span>
                <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                  {study.audience}
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                  {labels.statusLabel}
                </span>
                <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                  {study.statusNote}
                </p>
              </div>
            </div>
            <ul
              className="flex flex-wrap gap-1.5"
              aria-label={study.shortTitle}
            >
              {study.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {/* Pillar 1: Challenge & Scope */}
          <section
            className="space-y-4"
            aria-labelledby={`${study.id}-challenge`}
          >
            <h3
              id={`${study.id}-challenge`}
              className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase"
            >
              {labels.pillars.challenge}
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {labels.fields.context}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {study.challenge.context}
                </p>
              </div>
              <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {labels.fields.problem}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {study.challenge.problem}
                </p>
              </div>
              <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {labels.fields.contribution}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {study.challenge.contribution}
                </p>
              </div>
            </div>
          </section>

          {/* Pillar 2: Architecture & Data Flow */}
          <section
            className="space-y-5"
            aria-labelledby={`${study.id}-architecture`}
          >
            <h3
              id={`${study.id}-architecture`}
              className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase"
            >
              {labels.pillars.architecture}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {study.architecture.overview}
            </p>

            {/* Components table */}
            <div className="space-y-2">
              <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                {labels.fields.components}
              </h4>
              <div className="overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)] font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                      <th className="px-4 py-2.5">
                        {labels.fields.componentNameHeader}
                      </th>
                      <th className="px-4 py-2.5">
                        {labels.fields.componentRoleHeader}
                      </th>
                      <th className="px-4 py-2.5 text-right">
                        {labels.statusLabel}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] bg-[var(--bg-surface)]">
                    {study.architecture.components.map((component) => {
                      const compStatus = component.status ?? study.status;
                      return (
                        <tr key={component.name}>
                          <td className="px-4 py-3 font-mono text-xs font-semibold text-[var(--text-primary)]">
                            {component.name}
                          </td>
                          <td className="px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {component.role}
                          </td>
                          <td className="px-4 py-3 text-right whitespace-nowrap">
                            <TelemetryBadge
                              variant={STATUS_BADGE_VARIANTS[compStatus]}
                            >
                              {labels.statusLabels[compStatus]}
                            </TelemetryBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Diagrams */}
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                {labels.fields.diagrams}
              </h4>
              <div
                className={
                  study.architecture.diagrams.length > 1
                    ? "grid gap-5 lg:grid-cols-2"
                    : "grid gap-5"
                }
              >
                {study.architecture.diagrams.map((diagram) => (
                  <DataFlowDiagram key={diagram.id} diagram={diagram} />
                ))}
              </div>
            </div>

            {/* Migration Path (System 02) */}
            {study.architecture.migrationPath ? (
              <div className="space-y-4 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
                <div className="space-y-1">
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
                    {study.architecture.migrationPath.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {study.architecture.migrationPath.intro}
                  </p>
                </div>

                <div className="overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)]">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                        <th className="px-3.5 py-2">
                          {labels.fields.migrationStageHeader}
                        </th>
                        <th className="px-3.5 py-2">
                          {labels.fields.migrationChoiceHeader}
                        </th>
                        <th className="px-3.5 py-2">
                          {labels.fields.migrationDescriptionHeader}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-hairline)]">
                      {study.architecture.migrationPath.rows.map((row) => (
                        <tr key={row.stage}>
                          <td className="px-3.5 py-2.5 font-mono font-semibold text-[var(--text-primary)] whitespace-nowrap">
                            {row.stage}
                          </td>
                          <td className="px-3.5 py-2.5 text-[var(--text-secondary)]">
                            {row.deploymentChoice}
                          </td>
                          <td className="px-3.5 py-2.5 text-[var(--text-secondary)]">
                            {row.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-2">
                  <h5 className="font-mono text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                    {labels.fields.operationalNotesTitle}
                  </h5>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {study.architecture.migrationPath.operationalNotes.map(
                      (note) => (
                        <li key={note} className="flex gap-2">
                          <span
                            aria-hidden="true"
                            className="font-mono text-[var(--accent-gold)]"
                          >
                            ›
                          </span>
                          <span>{note}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </div>
            ) : null}

            {/* Subprojects (System 04) */}
            {study.architecture.subprojects ? (
              <div className="space-y-3">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {labels.fields.subprojectsTitle}
                </h4>
                <div className="grid gap-4 md:grid-cols-2">
                  {study.architecture.subprojects.map((sub) => (
                    <div
                      key={sub.id}
                      className="flex flex-col justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[var(--accent-gold)]">
                            {`${sub.code} // ${sub.name}`}
                          </span>
                          <TelemetryBadge
                            variant={STATUS_BADGE_VARIANTS[sub.status]}
                          >
                            {labels.statusLabels[sub.status]}
                          </TelemetryBadge>
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                          {sub.summary}
                        </p>
                        <ul className="space-y-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {sub.highlights.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span
                                aria-hidden="true"
                                className="font-mono text-[var(--accent-gold)]"
                              >
                                ·
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {sub.disclaimer ? (
                        <p className="rounded-[var(--radius-sm)] border border-[rgb(245_158_11_/_30%)] bg-[var(--status-warning-dim)] px-3 py-2 text-[11px] leading-relaxed text-[var(--text-primary)]">
                          {sub.disclaimer}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </section>

          {/* Pillar 3: Security & Operational Controls */}
          <section
            className="space-y-3"
            aria-labelledby={`${study.id}-controls`}
          >
            <h3
              id={`${study.id}-controls`}
              className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase"
            >
              {labels.pillars.controls}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {study.controls.summary}
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {study.controls.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-[var(--status-operational)]"
                  >
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Pillar 4: Outcome, Evidence & Limitations */}
          <section
            className="space-y-4"
            aria-labelledby={`${study.id}-outcome`}
          >
            <h3
              id={`${study.id}-outcome`}
              className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase"
            >
              {labels.pillars.outcomeAndEvidence}
            </h3>

            <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
              <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                {labels.fields.outcome}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                {study.outcomeAndEvidence.outcome}
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {labels.fields.evidenceChecklist}
                </h4>
                <ul className="mt-3 space-y-2 text-xs">
                  {study.outcomeAndEvidence.evidenceChecklist.map((entry) => (
                    <li
                      key={entry.label}
                      className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-2 last:border-b-0 last:pb-0"
                    >
                      <span className="leading-relaxed text-[var(--text-secondary)]">
                        {entry.label}
                      </span>
                      <TelemetryBadge
                        variant={entry.verified ? "operational" : "neutral"}
                        className="shrink-0"
                      >
                        {entry.verified
                          ? labels.fields.evidenceVerified
                          : labels.fields.evidencePending}
                      </TelemetryBadge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {labels.fields.limitations}
                </h4>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {study.outcomeAndEvidence.limitations.map((limitation) => (
                    <li key={limitation} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="font-mono text-[var(--status-warning)]"
                      >
                        !
                      </span>
                      <span>{limitation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </PanelBody>
      </Panel>
    </article>
  );
}
