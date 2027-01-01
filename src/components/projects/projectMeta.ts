import type { BadgeVariant } from "@/components/ui";
import type { EvidenceCertaintyStatus, SupportedLocale } from "@/types/project";

export const SYSTEM_THUMBNAILS: Record<string, string> = {
  "system-01-owlfx": "/project/owlfx.my 1.webp",
  "system-02-qfx": "/project/Iqwanengine FX 1.webp",
  "system-03-atommota": "/project/Atommota 1.webp",
  "system-04-applied-ai": "/project/Ai Recruitment 1.webp",
};

export const SYSTEM_SHORT_LABELS: Record<string, string> = {
  "system-01-owlfx": "OWLFX",
  "system-02-qfx": "QFX",
  "system-03-atommota": "ATOMMOTA",
  "system-04-applied-ai": "APPLIED AI",
};

export const SYSTEM_AUDIENCE_TAGS: Record<
  string,
  Record<SupportedLocale, string>
> = {
  "system-01-owlfx": {
    en: "MIB / Broker Ops",
    ms: "MIB / Operasi Broker",
  },
  "system-02-qfx": {
    en: "Algo Trading",
    ms: "Dagangan Algo",
  },
  "system-03-atommota": {
    en: "Community Ops",
    ms: "Operasi Komuniti",
  },
  "system-04-applied-ai": {
    en: "Applied AI",
    ms: "AI Gunaan",
  },
};

export const CLEAN_STATUS_VARIANTS: Record<
  EvidenceCertaintyStatus,
  BadgeVariant
> = {
  IMPLEMENTED: "operational",
  "IN-PROGRESS": "gold",
  PROPOSED: "neutral",
  "OWNER-PROVIDED": "warning",
  SIMULATED: "warning",
  "NEEDS-VERIFICATION": "warning",
};

export function getSystemThumbnail(id: string): string {
  return SYSTEM_THUMBNAILS[id] ?? "/project/owlfx.my 1.webp";
}

export function getSystemAudienceTag(
  id: string,
  locale: SupportedLocale,
): string {
  return SYSTEM_AUDIENCE_TAGS[id]?.[locale] ?? "";
}

export function getSystemShortLabel(id: string, fallback: string): string {
  return SYSTEM_SHORT_LABELS[id] ?? fallback;
}
