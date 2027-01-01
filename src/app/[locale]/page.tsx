// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/app/[locale]/page.tsx
// Purpose: Localized Home Page — Executive Hero, Deployed Systems & Quick Portals
// ==========================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CapabilitySummary } from "@/components/architecture/CapabilitySummary";
import { ExecutiveHero } from "@/components/hero/ExecutiveHero";
import { PortalCards } from "@/components/home/PortalCards";
import { SystemsShowcase } from "@/components/home/SystemsShowcase";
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
      <CapabilitySummary
        locale={locale}
        messages={messages.homePage.capabilities}
      />
      <SystemsShowcase locale={locale} messages={messages.homePage.showcase} />
      <PortalCards locale={locale} messages={messages.homePage.portals} />
    </>
  );
}
