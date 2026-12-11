'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CalendarClock,
  ClipboardList,
  Compass,
  FileSpreadsheet,
  FlaskConical,
  LayoutDashboard,
  MapPin,
  Ruler,
  Sprout,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { cn } from '@/lib/utils';

export type OperatorNavId =
  | 'overview'
  | 'farmer-registration'
  | 'farmer-profiles'
  | 'field-registration'
  | 'field-measurements'
  | 'soil-sampling'
  | 'report-generation'
  | 'follow-ups';

interface OriServeSidebarProps {
  activeNav: OperatorNavId;
  onSelectNav: (nav: OperatorNavId) => void;
  stagedProfileCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function OriServeSidebar({
  activeNav,
  onSelectNav,
  stagedProfileCount,
  mobileOpen,
  onCloseMobile,
}: OriServeSidebarProps) {
  const { t, v2 } = useLanguage();

  const operatorDestinations: readonly {
    id: OperatorNavId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badgeCount?: number;
  }[] = [
    { id: 'overview', label: v2.oriserve.nav.overview, icon: LayoutDashboard },
    {
      id: 'farmer-registration',
      label: v2.oriserve.nav.farmerRegistration,
      icon: UserPlus,
    },
    {
      id: 'farmer-profiles',
      label: v2.oriserve.nav.farmerProfiles,
      icon: Users,
      badgeCount: stagedProfileCount > 0 ? stagedProfileCount : undefined,
    },
    {
      id: 'field-registration',
      label: v2.oriserve.nav.fieldRegistration,
      icon: MapPin,
    },
    {
      id: 'field-measurements',
      label: v2.oriserve.nav.fieldMeasurements,
      icon: Ruler,
    },
    {
      id: 'soil-sampling',
      label: v2.oriserve.nav.soilSampling,
      icon: FlaskConical,
    },
    {
      id: 'report-generation',
      label: v2.oriserve.nav.reportGeneration,
      icon: FileSpreadsheet,
    },
    {
      id: 'follow-ups',
      label: v2.oriserve.nav.followUps,
      icon: CalendarClock,
    },
  ];

  const handleSelect = (id: OperatorNavId) => {
    onSelectNav(id);
    onCloseMobile();
  };

  const sidebarBody = (
    <div className="flex h-full flex-col bg-[#183B2E] text-[#F4F1E7]">
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-[#A8B89B]/20 px-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 text-white whitespace-nowrap"
        >
          <Compass className="h-5 w-5 shrink-0 text-[#D5A64A]" aria-hidden="true" />
          <div className="min-w-0 leading-tight">
            <span className="block text-sm font-semibold tracking-tight">
              OriServe
            </span>
            <span className="block text-[11px] text-[#A8B89B]">
              {v2.oriserve.brandSubtitle}
            </span>
          </div>
        </Link>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={t.platform.closeSidebarLabel}
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#A8B89B]/25 text-white lg:hidden"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Block Context Strip */}
      <div className="border-b border-[#A8B89B]/15 bg-[#112B21] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs text-[#A8B89B]">
          <ClipboardList className="h-3.5 w-3.5 shrink-0 text-[#D5A64A]" aria-hidden="true" />
          <span className="truncate font-medium text-[#F4F1E7]">
            {v2.oriserve.operatorRegionTag}
          </span>
        </div>
      </div>

      {/* 8 Dedicated Field-Operator Destinations */}
      <nav aria-label="OriServe" className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {operatorDestinations.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex min-h-[42px] w-full items-center justify-between gap-2 rounded px-3 py-2 text-left text-sm font-medium transition-colors duration-150',
                    active
                      ? 'bg-[#F4F1E7] text-[#183B2E]'
                      : 'text-[#F4F1E7]/85 hover:bg-[#112B21] hover:text-white'
                  )}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon
                      aria-hidden="true"
                      className={cn(
                        'h-4 w-4 shrink-0',
                        active ? 'text-[#183B2E]' : 'text-[#D5A64A]'
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>

                  {typeof item.badgeCount === 'number' ? (
                    <span
                      className={cn(
                        'shrink-0 rounded px-1.5 py-0.5 text-[11px] font-semibold tabular-nums',
                        active
                          ? 'bg-[#183B2E] text-[#F4F1E7]'
                          : 'bg-[#D5A64A]/20 text-[#D5A64A]'
                      )}
                    >
                      {item.badgeCount}
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Secondary Links: Farmer Platform & Public Site */}
      <div className="space-y-2 border-t border-[#A8B89B]/20 p-3">
        <Link
          href="/platform"
          className="flex min-h-[40px] items-center gap-2 rounded border border-[#A8B89B]/25 bg-[#112B21] px-3 py-2 text-xs font-medium text-[#F4F1E7] transition-colors hover:border-[#D5A64A]"
        >
          <Sprout className="h-3.5 w-3.5 shrink-0 text-[#D5A64A]" aria-hidden="true" />
          <span className="truncate">{v2.oriserve.switchToFarmer}</span>
        </Link>

        <Link
          href="/"
          className="flex min-h-[40px] items-center gap-2 rounded px-3 py-2 text-xs font-medium text-[#A8B89B] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{t.nav.backToWebsite}</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-[264px] shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{sidebarBody}</div>
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#252D28]/50"
            aria-hidden="true"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 flex w-[280px] max-w-[85vw] flex-col shadow-lg">
            {sidebarBody}
          </aside>
        </div>
      ) : null}
    </>
  );
}
