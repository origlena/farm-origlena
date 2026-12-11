import { en } from '@/lib/i18n/translations/en';
import { bn } from '@/lib/i18n/translations/bn';
import { hi } from '@/lib/i18n/translations/hi';
import { SUPPORTED_LOCALES, type Locale, type TranslationDictionary } from '@/lib/i18n/types';

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en,
  bn,
  hi,
};

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_STORAGE_KEY = 'farm-origlena-locale';

export function isSupportedLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function normalizeLocale(value: unknown): Locale {
  if (isSupportedLocale(value)) return value;
  if (typeof value === 'string') {
    const prefix = value.toLowerCase().split('-')[0];
    if (isSupportedLocale(prefix)) return prefix;
  }
  return DEFAULT_LOCALE;
}

export function getDictionary(locale: Locale): TranslationDictionary {
  return TRANSLATIONS[locale] ?? TRANSLATIONS[DEFAULT_LOCALE];
}

export * from '@/lib/i18n/types';
