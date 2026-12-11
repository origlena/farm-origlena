'use client';

import React from 'react';
import { Globe } from 'lucide-react';
import { LOCALE_OPTIONS, type Locale } from '@/lib/i18n';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { cn } from '@/lib/utils';

interface LanguageSelectorProps {
  variant?: 'segmented' | 'select';
  tone?: 'light' | 'dark';
  className?: string;
  id?: string;
}

export function LanguageSelector({
  variant = 'select',
  tone = 'light',
  className,
  id,
}: LanguageSelectorProps) {
  const { locale, setLocale, t } = useLanguage();

  if (variant === 'segmented') {
    return (
      <div
        role="group"
        aria-label={t.nav.languageLabel}
        className={cn(
          'inline-flex items-center rounded border p-0.5',
          tone === 'dark'
            ? 'border-[#A8B89B]/25 bg-[#112B21]'
            : 'border-[#DED9CA] bg-[#EAE5D6]',
          className
        )}
      >
        {LOCALE_OPTIONS.map((option) => {
          const isActive = option.code === locale;
          return (
            <button
              key={option.code}
              type="button"
              onClick={() => setLocale(option.code)}
              aria-pressed={isActive}
              className={cn(
                'min-h-[36px] rounded-[3px] px-3 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                isActive
                  ? tone === 'dark'
                    ? 'bg-[#F4F1E7] text-[#183B2E]'
                    : 'bg-white text-[#183B2E]'
                  : tone === 'dark'
                    ? 'text-[#F4F1E7]/80 hover:text-white'
                    : 'text-[#525E57] hover:text-[#252D28]'
              )}
            >
              {option.nativeLabel}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn('relative inline-flex items-center', className)}>
      <Globe
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute left-2.5 h-4 w-4',
          tone === 'dark' ? 'text-[#A8B89B]' : 'text-[#183B2E]'
        )}
      />
      <select
        id={id}
        aria-label={t.nav.languageLabel}
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className={cn(
          'min-h-[40px] cursor-pointer appearance-none rounded border py-1.5 pl-8 pr-7 text-sm font-medium whitespace-nowrap transition-colors duration-150',
          tone === 'dark'
            ? 'border-[#A8B89B]/30 bg-[#112B21] text-white hover:border-[#D5A64A]'
            : 'border-[#DED9CA] bg-white text-[#252D28] hover:border-[#183B2E]'
        )}
      >
        {LOCALE_OPTIONS.map((option) => (
          <option key={option.code} value={option.code} className="bg-white text-[#252D28]">
            {option.nativeLabel}
          </option>
        ))}
      </select>
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute right-2.5 text-xs',
          tone === 'dark' ? 'text-[#A8B89B]' : 'text-[#525E57]'
        )}
      >
        ▾
      </span>
    </div>
  );
}
