'use client';

import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, Info } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import {
  INITIAL_CONTACT_VALUES,
  validateContactForm,
  type ContactFieldKey,
  type ContactFormValues,
  type ContactValidationErrorCode,
  type InquiryCategory,
} from '@/lib/validation/contact';
import { cn } from '@/lib/utils';

const CATEGORIES: readonly InquiryCategory[] = [
  'farmer-pilot',
  'origlena-mitra',
  'institution',
  'research-yip',
  'general',
];

export function ContactView() {
  const { t } = useLanguage();
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_VALUES);
  const [errors, setErrors] = useState<
    Partial<Record<ContactFieldKey, ContactValidationErrorCode>>
  >({});
  const [submittedPayload, setSubmittedPayload] = useState<ContactFormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const handleChange = <K extends ContactFieldKey>(field: K, value: ContactFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmittedPayload(null);
      return;
    }
    setErrors({});
    setSubmittedPayload({
      ...values,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      organization: values.organization.trim(),
      location: values.location.trim(),
      message: values.message.trim(),
    });
  };

  const handleReset = () => {
    setValues(INITIAL_CONTACT_VALUES);
    setErrors({});
    setSubmittedPayload(null);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedPayload) return;
    const summaryText = [
      `Farm Origlena Inquiry Draft`,
      `Name: ${submittedPayload.fullName}`,
      `Email: ${submittedPayload.email}`,
      submittedPayload.phone ? `Phone: ${submittedPayload.phone}` : null,
      submittedPayload.organization ? `Organization: ${submittedPayload.organization}` : null,
      `Location: ${submittedPayload.location}`,
      `Category: ${t.contact.categories[submittedPayload.category]}`,
      `Message: ${submittedPayload.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  return (
    <>
      <section className="border-b border-[#DED9CA] bg-[#F4F1E7]">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-sm font-medium text-[#183B2E]">
              <span aria-hidden="true" className="h-[1.5px] w-6 bg-[#D5A64A]" />
              <span>{t.contact.kicker}</span>
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#252D28] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
              {t.contact.title}
            </h1>
            <p className="mt-5 text-base leading-[1.68] text-[#525E57] sm:text-lg">
              {t.contact.lead}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Pilot Info & Terracotta Honesty Notice */}
            <div className="space-y-8 lg:col-span-5">
              <div className="rounded border border-[#C46B45]/40 bg-[#F4F1E7] p-5">
                <div className="flex items-start gap-3">
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C46B45]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-sm font-semibold text-[#252D28]">
                      {t.contact.honestyNoticeTitle}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#525E57]">
                      {t.contact.honestyNoticeBody}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-base font-semibold text-[#252D28]">
                  {t.contact.detailsTitle}
                </h2>
                <dl className="mt-4 divide-y divide-[#DED9CA] border-y border-[#DED9CA]">
                  <div className="py-3.5">
                    <dt className="text-xs text-[#525E57]">
                      {t.contact.pilotOfficeLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#252D28]">
                      {t.contact.pilotOfficeValue}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#525E57]">
                      {t.contact.competitionLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#252D28]">
                      {t.contact.competitionValue}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#525E57]">
                      {t.contact.languagesSupportedLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#252D28]">
                      {t.contact.languagesSupportedValue}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs text-[#525E57]">
                      {t.contact.responseScopeLabel}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#183B2E]">
                      {t.contact.responseScopeValue}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Client-Side Validated Form */}
            <div className="lg:col-span-7">
              <div className="rounded border border-[#DED9CA] bg-[#F4F1E7]/55 p-6 sm:p-8">
                {submittedPayload ? (
                  <div role="status" aria-live="polite" className="space-y-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#183B2E]"
                        aria-hidden="true"
                      />
                      <div>
                        <h2 className="text-xl font-semibold text-[#252D28]">
                          {t.contact.successTitle}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#525E57]">
                          {t.contact.successBody}
                        </p>
                      </div>
                    </div>

                    <div className="rounded border border-[#DED9CA] bg-white p-5">
                      <h3 className="text-xs font-semibold text-[#183B2E]">
                        {t.contact.successSummaryTitle}
                      </h3>
                      <dl className="mt-3 space-y-2.5 text-sm">
                        <div className="flex flex-col sm:flex-row sm:gap-2">
                          <dt className="text-[#525E57] sm:w-40 shrink-0">
                            {t.contact.fields.fullName.label}:
                          </dt>
                          <dd className="font-medium text-[#252D28]">
                            {submittedPayload.fullName}
                          </dd>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:gap-2">
                          <dt className="text-[#525E57] sm:w-40 shrink-0">
                            {t.contact.fields.email.label}:
                          </dt>
                          <dd className="font-medium text-[#252D28]">
                            {submittedPayload.email}
                          </dd>
                        </div>
                        {submittedPayload.phone ? (
                          <div className="flex flex-col sm:flex-row sm:gap-2">
                            <dt className="text-[#525E57] sm:w-40 shrink-0">
                              {t.contact.fields.phone.label}:
                            </dt>
                            <dd className="font-medium text-[#252D28] tabular-nums">
                              {submittedPayload.phone}
                            </dd>
                          </div>
                        ) : null}
                        {submittedPayload.organization ? (
                          <div className="flex flex-col sm:flex-row sm:gap-2">
                            <dt className="text-[#525E57] sm:w-40 shrink-0">
                              {t.contact.fields.organization.label}:
                            </dt>
                            <dd className="font-medium text-[#252D28]">
                              {submittedPayload.organization}
                            </dd>
                          </div>
                        ) : null}
                        <div className="flex flex-col sm:flex-row sm:gap-2">
                          <dt className="text-[#525E57] sm:w-40 shrink-0">
                            {t.contact.fields.location.label}:
                          </dt>
                          <dd className="font-medium text-[#252D28]">
                            {submittedPayload.location}
                          </dd>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:gap-2">
                          <dt className="text-[#525E57] sm:w-40 shrink-0">
                            {t.contact.fields.category.label}:
                          </dt>
                          <dd className="font-medium text-[#183B2E]">
                            {t.contact.categories[submittedPayload.category]}
                          </dd>
                        </div>
                        <div className="border-t border-[#DED9CA] pt-2.5">
                          <dt className="text-[#525E57]">
                            {t.contact.fields.message.label}:
                          </dt>
                          <dd className="mt-1 whitespace-pre-wrap text-[#252D28]">
                            {submittedPayload.message}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded border border-[#183B2E] bg-white px-4 py-2 text-sm font-medium text-[#183B2E] transition-colors hover:bg-[#F4F1E7]"
                      >
                        {copied ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>
                          {copied
                            ? t.contact.copiedLabel
                            : t.contact.copySummaryButton}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[44px] items-center rounded bg-[#183B2E] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#112B21]"
                      >
                        {t.contact.sendAnotherButton}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <h2 className="text-lg font-semibold text-[#252D28]">
                      {t.contact.formTitle}
                    </h2>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="block text-sm font-medium text-[#252D28]"
                        >
                          {t.contact.fields.fullName.label} *
                        </label>
                        <input
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          required
                          value={values.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          placeholder={t.contact.fields.fullName.placeholder}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? 'error-fullName' : undefined
                          }
                          className={cn(
                            'mt-1.5 block min-h-[44px] w-full rounded border bg-white px-3.5 py-2 text-sm text-[#252D28] placeholder:text-[#525E57]/60',
                            errors.fullName
                              ? 'border-[#C46B45]'
                              : 'border-[#DED9CA] focus:border-[#183B2E]'
                          )}
                        />
                        {errors.fullName ? (
                          <p
                            id="error-fullName"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#C46B45]"
                          >
                            {t.contact.validation[errors.fullName]}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-[#252D28]"
                        >
                          {t.contact.fields.email.label} *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={values.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder={t.contact.fields.email.placeholder}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'error-email' : undefined}
                          className={cn(
                            'mt-1.5 block min-h-[44px] w-full rounded border bg-white px-3.5 py-2 text-sm text-[#252D28] placeholder:text-[#525E57]/60',
                            errors.email
                              ? 'border-[#C46B45]'
                              : 'border-[#DED9CA] focus:border-[#183B2E]'
                          )}
                        />
                        {errors.email ? (
                          <p
                            id="error-email"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#C46B45]"
                          >
                            {t.contact.validation[errors.email]}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-medium text-[#252D28]"
                        >
                          {t.contact.fields.phone.label}
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          value={values.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder={t.contact.fields.phone.placeholder}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'error-phone' : undefined}
                          className={cn(
                            'mt-1.5 block min-h-[44px] w-full rounded border bg-white px-3.5 py-2 text-sm text-[#252D28] placeholder:text-[#525E57]/60',
                            errors.phone
                              ? 'border-[#C46B45]'
                              : 'border-[#DED9CA] focus:border-[#183B2E]'
                          )}
                        />
                        {errors.phone ? (
                          <p
                            id="error-phone"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#C46B45]"
                          >
                            {t.contact.validation[errors.phone]}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-organization"
                          className="block text-sm font-medium text-[#252D28]"
                        >
                          {t.contact.fields.organization.label}
                        </label>
                        <input
                          id="contact-organization"
                          name="organization"
                          type="text"
                          value={values.organization}
                          onChange={(e) =>
                            handleChange('organization', e.target.value)
                          }
                          placeholder={t.contact.fields.organization.placeholder}
                          className="mt-1.5 block min-h-[44px] w-full rounded border border-[#DED9CA] bg-white px-3.5 py-2 text-sm text-[#252D28] placeholder:text-[#525E57]/60 focus:border-[#183B2E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-location"
                          className="block text-sm font-medium text-[#252D28]"
                        >
                          {t.contact.fields.location.label} *
                        </label>
                        <input
                          id="contact-location"
                          name="location"
                          type="text"
                          required
                          value={values.location}
                          onChange={(e) => handleChange('location', e.target.value)}
                          placeholder={t.contact.fields.location.placeholder}
                          aria-invalid={Boolean(errors.location)}
                          aria-describedby={
                            errors.location ? 'error-location' : undefined
                          }
                          className={cn(
                            'mt-1.5 block min-h-[44px] w-full rounded border bg-white px-3.5 py-2 text-sm text-[#252D28] placeholder:text-[#525E57]/60',
                            errors.location
                              ? 'border-[#C46B45]'
                              : 'border-[#DED9CA] focus:border-[#183B2E]'
                          )}
                        />
                        {errors.location ? (
                          <p
                            id="error-location"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-[#C46B45]"
                          >
                            {t.contact.validation[errors.location]}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-category"
                          className="block text-sm font-medium text-[#252D28]"
                        >
                          {t.contact.fields.category.label}
                        </label>
                        <select
                          id="contact-category"
                          name="category"
                          value={values.category}
                          onChange={(e) =>
                            handleChange('category', e.target.value as InquiryCategory)
                          }
                          className="mt-1.5 block min-h-[44px] w-full rounded border border-[#DED9CA] bg-white px-3.5 py-2 text-sm text-[#252D28] focus:border-[#183B2E]"
                        >
                          {CATEGORIES.map((category) => (
                            <option key={category} value={category}>
                              {t.contact.categories[category]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-medium text-[#252D28]"
                        >
                          {t.contact.fields.message.label} *
                        </label>
                        <span className="text-xs text-[#525E57] tabular-nums">
                          {values.message.trim().length} / 1500
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        value={values.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        placeholder={t.contact.fields.message.placeholder}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? 'error-message' : undefined
                        }
                        className={cn(
                          'mt-1.5 block w-full rounded border bg-white px-3.5 py-2.5 text-sm text-[#252D28] placeholder:text-[#525E57]/60',
                          errors.message
                            ? 'border-[#C46B45]'
                            : 'border-[#DED9CA] focus:border-[#183B2E]'
                        )}
                      />
                      {errors.message ? (
                        <p
                          id="error-message"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#C46B45]"
                        >
                          {t.contact.validation[errors.message]}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] items-center justify-center rounded bg-[#183B2E] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#112B21]"
                      >
                        {t.contact.submitButton}
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[46px] items-center justify-center rounded border border-[#DED9CA] bg-white px-5 py-2.5 text-sm font-medium text-[#252D28] whitespace-nowrap transition-colors hover:border-[#183B2E]"
                      >
                        {t.contact.resetButton}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
