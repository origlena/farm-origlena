'use client';

import React from 'react';
import { Info } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { OriEcosystemDiagram } from '@/components/diagrams/OriEcosystemDiagram';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SPRINT_ONE_SERVICE_CONTRACTS } from '@/lib/services/contracts';
import { getModuleById } from '@/lib/ecosystem/modules';

export function EcosystemView() {
  const { t, v2 } = useLanguage();

  return (
    <>
      {/* Editorial Header */}
      <section className="border-b border-[#DED9CA] bg-[#F4F1E7]">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-sm font-medium text-[#183B2E]">
              <span aria-hidden="true" className="h-[1.5px] w-6 bg-[#D5A64A]" />
              <span>{v2.ecosystemPage.kicker}</span>
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#252D28] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
              {v2.ecosystemPage.title}
            </h1>
            <p className="mt-5 text-base leading-[1.68] text-[#525E57] sm:text-lg">
              {v2.ecosystemPage.lead}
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

      {/* Structured Diagram */}
      <section className="border-b border-[#DED9CA] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeader
            title={v2.ecosystemPage.diagramTitle}
            description={v2.ecosystemPage.diagramSubtitle}
          />
          <div className="mt-10">
            <OriEcosystemDiagram />
          </div>
        </div>
      </section>

      {/* Backend & Service Contracts Table */}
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
                  <tr key={contract.id} className="hover:bg-[#F4F1E7]/45">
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
                    <td className="px-5 py-4 text-xs font-semibold text-[#183B2E] whitespace-nowrap">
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
