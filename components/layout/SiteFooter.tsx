'use client';

import React from 'react';
import Link from 'next/link';
import { Sprout } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { LanguageSelector } from '@/components/layout/LanguageSelector';
import { ORI_MODULES } from '@/lib/ecosystem/modules';

export function SiteFooter() {
  const { t, v2 } = useLanguage();

  const navLinks = [
    { href: '/', label: v2.nav.home },
    { href: '/about', label: v2.nav.about },
    { href: '/ecosystem', label: v2.nav.ecosystem },
    { href: '/technology', label: t.nav.technology },
    { href: '/solutions', label: t.nav.solutions },
    { href: '/contact', label: v2.nav.contact },
  ];

  return (
    <footer className="border-t border-[#DED9CA] bg-[#183B2E] text-[#F4F1E7]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white"
            >
              <Sprout className="h-5 w-5 text-[#D5A64A]" aria-hidden="true" />
              <span>{t.brand.name}</span>
            </Link>
            <p className="mt-2.5 text-sm font-medium text-[#D5A64A]">
              {t.brand.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F4F1E7]/75">
              {t.footer.description}
            </p>
            <div className="mt-6">
              <LanguageSelector variant="segmented" tone="dark" />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F4F1E7]/80">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#D5A64A]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Workspaces & Ecosystem Column */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">
              {t.footer.ecosystemTitle}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#F4F1E7]/80">
              {ORI_MODULES.map((mod) => {
                const href =
                  mod.id === 'oriserve'
                    ? '/operator'
                    : mod.id === 'ori-intelligence'
                      ? '/platform?tab=intelligence'
                      : `/platform?service=${mod.id}`;
                return (
                  <li key={mod.id}>
                    <Link
                      href={href}
                      className="transition-colors hover:text-[#D5A64A]"
                    >
                      {mod.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 flex flex-wrap gap-4 border-t border-[#A8B89B]/20 pt-4 text-sm font-medium text-[#D5A64A]">
              <Link href="/platform" className="hover:underline">
                OriConnect →
              </Link>
              <Link href="/operator" className="hover:underline">
                OriServe →
              </Link>
            </div>
          </div>

          {/* Pilot Context Column */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">
              {t.footer.pilotTitle}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#F4F1E7]/85">
              {t.footer.pilotAddress}
            </p>
            <p className="mt-2 text-sm text-[#A8B89B]">{v2.nav.philosophy}</p>
            <p className="mt-4 border-t border-[#A8B89B]/20 pt-4 text-xs leading-relaxed text-[#F4F1E7]/70">
              {t.footer.honestyNote}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-[#A8B89B]/20 pt-6 text-sm text-[#F4F1E7]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.copyright}</p>
          <p>{t.brand.pilotLocation}</p>
        </div>
      </div>
    </footer>
  );
}
