import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ABOUT_CONTENT, PageKey } from '../data/chaiqContent';

interface AboutPageProps {
  onNavigate: (page: PageKey) => void;
  onRequestDemo: (focus?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onRequestDemo,
}) => {
  return (
    <div>
      {/* Full-Bleed Tea Hero Header */}
      <section className="relative overflow-hidden bg-[#0B1712] text-white py-14 sm:py-24">
        <img
          src="/assets/photos/hero_highlands.webp"
          alt="Highland tea plantation landscape in mist"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07140D]/88 via-[#07140D]/52 to-[#07140D]/30"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-[#BBF7D0] mb-3">
            About ChaiQ AgriTech Ltd
          </p>
          <h1
            className="font-display font-bold text-white tracking-[-0.03em] leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3.4rem)' }}
          >
            Agricultural intelligence
            <br />
            <span className="italic font-medium text-[#D9F99D]">
              built for Africa
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/85 max-w-xl">
            ChaiQ AgriTech Ltd builds chaiQ—starting with tea farming in Uganda
            before expanding to Kenya, Tanzania and wider African markets.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white dark:bg-[#0B1712] border-b border-[#0B1712]/8 dark:border-white/10 py-12 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#0B1712]/10 dark:divide-white/12">
          <div className="pb-6 md:pb-0 md:pr-10">
            <p className="text-xs font-semibold text-[#15803D] dark:text-[#86EFAC] mb-2">Mission</p>
            <p className="font-display font-bold text-xl sm:text-2xl text-[#0B1712] dark:text-white leading-snug">
              {ABOUT_CONTENT.mission}
            </p>
          </div>

          <div className="pt-6 md:pt-0 md:pl-10">
            <p className="text-xs font-semibold text-[#15803D] dark:text-[#86EFAC] mb-2">Vision</p>
            <p className="font-display font-bold text-xl sm:text-2xl text-[#0B1712] dark:text-white leading-snug">
              {ABOUT_CONTENT.vision}
            </p>
          </div>
        </div>
      </section>

      {/* Visual Agricultural Focus Cards */}
      <section className="bg-[#F6F8F5] dark:bg-[#07100B] border-b border-[#0B1712]/8 dark:border-white/10 py-14 sm:py-22">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-medium text-[#15803D] dark:text-[#86EFAC] mb-2">
            Agricultural Focus
          </p>
          <h2
            className="font-display font-bold text-[#0B1712] dark:text-white tracking-[-0.02em] mb-8"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.45rem)' }}
          >
            Rooted in Ugandan tea.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {ABOUT_CONTENT.focusCards.map((card) => (
              <div
                key={card.index}
                className="group relative rounded-2xl overflow-hidden min-h-[320px] bg-[#0B1712] ring-1 ring-[#0B1712]/10 dark:ring-white/12 text-white flex flex-col justify-end p-7 sm:p-8"
              >
                <img
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050E09]/92 via-[#07140D]/45 to-transparent"
                />
                <div className="relative z-10">
                  <p className="text-xs font-tabular text-[#D9F99D]">
                    {card.index}.
                  </p>
                  <h3 className="mt-1 font-display font-bold text-2xl">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/85 max-w-md leading-relaxed">
                    {card.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsible Technology Principles */}
      <section className="bg-white dark:bg-[#0B1712] py-14 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#15803D] dark:text-[#86EFAC] mb-2">
                Responsible Technology
              </p>
              <h2
                className="font-display font-bold text-[#0B1712] dark:text-white tracking-[-0.025em]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}
              >
                Four Operating Principles
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('partnerships')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#86EFAC] hover:text-[#0B1712] dark:hover:text-white cursor-pointer"
            >
              <span>Data Consent Framework</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {ABOUT_CONTENT.principles.map((item) => (
              <div
                key={item.index}
                className="border-t border-[#0B1712]/15 dark:border-white/15 pt-5"
              >
                <p className="text-xs font-tabular font-semibold text-[#15803D] dark:text-[#86EFAC]">
                  {item.index}.
                </p>
                <h3 className="mt-2 font-display font-bold text-lg text-[#0B1712] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#3E4C43] dark:text-[#CBD5CE]">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#0B1712]/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#4B5B51] dark:text-[#B4C2B8]">
              Collaborate on research or field pilots in Uganda.
            </p>
            <button
              type="button"
              onClick={() => onRequestDemo('Research & Validation Collaboration')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#65A30D] hover:text-white rounded-full transition-colors cursor-pointer"
            >
              <span>Request Conversation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
