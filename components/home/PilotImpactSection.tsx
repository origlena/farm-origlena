'use client';

import React from 'react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { HarirampurFieldMap } from '@/components/diagrams/HarirampurFieldMap';

export function PilotImpactSection() {
  const { t, v2 } = useLanguage();

  return (
    <section className="border-b border-[#DED9CA] bg-[#F4F1E7]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Pilot Dossier & Factual Table */}
          <div className="lg:col-span-6">
            <SectionHeader
              kicker={v2.home.pilotKicker}
              title={v2.home.pilotTitle}
              description={v2.home.pilotLead}
            />

            <dl className="mt-8 divide-y divide-[#DED9CA] border-y border-[#DED9CA]">
              {v2.home.pilotFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-sm text-[#525E57] sm:col-span-5">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-semibold text-[#252D28] sm:col-span-7">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 rounded border border-[#C46B45]/35 bg-white px-4 py-3.5 text-sm leading-relaxed text-[#525E57]">
              <span className="font-semibold text-[#C46B45]">Note: </span>
              {t.home.impactDisclosure}
            </p>
          </div>

          {/* Right Harirampur Field-Parcel Schematic */}
          <div className="lg:col-span-6">
            <HarirampurFieldMap />
          </div>
        </div>
      </div>
    </section>
  );
}
