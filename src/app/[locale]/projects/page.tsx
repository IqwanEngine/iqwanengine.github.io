// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/app/[locale]/projects/page.tsx
// Purpose: Projects Page — Visual Header, 2x2 System Index & Case Studies
// ==========================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { isSupportedLocale } from "@/lib/i18n";
import { createLocalizedMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  return createLocalizedMetadata(locale, "projects");
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return <ProjectsExplorer locale={locale} />;
}
