import type { SupportedLocale } from '@/types/project';
import { enMessages } from './en';
import { msMessages } from './ms';
import type { Messages } from './types';

export type { Messages } from './types';

const dictionaries: Record<SupportedLocale, Messages> = {
  en: enMessages,
  ms: msMessages,
};

export function getMessages(locale: SupportedLocale): Messages {
  return dictionaries[locale];
}
