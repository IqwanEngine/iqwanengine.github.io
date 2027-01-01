// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/app/[locale]/services/page.tsx
// Purpose: Services, Architecture Capabilities & Engagement Process for MIB/IB Clients
// ==========================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Container,
  LinkButton,
  Panel,
  PanelBody,
  PanelHeader,
  Section,
  TelemetryBadge,
} from "@/components/ui";
import {
  isPreviewDeployment,
  resolveCanonicalSiteUrl,
  buildWhatsAppUrl,
} from "@/data/site-config";
import { SERVICES_COPY } from "@/data/trust-pages";
import { buildLocalePath, isSupportedLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  const copy = SERVICES_COPY[locale];
  const canonicalPath = buildLocalePath(locale, "/services");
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
        en: buildLocalePath("en", "/services"),
        ms: buildLocalePath("ms", "/services"),
        "x-default": buildLocalePath("en", "/services"),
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

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const copy = SERVICES_COPY[locale];
  const waMessage =
    locale === "ms"
      ? "Hai Iqwan, saya berminat untuk bincang skop sistem/automasi daripada halaman Services portfolio anda."
      : "Hi Iqwan, I'd like to discuss a system or automation scope from your portfolio Services page.";

  return (
    <div className="relative isolate overflow-hidden bg-[var(--bg-obsidian)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[26rem] w-[52rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12)_0%,transparent_70%)] blur-3xl" />
      </div>
      <div
        aria-hidden="true"
        className="grid-floor-3d pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 opacity-35"
      />

      <Section spacing="default">
        <Container className="space-y-12">
          <header className="max-w-3xl space-y-4">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-[var(--accent-gold)] uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-gold)]"
              />
              {copy.eyebrow}
            </p>
            <h1 className="page-display text-[var(--text-primary)]">
              {copy.title}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:text-lg">
              {copy.description}
            </p>
          </header>

          {/* Metrics Strip */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {copy.metricsStrip.map((metric) => (
              <div
                key={metric.label}
                className="glass-3d rounded-xl border border-white/10 bg-slate-900/55 px-3.5 py-3.5 sm:px-4 sm:py-4"
              >
                <p className="font-mono text-xl font-bold tracking-tight text-[var(--accent-gold)] sm:text-2xl">
                  {metric.value}
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-wide text-[var(--text-secondary)] uppercase">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Core Build Tracks */}
          <div className="space-y-5">
            <div className="space-y-1.5">
              <h2 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                {copy.offeringsHeading}
              </h2>
              <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
                {copy.offeringsDescription}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {copy.offerings.map((item) => (
                <Panel
                  key={item.index}
                  className="glass-3d relative flex flex-col overflow-hidden rounded-2xl"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/50 to-transparent"
                  />
                  <PanelHeader
                    title={`${item.index} // ${item.title}`}
                    meta={
                      <TelemetryBadge variant="gold">{item.tag}</TelemetryBadge>
                    }
                  />
                  <PanelBody className="flex flex-1 flex-col gap-4 p-5">
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.summary}
                    </p>
                    <ul className="space-y-2 text-xs text-[var(--text-primary)] sm:text-sm">
                      {item.deliverables.map((del) => (
                        <li key={del} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-cyan)]"
                          />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto border-t border-white/10 pt-3 font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                      {locale === "ms" ? "Anggaran Tempoh" : "Typical Timeline"}:{" "}
                      <span className="text-[var(--accent-gold)]">
                        {item.timeline}
                      </span>
                    </div>
                  </PanelBody>
                </Panel>
              ))}
            </div>
          </div>

          {/* Workflow Process */}
          <div className="space-y-5">
            <h2 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {copy.processHeading}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {copy.process.map((step) => (
                <div
                  key={step.step}
                  className="glass-panel relative overflow-hidden rounded-xl border border-white/10 bg-slate-900/50 p-4"
                >
                  <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--accent-cyan)] uppercase">
                    {step.step}
                  </p>
                  <h3 className="mt-2 font-display text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <Panel className="glass-3d relative overflow-hidden rounded-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/55 to-transparent"
            />
            <PanelBody className="flex flex-col gap-5 p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <h2 className="font-display text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                  {copy.ctaHeading}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {copy.ctaDescription}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/IqwanEngine-Executive-Brief.pdf"
                  download
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/50 bg-[var(--accent-gold)]/12 px-4 py-2 font-mono text-xs font-semibold tracking-wider text-[var(--accent-gold)] uppercase transition-colors hover:bg-[var(--accent-gold)]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  {copy.briefPdfCta}
                </a>
                <a
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] bg-[var(--accent-gold)] px-4 py-2 font-mono text-xs font-semibold tracking-wider text-[#070B14] uppercase transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  {copy.whatsappCta} ↗
                </a>
                <LinkButton
                  href={buildLocalePath(locale, "/contact")}
                  variant="ghost"
                  size="md"
                >
                  {copy.contactCta}
                </LinkButton>
              </div>
            </PanelBody>
          </Panel>
        </Container>
      </Section>
    </div>
  );
}
