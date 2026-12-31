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
import { CLEAN_STATUS_VARIANTS } from "./projectMeta";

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
        className="relative isolate overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
      >
        {/* Ambient Telemetry Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
        >
          <div className="h-[24rem] w-[48rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.09)_0%,transparent_70%)] blur-3xl" />
        </div>

        <Container className="space-y-10">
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

          <div className="flex flex-wrap items-center justify-start border-t border-[var(--border-hairline)] pt-6">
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
    <Section
      spacing="default"
      className="relative isolate overflow-hidden bg-[var(--bg-obsidian)]"
    >
      {/* Ambient Telemetry Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[28rem] w-[54rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.1)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Container className="space-y-12">
        <header className="space-y-6">
          <SectionHeader
            eyebrow={labels.pageEyebrow}
            title={labels.pageTitle}
            description={labels.pageDescription}
            as="h1"
          />

          {/* Telemetry Page Notice */}
          <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[rgb(245_158_11_/_35%)] bg-[var(--status-warning-dim)] px-4 py-3.5 sm:px-5">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-0.5 bg-[var(--status-warning)]"
            />
            <div className="flex items-start gap-3 pl-1">
              <span
                aria-hidden="true"
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--status-warning)]"
              />
              <p className="font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                {labels.pageNotice}
              </p>
            </div>
          </div>

          {/* Quick Jump Telemetry Index */}
          <nav
            aria-label={labels.quickJumpLabel}
            className="relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 shadow-[0_14px_34px_-24px_rgba(0,0,0,0.7)] sm:p-4"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/35 to-transparent"
            />
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]"
                />
                {labels.quickJumpLabel}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {studies.map((study) => (
                  <a
                    key={study.id}
                    href={`#${study.id}`}
                    className="group inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition-all duration-150 hover:border-[var(--accent-gold)]/60 hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    <span className="font-semibold text-[var(--accent-gold)]">
                      {study.code}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[var(--border-active)]"
                    >
                      ·
                    </span>
                    <span>{study.shortTitle}</span>
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </header>

        <div className="space-y-12">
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

export function CaseStudyArticle({ study, labels }: CaseStudyArticleProps) {
  const statusVariant = CLEAN_STATUS_VARIANTS[study.status];
  const statusText = labels.statusCleanLabels[study.status];

  return (
    <article
      id={study.id}
      className="scroll-mt-24 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]"
    >
      <Panel>
        <PanelHeader
          title={`${study.code} // ${study.shortTitle}`}
          meta={
            <TelemetryBadge variant={statusVariant}>
              {statusText}
            </TelemetryBadge>
          }
        />

        <PanelBody className="relative flex flex-col gap-9 overflow-hidden p-4 sm:p-6">
          {/* Top Specular Hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent"
          />

          {/* Header Summary */}
          <div className="flex flex-col gap-5 border-b border-[var(--border-hairline)] pb-7">
            <div className="max-w-3xl space-y-2.5">
              <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                {study.name}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                {study.summary}
              </p>
            </div>

            <div className="grid divide-y divide-[var(--border-hairline)] overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] text-xs sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="p-4">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]/80"
                  />
                  {labels.audienceLabel}
                </span>
                <p className="mt-1.5 leading-relaxed text-[var(--text-secondary)]">
                  {study.audience}
                </p>
              </div>
              <div className="p-4">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]/80"
                  />
                  {labels.statusLabel}
                </span>
                <p className="mt-1.5 leading-relaxed text-[var(--text-secondary)]">
                  {study.statusNote}
                </p>
              </div>
            </div>

            <ul className="flex flex-wrap gap-2" aria-label={study.shortTitle}>
              {study.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)]/40 hover:text-[var(--text-primary)]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {/* Pillar 1: Challenge & Scope */}
          <section
            className="flex flex-col gap-4"
            aria-labelledby={`${study.id}-challenge`}
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
              />
              <h3
                id={`${study.id}-challenge`}
                className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase"
              >
                {labels.pillars.challenge}
              </h3>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex flex-col gap-2.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold text-[var(--accent-gold)]">
                    01
                  </span>
                  <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {labels.fields.context}
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {study.challenge.context}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold text-[var(--accent-gold)]">
                    02
                  </span>
                  <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    {labels.fields.problem}
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {study.challenge.problem}
                </p>
              </div>

              <div className="relative flex flex-col gap-2.5 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/30 bg-[var(--bg-obsidian)] p-4 sm:p-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[var(--accent-gold)]/60 via-[var(--accent-gold)]/20 to-transparent"
                />
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold text-[var(--accent-gold)]">
                    03
                  </span>
                  <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                    {labels.fields.contribution}
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {study.challenge.contribution}
                </p>
              </div>
            </div>
          </section>

          {/* Pillar 2: Architecture & Data Flow */}
          <section
            className="flex flex-col gap-6"
            aria-labelledby={`${study.id}-architecture`}
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
              />
              <h3
                id={`${study.id}-architecture`}
                className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase"
              >
                {labels.pillars.architecture}
              </h3>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
              />
            </div>

            <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {study.architecture.overview}
            </p>

            {/* Components Table */}
            <div className="flex flex-col gap-2.5">
              <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
                {labels.fields.components}
              </h4>
              {/* Components — desktop table */}
              <div className="hidden overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] md:block">
                <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      <th className="px-4 py-3 font-semibold">
                        {labels.fields.componentNameHeader}
                      </th>
                      <th className="px-4 py-3 font-semibold">
                        {labels.fields.componentRoleHeader}
                      </th>
                      <th className="px-4 py-3 text-right font-semibold">
                        {labels.statusLabel}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)]">
                    {study.architecture.components.map((component) => {
                      const compStatus = component.status ?? study.status;
                      return (
                        <tr
                          key={component.name}
                          className="align-top transition-colors duration-150 hover:bg-[var(--bg-surface)]/45"
                        >
                          <td className="px-4 py-3.5 font-mono text-xs font-semibold whitespace-nowrap text-[var(--accent-gold)]">
                            {component.name}
                          </td>
                          <td className="px-4 py-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {component.role}
                          </td>
                          <td className="px-4 py-3.5 text-right whitespace-nowrap">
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

              {/* Components — stacked cards on mobile */}
              <ul className="grid gap-2.5 md:hidden">
                {study.architecture.components.map((component) => {
                  const compStatus = component.status ?? study.status;
                  return (
                    <li
                      key={component.name}
                      className="flex flex-col gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold break-words text-[var(--accent-gold)]">
                          {component.name}
                        </span>
                        <TelemetryBadge
                          variant={STATUS_BADGE_VARIANTS[compStatus]}
                        >
                          {labels.statusLabels[compStatus]}
                        </TelemetryBadge>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {component.role}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Diagrams */}
            <div className="flex flex-col gap-3">
              <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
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
              <div className="relative flex flex-col gap-5 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-6">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]/75"
                />

                <div className="space-y-1.5 pl-1.5">
                  <h4 className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                    {study.architecture.migrationPath.title}
                  </h4>
                  <p className="max-w-3xl text-xs leading-relaxed text-[var(--text-secondary)]">
                    {study.architecture.migrationPath.intro}
                  </p>
                </div>

                {/* Migration table — desktop */}
                <div className="hidden overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/35 md:block">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                        <th className="px-4 py-2.5 font-semibold">
                          {labels.fields.migrationStageHeader}
                        </th>
                        <th className="px-4 py-2.5 font-semibold">
                          {labels.fields.migrationChoiceHeader}
                        </th>
                        <th className="px-4 py-2.5 font-semibold">
                          {labels.fields.migrationDescriptionHeader}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-hairline)]">
                      {study.architecture.migrationPath.rows.map((row) => (
                        <tr
                          key={row.stage}
                          className="align-top transition-colors duration-150 hover:bg-[var(--bg-surface)]/50"
                        >
                          <td className="px-4 py-3 font-mono font-semibold whitespace-nowrap text-[var(--accent-gold)]">
                            {row.stage}
                          </td>
                          <td className="px-4 py-3 font-medium text-[var(--text-primary)]">
                            {row.deploymentChoice}
                          </td>
                          <td className="px-4 py-3 leading-relaxed text-[var(--text-secondary)]">
                            {row.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Migration — stacked cards on mobile */}
                <ul className="grid gap-2.5 md:hidden">
                  {study.architecture.migrationPath.rows.map((row) => (
                    <li
                      key={row.stage}
                      className="flex flex-col gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/35 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--accent-gold)]">
                          {row.stage}
                        </span>
                        <span className="text-xs font-medium text-[var(--text-primary)]">
                          {row.deploymentChoice}
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                        {row.description}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2.5 border-t border-[var(--border-hairline)] pt-4 pl-1.5">
                  <h5 className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    {labels.fields.operationalNotesTitle}
                  </h5>
                  <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {study.architecture.migrationPath.operationalNotes.map(
                      (note) => (
                        <li key={note} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]/75"
                          />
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
              <div className="flex flex-col gap-3">
                <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-muted)] uppercase">
                  {labels.fields.subprojectsTitle}
                </h4>
                <div className="grid gap-4 md:grid-cols-2">
                  {study.architecture.subprojects.map((sub) => (
                    <div
                      key={sub.id}
                      className="flex flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] transition-colors duration-200 hover:border-[var(--accent-gold)]/40"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]/70 px-4 py-3">
                        <span className="font-mono text-xs font-semibold text-[var(--accent-gold)]">
                          {`${sub.code} // ${sub.name}`}
                        </span>
                        <TelemetryBadge
                          variant={STATUS_BADGE_VARIANTS[sub.status]}
                        >
                          {labels.statusLabels[sub.status]}
                        </TelemetryBadge>
                      </div>

                      <div className="flex flex-1 flex-col gap-3.5 p-4">
                        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                          {sub.summary}
                        </p>

                        <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {sub.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]/70"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {sub.disclaimer ? (
                          <div className="relative mt-auto overflow-hidden rounded-[var(--radius-sm)] border border-[rgb(245_158_11_/_30%)] bg-[var(--status-warning-dim)] px-3.5 py-2.5">
                            <div
                              aria-hidden="true"
                              className="absolute inset-y-0 left-0 w-0.5 bg-[var(--status-warning)]"
                            />
                            <p className="pl-1 text-[11px] leading-relaxed text-[var(--text-primary)]">
                              {sub.disclaimer}
                            </p>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </section>

          {/* Pillar 3: Security & Operational Controls */}
          <section
            className="flex flex-col gap-4"
            aria-labelledby={`${study.id}-controls`}
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
              />
              <h3
                id={`${study.id}-controls`}
                className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase"
              >
                {labels.pillars.controls}
              </h3>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
              />
            </div>

            <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {study.controls.summary}
            </p>

            <ul className="grid gap-2.5 sm:grid-cols-2">
              {study.controls.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--status-operational)]/40"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 font-mono text-xs font-semibold text-[var(--status-operational)]"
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
            className="flex flex-col gap-4"
            aria-labelledby={`${study.id}-outcome`}
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
              />
              <h3
                id={`${study.id}-outcome`}
                className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent-gold)] uppercase"
              >
                {labels.pillars.outcomeAndEvidence}
              </h3>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] to-transparent"
              />
            </div>

            {/* Highlighted Outcome Callout */}
            <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/35 bg-[var(--bg-obsidian)] px-5 py-4">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)]"
              />
              <div className="space-y-1.5 pl-1.5">
                <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-gold)] uppercase">
                  {labels.fields.outcome}
                </h4>
                <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                  {study.outcomeAndEvidence.outcome}
                </p>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {/* Evidence Checklist */}
              <div className="flex flex-col gap-3.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
                <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] pb-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--status-operational)]"
                  />
                  <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-primary)] uppercase">
                    {labels.fields.evidenceChecklist}
                  </h4>
                </div>
                <ul className="space-y-2.5 text-xs">
                  {study.outcomeAndEvidence.evidenceChecklist.map((entry) => (
                    <li
                      key={entry.label}
                      className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-2.5 last:border-b-0 last:pb-0"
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

              {/* Limitations */}
              <div className="relative flex flex-col gap-3.5 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[var(--status-warning)]/45 via-[var(--status-warning)]/15 to-transparent"
                />
                <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] pb-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--status-warning)]"
                  />
                  <h4 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-primary)] uppercase">
                    {labels.fields.limitations}
                  </h4>
                </div>
                <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {study.outcomeAndEvidence.limitations.map((limitation) => (
                    <li key={limitation} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 font-mono font-semibold text-[var(--status-warning)]"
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
