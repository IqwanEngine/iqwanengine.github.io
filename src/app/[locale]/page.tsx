// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/app/[locale]/page.tsx
// Purpose: Localized Home Page with Visual Evidence Showcase
// ==========================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CapabilitySummary } from "@/components/architecture/CapabilitySummary";
import { SystemTopology } from "@/components/architecture/SystemTopology";
import { ExecutiveHero } from "@/components/hero/ExecutiveHero";
import { CaseStudySection } from "@/components/projects/CaseStudySection";
import { ProjectEvidenceGrid } from "@/components/projects/ProjectEvidenceGrid";
import { SandboxShell } from "@/components/sandbox/SandboxShell";
import { SecurityOverview } from "@/components/security/SecurityOverview";
import { getMessages } from "@/data/messages";
import { isSupportedLocale } from "@/lib/i18n";
import { createLocalizedMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  return createLocalizedMetadata(locale, "home");
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const messages = getMessages(locale);

  return (
    <>
      <ExecutiveHero locale={locale} messages={messages} />
      <ProjectEvidenceGrid locale={locale} />
      <SystemTopology messages={messages.homePage.topology} />
      <CapabilitySummary
        locale={locale}
        messages={messages.homePage.capabilities}
      />
      <CaseStudySection locale={locale} mode="featured" />
      <SandboxShell locale={locale} />
      <SecurityOverview locale={locale} mode="featured" />
    </>
  );
}
