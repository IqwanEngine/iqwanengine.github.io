// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/app/[locale]/privacy/page.tsx
// Purpose: PDPA Malaysia (Act 709) Privacy & Data Handling Policy Page
// ==========================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Container,
  LinkButton,
  Panel,
  PanelBody,
  Section,
} from "@/components/ui";
import {
  isPreviewDeployment,
  resolveCanonicalSiteUrl,
} from "@/data/site-config";
import { PRIVACY_COPY } from "@/data/trust-pages";
import { buildLocalePath, isSupportedLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const copy = PRIVACY_COPY[locale];
  const canonicalPath = buildLocalePath(locale, "/privacy");
  const preview = isPreviewDeployment();

  return {
    metadataBase: new URL(resolveCanonicalSiteUrl()),
    title: copy.metaTitle,
    description: copy.metaDescription,
    robots: preview
      ? { index: false, follow: false }
      : { index: true, follow: true },
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: buildLocalePath("en", "/privacy"),
        ms: buildLocalePath("ms", "/privacy"),
        "x-default": buildLocalePath("en", "/privacy"),
      },
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url: canonicalPath,
      type: "website",
      images: [
        {
          url: "/images/og-image.png",
          width: 1200,
          height: 630,
          alt: copy.metaTitle,
        },
      ],
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const copy = PRIVACY_COPY[locale];

  return (
    <div className="relative isolate overflow-hidden bg-[var(--bg-obsidian)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[24rem] w-[46rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.10)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Section spacing="default">
        <Container className="max-w-4xl space-y-8">
          <header className="space-y-3">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-[var(--accent-cyan)] uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-cyan)]"
              />
              {copy.eyebrow}
            </p>
            <h1 className="page-display text-[var(--text-primary)]">
              {copy.title}
            </h1>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              {copy.lastUpdated}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {copy.summary}
            </p>
          </header>

          <Panel className="glass-3d relative overflow-hidden rounded-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-cyan)]/45 to-transparent"
            />
            <PanelBody className="divide-y divide-white/10 p-5 sm:p-8">
              {copy.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="space-y-3 py-6 first:pt-0 last:pb-0"
                >
                  <h2 className="font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      {p}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul className="space-y-2 pt-1 text-sm text-[var(--text-secondary)]">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </PanelBody>
          </Panel>

          <Panel className="glass-panel rounded-2xl">
            <PanelBody className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="space-y-1">
                <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {copy.contactHeading}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  {copy.contactText}
                </p>
              </div>
              <LinkButton
                href={buildLocalePath(locale, "/contact")}
                variant="primary"
                size="md"
              >
                {copy.contactCta}
              </LinkButton>
            </PanelBody>
          </Panel>
        </Container>
      </Section>
    </div>
  );
}
