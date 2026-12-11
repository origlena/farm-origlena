'use client';

import React from 'react';
import { Menu, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { LanguageSelector } from '@/components/layout/LanguageSelector';
import type { OperatorNavId } from '@/components/operator/OriServeSidebar';

interface OriServeTopBarProps {
  activeNav: OperatorNavId;
  onOpenSidebar: () => void;
}

export function OriServeTopBar({
  activeNav,
  onOpenSidebar,
}: OriServeTopBarProps) {
  const { t, v2 } = useLanguage();

  const navLabels: Record<OperatorNavId, string> = {
    overview: v2.oriserve.nav.overview,
    'farmer-registration': v2.oriserve.nav.farmerRegistration,
    'farmer-profiles': v2.oriserve.nav.farmerProfiles,
    'field-registration': v2.oriserve.nav.fieldRegistration,
    'field-measurements': v2.oriserve.nav.fieldMeasurements,
    'soil-sampling': v2.oriserve.nav.soilSampling,
    'report-generation': v2.oriserve.nav.reportGeneration,
    'follow-ups': v2.oriserve.nav.followUps,
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2.5 border-b border-[#DED9CA] bg-white px-3 sm:gap-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label={t.platform.openSidebarLabel}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#DED9CA] bg-[#F4F1E7] text-[#252D28] lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm">
          <span className="hidden text-[#525E57] whitespace-nowrap sm:inline">
            OriServe
          </span>
          <span className="hidden text-[#DED9CA] sm:inline" aria-hidden="true">
            /
          </span>
          <span className="truncate font-semibold text-[#252D28]">
            {navLabels[activeNav]}
          </span>
        </nav>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden items-center gap-1.5 rounded border border-[#DED9CA] bg-[#F4F1E7] px-2.5 py-1.5 text-xs font-medium text-[#183B2E] md:inline-flex">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#183B2E]" aria-hidden="true" />
          <span className="whitespace-nowrap">{v2.oriserve.operatorRegionTag}</span>
        </div>
        <LanguageSelector variant="select" id="operator-language-select" />
      </div>
    </header>
  );
}
