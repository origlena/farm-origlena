'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, Sprout, X } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { LanguageSelector } from '@/components/layout/LanguageSelector';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const { t, v2 } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '/', label: v2.nav.home },
    { href: '/about', label: v2.nav.about },
    { href: '/ecosystem', label: v2.nav.ecosystem },
    { href: '/contact', label: v2.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#DED9CA] bg-[#F4F1E7]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Logo */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-[#183B2E] whitespace-nowrap shrink-0 sm:text-[1.0625rem]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-[3px] bg-[#183B2E] text-[#F4F1E7]">
            <Sprout className="h-4 w-4 text-[#D5A64A]" aria-hidden="true" />
          </span>
          <span>{t.brand.name}</span>
        </Link>

        {/* Zone 2: Compact 4-item Editorial Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href === '/ecosystem' && pathname === '/technology');
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                  active
                    ? 'text-[#183B2E] after:absolute after:inset-x-0 after:-bottom-[19px] after:h-[2px] after:bg-[#D5A64A]'
                    : 'text-[#525E57] hover:text-[#183B2E]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector + Farmer Access CTA */}
        <div className="hidden items-center gap-3 md:flex shrink-0">
          <LanguageSelector variant="select" id="header-language-select" />
          <Link
            href="/platform"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded bg-[#183B2E] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#112B21]"
          >
            <span>{v2.nav.farmerAccess}</span>
            <ArrowUpRight className="h-4 w-4 text-[#D5A64A]" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSelector variant="select" id="mobile-header-language-select" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-[#DED9CA] bg-white text-[#252D28] transition-colors hover:border-[#183B2E]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="border-b border-[#DED9CA] bg-[#F4F1E7] px-4 pb-6 pt-3 shadow-sm md:hidden"
        >
          <nav aria-label="Mobile Primary" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex min-h-[44px] items-center rounded px-3 text-base font-medium transition-colors',
                    active
                      ? 'border border-[#DED9CA] bg-white text-[#183B2E]'
                      : 'text-[#252D28] hover:bg-white/70'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 space-y-2 border-t border-[#DED9CA] pt-3">
              <Link
                href="/platform"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded bg-[#183B2E] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#112B21]"
              >
                <span>{v2.nav.farmerAccess}</span>
                <ArrowUpRight className="h-4 w-4 text-[#D5A64A]" aria-hidden="true" />
              </Link>
              <Link
                href="/operator"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded border border-[#DED9CA] bg-white px-4 py-2.5 text-sm font-medium text-[#183B2E] transition-colors hover:border-[#183B2E]"
              >
                {v2.nav.operatorWorkspace}
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
