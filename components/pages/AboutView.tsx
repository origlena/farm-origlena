'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SafeImage } from '@/components/ui/SafeImage';
import { ORIGLENA_MEDIA } from '@/components/ui/media';

export function AboutView() {
  const { t, v2 } = useLanguage();

  return (
    <>
      {/* Editorial Intro */}
      <section className="border-b border-[#DED9CA] bg-[#F4F1E7]">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-sm font-medium text-[#183B2E]">
              <span aria-hidden="true" className="h-[1.5px] w-6 bg-[#D5A64A]" />
              <span>{t.about.kicker}</span>
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#252D28] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
              {t.about.title}
            </h1>
            <p className="mt-5 text-base leading-[1.68] text-[#525E57] sm:text-lg">
              {t.about.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Editorial Split */}
      <section className="border-b border-[#DED9CA] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
            <div className="border-t-2 border-[#D5A64A] pt-6">
              <p className="text-sm font-medium text-[#183B2E]">
                {t.about.missionLabel}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#252D28]">
                {t.about.missionTitle}
              </h2>
              <p className="mt-4 text-base leading-[1.68] text-[#525E57]">
                {t.about.missionBody}
              </p>
            </div>

            <div className="rounded bg-[#183B2E] p-7 text-[#F4F1E7] sm:p-9">
              <p className="text-sm font-medium text-[#D5A64A]">
                {t.about.visionLabel}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                {t.about.visionTitle}
              </h2>
              <p className="mt-4 text-base leading-[1.68] text-[#F4F1E7]/85">
                {t.about.visionBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Farm Origlena Exists */}
      <section className="border-b border-[#DED9CA] bg-[#F4F1E7]">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                kicker={t.about.whyKicker}
                title={t.about.whyTitle}
              />
              <div className="mt-6 space-y-4 text-base leading-[1.7] text-[#525E57]">
                {t.about.whyParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <dl className="mt-10 grid grid-cols-1 gap-4 border-y border-[#DED9CA] py-6 sm:grid-cols-2">
                {t.about.pilotContextItems.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-medium text-[#525E57]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#252D28]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <figure className="overflow-hidden rounded border border-[#DED9CA] bg-white lg:col-span-5">
              <div className="relative aspect-[4/3] w-full">
                <SafeImage
                  src={ORIGLENA_MEDIA.mitraFieldOperator}
                  alt={t.about.mitraCaption}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  containerClassName="h-full w-full"
                />
              </div>
              <figcaption className="border-t border-[#DED9CA] px-5 py-4 text-xs leading-relaxed text-[#525E57]">
                {t.about.mitraCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Farmer-First Philosophy */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            kicker={t.about.approachKicker}
            title={t.about.approachTitle}
          />

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
            {t.about.approachPrinciples.map((item) => (
              <div key={item.index} className="border-t border-[#DED9CA] pt-6">
                <p className="text-sm font-semibold text-[#C46B45] tabular-nums">
                  {item.index}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-[#252D28]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.68] text-[#525E57]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3.5 border-t border-[#DED9CA] pt-8">
            <Link
              href="/ecosystem"
              className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#183B2E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#112B21]"
            >
              <span>{v2.nav.ecosystem}</span>
              <ArrowRight className="h-4 w-4 text-[#D5A64A]" aria-hidden="true" />
            </Link>
            <Link
              href="/platform"
              className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[#183B2E]/30 bg-[#F4F1E7] px-5 py-2.5 text-sm font-medium text-[#183B2E] transition-colors hover:border-[#183B2E]"
            >
              <span>{v2.nav.farmerAccess}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
