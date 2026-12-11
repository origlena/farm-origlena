'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { getModuleById, type OriModuleId } from '@/lib/ecosystem/modules';
import {
  OriConnectSidebar,
  type FarmerNavId,
} from '@/components/platform/OriConnectSidebar';
import { OriConnectTopBar } from '@/components/platform/OriConnectTopBar';
import { OriConnectOverview } from '@/components/platform/OriConnectOverview';
import {
  OriIntelligencePanel,
  type FarmerFieldContextId,
} from '@/components/platform/OriIntelligencePanel';
import { HarirampurFieldMap } from '@/components/diagrams/HarirampurFieldMap';

export function PlatformShell() {
  const { v2 } = useLanguage();
  const searchParams = useSearchParams();

  const tabParam = searchParams.get('tab');
  const serviceParam = searchParams.get('service') ?? searchParams.get('module');

  const [activeNav, setActiveNav] = useState<FarmerNavId>(() => {
    if (tabParam === 'intelligence' || serviceParam === 'ori-intelligence') {
      return 'intelligence';
    }
    if (tabParam === 'my-fields') return 'my-fields';
    if (tabParam === 'reports') return 'reports';
    if (tabParam === 'help') return 'help';
    return 'overview';
  });

  const [fieldContext, setFieldContext] =
    useState<FarmerFieldContextId>('unlinked');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const initialServiceId =
    serviceParam && getModuleById(serviceParam as OriModuleId)
      ? (serviceParam as OriModuleId)
      : null;

  return (
    <div className="flex min-h-screen bg-[#F4F1E7] text-[#252D28]">
      <OriConnectSidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <OriConnectTopBar
          activeNav={activeNav}
          onOpenSidebar={() => setMobileSidebarOpen(true)}
        />

        <main id="platform-main" className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <div className="mx-auto max-w-[1060px]">
            {activeNav === 'overview' ? (
              <OriConnectOverview
                fieldContext={fieldContext}
                onFieldContextChange={setFieldContext}
                initialServiceId={initialServiceId}
                onGoToFields={() => setActiveNav('my-fields')}
              />
            ) : null}

            {activeNav === 'my-fields' ? (
              <div className="space-y-8">
                <div className="border-b border-[#DED9CA] pb-6">
                  <h1 className="text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
                    {v2.oriconnect.myFieldsTitle}
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-[#525E57] sm:text-base">
                    {v2.oriconnect.myFieldsSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="rounded border border-[#DED9CA] bg-white p-6 lg:col-span-6">
                    <h2 className="text-base font-semibold text-[#252D28]">
                      {v2.oriconnect.myFieldsStepsTitle}
                    </h2>
                    <ol className="mt-5 space-y-4">
                      {v2.oriconnect.myFieldsSteps.map((step, idx) => (
                        <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-[#525E57]">
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#F4F1E7] text-xs font-semibold text-[#183B2E] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>

                    <div className="mt-6 border-t border-[#DED9CA] pt-5">
                      <Link
                        href="/operator"
                        className="inline-flex min-h-[42px] items-center gap-2 text-sm font-medium text-[#183B2E] hover:text-[#C46B45]"
                      >
                        <span>{v2.oriconnect.switchToOperator}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="space-y-3 lg:col-span-6">
                    <HarirampurFieldMap compact />
                    <p className="text-xs leading-relaxed text-[#525E57]">
                      {v2.oriconnect.myFieldsDiagramCaption}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            {activeNav === 'intelligence' ? (
              <OriIntelligencePanel
                fieldContext={fieldContext}
                onFieldContextChange={setFieldContext}
              />
            ) : null}

            {activeNav === 'reports' ? (
              <div className="space-y-6">
                <div className="border-b border-[#DED9CA] pb-6">
                  <h1 className="text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
                    {v2.oriconnect.reportsTitle}
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-[#525E57] sm:text-base">
                    {v2.oriconnect.reportsSubtitle}
                  </p>
                </div>

                <div className="overflow-x-auto rounded border border-[#DED9CA] bg-white">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#DED9CA] bg-[#F4F1E7]/70 text-xs font-semibold text-[#525E57]">
                        <th className="px-5 py-3">
                          {v2.oriconnect.reportsColumns.report}
                        </th>
                        <th className="px-5 py-3">
                          {v2.oriconnect.reportsColumns.service}
                        </th>
                        <th className="px-5 py-3">
                          {v2.oriconnect.reportsColumns.date}
                        </th>
                        <th className="px-5 py-3">
                          {v2.oriconnect.reportsColumns.status}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td colSpan={4} className="px-5 py-12 text-center">
                          <p className="text-sm font-semibold text-[#252D28]">
                            {v2.oriconnect.reportsEmptyTitle}
                          </p>
                          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#525E57]">
                            {v2.oriconnect.reportsEmptyBody}
                          </p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}

            {activeNav === 'help' ? (
              <div className="space-y-6">
                <div className="border-b border-[#DED9CA] pb-6">
                  <h1 className="text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
                    {v2.oriconnect.helpTitle}
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-[#525E57] sm:text-base">
                    {v2.oriconnect.helpSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded border border-[#DED9CA] bg-white p-6">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#183B2E]">
                      <CheckCircle2 className="h-4 w-4 text-[#D5A64A]" aria-hidden="true" />
                      <h2>{v2.oriconnect.helpMitraTitle}</h2>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#525E57]">
                      {v2.oriconnect.helpMitraBody}
                    </p>
                    <div className="mt-5">
                      <Link
                        href="/contact"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded bg-[#183B2E] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#112B21]"
                      >
                        <span>{v2.oriconnect.helpContactCta}</span>
                        <ArrowRight className="h-4 w-4 text-[#D5A64A]" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="rounded border border-[#DED9CA] bg-white p-6">
                    <h2 className="text-sm font-semibold text-[#183B2E]">
                      {v2.oriconnect.helpLanguagesTitle}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#525E57]">
                      {v2.oriconnect.helpLanguagesBody}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </main>
      </div>
    </div>
  );
}
