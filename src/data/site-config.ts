export interface SiteConfig {
  brandLockup: string;
  brandSubtitle: string;
  buildVersion: string;
  siteUrl: string;
  /**
   * Optional verified LinkedIn profile URL. Null omits the link rather than
   * rendering a placeholder or `#` dead link.
   */
  linkedinUrl: string | null;
  /**
   * Optional verified GitHub profile URL. Null omits the link rather than
   * rendering a placeholder or `#` dead link.
   */
  githubUrl: string | null;
  /**
   * Optional verified professional email address. Null omits the link.
   */
  contactEmail: string | null;
  /**
   * Verified WhatsApp number. Mirrors CONTACT_CHANNELS.whatsappNumber in
   * src/data/portfolioEvidence.ts and is kept inline so the Next.js config
   * runtime does not need to load the portfolio dataset.
   */
  whatsappNumber: string;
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
  return "https://hairuliqwan-portfolio.vercel.app";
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
  brandSubtitle: "IQWANENGINE PORTFOLIO",
  buildVersion: "v4.0",
  siteUrl: resolveCanonicalSiteUrl(),
  linkedinUrl:
    readOptionalPublicUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL) ??
    "https://www.linkedin.com/in/iqwanengine-automation/",
  githubUrl:
    readOptionalPublicUrl(process.env.NEXT_PUBLIC_GITHUB_URL) ??
    "https://github.com/IqwanEngine",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "hairuliqwan352@gmail.com",
  whatsappNumber: "60172135172",
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
