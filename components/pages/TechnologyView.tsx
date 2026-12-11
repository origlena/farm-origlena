'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import {
  getModuleById,
  getModulesByLayer,
  type EcosystemLayer,
  type OriModuleId,
} from '@/lib/ecosystem/modules';
import { SPRINT_ONE_SERVICE_CONTRACTS } from '@/lib/services/contracts';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ModuleIcon } from '@/components/ui/ModuleIcon';
import { cn } from '@/lib/utils';

const ARCHITECTURAL_LAYERS: readonly EcosystemLayer[] = [
  'interface',
  'field-sensing',
  'advisory',
  'intelligence',
];

export function TechnologyView() {
  const { t } = useLanguage();
  const [activeModuleId, setActiveModuleId] = useState<OriModuleId>('ori-intelligence');

  const activeMeta = getModuleById(activeModuleId) ?? getModuleById('oriscan')!;
  const activeCopy = t.modules[activeMeta.id];
  const activeHref =
    activeMeta.id === 'oriserve'
      ? '/operator'
      : activeMeta.id === 'ori-intelligence'
        ? '/platform?tab=intelligence'
        : `/platform?module=${activeMeta.id}`;

  return (
    <>
      {/* Editorial Intro */}
      <section className="border-b border-[#DED9CA] bg-[#F4F1E7] crop-row-grid">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#183B2E]">
              {t.technology.kicker}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#252D28] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {t.technology.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#525E57] sm:text-lg">
              {t.technology.lead}
            </p>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded border border-[#C46B45]/35 bg-white p-4 sm:p-5">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#C46B45]"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-[#525E57]">
              {t.technology.scopeBanner}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Layered Ecosystem Explorer */}
      <section className="border-b border-[#DED9CA] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            title={t.technology.architectureTitle}
            description={t.technology.architectureIntro}
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Layered Selector */}
            <div className="space-y-5 lg:col-span-7">
              {ARCHITECTURAL_LAYERS.map((layer, index) => {
                const layerMods = getModulesByLayer(layer);
                const layerMeta = t.technology.layerDescriptions[layer];
                return (
                  <div
                    key={layer}
                    className="rounded border border-[#DED9CA] bg-[#F4F1E7]/55 p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#252D28]">
                        0{index + 1}. {layerMeta.title}
                      </h3>
                      <span className="text-xs font-medium text-[#183B2E]">
                        {t.layers[layer]}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#525E57] sm:text-sm">
                      {layerMeta.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {layerMods.map((mod) => {
                        const isSelected = mod.id === activeMeta.id;
                        return (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => setActiveModuleId(mod.id)}
                            aria-pressed={isSelected}
                            className={cn(
                              'inline-flex min-h-[40px] items-center gap-2 rounded border px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150',
                              isSelected
                                ? 'border-[#183B2E] bg-[#183B2E] text-white'
                                : 'border-[#DED9CA] bg-white text-[#252D28] hover:border-[#183B2E]'
                            )}
                          >
                            <ModuleIcon moduleId={mod.id} className="h-4 w-4" />
                            <span>{mod.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Selected Module Inspector */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded border border-[#183B2E] bg-[#183B2E] p-6 text-[#F4F1E7] sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#D5A64A]">
                  {t.technology.selectedModuleLabel} · {t.layers[activeMeta.layer]}
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded border border-[#A8B89B]/30 bg-[#112B21] text-[#D5A64A]">
                    <ModuleIcon moduleId={activeMeta.id} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {activeMeta.name}
                    </h3>
                    <p className="text-xs text-[#A8B89B]">{activeCopy.shortRole}</p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#F4F1E7]/90">
                  {activeCopy.summary}
                </p>

                <div className="mt-6 border-t border-[#A8B89B]/20 pt-5">
                  <h4 className="text-xs font-semibold text-[#D5A64A]">
                    {t.technology.plannedInputsLabel}
                  </h4>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#F4F1E7]/85">
                    {activeCopy.plannedInputs.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#A8B89B]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[#A8B89B]/20 pt-5">
                  <h4 className="text-xs font-semibold text-[#D5A64A]">
                    {t.technology.plannedOutputsLabel}
                  </h4>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#F4F1E7]/85">
                    {activeCopy.plannedOutputs.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#A8B89B]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[#A8B89B]/20 pt-5">
                  <h4 className="text-xs font-semibold text-[#D5A64A]">
                    {t.technology.connectedModulesLabel}
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeMeta.connectedTo.map((connId) => {
                      const target = getModuleById(connId);
                      if (!target) return null;
                      return (
                        <button
                          key={connId}
                          type="button"
                          onClick={() => setActiveModuleId(connId)}
                          className="rounded border border-[#A8B89B]/30 bg-[#112B21] px-2.5 py-1 text-xs font-medium text-[#F4F1E7] transition-colors hover:border-[#D5A64A]"
                        >
                          {target.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#A8B89B]/20 pt-5">
                  <Link
                    href={activeHref}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded bg-[#F4F1E7] px-4 py-2.5 text-sm font-medium text-[#183B2E] transition-colors hover:bg-white"
                  >
                    <span>
                      {t.home.featuredCta} ({activeMeta.name})
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Backend Integration Readiness Matrix */}
      <section className="bg-[#F4F1E7]">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            title={t.technology.readinessTitle}
            description={t.technology.readinessIntro}
          />

          <div className="mt-8 overflow-x-auto rounded border border-[#DED9CA] bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#DED9CA] bg-[#F4F1E7]/75 text-xs font-semibold text-[#525E57]">
                  <th className="px-5 py-3.5">{t.technology.readinessHeaders.service}</th>
                  <th className="px-5 py-3.5">{t.technology.readinessHeaders.modules}</th>
                  <th className="px-5 py-3.5">{t.technology.readinessHeaders.role}</th>
                  <th className="px-5 py-3.5">{t.technology.readinessHeaders.status}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DED9CA]">
                {SPRINT_ONE_SERVICE_CONTRACTS.map((contract) => (
                  <tr key={contract.id} className="hover:bg-[#F4F1E7]/40">
                    <td className="px-5 py-4 font-semibold text-[#252D28] whitespace-nowrap">
                      {contract.provider}
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-[#183B2E]">
                      {contract.moduleIds
                        .map((id) => getModuleById(id)?.name ?? id)
                        .join(' · ')}
                    </td>
                    <td className="px-5 py-4 text-[#525E57]">
                      {t.technology.serviceRoles[contract.id] ?? contract.contractNote}
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-[#C46B45] whitespace-nowrap">
                      {t.technology.statusLabels[contract.status]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
