'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { OriEcosystemDiagram } from '@/components/diagrams/OriEcosystemDiagram';

export function EcosystemOverview() {
  const { t, v2 } = useLanguage();

  return (
    <section id="ecosystem" className="border-b border-[#DED9CA] bg-[#F4F1E7]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            kicker={t.home.ecosystemKicker}
            title={v2.home.ecosystemTitle}
            description={v2.home.ecosystemSubtitle}
          />
          <Link
            href="/ecosystem"
            className="inline-flex min-h-[42px] items-center gap-2 text-sm font-medium text-[#183B2E] whitespace-nowrap shrink-0 transition-colors hover:text-[#C46B45]"
          >
            <span>{v2.home.ecosystemCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10">
          <OriEcosystemDiagram />
        </div>
      </div>
    </section>
  );
}
