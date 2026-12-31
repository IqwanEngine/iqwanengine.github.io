// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/app/[locale]/sandbox/page.tsx
// Purpose: Dedicated Interactive Sandbox Route
// ==========================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SandboxShell } from "@/components/sandbox/SandboxShell";
import { isSupportedLocale } from "@/lib/i18n";
import { createLocalizedMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  return createLocalizedMetadata(locale, "sandbox");
}

export default async function SandboxPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return <SandboxShell locale={locale} />;
}
