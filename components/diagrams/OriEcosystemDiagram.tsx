'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import {
  getModuleById,
  type OriModuleId,
} from '@/lib/ecosystem/modules';
import { ModuleIcon } from '@/components/ui/ModuleIcon';
import { cn } from '@/lib/utils';

const USER_PLATFORMS: readonly OriModuleId[] = ['oriconnect', 'oriserve'];
const AGRICULTURAL_SERVICES: readonly OriModuleId[] = [
  'oriscan',
  'orisky',
  'origrow',
  'oriflow',
  'oricare',
  'orimandi',
];

export function OriEcosystemDiagram() {
  const { t, v2 } = useLanguage();
  const [selectedId, setSelectedId] = useState<OriModuleId>('ori-intelligence');

  const selectedMeta = getModuleById(selectedId) ?? getModuleById('ori-intelligence')!;
  const selectedCopy = t.modules[selectedMeta.id];

  const renderNodeButton = (id: OriModuleId, prominent = false) => {
    const meta = getModuleById(id);
    if (!meta) return null;
    const isActive = selectedId === id;
    const isConnected = selectedMeta.connectedTo.includes(id);

    return (
      <button
        key={id}
        type="button"
        onClick={() => setSelectedId(id)}
        aria-pressed={isActive}
        className={cn(
          'flex min-h-[52px] items-center justify-between gap-3 rounded border px-4 py-3 text-left transition-colors duration-150',
          isActive
            ? 'border-[#183B2E] bg-[#183B2E] text-white'
            : prominent
              ? 'border-[#183B2E]/35 bg-white text-[#252D28] hover:border-[#183B2E]'
              : isConnected
                ? 'border-[#D5A64A] bg-white text-[#252D28] hover:border-[#183B2E]'
                : 'border-[#DED9CA] bg-white/90 text-[#252D28] hover:border-[#183B2E]'
        )}
      >
        <div className="flex min-w-0 items-center gap-3">
          <ModuleIcon
            moduleId={id}
            className={cn(
              'h-4 w-4 shrink-0',
              isActive ? 'text-[#D5A64A]' : 'text-[#183B2E]'
            )}
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{meta.name}</p>
            <p
              className={cn(
                'truncate text-xs',
                isActive ? 'text-[#F4F1E7]/80' : 'text-[#525E57]'
              )}
            >
              {t.modules[id].shortRole}
            </p>
          </div>
        </div>
        {isConnected && !isActive ? (
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D5A64A]"
          />
        ) : null}
      </button>
    );
  };

  const targetHref =
    selectedMeta.id === 'oriserve'
      ? '/operator'
      : selectedMeta.id === 'ori-intelligence'
        ? '/platform?tab=intelligence'
        : `/platform?service=${selectedMeta.id}`;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Structured 3-Tier Architectural Diagram */}
      <div className="crop-row-grid rounded border border-[#DED9CA] bg-[#F4F1E7]/70 p-5 sm:p-7 lg:col-span-7">
        {/* Tier 1: User Workspaces */}
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#525E57]">
            01 · {v2.ecosystemPage.userLayerLabel}
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {USER_PLATFORMS.map((id) => renderNodeButton(id, true))}
          </div>
        </div>

        {/* Vertical Field Connector */}
        <div
          aria-hidden="true"
          className="my-4 flex items-center justify-center gap-2"
        >
          <span className="h-px flex-1 bg-[#DED9CA]" />
          <span className="h-5 w-px bg-[#183B2E]/35" />
          <span className="h-px flex-1 bg-[#DED9CA]" />
        </div>

        {/* Tier 2: Six Agricultural Services */}
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#525E57]">
            02 · {v2.ecosystemPage.servicesLayerLabel}
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {AGRICULTURAL_SERVICES.map((id) => renderNodeButton(id))}
          </div>
        </div>

        {/* Vertical Field Connector */}
        <div
          aria-hidden="true"
          className="my-4 flex items-center justify-center gap-2"
        >
          <span className="h-px flex-1 bg-[#DED9CA]" />
          <span className="h-5 w-px bg-[#D5A64A]" />
          <span className="h-px flex-1 bg-[#DED9CA]" />
        </div>

        {/* Tier 3: Central Intelligence Layer */}
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#525E57]">
            03 · {v2.ecosystemPage.engineLayerLabel}
          </p>
          <div className="mt-3">{renderNodeButton('ori-intelligence', true)}</div>
        </div>
      </div>

      {/* Editorial Inspection Ledger */}
      <div className="rounded border border-[#DED9CA] bg-white p-6 sm:p-8 lg:col-span-5">
        <p className="text-xs font-medium text-[#C46B45]">
          {v2.ecosystemPage.inspectPrompt}
        </p>

        <div className="mt-4 flex items-center gap-3.5 border-b border-[#DED9CA] pb-5">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded bg-[#183B2E] text-[#D5A64A]">
            <ModuleIcon moduleId={selectedMeta.id} className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-xl font-semibold text-[#252D28]">
              {selectedMeta.name}
            </h3>
            <p className="text-sm text-[#183B2E]">{selectedCopy.shortRole}</p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[#525E57]">
          {selectedCopy.summary}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#252D28]">
          {selectedCopy.fieldValue}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#DED9CA] pt-5 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <h4 className="text-xs font-semibold text-[#183B2E]">
              {t.technology.plannedInputsLabel}
            </h4>
            <ul className="mt-2 space-y-1.5 text-sm text-[#525E57]">
              {selectedCopy.plannedInputs.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D5A64A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#183B2E]">
              {t.technology.plannedOutputsLabel}
            </h4>
            <ul className="mt-2 space-y-1.5 text-sm text-[#525E57]">
              {selectedCopy.plannedOutputs.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#183B2E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 border-t border-[#DED9CA] pt-5">
          <Link
            href={targetHref}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded bg-[#183B2E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#112B21]"
          >
            <span>
              {selectedMeta.id === 'oriserve'
                ? v2.ecosystemPage.openInOperatorWorkspace
                : v2.ecosystemPage.openInFarmerPlatform}{' '}
              ({selectedMeta.name})
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#D5A64A]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
