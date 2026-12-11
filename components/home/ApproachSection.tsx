'use client';

import React from 'react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SafeImage } from '@/components/ui/SafeImage';
import { ORIGLENA_MEDIA } from '@/components/ui/media';

export function ApproachSection() {
  const { t, v2 } = useLanguage();

  return (
    <section className="crop-row-grid-dark bg-[#183B2E] text-[#F4F1E7]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              kicker={v2.home.approachKicker}
              title={v2.home.approachTitle}
              description={v2.home.approachLead}
              tone="dark"
            />
            <p className="mt-6 text-sm font-semibold tracking-wide text-[#D5A64A]">
              {v2.home.approachPhilosophy}
            </p>
          </div>

          <figure className="overflow-hidden rounded border border-[#A8B89B]/25 bg-[#112B21] lg:col-span-5">
            <div className="relative aspect-[4/3] w-full">
              <SafeImage
                src={ORIGLENA_MEDIA.fieldSoilInspection}
                alt={t.home.problemImageCaption}
                sizes="(max-width: 1024px) 100vw, 40vw"
                containerClassName="h-full w-full"
              />
            </div>
            <figcaption className="border-t border-[#A8B89B]/20 px-4 py-3 text-xs leading-relaxed text-[#A8B89B]">
              {t.home.problemImageCaption}
            </figcaption>
          </figure>
        </div>

        {/* 3 Calm Hairline Columns */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#A8B89B]/25 pt-10 md:grid-cols-3">
          {v2.home.approachPillars.map((pillar) => (
            <div key={pillar.index}>
              <p className="text-sm font-semibold text-[#D5A64A] tabular-nums">
                {pillar.index}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.68] text-[#F4F1E7]/80">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
