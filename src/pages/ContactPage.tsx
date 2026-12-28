import React from 'react';
import { CONTACT_OPERATIONS, PageKey } from '../data/chaiqContent';
import { InquiryForm, InquiryMode } from '../components/InquiryForm';

interface ContactPageProps {
  initialMode?: InquiryMode;
  preselectedInterest?: string;
  onNavigate: (page: PageKey) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  initialMode = 'partnership',
  preselectedInterest,
  onNavigate,
}) => {
  return (
    <div>
      {/* Full-Bleed Tea Shoot Header */}
      <section className="relative overflow-hidden bg-[#0B1712] text-white py-14 sm:py-22">
        <img
          src="/assets/photos/bud_kenya.webp"
          alt="Fresh tea shoots ready for morning plucking"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[center_65%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07140D]/90 via-[#07140D]/55 to-[#07140D]/30"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <p className="text-xs sm:text-sm font-medium text-[#BBF7D0] mb-3">
            Contact ChaiQ AgriTech Ltd
          </p>
          <h1
            className="font-display font-bold text-white tracking-[-0.03em] leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3.3rem)' }}
          >
            Start a field
            <br />
            <span className="italic font-medium text-[#D9F99D]">
              partnership today
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/85">
            Share your operational context for a partnership inquiry or live demo.
          </p>
        </div>
      </section>

      {/* Operational Info (Zero Public Email) + Form */}
      <section className="bg-[#F6F8F5] dark:bg-[#07100B] py-14 sm:py-22">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          <div className="lg:col-span-4 py-2 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#15803D] dark:text-[#86EFAC]">
                Operational Desk
              </p>
              <h2 className="mt-1 font-display font-bold text-xl text-[#0B1712] dark:text-white">
                Uganda &amp; East Africa
              </h2>
            </div>

            <div className="divide-y divide-[#0B1712]/10 dark:divide-white/10 border-y border-[#0B1712]/10 dark:border-white/10">
              {CONTACT_OPERATIONS.map((item) => (
                <div key={item.label} className="py-3.5">
                  <p className="text-xs text-[#54645A] dark:text-[#8DA194]">{item.label}</p>
                  <p className="mt-0.5 text-sm font-medium text-[#0B1712] dark:text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start gap-2.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => onNavigate('partnerships')}
                className="text-[#15803D] dark:text-[#86EFAC] hover:text-[#0B1712] dark:hover:text-white cursor-pointer"
              >
                View 60-Day Pilot Plan →
              </button>
              <a
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('privacy');
                }}
                className="text-[#4B5B51] dark:text-[#9CB0A3] hover:text-[#0B1712] dark:hover:text-white"
              >
                Privacy Policy
              </a>
              <a
                href="/disclaimer"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('disclaimer');
                }}
                className="text-[#4B5B51] dark:text-[#9CB0A3] hover:text-[#0B1712] dark:hover:text-white"
              >
                Agricultural &amp; AI Disclaimer
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <InquiryForm
              defaultMode={initialMode}
              preselectedInterest={preselectedInterest}
              heading="Partnership & Demo Request"
              subheading="Select inquiry mode and share how you would like us to follow up."
            />
          </div>
        </div>
      </section>
    </div>
  );
};
