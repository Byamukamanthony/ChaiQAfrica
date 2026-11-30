import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_METRICS } from '../data/chaiqContent';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenAccess: (mode?: 'farmer' | 'buyer') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenAccess }) => {
  return (
    <section id="top" className="pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#0B1712]/8">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Minimalist Proposition */}
          <div className="lg:col-span-5 flex flex-col justify-center py-2">
            <p className="text-xs sm:text-sm font-medium text-[#15803D] mb-4">
              East Africa · Tea Intelligence
            </p>

            <h1
              className="font-sans font-bold text-[#0B1712] tracking-[-0.03em] leading-[1.06] text-balance"
              style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.75rem)' }}
            >
              Smarter harvests. Fairer farmer income.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#4B5B51] leading-relaxed max-w-[38ch]">
              AI leaf diagnostics, harvest timing, and direct-origin East African tea.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenAccess('farmer')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#116430] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
              >
                <span>Get the App</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#harvest"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1712] hover:text-[#15803D] transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
              >
                <span>Explore Teas</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Dominant Photography */}
          <motion.div
            initial={{ opacity: 0.94, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#0B1712] min-h-[340px] sm:min-h-[440px] lg:min-h-[510px]"
          >
            <ResilientImage
              src="/assets/photos/hero_highlands.jpg"
              alt="East African highland tea plantation terraces"
              fallbackTitle="East African Highlands"
              priority
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
              <p className="font-mono-tabular text-xs text-white/80">
                1,650 m · RWENZORI &amp; RIFT HIGHLANDS
              </p>
            </div>
          </motion.div>
        </div>

        {/* 4-Column Metric Strip */}
        <div className="mt-12 pt-9 border-t border-[#0B1712]/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-sans font-bold text-3xl sm:text-4xl text-[#0B1712] tracking-tight font-mono-tabular">
                {item.value}
              </p>
              <p className="text-sm text-[#4B5B51]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
