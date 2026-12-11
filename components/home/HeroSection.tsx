'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SafeImage } from '@/components/ui/SafeImage';
import { ORIGLENA_MEDIA } from '@/components/ui/media';

export function HeroSection() {
  const { t, v2 } = useLanguage();

  return (
    <section className="border-b border-[#DED9CA] bg-[#F4F1E7]">
      <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 text-sm font-medium text-[#183B2E]">
              <span aria-hidden="true" className="h-[1.5px] w-7 bg-[#D5A64A]" />
              <span>{t.brand.tagline}</span>
            </div>

            <h1 className="mt-4 text-[clamp(2.25rem,4.5vw,3.85rem)] font-semibold leading-[1.07] tracking-[-0.025em] text-[#252D28]">
              {t.home.heroHeadline}
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="text-base leading-[1.65] text-[#525E57]">
              {v2.home.heroSupporting}
            </p>
          </div>
        </div>

        {/* Action Row */}
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <Link
            href="/platform"
            className="inline-flex min-h-[46px] items-center gap-2 rounded bg-[#183B2E] px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#112B21]"
          >
            <span>{t.home.primaryCta}</span>
            <ArrowUpRight className="h-4 w-4 text-[#D5A64A]" aria-hidden="true" />
          </Link>

          <Link
            href="/ecosystem"
            className="inline-flex min-h-[46px] items-center gap-2 rounded border border-[#183B2E]/30 bg-white px-6 py-3 text-sm font-medium text-[#183B2E] whitespace-nowrap transition-colors duration-150 hover:border-[#183B2E]"
          >
            <span>{t.home.secondaryCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Monumental Editorial Agricultural Landscape Frame */}
        <figure className="mt-10 overflow-hidden rounded border border-[#DED9CA] bg-white lg:mt-12">
          <div className="relative aspect-[16/9] w-full">
            <SafeImage
              src={ORIGLENA_MEDIA.heroBengalFarmland}
              alt={t.home.heroImageCaption}
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              containerClassName="h-full w-full"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#183B2E]/85 via-[#183B2E]/35 to-transparent px-5 pb-5 pt-16 sm:px-8 sm:pb-6">
              <p className="max-w-2xl text-sm font-medium text-[#F4F1E7]">
                {t.home.heroImageCaption}
              </p>
            </div>
          </div>

          <figcaption className="flex flex-col gap-2 border-t border-[#DED9CA] bg-white px-5 py-3.5 text-sm text-[#525E57] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span className="font-medium text-[#183B2E] tabular-nums">
              {v2.home.coordinatesCaption}
            </span>
            <span className="text-xs font-medium text-[#525E57]">
              {v2.nav.philosophy}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
