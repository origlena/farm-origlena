import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeader({
  kicker,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
}: SectionHeaderProps) {
  const isDark = tone === 'dark';

  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {kicker ? (
        <div
          className={cn(
            'mb-3.5 flex items-center gap-3 text-sm font-medium tracking-tight',
            align === 'center' && 'justify-center',
            isDark ? 'text-[#D5A64A]' : 'text-[#183B2E]'
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'h-[1.5px] w-6 shrink-0',
              isDark ? 'bg-[#D5A64A]' : 'bg-[#D5A64A]'
            )}
          />
          <span>{kicker}</span>
        </div>
      ) : null}
      <h2
        className={cn(
          'text-2xl font-semibold tracking-[-0.02em] sm:text-3xl lg:text-[2.35rem] lg:leading-[1.16]',
          isDark ? 'text-white' : 'text-[#252D28]'
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-4 text-base leading-[1.65] sm:text-[1.0625rem]',
            isDark ? 'text-[#F4F1E7]/80' : 'text-[#525E57]'
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
