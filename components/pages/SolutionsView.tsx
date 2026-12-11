'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import {
  getModulesByAudience,
  type AudienceRole,
} from '@/lib/ecosystem/modules';
import { SafeImage } from '@/components/ui/SafeImage';
import { ORIGLENA_MEDIA } from '@/components/ui/media';
import { ModuleIcon } from '@/components/ui/ModuleIcon';
import { cn } from '@/lib/utils';

const AUDIENCE_ROLES: readonly AudienceRole[] = [
  'farmers',
  'mitra',
  'institutions',
  'government',
];

export function SolutionsView() {
  const { t } = useLanguage();
  const [selectedRole, setSelectedRole] = useState<AudienceRole>('farmers');

  const roleCopy = t.solutions.roles[selectedRole];
  const roleModules = getModulesByAudience(selectedRole);

  const actionHref =
    selectedRole === 'farmers'
      ? '/platform'
      : selectedRole === 'mitra'
        ? '/operator'
        : '/contact';

  const mediaAsset =
    selectedRole === 'farmers' || selectedRole === 'government'
      ? ORIGLENA_MEDIA.irrigationCanalsField
      : ORIGLENA_MEDIA.mitraFieldOperator;

  const mediaCaption =
    selectedRole === 'farmers' || selectedRole === 'government'
      ? t.solutions.irrigationCaption
      : t.solutions.fieldImageCaption;

  return (
    <>
      {/* Editorial Intro */}
      <section className="border-b border-[#DED9CA] bg-[#F4F1E7] crop-row-grid">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#183B2E]">
              {t.solutions.kicker}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#252D28] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {t.solutions.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#525E57] sm:text-lg">
              {t.solutions.lead}
            </p>
          </div>

          {/* Interactive Role Switcher */}
          <div
            role="tablist"
            aria-label={t.solutions.kicker}
            className="mt-10 flex flex-wrap gap-2 border-b border-[#DED9CA] pb-4"
          >
            {AUDIENCE_ROLES.map((role) => {
              const active = selectedRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedRole(role)}
                  className={cn(
                    'min-h-[42px] rounded border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150',
                    active
                      ? 'border-[#183B2E] bg-[#183B2E] text-white'
                      : 'border-[#DED9CA] bg-white text-[#252D28] hover:border-[#183B2E]'
                  )}
                >
                  {t.solutions.roleTabs[role]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Role Detail Dossier */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C46B45]">
                  {roleCopy.phaseLabel} · {roleCopy.subtitle}
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
                  {roleCopy.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#525E57]">
                  {roleCopy.description}
                </p>

                <div className="mt-8 border-t border-[#DED9CA] pt-6">
                  <h3 className="text-sm font-semibold text-[#252D28]">
                    {roleCopy.workflowsTitle}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {roleCopy.workflows.map((wf) => (
                      <li
                        key={wf}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#525E57]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#183B2E]"
                          aria-hidden="true"
                        />
                        <span>{wf}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Connected Ori Modules for Selected Audience */}
                <div className="mt-8 border-t border-[#DED9CA] pt-6">
                  <h3 className="text-sm font-semibold text-[#252D28]">
                    {roleCopy.modulesUsedLabel}
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {roleModules.map((mod) => {
                      const modHref =
                        mod.id === 'oriserve'
                          ? '/operator'
                          : mod.id === 'ori-intelligence'
                            ? '/platform?tab=intelligence'
                            : `/platform?module=${mod.id}`;
                      return (
                        <Link
                          key={mod.id}
                          href={modHref}
                          className="flex items-center gap-3 rounded border border-[#DED9CA] bg-[#F4F1E7]/55 px-3.5 py-2.5 text-sm transition-colors hover:border-[#183B2E] hover:bg-white"
                        >
                          <ModuleIcon
                            moduleId={mod.id}
                            className="h-4 w-4 shrink-0 text-[#183B2E]"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-[#252D28]">{mod.name}</p>
                            <p className="truncate text-xs text-[#525E57]">
                              {t.modules[mod.id].shortRole}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  href={actionHref}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded bg-[#183B2E] px-6 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#112B21]"
                >
                  <span>{roleCopy.primaryAction}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <figure className="flex flex-col overflow-hidden rounded border border-[#DED9CA] bg-[#F4F1E7] lg:col-span-5">
              <div className="relative min-h-[300px] flex-1">
                <SafeImage
                  src={mediaAsset}
                  alt={mediaCaption}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  containerClassName="h-full w-full"
                />
              </div>
              <figcaption className="border-t border-[#DED9CA] bg-[#F4F1E7] px-5 py-4 text-xs leading-relaxed text-[#525E57]">
                {mediaCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
