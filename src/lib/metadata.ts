// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/lib/metadata.ts
// Purpose: Localized SEO, OpenGraph & Official IqwanEngine Favicon Metadata
// ==========================================
import type { Metadata } from "next";
import { getMessages } from "@/data/messages";
import {
  isPreviewDeployment,
  resolveCanonicalSiteUrl,
} from "@/data/site-config";
import { buildLocalePath } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";

type PageKey = "home" | "projects" | "security" | "contact";

const pageSubPaths: Record<PageKey, string> = {
  home: "",
  projects: "/projects",
  security: "/security",
  contact: "/contact",
};

const BRAND_ICON_PATH = encodeURI("/images/IE Blue Original-No BG.webp");

export function createLocalizedMetadata(
  locale: SupportedLocale,
  page: PageKey,
): Metadata {
  const messages = getMessages(locale);
  const subPath = pageSubPaths[page];

  const titles: Record<PageKey, string> = {
    home: messages.meta.homeTitle,
    projects: messages.meta.projectsTitle,
    security: messages.meta.securityTitle,
    contact: messages.meta.contactTitle,
  };

  const descriptions: Record<PageKey, string> = {
    home: messages.meta.homeDescription,
    projects: messages.meta.projectsDescription,
    security: messages.meta.securityDescription,
    contact: messages.meta.contactDescription,
  };

  const canonicalPath = buildLocalePath(locale, subPath);
  const enPath = buildLocalePath("en", subPath);
  const msPath = buildLocalePath("ms", subPath);

  const preview = isPreviewDeployment();

  return {
    metadataBase: new URL(resolveCanonicalSiteUrl()),
    title: titles[page],
    description: descriptions[page],
    icons: {
      icon: [{ url: BRAND_ICON_PATH, type: "image/webp" }],
      shortcut: [BRAND_ICON_PATH],
      apple: [{ url: BRAND_ICON_PATH, type: "image/webp" }],
    },
    robots: preview
      ? { index: false, follow: false }
      : { index: true, follow: true },
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: enPath,
        ms: msPath,
        "x-default": enPath,
      },
    },
    openGraph: {
      title: titles[page],
      description: descriptions[page],
      siteName: messages.meta.siteName,
      locale: locale === "en" ? "en_US" : "ms_MY",
      alternateLocale: locale === "en" ? ["ms_MY"] : ["en_US"],
      url: canonicalPath,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: titles[page],
      description: descriptions[page],
    },
  };
}
