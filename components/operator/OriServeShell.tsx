'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  FlaskConical,
  Info,
  MapPin,
  Ruler,
  UserPlus,
  Users,
} from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import {
  OriServeSidebar,
  type OperatorNavId,
} from '@/components/operator/OriServeSidebar';
import { OriServeTopBar } from '@/components/operator/OriServeTopBar';
import { HarirampurFieldMap } from '@/components/diagrams/HarirampurFieldMap';
import {
  INITIAL_OPERATOR_FARMER_DRAFT,
  validateOperatorFarmerDraft,
  type OperatorFarmerDraft,
  type OperatorFarmerField,
  type OperatorValidationError,
} from '@/lib/validation/operator';
import { cn } from '@/lib/utils';

interface StagedFarmerProfile extends OperatorFarmerDraft {
  id: string;
}

const LANGUAGE_LABELS: Record<'bn' | 'hi' | 'en', string> = {
  bn: 'বাংলা',
  hi: 'हिंदी',
  en: 'English',
};

export function OriServeShell() {
  const { v2 } = useLanguage();
  const [activeNav, setActiveNav] = useState<OperatorNavId>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Client-side session-only staging state for Farmer Registration
  const [draft, setDraft] = useState<OperatorFarmerDraft>(INITIAL_OPERATOR_FARMER_DRAFT);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<OperatorFarmerField, OperatorValidationError>>
  >({});
  const [stagedProfiles, setStagedProfiles] = useState<StagedFarmerProfile[]>([]);
  const [lastSavedName, setLastSavedName] = useState<string | null>(null);

  const handleFieldChange = <K extends OperatorFarmerField>(
    field: K,
    value: OperatorFarmerDraft[K]
  ) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (lastSavedName) {
      setLastSavedName(null);
    }
  };

  const handleRegistrationSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateOperatorFarmerDraft(draft);
    if (!validation.isValid) {
      setFieldErrors(validation.errors);
      setLastSavedName(null);
      return;
    }

    const newProfile: StagedFarmerProfile = {
      id: `DRAFT-${String(stagedProfiles.length + 1).padStart(3, '0')}`,
      farmerName: draft.farmerName.trim(),
      village: draft.village.trim(),
      block: draft.block.trim(),
      phone: draft.phone.trim(),
      preferredLanguage: draft.preferredLanguage,
      primaryCrop: draft.primaryCrop.trim(),
    };

    setStagedProfiles((prev) => [newProfile, ...prev]);
    setLastSavedName(newProfile.farmerName);
    setFieldErrors({});
    setDraft(INITIAL_OPERATOR_FARMER_DRAFT);
  };

  const handleResetForm = () => {
    setDraft(INITIAL_OPERATOR_FARMER_DRAFT);
    setFieldErrors({});
    setLastSavedName(null);
  };

  const o = v2.oriserve;

  const quickWorkflowCards: readonly {
    id: OperatorNavId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'farmer-registration', label: o.nav.farmerRegistration, icon: UserPlus },
    { id: 'field-registration', label: o.nav.fieldRegistration, icon: MapPin },
    { id: 'soil-sampling', label: o.nav.soilSampling, icon: FlaskConical },
    { id: 'report-generation', label: o.nav.reportGeneration, icon: FileSpreadsheet },
  ];

  return (
    <div className="flex min-h-screen bg-[#F4F1E7] text-[#252D28]">
      <OriServeSidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        stagedProfileCount={stagedProfiles.length}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <OriServeTopBar
          activeNav={activeNav}
          onOpenSidebar={() => setMobileSidebarOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {/* Honest Operational Foundation Strip */}
          <div className="mb-6 flex items-start gap-3 rounded border border-[#C46B45]/35 bg-white px-4 py-3 text-xs leading-relaxed text-[#525E57]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#C46B45]"
              aria-hidden="true"
            />
            <span>{o.foundationNotice}</span>
          </div>

          {activeNav === 'overview' ? (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
                  {o.overviewTitle}
                </h1>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#525E57]">
                  {o.overviewSubtitle}
                </p>
              </div>

              {/* 4 Operational Readiness Metrics */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {o.overviewMetrics.map((metric, idx) => {
                  const displayValue =
                    idx === 1 ? String(stagedProfiles.length) : metric.value;
                  return (
                    <div
                      key={metric.label}
                      className="rounded border border-[#DED9CA] bg-white p-5"
                    >
                      <p className="text-xs font-medium text-[#525E57]">
                        {metric.label}
                      </p>
                      <p className="mt-2 text-2xl font-semibold tracking-tight text-[#183B2E] tabular-nums">
                        {displayValue}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#525E57]">
                        {metric.note}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Direct Operational Workflows */}
              <section className="rounded border border-[#DED9CA] bg-white p-5 sm:p-6">
                <h2 className="text-base font-semibold text-[#252D28]">
                  {o.workflowQueueTitle}
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {quickWorkflowCards.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveNav(item.id)}
                        className="group flex min-h-[84px] flex-col justify-between rounded border border-[#DED9CA] bg-[#F4F1E7]/55 p-4 text-left transition-colors hover:border-[#183B2E] hover:bg-white"
                      >
                        <div className="flex items-center justify-between">
                          <Icon
                            className="h-4 w-4 text-[#183B2E]"
                            aria-hidden="true"
                          />
                          <ArrowRight
                            className="h-4 w-4 text-[#525E57] transition-transform group-hover:translate-x-0.5 group-hover:text-[#183B2E]"
                            aria-hidden="true"
                          />
                        </div>
                        <span className="mt-3 text-sm font-semibold text-[#252D28]">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          ) : null}

          {activeNav === 'farmer-registration' ? (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
                  {o.registrationTitle}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525E57]">
                  {o.registrationSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <form
                  onSubmit={handleRegistrationSubmit}
                  noValidate
                  className="rounded border border-[#DED9CA] bg-white p-5 sm:p-7 lg:col-span-8"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="op-farmer-name"
                        className="block text-sm font-medium text-[#252D28]"
                      >
                        {o.form.farmerName} *
                      </label>
                      <input
                        id="op-farmer-name"
                        name="farmerName"
                        type="text"
                        value={draft.farmerName}
                        onChange={(e) => handleFieldChange('farmerName', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.farmerName)}
                        className={cn(
                          'mt-1.5 block min-h-[44px] w-full rounded border bg-[#F4F1E7]/45 px-3.5 py-2.5 text-sm text-[#252D28] focus:bg-white focus:outline-none',
                          fieldErrors.farmerName
                            ? 'border-[#C46B45]'
                            : 'border-[#DED9CA] focus:border-[#183B2E]'
                        )}
                      />
                      {fieldErrors.farmerName ? (
                        <p className="mt-1.5 text-xs font-medium text-[#C46B45]" role="alert">
                          {o.validation[fieldErrors.farmerName]}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="op-farmer-phone"
                        className="block text-sm font-medium text-[#252D28]"
                      >
                        {o.form.phone} *
                      </label>
                      <input
                        id="op-farmer-phone"
                        name="phone"
                        type="tel"
                        value={draft.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.phone)}
                        className={cn(
                          'mt-1.5 block min-h-[44px] w-full rounded border bg-[#F4F1E7]/45 px-3.5 py-2.5 text-sm text-[#252D28] focus:bg-white focus:outline-none',
                          fieldErrors.phone
                            ? 'border-[#C46B45]'
                            : 'border-[#DED9CA] focus:border-[#183B2E]'
                        )}
                      />
                      {fieldErrors.phone ? (
                        <p className="mt-1.5 text-xs font-medium text-[#C46B45]" role="alert">
                          {o.validation[fieldErrors.phone]}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="op-farmer-village"
                        className="block text-sm font-medium text-[#252D28]"
                      >
                        {o.form.village} *
                      </label>
                      <input
                        id="op-farmer-village"
                        name="village"
                        type="text"
                        value={draft.village}
                        onChange={(e) => handleFieldChange('village', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.village)}
                        className={cn(
                          'mt-1.5 block min-h-[44px] w-full rounded border bg-[#F4F1E7]/45 px-3.5 py-2.5 text-sm text-[#252D28] focus:bg-white focus:outline-none',
                          fieldErrors.village
                            ? 'border-[#C46B45]'
                            : 'border-[#DED9CA] focus:border-[#183B2E]'
                        )}
                      />
                      {fieldErrors.village ? (
                        <p className="mt-1.5 text-xs font-medium text-[#C46B45]" role="alert">
                          {o.validation[fieldErrors.village]}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="op-farmer-block"
                        className="block text-sm font-medium text-[#252D28]"
                      >
                        {o.form.block} *
                      </label>
                      <input
                        id="op-farmer-block"
                        name="block"
                        type="text"
                        value={draft.block}
                        onChange={(e) => handleFieldChange('block', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.block)}
                        className={cn(
                          'mt-1.5 block min-h-[44px] w-full rounded border bg-[#F4F1E7]/45 px-3.5 py-2.5 text-sm text-[#252D28] focus:bg-white focus:outline-none',
                          fieldErrors.block
                            ? 'border-[#C46B45]'
                            : 'border-[#DED9CA] focus:border-[#183B2E]'
                        )}
                      />
                      {fieldErrors.block ? (
                        <p className="mt-1.5 text-xs font-medium text-[#C46B45]" role="alert">
                          {o.validation[fieldErrors.block]}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="op-farmer-crop"
                        className="block text-sm font-medium text-[#252D28]"
                      >
                        {o.form.primaryCrop} *
                      </label>
                      <input
                        id="op-farmer-crop"
                        name="primaryCrop"
                        type="text"
                        value={draft.primaryCrop}
                        onChange={(e) => handleFieldChange('primaryCrop', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.primaryCrop)}
                        className={cn(
                          'mt-1.5 block min-h-[44px] w-full rounded border bg-[#F4F1E7]/45 px-3.5 py-2.5 text-sm text-[#252D28] focus:bg-white focus:outline-none',
                          fieldErrors.primaryCrop
                            ? 'border-[#C46B45]'
                            : 'border-[#DED9CA] focus:border-[#183B2E]'
                        )}
                      />
                      {fieldErrors.primaryCrop ? (
                        <p className="mt-1.5 text-xs font-medium text-[#C46B45]" role="alert">
                          {o.validation[fieldErrors.primaryCrop]}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="op-farmer-language"
                        className="block text-sm font-medium text-[#252D28]"
                      >
                        {o.form.preferredLanguage}
                      </label>
                      <select
                        id="op-farmer-language"
                        name="preferredLanguage"
                        value={draft.preferredLanguage}
                        onChange={(e) =>
                          handleFieldChange(
                            'preferredLanguage',
                            e.target.value as 'bn' | 'hi' | 'en'
                          )
                        }
                        className="mt-1.5 block min-h-[44px] w-full rounded border border-[#DED9CA] bg-[#F4F1E7]/45 px-3.5 py-2.5 text-sm text-[#252D28] focus:border-[#183B2E] focus:bg-white focus:outline-none"
                      >
                        <option value="bn">বাংলা (Bengali)</option>
                        <option value="hi">हिंदी (Hindi)</option>
                        <option value="en">English</option>
                      </select>
                    </div>
                  </div>

                  {lastSavedName ? (
                    <div
                      role="status"
                      className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded border border-[#183B2E]/25 bg-[#F4F1E7] p-4"
                    >
                      <div className="flex items-start gap-2.5 text-sm text-[#183B2E]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-semibold">{lastSavedName}</p>
                          <p className="mt-0.5 text-xs text-[#525E57]">
                            {o.registrationSavedNotice}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveNav('farmer-profiles')}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded bg-[#183B2E] px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap hover:bg-[#112B21]"
                      >
                        <span>{o.nav.farmerProfiles}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ) : null}

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded bg-[#183B2E] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#112B21]"
                    >
                      {o.form.submitButton}
                    </button>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex min-h-[44px] items-center justify-center rounded border border-[#DED9CA] bg-white px-4 py-2.5 text-sm font-medium text-[#252D28] whitespace-nowrap transition-colors hover:border-[#183B2E]"
                    >
                      {o.form.resetButton}
                    </button>
                  </div>
                </form>

                <aside className="rounded border border-[#DED9CA] bg-white p-5 sm:p-6 lg:col-span-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#183B2E]">
                    <ClipboardCheck className="h-4 w-4 text-[#D5A64A]" aria-hidden="true" />
                    <span>{o.operatorRegionTag}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#525E57]">
                    {o.registrationNotice}
                  </p>
                  <div className="mt-5 border-t border-[#DED9CA] pt-4 text-xs text-[#525E57]">
                    <p className="font-medium text-[#252D28]">
                      {o.overviewMetrics[0]?.label}:{' '}
                      <span className="tabular-nums text-[#183B2E]">
                        {stagedProfiles.length}
                      </span>
                    </p>
                  </div>
                </aside>
              </div>
            </div>
          ) : null}

          {activeNav === 'farmer-profiles' ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
                    {o.profilesTitle}
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525E57]">
                    {o.profilesSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveNav('farmer-registration')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded bg-[#183B2E] px-4 py-2 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#112B21]"
                >
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  <span>{o.nav.farmerRegistration}</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded border border-[#DED9CA] bg-white">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#DED9CA] bg-[#F4F1E7]/75 text-xs font-semibold text-[#525E57]">
                      <th className="px-5 py-3.5">{o.profilesColumns.name}</th>
                      <th className="px-5 py-3.5">{o.profilesColumns.village}</th>
                      <th className="px-5 py-3.5">{o.profilesColumns.phone}</th>
                      <th className="px-5 py-3.5">{o.profilesColumns.crop}</th>
                      <th className="px-5 py-3.5">{o.profilesColumns.language}</th>
                      <th className="px-5 py-3.5">{o.profilesColumns.status}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stagedProfiles.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-5 py-12 text-center">
                          <Users
                            className="mx-auto h-6 w-6 text-[#A8B89B]"
                            aria-hidden="true"
                          />
                          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#525E57]">
                            {o.profilesEmpty}
                          </p>
                        </td>
                      </tr>
                    ) : (
                      stagedProfiles.map((profile) => (
                        <tr
                          key={profile.id}
                          className="border-b border-[#DED9CA] last:border-b-0"
                        >
                          <td className="px-5 py-4 font-semibold text-[#252D28]">
                            {profile.farmerName}
                            <span className="ml-2 text-xs font-normal text-[#525E57]">
                              {profile.id}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-[#525E57]">
                            {profile.village}, {profile.block}
                          </td>
                          <td className="px-5 py-4 text-[#252D28] tabular-nums">
                            {profile.phone}
                          </td>
                          <td className="px-5 py-4 text-[#252D28]">
                            {profile.primaryCrop}
                          </td>
                          <td className="px-5 py-4 text-[#525E57]">
                            {LANGUAGE_LABELS[profile.preferredLanguage]}
                          </td>
                          <td className="px-5 py-4">
                            <span className="inline-block rounded border border-[#D5A64A]/60 bg-[#F4F1E7] px-2.5 py-0.5 text-xs font-medium text-[#183B2E] whitespace-nowrap">
                              {o.sessionPreviewStatus}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {activeNav === 'field-registration' ? (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
                  {o.fieldRegTitle}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525E57]">
                  {o.fieldRegSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded border border-[#DED9CA] bg-white p-5 sm:p-6 lg:col-span-6">
                  <ol className="space-y-4">
                    {o.fieldRegChecklist.map((step, idx) => (
                      <li key={step} className="flex items-start gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[#183B2E]/25 bg-[#F4F1E7] text-xs font-semibold text-[#183B2E] tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="text-sm leading-relaxed text-[#252D28]">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="lg:col-span-6">
                  <HarirampurFieldMap />
                </div>
              </div>
            </div>
          ) : null}

          {activeNav === 'field-measurements' ? (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
                  {o.measurementsTitle}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525E57]">
                  {o.measurementsSubtitle}
                </p>
              </div>

              <div className="overflow-x-auto rounded border border-[#DED9CA] bg-white">
                <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#DED9CA] bg-[#F4F1E7]/75 text-xs font-semibold text-[#525E57]">
                      <th className="px-5 py-3.5">{o.measurementsColumns.parameter}</th>
                      <th className="px-5 py-3.5">{o.measurementsColumns.method}</th>
                      <th className="px-5 py-3.5">{o.measurementsColumns.status}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DED9CA]">
                    {o.measurementsRows.map((row) => (
                      <tr key={row.parameter}>
                        <td className="px-5 py-4 font-semibold text-[#252D28]">
                          <span className="inline-flex items-center gap-2">
                            <Ruler className="h-3.5 w-3.5 text-[#183B2E]" aria-hidden="true" />
                            <span>{row.parameter}</span>
                          </span>
                        </td>
                        <td className="px-5 py-4 text-[#525E57]">{row.method}</td>
                        <td className="px-5 py-4 text-xs font-medium text-[#C46B45] whitespace-nowrap">
                          {row.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {activeNav === 'soil-sampling' ? (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
                  {o.soilTitle}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525E57]">
                  {o.soilSubtitle}
                </p>
              </div>

              <div className="overflow-x-auto rounded border border-[#DED9CA] bg-white">
                <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#DED9CA] bg-[#F4F1E7]/75 text-xs font-semibold text-[#525E57]">
                      <th className="px-5 py-3.5">{o.soilColumns.sampleId}</th>
                      <th className="px-5 py-3.5">{o.soilColumns.plot}</th>
                      <th className="px-5 py-3.5">{o.soilColumns.collectedBy}</th>
                      <th className="px-5 py-3.5">{o.soilColumns.status}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={4} className="px-5 py-12 text-center">
                        <FlaskConical
                          className="mx-auto h-6 w-6 text-[#A8B89B]"
                          aria-hidden="true"
                        />
                        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#525E57]">
                          {o.soilEmpty}
                        </p>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {activeNav === 'report-generation' ? (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
                  {o.reportGenTitle}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525E57]">
                  {o.reportGenSubtitle}
                </p>
              </div>

              <div className="rounded border border-[#DED9CA] bg-white p-5 sm:p-7">
                <ul className="space-y-4">
                  {o.reportGenChecklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#252D28]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#183B2E]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          {activeNav === 'follow-ups' ? (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-[#252D28] sm:text-3xl">
                  {o.followUpTitle}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525E57]">
                  {o.followUpSubtitle}
                </p>
              </div>

              <div className="overflow-x-auto rounded border border-[#DED9CA] bg-white">
                <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#DED9CA] bg-[#F4F1E7]/75 text-xs font-semibold text-[#525E57]">
                      <th className="px-5 py-3.5">{o.followUpColumns.village}</th>
                      <th className="px-5 py-3.5">{o.followUpColumns.farmer}</th>
                      <th className="px-5 py-3.5">{o.followUpColumns.purpose}</th>
                      <th className="px-5 py-3.5">{o.followUpColumns.status}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={4} className="px-5 py-12 text-center">
                        <CalendarClock
                          className="mx-auto h-6 w-6 text-[#A8B89B]"
                          aria-hidden="true"
                        />
                        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#525E57]">
                          {o.followUpEmpty}
                        </p>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
