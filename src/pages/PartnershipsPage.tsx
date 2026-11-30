import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  INSTITUTIONAL_USE_CASES,
  PILOT_DELIVERABLES,
  PILOT_PHASES,
  PRIVACY_CONSENT_POINTS,
} from '../data/chaiqContent';
import { AtmosphericBackdrop } from '../components/AtmosphericBackdrop';
import { InquiryForm } from '../components/InquiryForm';

interface PartnershipsPageProps {
  preselectedInterest?: string;
}

export const PartnershipsPage: React.FC<PartnershipsPageProps> = ({
  preselectedInterest,
}) => {
  const [selectedAudienceId, setSelectedAudienceId] = useState(
    INSTITUTIONAL_USE_CASES[0].id
  );
  const activeUseCase =
    INSTITUTIONAL_USE_CASES.find((u) => u.id === selectedAudienceId) ??
    INSTITUTIONAL_USE_CASES[0];

  return (
    <div>
      {/* Full-Bleed Farmer Mobile Hero */}
      <section className="relative overflow-hidden bg-[#0B1712] text-white py-14 sm:py-24">
        <img
          src="/assets/photos/kenyan_farmer_phone.jpg"
          alt="East African farmer holding a smartphone in terraced highland farm"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07140D]/90 via-[#07140D]/55 to-[#07140D]/28"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-[#BBF7D0] mb-3">
            Institutional Partnerships
          </p>
          <h1
            className="font-display font-bold text-white tracking-[-0.03em] leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3.4rem)' }}
          >
            Built with tea factories,
            <br />
            <span className="italic font-medium text-[#D9F99D]">
              co-ops &amp; researchers
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/85 max-w-xl">
            Structured 60-day Uganda field validation grounded in explicit grower
            consent.
          </p>
        </div>
      </section>

      {/* 7 Institutional Use Cases Explorer */}
      <section className="bg-white border-b border-[#0B1712]/8 py-12 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-[#15803D] mb-2">
            Institutional Use Cases
          </p>
          <h2
            className="font-display font-bold text-[#0B1712] tracking-[-0.025em] mb-8"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}
          >
            Who ChaiQ Serves
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 flex flex-col gap-1.5">
              {INSTITUTIONAL_USE_CASES.map((item) => {
                const isSelected = item.id === selectedAudienceId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedAudienceId(item.id)}
                    className={`text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#0B1712] border-[#0B1712] text-white'
                        : 'bg-[#F9FAF8] border-[#0B1712]/8 text-[#1F2D24] hover:bg-[#F1F4F0]'
                    }`}
                  >
                    <span className="text-sm font-semibold">{item.audience}</span>
                    <span
                      className={`text-xs truncate max-w-[130px] ${
                        isSelected ? 'text-[#D9F99D]' : 'text-[#54645A]'
                      }`}
                    >
                      {item.focus}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[#0B1712]/10 bg-[#F9FAF8] p-7 sm:p-9 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#15803D]">
                  {activeUseCase.focus}
                </p>
                <h3 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#0B1712]">
                  {activeUseCase.audience}
                </h3>
              </div>

              <div className="pt-4 border-t border-[#0B1712]/8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-semibold text-[#54645A]">
                    Operational Value
                  </p>
                  <p className="mt-1.5 text-sm text-[#1F2D24] leading-relaxed">
                    {activeUseCase.workflowValue}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#54645A]">
                    60-Day Pilot Role
                  </p>
                  <p className="mt-1.5 text-sm text-[#1F2D24] leading-relaxed">
                    {activeUseCase.pilotFit}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proposed 60-Day Pilot */}
      <section className="relative overflow-hidden bg-[#0B1712] text-white py-14 sm:py-20">
        <AtmosphericBackdrop
          src="/assets/photos/harvest_rwanda.jpg"
          alt="Tea harvester working in green tea rows"
          tone="dark"
          opacity="medium"
          mask="edges"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium text-[#86EFAC] mb-2">
            Proposed Pilot · Not Yet Deployed
          </p>
          <h2
            className="font-display font-bold text-white tracking-[-0.025em] mb-8"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}
          >
            60-Day Uganda Tea Pilot
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PILOT_PHASES.map((phase) => (
              <div
                key={phase.phase}
                className="rounded-2xl border border-white/12 bg-[#0B1712]/74 backdrop-blur-sm p-6"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#D9F99D]">{phase.phase}</span>
                  <span className="font-tabular text-white/75">{phase.window}</span>
                </div>
                <h3 className="mt-2 font-display font-bold text-xl text-white">
                  {phase.title}
                </h3>

                <ul className="mt-4 space-y-2.5">
                  {phase.activities.map((act) => (
                    <li
                      key={act}
                      className="flex items-start gap-2.5 text-sm text-white/80"
                    >
                      <Check
                        className="w-4 h-4 text-[#86EFAC] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables & Data Privacy */}
      <section className="bg-[#F9FAF8] border-b border-[#0B1712]/8 py-14 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#15803D] mb-2">Deliverables</p>
            <h2 className="font-display font-bold text-2xl text-[#0B1712] mb-5">
              Pilot Outputs
            </h2>
            <div className="rounded-2xl border border-[#0B1712]/10 bg-white p-6">
              <ul className="space-y-3">
                {PILOT_DELIVERABLES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#1F2D24]"
                  >
                    <Check
                      className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#15803D] mb-2">
              Data Privacy &amp; Consent
            </p>
            <h2 className="font-display font-bold text-2xl text-[#0B1712] mb-5">
              Consent-First Governance
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRIVACY_CONSENT_POINTS.map((point) => (
                <div
                  key={point.title}
                  className="rounded-2xl border border-[#0B1712]/10 bg-white p-5"
                >
                  <h3 className="font-display font-bold text-base text-[#0B1712]">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#3E4C43]">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Demonstration Request Form */}
      <section id="demo-request" className="bg-white py-14 sm:py-20">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <InquiryForm
            defaultMode="demo"
            hideModeSwitch
            preselectedInterest={preselectedInterest}
            heading="Request a Demonstration"
            subheading="Schedule a ChaiQ Scan walkthrough or scope a 60-day Uganda pilot."
          />
        </div>
      </section>
    </div>
  );
};
