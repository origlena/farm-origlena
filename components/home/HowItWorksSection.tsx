'use client';

import React from 'react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function HowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section className="border-b border-[#DED9CA] bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeader
          kicker={t.home.howItWorksKicker}
          title={t.home.howItWorksTitle}
          description={t.home.howItWorksIntro}
        />

        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {t.home.howItWorksSteps.map((item) => (
            <li
              key={item.step}
              className="flex flex-col justify-between border-t-2 border-[#183B2E] pt-5"
            >
              <div>
                <p className="text-sm font-semibold text-[#D5A64A] tabular-nums">
                  {item.step}
                </p>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#252D28]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.68] text-[#525E57]">
                  {item.description}
                </p>
              </div>
              <p className="mt-6 text-xs font-medium text-[#183B2E]">
                {item.modulesLabel}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
