'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  CloudSun,
  Info,
  Microscope,
  X,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { getModuleById, type OriModuleId } from '@/lib/ecosystem/modules';
import { ModuleIcon } from '@/components/ui/ModuleIcon';
import type { FarmerFieldContextId } from '@/components/platform/OriIntelligencePanel';
import { cn } from '@/lib/utils';

const SIX_AGRICULTURAL_SERVICES: readonly OriModuleId[] = [
  'oriscan',
  'orisky',
  'origrow',
  'oriflow',
  'oricare',
  'orimandi',
];

interface OriConnectOverviewProps {
  fieldContext: FarmerFieldContextId;
  onFieldContextChange: (next: FarmerFieldContextId) => void;
  initialServiceId?: OriModuleId | null;
  onGoToFields: () => void;
}

export function OriConnectOverview({
  fieldContext,
  onFieldContextChange,
  initialServiceId = null,
  onGoToFields,
}: OriConnectOverviewProps) {
  const { t, v2 } = useLanguage();
  const [selectedService, setSelectedService] = useState<OriModuleId | null>(() =>
    initialServiceId && SIX_AGRICULTURAL_SERVICES.includes(initialServiceId)
      ? initialServiceId
      : null
  );

  const fieldData =
    fieldContext === 'unlinked'
      ? v2.oriconnect.fieldOverviewUnlinked
      : v2.oriconnect.fieldOverviewSample;

  const inspectedServiceMeta = selectedService
    ? getModuleById(selectedService)
    : undefined;
  const inspectedServiceCopy = selectedService ? t.modules[selectedService] : undefined;

  return (
    <div className="space-y-8">
      {/* A. Welcome Header + Selected Field */}
      <section className="flex flex-col gap-5 border-b border-[#DED9CA] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-[#183B2E]">
            {v2.oriconnect.greeting} · {t.brand.pilotLocation}
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
            {v2.oriconnect.farmerNameFallback}
          </h1>
        </div>

        <div className="w-full shrink-0 sm:w-auto">
          <label
            htmlFor="farmer-selected-field"
            className="block text-xs font-medium text-[#525E57]"
          >
            {v2.oriconnect.selectedFieldLabel}
          </label>
          <select
            id="farmer-selected-field"
            value={fieldContext}
            onChange={(e) =>
              onFieldContextChange(e.target.value as FarmerFieldContextId)
            }
            className="mt-1.5 min-h-[44px] w-full rounded border border-[#DED9CA] bg-white px-3.5 py-2 text-sm font-medium text-[#252D28] focus:border-[#183B2E] sm:min-w-[300px]"
          >
            <option value="unlinked">{v2.oriconnect.fieldContexts.unlinked}</option>
            <option value="samplePlotA">
              {v2.oriconnect.fieldContexts.samplePlotA}
            </option>
          </select>
        </div>
      </section>

      {/* Honest Foundation Mode Notice */}
      <div className="flex items-start gap-3 rounded border border-[#C46B45]/40 bg-white px-4 py-3.5">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C46B45]" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-[#525E57]">
          <span className="font-semibold text-[#252D28]">
            {v2.oriconnect.setupBannerLabel}:{' '}
          </span>
          {v2.oriconnect.setupBannerText}
        </p>
      </div>

      {/* B. Main Field Overview (Structured 4-Column Ledger, Zero Card Clutter) */}
      <section aria-labelledby="main-field-overview-heading" className="rounded border border-[#DED9CA] bg-white">
        <div className="border-b border-[#DED9CA] px-5 py-4 sm:px-6">
          <h2
            id="main-field-overview-heading"
            className="text-base font-semibold text-[#252D28]"
          >
            {v2.oriconnect.fieldOverviewTitle}
          </h2>
        </div>

        <dl className="grid grid-cols-1 divide-y divide-[#DED9CA] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <div className="p-5 sm:p-6">
            <dt className="text-xs font-medium text-[#525E57]">
              {v2.oriconnect.fieldOverviewCols.field}
            </dt>
            <dd className="mt-2 text-base font-semibold text-[#252D28]">
              {fieldData.field}
            </dd>
          </div>
          <div className="p-5 sm:p-6">
            <dt className="text-xs font-medium text-[#525E57]">
              {v2.oriconnect.fieldOverviewCols.crop}
            </dt>
            <dd className="mt-2 text-base font-semibold text-[#252D28]">
              {fieldData.crop}
            </dd>
          </div>
          <div className="p-5 sm:p-6">
            <dt className="text-xs font-medium text-[#525E57]">
              {v2.oriconnect.fieldOverviewCols.area}
            </dt>
            <dd className="mt-2 text-base font-semibold text-[#252D28]">
              {fieldData.area}
            </dd>
          </div>
          <div className="p-5 sm:p-6">
            <dt className="text-xs font-medium text-[#525E57]">
              {v2.oriconnect.fieldOverviewCols.status}
            </dt>
            <dd className="mt-2 text-base font-semibold text-[#C46B45]">
              {fieldData.status}
            </dd>
          </div>
        </dl>

        <div className="border-t border-[#DED9CA] bg-[#F4F1E7]/50 px-5 py-3.5 text-sm text-[#525E57] sm:px-6">
          {fieldData.note}
        </div>
      </section>

      {/* C. Today's Conditions & D. Next Action */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* C. Today's Conditions */}
        <section
          aria-labelledby="todays-conditions-heading"
          className="rounded border border-[#DED9CA] bg-white lg:col-span-6"
        >
          <div className="border-b border-[#DED9CA] px-5 py-4 sm:px-6">
            <h2
              id="todays-conditions-heading"
              className="text-base font-semibold text-[#252D28]"
            >
              {v2.oriconnect.conditionsTitle}
            </h2>
          </div>

          <div className="divide-y divide-[#DED9CA]">
            {/* Weather & Rainfall */}
            <div className="p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <CloudSun
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#183B2E]"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#525E57]">
                    {v2.oriconnect.weatherLabel}
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#252D28]">
                    {v2.oriconnect.weatherValue}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#525E57]">
                    {v2.oriconnect.weatherNote}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#DED9CA] pt-3 text-xs">
                    <span className="font-medium text-[#525E57]">
                      {v2.oriconnect.rainfallLabel}:
                    </span>
                    <span className="font-semibold text-[#183B2E]">
                      {v2.oriconnect.rainfallValue}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Soil Information */}
            <div className="p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <Microscope
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#183B2E]"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#525E57]">
                    {v2.oriconnect.soilLabel}
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#252D28]">
                    {v2.oriconnect.soilValue}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#525E57]">
                    {v2.oriconnect.soilNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* D. Prominent Single Next Action */}
        <section
          aria-labelledby="next-action-heading"
          className="flex flex-col justify-between rounded bg-[#183B2E] p-6 text-[#F4F1E7] sm:p-7 lg:col-span-6"
        >
          <div>
            <div className="flex items-center gap-2.5 text-xs font-semibold text-[#D5A64A]">
              <span aria-hidden="true" className="h-[1.5px] w-5 bg-[#D5A64A]" />
              <span>{v2.oriconnect.nextActionKicker}</span>
            </div>

            <h2
              id="next-action-heading"
              className="mt-3.5 text-xl font-semibold leading-snug text-white sm:text-2xl"
            >
              {v2.oriconnect.nextActionTitle}
            </h2>

            <div className="mt-5 border-t border-[#A8B89B]/25 pt-4">
              <p className="text-xs font-semibold text-[#A8B89B]">
                {v2.oriconnect.nextActionWhyLabel}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F4F1E7]/90">
                {v2.oriconnect.nextActionWhy}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4 border-t border-[#A8B89B]/25 pt-4">
            <div className="text-xs text-[#A8B89B]">
              <span>{v2.oriconnect.nextActionSourceLabel}: </span>
              <span className="font-medium text-[#F4F1E7]">
                {v2.oriconnect.nextActionSource}
              </span>
            </div>

            <button
              type="button"
              onClick={onGoToFields}
              className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#D5A64A] px-5 py-2.5 text-sm font-semibold text-[#183B2E] transition-colors hover:bg-[#DFB664]"
            >
              <span>{v2.oriconnect.nextActionButton}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>

      {/* E. Dedicated Agricultural Services Section (6 Services) */}
      <section aria-labelledby="agricultural-services-heading">
        <div>
          <h2
            id="agricultural-services-heading"
            className="text-lg font-semibold text-[#252D28]"
          >
            {v2.oriconnect.servicesTitle}
          </h2>
          <p className="mt-1 text-sm text-[#525E57]">
            {v2.oriconnect.servicesSubtitle}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SIX_AGRICULTURAL_SERVICES.map((serviceId) => {
            const meta = getModuleById(serviceId);
            if (!meta) return null;
            const active = selectedService === serviceId;
            return (
              <button
                key={serviceId}
                type="button"
                onClick={() =>
                  setSelectedService((prev) =>
                    prev === serviceId ? null : serviceId
                  )
                }
                aria-expanded={active}
                className={cn(
                  'flex min-h-[76px] items-start gap-3.5 rounded border p-4 text-left transition-colors duration-150',
                  active
                    ? 'border-[#183B2E] bg-[#183B2E] text-white'
                    : 'border-[#DED9CA] bg-white text-[#252D28] hover:border-[#183B2E]'
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded',
                    active
                      ? 'bg-[#112B21] text-[#D5A64A]'
                      : 'bg-[#F4F1E7] text-[#183B2E]'
                  )}
                >
                  <ModuleIcon moduleId={serviceId} className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{meta.name}</p>
                  <p
                    className={cn(
                      'mt-0.5 text-xs leading-snug',
                      active ? 'text-[#F4F1E7]/85' : 'text-[#525E57]'
                    )}
                  >
                    {t.modules[serviceId].shortRole}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Focused Service Detail Drawer */}
        {inspectedServiceMeta && inspectedServiceCopy ? (
          <div className="mt-4 rounded border border-[#183B2E]/35 bg-white p-6">
            <div className="flex items-start justify-between gap-4 border-b border-[#DED9CA] pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-[#183B2E] text-[#D5A64A]">
                  <ModuleIcon
                    moduleId={inspectedServiceMeta.id}
                    className="h-5 w-5"
                  />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[#252D28]">
                    {inspectedServiceMeta.name}
                  </h3>
                  <p className="text-sm text-[#183B2E]">
                    {inspectedServiceCopy.shortRole}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label={v2.oriconnect.serviceDrawerClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#DED9CA] text-[#525E57] hover:border-[#183B2E] hover:text-[#252D28]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#525E57]">
              {inspectedServiceCopy.summary}
            </p>

            <div className="mt-4 rounded border border-[#C46B45]/35 bg-[#F4F1E7]/70 p-4 text-sm text-[#525E57]">
              <p className="text-xs font-semibold text-[#C46B45]">
                {v2.oriconnect.serviceSetupNoteLabel}
              </p>
              <p className="mt-1">{inspectedServiceCopy.platformPlaceholderNote}</p>
            </div>
          </div>
        ) : null}
      </section>

      {/* F. Recent Reports Table with Informative Empty State */}
      <section aria-labelledby="recent-reports-heading">
        <div>
          <h2
            id="recent-reports-heading"
            className="text-lg font-semibold text-[#252D28]"
          >
            {v2.oriconnect.reportsTitle}
          </h2>
          <p className="mt-1 text-sm text-[#525E57]">
            {v2.oriconnect.reportsSubtitle}
          </p>
        </div>

        <div className="mt-4 overflow-x-auto rounded border border-[#DED9CA] bg-white">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#DED9CA] bg-[#F4F1E7]/70 text-xs font-semibold text-[#525E57]">
                <th className="px-5 py-3">{v2.oriconnect.reportsColumns.report}</th>
                <th className="px-5 py-3">{v2.oriconnect.reportsColumns.service}</th>
                <th className="px-5 py-3">{v2.oriconnect.reportsColumns.date}</th>
                <th className="px-5 py-3">{v2.oriconnect.reportsColumns.status}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={4} className="px-5 py-10 text-center">
                  <p className="text-sm font-semibold text-[#252D28]">
                    {v2.oriconnect.reportsEmptyTitle}
                  </p>
                  <p className="mx-auto mt-1.5 max-w-lg text-sm leading-relaxed text-[#525E57]">
                    {v2.oriconnect.reportsEmptyBody}
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
