'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SafeImage } from '@/components/ui/SafeImage';
import { ORIGLENA_MEDIA } from '@/components/ui/media';

export function VisionClosingSection() {
  const { t, v2 } = useLanguage();

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <figure className="overflow-hidden rounded border border-[#DED9CA] bg-[#F4F1E7] lg:col-span-5">
            <div className="relative aspect-[4/3] w-full">
              <SafeImage
                src={ORIGLENA_MEDIA.mitraFieldOperator}
                alt={t.solutions.fieldImageCaption}
                sizes="(max-width: 1024px) 100vw, 42vw"
                containerClassName="h-full w-full"
              />
            </div>
            <figcaption className="border-t border-[#DED9CA] px-4 py-3 text-xs leading-relaxed text-[#525E57]">
              {t.solutions.fieldImageCaption}
            </figcaption>
          </figure>

          <div className="lg:col-span-7">
            <SectionHeader
              kicker={v2.home.visionKicker}
              title={v2.home.visionTitle}
              description={v2.home.visionBody}
            />

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/platform"
                className="inline-flex min-h-[46px] items-center gap-2 rounded bg-[#183B2E] px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#112B21]"
              >
                <span>{v2.home.visionFarmerCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#D5A64A]" aria-hidden="true" />
              </Link>

              <Link
                href="/operator"
                className="inline-flex min-h-[46px] items-center gap-2 rounded border border-[#183B2E]/30 bg-[#F4F1E7] px-6 py-3 text-sm font-medium text-[#183B2E] whitespace-nowrap transition-colors hover:border-[#183B2E] hover:bg-white"
              >
                <span>{v2.home.visionOperatorCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
