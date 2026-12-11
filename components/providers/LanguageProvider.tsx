'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from 'react';
import {
  DEFAULT_LOCALE,
  getDictionary,
  LOCALE_STORAGE_KEY,
  normalizeLocale,
  type Locale,
  type TranslationDictionary,
} from '@/lib/i18n';
import { getV2Dictionary, type V2Translation } from '@/lib/i18n/v2';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: TranslationDictionary;
  v2: V2Translation;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const listeners = new Set<() => void>();
let memoryLocale: Locale | null = null;

function readClientLocale(): Locale {
  if (memoryLocale) return memoryLocale;
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved) {
      memoryLocale = normalizeLocale(saved);
      return memoryLocale;
    }
  } catch {
    // Ignore storage errors in restricted frames
  }
  return DEFAULT_LOCALE;
}

function subscribeLocale(callback: () => void): () => void {
  listeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY) {
      memoryLocale = normalizeLocale(event.newValue);
      callback();
    }
  };
  window.addEventListener('storage', handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', handleStorage);
  };
}

function emitLocaleChange(next: Locale) {
  memoryLocale = next;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
  } catch {
    // Ignore storage errors in restricted frames
  }
  listeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    readClientLocale,
    () => DEFAULT_LOCALE
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.setAttribute('data-lang', locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    emitLocaleChange(normalizeLocale(next));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: getDictionary(locale),
      v2: getV2Dictionary(locale),
    }),
    [locale, setLocale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
