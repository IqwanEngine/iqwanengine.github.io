import { buildLocalePath } from "@/lib/i18n";
import type { SupportedLocale } from "@/types/project";

export type PrimaryNavKey =
  | "home"
  | "projects"
  | "sandbox"
  | "security"
  | "contact";

export interface PrimaryNavItem {
  key: PrimaryNavKey;
  label: string;
  href: string;
  matchPath: string | null;
}

/**
 * Navigation labels are intentionally fixed in English across locales
 * per owner preference. Only the hrefs are localized.
 */
export const PRIMARY_NAV_LABELS: Record<PrimaryNavKey, string> = {
  home: "Home",
  projects: "Projects",
  sandbox: "Sandbox",
  security: "Security",
  contact: "Contact",
};

export function getPrimaryNavItems(locale: SupportedLocale): PrimaryNavItem[] {
  const homePath = buildLocalePath(locale);
  const projectsPath = buildLocalePath(locale, "/projects");
  const sandboxPath = buildLocalePath(locale, "/sandbox");
  const securityPath = buildLocalePath(locale, "/security");
  const contactPath = buildLocalePath(locale, "/contact");

  return [
    {
      key: "home",
      label: PRIMARY_NAV_LABELS.home,
      href: homePath,
      matchPath: homePath,
    },
    {
      key: "projects",
      label: PRIMARY_NAV_LABELS.projects,
      href: projectsPath,
      matchPath: projectsPath,
    },
    {
      key: "sandbox",
      label: PRIMARY_NAV_LABELS.sandbox,
      href: sandboxPath,
      matchPath: sandboxPath,
    },
    {
      key: "security",
      label: PRIMARY_NAV_LABELS.security,
      href: securityPath,
      matchPath: securityPath,
    },
    {
      key: "contact",
      label: PRIMARY_NAV_LABELS.contact,
      href: contactPath,
      matchPath: contactPath,
    },
  ];
}

export function isPrimaryNavItemActive(
  item: PrimaryNavItem,
  pathname: string,
  normalizePathname: (value: string) => string,
): boolean {
  if (item.matchPath === null) {
    return false;
  }

  const current = normalizePathname(pathname);
  const target = normalizePathname(item.matchPath);

  if (item.key === "home") {
    return current === target;
  }

  return current === target || current.startsWith(`${target}/`);
}
