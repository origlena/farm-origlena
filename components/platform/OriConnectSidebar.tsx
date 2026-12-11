'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Compass,
  Cpu,
  FileText,
  HelpCircle,
  LayoutGrid,
  Map,
  Sprout,
  X,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { cn } from '@/lib/utils';

export type FarmerNavId =
  | 'overview'
  | 'my-fields'
  | 'intelligence'
  | 'reports'
  | 'help';

interface OriConnectSidebarProps {
  activeNav: FarmerNavId;
  onSelectNav: (nav: FarmerNavId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function OriConnectSidebar({
  activeNav,
  onSelectNav,
  mobileOpen,
  onCloseMobile,
}: OriConnectSidebarProps) {
  const { t, v2 } = useLanguage();

  const primaryDestinations: readonly {
    id: FarmerNavId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'overview', label: v2.oriconnect.nav.overview, icon: LayoutGrid },
    { id: 'my-fields', label: v2.oriconnect.nav.myFields, icon: Map },
    { id: 'intelligence', label: v2.oriconnect.nav.intelligence, icon: Cpu },
    { id: 'reports', label: v2.oriconnect.nav.reports, icon: FileText },
    { id: 'help', label: v2.oriconnect.nav.help, icon: HelpCircle },
  ];

  const handleSelect = (id: FarmerNavId) => {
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
          <Sprout className="h-5 w-5 shrink-0 text-[#D5A64A]" aria-hidden="true" />
          <div className="min-w-0 leading-tight">
            <span className="block text-sm font-semibold tracking-tight">
              OriConnect
            </span>
            <span className="block text-[11px] text-[#A8B89B]">
              {v2.oriconnect.brandSubtitle}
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

      {/* Strictly 5 Farmer-First Primary Destinations */}
      <nav aria-label="OriConnect" className="flex-1 px-3 py-5">
        <ul className="space-y-1.5">
          {primaryDestinations.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex min-h-[44px] w-full items-center gap-3 rounded px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-150',
                    active
                      ? 'bg-[#F4F1E7] text-[#183B2E]'
                      : 'text-[#F4F1E7]/85 hover:bg-[#112B21] hover:text-white'
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    className={cn(
                      'h-4 w-4 shrink-0',
                      active ? 'text-[#183B2E]' : 'text-[#D5A64A]'
                    )}
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Secondary Links: Separate Operator Workspace & Public Site */}
      <div className="space-y-2 border-t border-[#A8B89B]/20 p-3">
        <Link
          href="/operator"
          className="flex min-h-[40px] items-center gap-2 rounded border border-[#A8B89B]/25 bg-[#112B21] px-3 py-2 text-xs font-medium text-[#F4F1E7] transition-colors hover:border-[#D5A64A]"
        >
          <Compass className="h-3.5 w-3.5 shrink-0 text-[#D5A64A]" aria-hidden="true" />
          <span className="truncate">{v2.oriconnect.switchToOperator}</span>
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
      <aside className="hidden w-[252px] shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{sidebarBody}</div>
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#252D28]/50"
            aria-hidden="true"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 flex w-[276px] max-w-[85vw] flex-col shadow-lg">
            {sidebarBody}
          </aside>
        </div>
      ) : null}
    </>
  );
}
