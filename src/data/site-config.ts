export interface SiteConfig {
  brandLockup: string;
  brandSubtitle: string;
  buildVersion: string;
  siteUrl: string;
  /**
   * TODO(owner-verification): Populate with verified LinkedIn profile URL
   * once confirmed by Hairul Iqwan. Null omits the link rather than rendering
   * a placeholder or `#` dead link.
   */
  linkedinUrl: string | null;
  /**
   * TODO(owner-verification): Populate with verified GitHub profile URL
   * once confirmed by Hairul Iqwan. Null omits the link rather than rendering
   * a placeholder or `#` dead link.
   */
  githubUrl: string | null;
  /**
   * TODO(owner-verification): Populate with verified professional email
   * address once confirmed by Hairul Iqwan.
   */
  contactEmail: string | null;
}

function readOptionalPublicUrl(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed === "#") return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function normalizeOriginUrl(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed === "#") return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.origin;
    }
    return null;
  } catch {
    return null;
  }
}

export function resolveCanonicalSiteUrl(): string {
  const configured = normalizeOriginUrl(process.env.NEXT_PUBLIC_SITE_URL);
  if (configured) {
    return configured;
  }
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL?.trim()) {
    return `https://${process.env.VERCEL_URL.trim()}`;
  }
  return "https://hairuliqwan.my";
}

export function isPreviewDeployment(): boolean {
  if (process.env.VERCEL_ENV === "preview") {
    return true;
  }
  const siteUrl = resolveCanonicalSiteUrl();
  return siteUrl.includes(".vercel.app");
}

export const siteConfig: SiteConfig = {
  brandLockup: "HAIRUL IQWAN // I.E",
  brandSubtitle: "IQWANENGINE SYSTEMS",
  buildVersion: "v4.0",
  siteUrl: resolveCanonicalSiteUrl(),
  linkedinUrl: readOptionalPublicUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  githubUrl: readOptionalPublicUrl(process.env.NEXT_PUBLIC_GITHUB_URL),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
};
