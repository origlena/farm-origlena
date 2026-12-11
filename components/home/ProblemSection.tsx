'use client';

import React from 'react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function ProblemSection() {
  const { t } = useLanguage();

  return (
    <section className="border-b border-[#DED9CA] bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Thesis */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <SectionHeader
                kicker={t.home.problemKicker}
                title={t.home.problemTitle}
                description={t.home.problemIntro}
              />
            </div>
          </div>

          {/* Right Hairline Editorial Ledger (No Nested Cards) */}
          <div className="divide-y divide-[#DED9CA] border-t border-[#DED9CA] lg:col-span-7 lg:border-t-0">
            {t.home.problemPoints.map((point) => (
              <article key={point.index} className="py-8 first:pt-0 last:pb-0">
                <div className="flex items-baseline gap-4">
                  <span className="text-sm font-semibold text-[#C46B45] tabular-nums">
                    {point.index}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-[#252D28]">
                      {point.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-[1.68] text-[#525E57]">
                      {point.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
