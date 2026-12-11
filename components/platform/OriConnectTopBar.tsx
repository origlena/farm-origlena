'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Bell, Menu, User } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { LanguageSelector } from '@/components/layout/LanguageSelector';
import { SafeImage } from '@/components/ui/SafeImage';
import { ORIGLENA_MEDIA } from '@/components/ui/media';
import type { FarmerNavId } from '@/components/platform/OriConnectSidebar';

interface OriConnectTopBarProps {
  activeNav: FarmerNavId;
  onOpenSidebar: () => void;
}

export function OriConnectTopBar({
  activeNav,
  onOpenSidebar,
}: OriConnectTopBarProps) {
  const { t, v2 } = useLanguage();
  const [openPopover, setOpenPopover] = useState<'notifications' | 'profile' | null>(
    null
  );
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenPopover(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenPopover(null);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const navLabels: Record<FarmerNavId, string> = {
    overview: v2.oriconnect.nav.overview,
    'my-fields': v2.oriconnect.nav.myFields,
    intelligence: v2.oriconnect.nav.intelligence,
    reports: v2.oriconnect.nav.reports,
    help: v2.oriconnect.nav.help,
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
            OriConnect
          </span>
          <span className="hidden text-[#DED9CA] sm:inline" aria-hidden="true">
            /
          </span>
          <span className="truncate font-semibold text-[#252D28]">
            {navLabels[activeNav]}
          </span>
        </nav>
      </div>

      <div
        ref={containerRef}
        className="relative flex shrink-0 items-center gap-1.5 sm:gap-3"
      >
        <LanguageSelector variant="select" id="platform-language-select" />

        <button
          type="button"
          onClick={() =>
            setOpenPopover((prev) =>
              prev === 'notifications' ? null : 'notifications'
            )
          }
          aria-expanded={openPopover === 'notifications'}
          aria-label={t.platform.notificationsButtonLabel}
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#DED9CA] bg-[#F4F1E7]/70 text-[#252D28] transition-colors hover:border-[#183B2E]"
        >
          <Bell className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() =>
            setOpenPopover((prev) => (prev === 'profile' ? null : 'profile'))
          }
          aria-expanded={openPopover === 'profile'}
          aria-label={t.platform.profileButtonLabel}
          className="inline-flex min-h-[40px] items-center gap-2 rounded border border-[#DED9CA] bg-[#F4F1E7]/70 px-1.5 sm:pl-1.5 sm:pr-3 text-left transition-colors hover:border-[#183B2E]"
        >
          <SafeImage
            src={ORIGLENA_MEDIA.farmerProfilePlaceholder}
            alt={t.platform.profileTitle}
            sizes="32px"
            containerClassName="h-7 w-7 shrink-0 rounded-[3px]"
          />
          <span className="hidden whitespace-nowrap text-xs font-medium text-[#252D28] md:inline">
            {v2.oriconnect.farmerNameFallback}
          </span>
        </button>

        {openPopover === 'notifications' ? (
          <div
            role="dialog"
            aria-label={t.platform.notificationsTitle}
            className="absolute right-0 top-12 z-40 w-[320px] max-w-[calc(100vw-2rem)] rounded border border-[#DED9CA] bg-white p-4 shadow-md"
          >
            <div className="flex items-center justify-between border-b border-[#DED9CA] pb-2.5">
              <h2 className="text-sm font-semibold text-[#252D28]">
                {t.platform.notificationsTitle}
              </h2>
              <span className="text-xs text-[#525E57] tabular-nums">
                {t.platform.notificationsItems.length}
              </span>
            </div>
            <ul className="mt-3 divide-y divide-[#DED9CA]">
              {t.platform.notificationsItems.map((item) => (
                <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
                  <p className="text-xs font-medium text-[#C46B45]">{item.category}</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#252D28]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#525E57]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {openPopover === 'profile' ? (
          <div
            role="dialog"
            aria-label={t.platform.profileTitle}
            className="absolute right-0 top-12 z-40 w-[310px] max-w-[calc(100vw-2rem)] rounded border border-[#DED9CA] bg-white p-4 shadow-md"
          >
            <div className="flex items-center gap-3 border-b border-[#DED9CA] pb-3.5">
              <SafeImage
                src={ORIGLENA_MEDIA.farmerProfilePlaceholder}
                alt={t.platform.profileTitle}
                sizes="48px"
                containerClassName="h-12 w-12 shrink-0 rounded"
              />
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-[#252D28]">
                  {v2.oriconnect.farmerNameFallback}
                </h2>
                <p className="text-xs text-[#525E57]">
                  {t.platform.profileRolePlaceholder}
                </p>
              </div>
            </div>

            <dl className="mt-3 space-y-2.5 text-xs">
              <div>
                <dt className="text-[#525E57]">{t.platform.profileRegionLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#252D28]">
                  {t.brand.pilotLocation}
                </dd>
              </div>
              <div>
                <dt className="text-[#525E57]">{t.platform.profileAuthStatusLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#183B2E]">
                  {t.platform.profileAuthStatusValue}
                </dd>
              </div>
              <div>
                <dt className="text-[#525E57]">{t.platform.profileMitraLabel}</dt>
                <dd className="mt-0.5 font-medium text-[#252D28]">
                  {t.platform.profileMitraValue}
                </dd>
              </div>
            </dl>

            <div className="mt-3.5 flex items-start gap-2 rounded border border-[#DED9CA] bg-[#F4F1E7] p-2.5 text-xs leading-relaxed text-[#525E57]">
              <User className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#183B2E]" aria-hidden="true" />
              <span>{t.platform.profileSignInNote}</span>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
