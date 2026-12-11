import { v2En } from '@/lib/i18n/v2/en';
import { v2Bn } from '@/lib/i18n/v2/bn';
import { v2Hi } from '@/lib/i18n/v2/hi';
import type { Locale } from '@/lib/i18n/types';
import type { V2Translation } from '@/lib/i18n/v2/types';

export const V2_TRANSLATIONS: Record<Locale, V2Translation> = {
  en: v2En,
  bn: v2Bn,
  hi: v2Hi,
};

export function getV2Dictionary(locale: Locale): V2Translation {
  return V2_TRANSLATIONS[locale] ?? V2_TRANSLATIONS.en;
}

export * from '@/lib/i18n/v2/types';
