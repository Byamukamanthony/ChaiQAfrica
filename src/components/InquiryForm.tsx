import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  INSTITUTION_TYPE_OPTIONS,
  PILOT_INTEREST_OPTIONS,
} from '../data/chaiqContent';
import { ChaiQLogo } from './ChaiQLogo';

export type InquiryMode = 'partnership' | 'demo';

interface InquiryFormProps {
  defaultMode?: InquiryMode;
  preselectedInterest?: string;
  hideModeSwitch?: boolean;
  heading?: string;
  subheading?: string;
}

interface FormValues {
  fullName: string;
  organization: string;
  institutionType: string;
  roleTitle: string;
  regionCountry: string;
  contactChannel: 'Phone / WhatsApp' | 'Work Contact';
  contactValue: string;
  focusInterest: string;
  message: string;
  consentAccepted: boolean;
  websiteTrap: string; // Honeypot field
}

interface FormErrors {
  fullName?: string;
  organization?: string;
  roleTitle?: string;
  regionCountry?: string;
  contactValue?: string;
  message?: string;
  consentAccepted?: string;
  form?: string;
}

function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
}

function isValidContactHandle(channel: FormValues['contactChannel'], raw: string): boolean {
  const val = raw.trim();
  if (channel === 'Phone / WhatsApp') {
    const digits = val.replace(/[^\d]/g, '');
    return digits.length >= 9 && digits.length <= 15;
  }
  const emailLike = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
  const phoneLike = val.replace(/[^\d]/g, '').length >= 9;
  return (emailLike || phoneLike) && val.length >= 6 && val.length <= 120;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  defaultMode = 'partnership',
  preselectedInterest,
  hideModeSwitch = false,
  heading,
  subheading,
}) => {
  const [mode, setMode] = useState<InquiryMode>(defaultMode);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [lastSubmittedAt, setLastSubmittedAt] = useState<number>(0);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    organization: '',
    institutionType: INSTITUTION_TYPE_OPTIONS[0],
    roleTitle: '',
    regionCountry: 'Uganda',
    contactChannel: 'Phone / WhatsApp',
    contactValue: '',
    focusInterest:
      preselectedInterest ||
      (defaultMode === 'demo'
        ? PILOT_INTEREST_OPTIONS[1]
        : PILOT_INTEREST_OPTIONS[0]),
    message: '',
    consentAccepted: false,
    websiteTrap: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  useEffect(() => {
    if (preselectedInterest) {
      setValues((prev) => ({ ...prev, focusInterest: preselectedInterest }));
    }
  }, [preselectedInterest]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const name = sanitizeText(values.fullName);
    const org = sanitizeText(values.organization);
    const role = sanitizeText(values.roleTitle);
    const region = sanitizeText(values.regionCountry);
    const contact = sanitizeText(values.contactValue);
    const msg = sanitizeText(values.message);

    if (name.length < 2 || name.length > 80) {
      next.fullName = 'Please enter your full name (2–80 characters).';
    }
    if (org.length < 2 || org.length > 120) {
      next.organization = 'Please enter your organisation or cooperative name.';
    }
    if (role.length > 80) {
      next.roleTitle = 'Role title must be under 80 characters.';
    }
    if (region.length < 2 || region.length > 80) {
      next.regionCountry = 'Please specify your district, region, or country.';
    }
    if (!isValidContactHandle(values.contactChannel, contact)) {
      next.contactValue =
        values.contactChannel === 'Phone / WhatsApp'
          ? 'Enter a valid phone or WhatsApp number with country/area digits.'
          : 'Enter a valid work contact email or direct phone number.';
    }
    if (msg.length < 15 || msg.length > 1200) {
      next.message =
        'Please share at least 15 characters describing your operational goals or pilot scope.';
    }
    if (!values.consentAccepted) {
      next.consentAccepted =
        'Please confirm consent for ChaiQ to review this inquiry.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Silent reject if honeypot triggered
    if (values.websiteTrap.trim().length > 0) {
      setSubmittedRef('CQ-REQ-RECEIVED');
      return;
    }

    const now = Date.now();
    if (now - lastSubmittedAt < 4000) {
      setErrors({
        form: 'Please wait a moment before submitting another request.',
      });
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLastSubmittedAt(now);
    const prefix = mode === 'demo' ? 'CQ-DEMO' : 'CQ-PARTNER';
    const refCode = `${prefix}-${String(now).slice(-5)}`;
    setSubmittedRef(refCode);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setErrors({});
    setValues((prev) => ({
      ...prev,
      fullName: '',
      organization: '',
      roleTitle: '',
      contactValue: '',
      message: '',
      consentAccepted: false,
      websiteTrap: '',
    }));
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#15803D]/25 bg-white p-5 sm:p-10 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 text-[#15803D]">
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="text-sm font-semibold">
              {mode === 'demo' ? 'Demonstration Request Validated' : 'Partnership Inquiry Validated'}
            </span>
          </div>
          <ChaiQLogo size="sm" tone="dark" />
        </div>

        <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#0B1712] tracking-tight">
          Thank you, {sanitizeText(values.fullName)}.
        </h3>

        <p className="text-sm sm:text-base text-[#3E4C43] leading-relaxed max-w-xl">
          Your {mode === 'demo' ? 'demonstration request' : 'institutional inquiry'} for{' '}
          <span className="font-semibold text-[#0B1712]">
            {sanitizeText(values.organization)}
          </span>{' '}
          ({values.institutionType}) has only been validated in this browser. It has not been sent to ChaiQ because no submission service is configured yet. Your preferred follow-up channel is{' '}
          <span className="font-semibold text-[#0B1712]">{values.contactChannel}</span>.
        </p>

        <div className="pt-4 border-t border-[#0B1712]/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-xs text-[#54645A]">Local reference (not submitted)</p>
            <p className="mt-0.5 font-tabular font-semibold text-[#0B1712]">{submittedRef}</p>
          </div>
          <div>
            <p className="text-xs text-[#54645A]">Focus Area</p>
            <p className="mt-0.5 font-medium text-[#0B1712]">{values.focusInterest}</p>
          </div>
          <div>
            <p className="text-xs text-[#54645A]">Region</p>
            <p className="mt-0.5 font-medium text-[#0B1712]">{sanitizeText(values.regionCountry)}</p>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={resetForm}
            className="text-sm font-semibold text-[#15803D] hover:text-[#0B1712] transition-colors cursor-pointer"
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#0B1712]/10 bg-white p-5 sm:p-9">
      {(heading || !hideModeSwitch) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#0B1712]/8 mb-6">
          <div>
            {heading && (
              <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#0B1712] tracking-tight">
                {heading}
              </h3>
            )}
            {subheading && (
              <p className="mt-1 text-sm text-[#4B5B51]">{subheading}</p>
            )}
          </div>

          {!hideModeSwitch && (
            <div
              role="tablist"
              aria-label="Inquiry Type"
              className="inline-flex p-1 rounded-lg bg-[#F1F4F0] shrink-0 self-start"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'partnership'}
                onClick={() => setMode('partnership')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'partnership'
                    ? 'bg-white text-[#0B1712]'
                    : 'text-[#4B5B51] hover:text-[#0B1712]'
                }`}
              >
                Partnership Inquiry
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'demo'}
                onClick={() => setMode('demo')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'demo'
                    ? 'bg-white text-[#0B1712]'
                    : 'text-[#4B5B51] hover:text-[#0B1712]'
                }`}
              >
                Demo Request
              </button>
            </div>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Honeypot anti-spam input */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor="websiteTrap">Leave empty</label>
          <input
            id="websiteTrap"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.websiteTrap}
            onChange={(e) => setValues({ ...values, websiteTrap: e.target.value })}
          />
        </div>

        {errors.form && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg bg-[#DC2626]/8 border border-[#DC2626]/20 px-4 py-3 text-sm text-[#991B1B]"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{errors.form}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="cq-fullname"
              className="block text-xs font-semibold text-[#1F2D24] mb-1.5"
            >
              Full Name *
            </label>
            <input
              id="cq-fullname"
              type="text"
              required
              maxLength={80}
              value={values.fullName}
              onChange={(e) => setValues({ ...values, fullName: e.target.value })}
              placeholder="Your name"
              className="w-full rounded-lg border border-[#0B1712]/16 bg-[#F9FAF8] px-3.5 py-2.5 text-sm text-[#0B1712] placeholder:text-[#78857D] focus:border-[#15803D] focus:bg-white focus:outline-none"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-[#B91C1C]">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="cq-org"
              className="block text-xs font-semibold text-[#1F2D24] mb-1.5"
            >
              Organisation / Cooperative *
            </label>
            <input
              id="cq-org"
              type="text"
              required
              maxLength={120}
              value={values.organization}
              onChange={(e) => setValues({ ...values, organization: e.target.value })}
              placeholder="Factory, co-op, NGO, agency, or university"
              className="w-full rounded-lg border border-[#0B1712]/16 bg-[#F9FAF8] px-3.5 py-2.5 text-sm text-[#0B1712] placeholder:text-[#78857D] focus:border-[#15803D] focus:bg-white focus:outline-none"
            />
            {errors.organization && (
              <p className="mt-1 text-xs text-[#B91C1C]">{errors.organization}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="cq-inst-type"
              className="block text-xs font-semibold text-[#1F2D24] mb-1.5"
            >
              Organisation Type *
            </label>
            <select
              id="cq-inst-type"
              value={values.institutionType}
              onChange={(e) =>
                setValues({ ...values, institutionType: e.target.value })
              }
              className="w-full rounded-lg border border-[#0B1712]/16 bg-[#F9FAF8] px-3 py-2.5 text-sm text-[#0B1712] focus:border-[#15803D] focus:bg-white focus:outline-none"
            >
              {INSTITUTION_TYPE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="cq-role"
              className="block text-xs font-semibold text-[#1F2D24] mb-1.5"
            >
              Role / Title
            </label>
            <input
              id="cq-role"
              type="text"
              maxLength={80}
              value={values.roleTitle}
              onChange={(e) => setValues({ ...values, roleTitle: e.target.value })}
              placeholder="e.g. Field Manager, Director"
              className="w-full rounded-lg border border-[#0B1712]/16 bg-[#F9FAF8] px-3.5 py-2.5 text-sm text-[#0B1712] placeholder:text-[#78857D] focus:border-[#15803D] focus:bg-white focus:outline-none"
            />
            {errors.roleTitle && (
              <p className="mt-1 text-xs text-[#B91C1C]">{errors.roleTitle}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="cq-region"
              className="block text-xs font-semibold text-[#1F2D24] mb-1.5"
            >
              District / Country *
            </label>
            <input
              id="cq-region"
              type="text"
              required
              maxLength={80}
              value={values.regionCountry}
              onChange={(e) =>
                setValues({ ...values, regionCountry: e.target.value })
              }
              placeholder="e.g. Kabarole, Uganda"
              className="w-full rounded-lg border border-[#0B1712]/16 bg-[#F9FAF8] px-3.5 py-2.5 text-sm text-[#0B1712] placeholder:text-[#78857D] focus:border-[#15803D] focus:bg-white focus:outline-none"
            />
            {errors.regionCountry && (
              <p className="mt-1 text-xs text-[#B91C1C]">{errors.regionCountry}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="cq-contact-channel"
              className="block text-xs font-semibold text-[#1F2D24] mb-1.5"
            >
              Preferred Reply Channel *
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['Phone / WhatsApp', 'Work Contact'] as const).map((channel) => (
                <button
                  key={channel}
                  type="button"
                  onClick={() => setValues({ ...values, contactChannel: channel })}
                  className={`py-2.5 px-3 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                    values.contactChannel === channel
                      ? 'bg-[#0B1712] text-white border-[#0B1712]'
                      : 'bg-[#F9FAF8] text-[#37453D] border-[#0B1712]/15 hover:border-[#0B1712]/35'
                  }`}
                >
                  {channel}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="cq-contact-value"
              className="block text-xs font-semibold text-[#1F2D24] mb-1.5"
            >
              {values.contactChannel === 'Phone / WhatsApp'
                ? 'Phone / WhatsApp Number *'
                : 'Your Work Email or Direct Number *'}
            </label>
            <input
              id="cq-contact-value"
              type="text"
              required
              maxLength={120}
              value={values.contactValue}
              onChange={(e) => setValues({ ...values, contactValue: e.target.value })}
              placeholder={
                values.contactChannel === 'Phone / WhatsApp'
                  ? '+256 7XX XXX XXX'
                  : 'name@organisation.org or +256...'
              }
              className="w-full rounded-lg border border-[#0B1712]/16 bg-[#F9FAF8] px-3.5 py-2.5 text-sm text-[#0B1712] placeholder:text-[#78857D] focus:border-[#15803D] focus:bg-white focus:outline-none"
            />
            {errors.contactValue && (
              <p className="mt-1 text-xs text-[#B91C1C]">{errors.contactValue}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="cq-focus"
            className="block text-xs font-semibold text-[#1F2D24] mb-1.5"
          >
            Focus Area *
          </label>
          <select
            id="cq-focus"
            value={values.focusInterest}
            onChange={(e) => setValues({ ...values, focusInterest: e.target.value })}
            className="w-full rounded-lg border border-[#0B1712]/16 bg-[#F9FAF8] px-3.5 py-2.5 text-sm text-[#0B1712] focus:border-[#15803D] focus:bg-white focus:outline-none"
          >
            {PILOT_INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="cq-message"
              className="block text-xs font-semibold text-[#1F2D24]"
            >
              Operational Context &amp; Goals *
            </label>
            <span className="text-xs font-tabular text-[#54645A]">
              {values.message.length}/1200
            </span>
          </div>
          <textarea
            id="cq-message"
            rows={4}
            required
            maxLength={1200}
            value={values.message}
            onChange={(e) => setValues({ ...values, message: e.target.value })}
            placeholder="Share your catchment region, grower or extension team context, and what you would like to evaluate in a demonstration or 60-day pilot."
            className="w-full rounded-lg border border-[#0B1712]/16 bg-[#F9FAF8] px-3.5 py-2.5 text-sm text-[#0B1712] placeholder:text-[#78857D] focus:border-[#15803D] focus:bg-white focus:outline-none resize-y"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-[#B91C1C]">{errors.message}</p>
          )}
        </div>

        <div className="pt-1">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={values.consentAccepted}
              onChange={(e) =>
                setValues({ ...values, consentAccepted: e.target.checked })
              }
              className="mt-0.5 h-4 w-4 rounded border-[#0B1712]/30 text-[#15803D] focus:ring-[#15803D]"
            />
            <span className="text-xs text-[#4B5B51] leading-relaxed">
              I consent to ChaiQ using these details solely to coordinate this{' '}
              {mode === 'demo' ? 'demonstration' : 'partnership inquiry'} in accordance with
              consent-based data privacy principles.
            </span>
          </label>
          {errors.consentAccepted && (
            <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.consentAccepted}</p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#0B1712] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
          >
            <span>
              {mode === 'demo' ? 'Submit Demonstration Request' : 'Send Partnership Inquiry'}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
};
