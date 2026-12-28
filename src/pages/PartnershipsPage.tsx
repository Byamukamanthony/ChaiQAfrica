import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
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
          src="/assets/photos/kenyan_farmer_phone.webp"
          alt="East African farmer holding a smartphone in terraced highland farm"
          loading="eager"
          decoding="async"
          fetchPriority="high"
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
      <section className="bg-white dark:bg-[#0B1712] border-b border-[#0B1712]/8 dark:border-white/10 py-12 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-[#15803D] dark:text-[#86EFAC] mb-2">
            Institutional Use Cases
          </p>
          <h2
            className="font-display font-bold text-[#0B1712] dark:text-white tracking-[-0.025em] mb-8"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}
          >
            Who chaiQ Serves
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
            <div className="lg:col-span-5 divide-y divide-[#0B1712]/8 dark:divide-white/10 border-y border-[#0B1712]/8 dark:border-white/10">
              {INSTITUTIONAL_USE_CASES.map((item) => {
                const isSelected = item.id === selectedAudienceId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedAudienceId(item.id)}
                    className={`w-full text-left py-3.5 px-4 transition-colors duration-150 cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#F3F6F0] dark:bg-[#112218] text-[#0B1712] dark:text-white'
                        : 'text-[#3E4C43] dark:text-[#B4C2B8] hover:text-[#0B1712] dark:hover:text-white hover:bg-[#F8FAF7] dark:hover:bg-[#0E1C14]'
                    }`}
                  >
                    <span className={`text-sm ${isSelected ? 'font-bold' : 'font-medium'}`}>
                      {item.audience}
                    </span>
                    <span className="inline-flex items-center gap-2 shrink-0">
                      <span
                        className={`text-xs truncate max-w-[130px] ${
                          isSelected
                            ? 'text-[#15803D] dark:text-[#86EFAC] font-medium'
                            : 'text-[#54645A] dark:text-[#8DA194]'
                        }`}
                      >
                        {item.focus}
                      </span>
                      {isSelected && (
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#15803D] dark:text-[#84CC16]"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 border-t border-[#0B1712]/12 dark:border-white/15 pt-6 sm:pt-7 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#15803D] dark:text-[#86EFAC]">
                  {activeUseCase.focus}
                </p>
                <h3 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#0B1712] dark:text-white">
                  {activeUseCase.audience}
                </h3>
              </div>

              <div className="pt-5 border-t border-[#0B1712]/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-semibold text-[#54645A] dark:text-[#8DA194]">
                    Operational Value
                  </p>
                  <p className="mt-1.5 text-sm text-[#1F2D24] dark:text-[#CBD5CE] leading-relaxed">
                    {activeUseCase.workflowValue}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#54645A] dark:text-[#8DA194]">
                    60-Day Pilot Role
                  </p>
                  <p className="mt-1.5 text-sm text-[#1F2D24] dark:text-[#CBD5CE] leading-relaxed">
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
          src="/assets/photos/harvest_rwanda.webp"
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
            className="font-display font-bold text-white tracking-[-0.025em] mb-10"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}
          >
            60-Day Uganda Tea Pilot
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PILOT_PHASES.map((phase) => (
              <div
                key={phase.phase}
                className="border-t border-white/25 pt-5"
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
      <section className="bg-[#F6F8F5] dark:bg-[#07100B] border-b border-[#0B1712]/8 dark:border-white/10 py-14 sm:py-22">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#15803D] dark:text-[#86EFAC] mb-2">Deliverables</p>
            <h2 className="font-display font-bold text-2xl text-[#0B1712] dark:text-white mb-6">
              Pilot Outputs
            </h2>
            <ul className="divide-y divide-[#0B1712]/10 dark:divide-white/10 border-y border-[#0B1712]/10 dark:border-white/10">
              {PILOT_DELIVERABLES.map((item) => (
                <li
                  key={item}
                  className="py-3.5 flex items-start gap-2.5 text-sm text-[#1F2D24] dark:text-[#E2EAE4]"
                >
                  <Check
                    className="w-4 h-4 text-[#15803D] dark:text-[#86EFAC] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#15803D] dark:text-[#86EFAC] mb-2">
              Data Privacy &amp; Consent
            </p>
            <h2 className="font-display font-bold text-2xl text-[#0B1712] dark:text-white mb-6">
              Consent-First Governance
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {PRIVACY_CONSENT_POINTS.map((point) => (
                <div
                  key={point.title}
                  className="border-t border-[#0B1712]/15 dark:border-white/15 pt-4"
                >
                  <h3 className="font-display font-bold text-base text-[#0B1712] dark:text-white">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#3E4C43] dark:text-[#CBD5CE]">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Demonstration Request Form */}
      <section id="demo-request" className="bg-white dark:bg-[#0B1712] py-14 sm:py-20">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <InquiryForm
            defaultMode="demo"
            hideModeSwitch
            preselectedInterest={preselectedInterest}
            heading="Request a Demonstration"
            subheading="Schedule a chaiQ Scan walkthrough or scope a 60-day Uganda pilot."
          />
        </div>
      </section>
    </div>
  );
};
