import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScanLine, CloudSun, BookOpenCheck, ArrowRight } from 'lucide-react';
import { DIAGNOSTIC_MODULES, DiagnosticModule } from '../data/chaiqContent';
import { ResilientImage } from './ResilientImage';

interface PlatformShowcaseProps {
  onOpenAccess: (mode?: 'farmer' | 'buyer') => void;
}

const ICONS: Record<DiagnosticModule['id'], React.ReactNode> = {
  scan: <ScanLine className="w-4 h-4" aria-hidden="true" />,
  harvest: <CloudSun className="w-4 h-4" aria-hidden="true" />,
  ledger: <BookOpenCheck className="w-4 h-4" aria-hidden="true" />,
};

const MODULE_IMAGES: Record<DiagnosticModule['id'], { src: string; alt: string }> = {
  scan: {
    src: '/src/assets/images/african_tea_leaf_scan_1796028816470.jpg',
    alt: 'African tea farmer scanning fresh two-leaves-and-a-bud tea shoots with a smartphone in a highland tea plantation',
  },
  harvest: {
    src: '/assets/photos/kenyan_farmer_phone.jpg',
    alt: 'Kenyan farmer checking harvest updates on a mobile phone on a hillside farm',
  },
  ledger: {
    src: '/assets/photos/rwanda_farmers_app.jpg',
    alt: 'Rwandan farmers reviewing crop records together on a smartphone app in the field',
  },
};

export const PlatformShowcase: React.FC<PlatformShowcaseProps> = ({ onOpenAccess }) => {
  const [activeId, setActiveId] = useState<DiagnosticModule['id']>('scan');
  const activeModule = DIAGNOSTIC_MODULES.find((m) => m.id === activeId) ?? DIAGNOSTIC_MODULES[0];
  const activePhoto = MODULE_IMAGES[activeModule.id];

  return (
    <section id="platform" className="py-16 sm:py-24 bg-white border-b border-[#0B1712]/8">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#15803D] mb-2">Mobile Platform</p>
            <h2
              className="font-sans font-bold text-[#0B1712] tracking-[-0.025em] leading-[1.12] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)' }}
            >
              Field intelligence in every hand.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4B5B51] max-w-sm">
            Offline guidance from leaf scan to co-op payout.
          </p>
        </div>

        {/* Interactive Feature Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#0B1712]/10 pb-5">
          {DIAGNOSTIC_MODULES.map((mod) => {
            const isActive = mod.id === activeId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveId(mod.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] ${
                  isActive
                    ? 'bg-[#0B1712] text-white'
                    : 'bg-[#F1F4F0] text-[#37453D] hover:bg-[#E4EAE2] hover:text-[#0B1712]'
                }`}
              >
                {ICONS[mod.id]}
                <span>
                  {mod.index}. {mod.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Two-column layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-[#F1F4F0] min-h-[320px] sm:min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto.src}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.2 }}
                className="w-full h-full lg:absolute lg:inset-0"
              >
                <ResilientImage
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fallbackTitle="chaiQ Field Mobile App"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-[#0B1712]/10 bg-[#F9FAF8] p-7 sm:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <p className="font-mono-tabular text-xs text-[#54645A]">
                  {activeModule.locationLabel}
                </p>

                <div>
                  <h3 className="font-sans font-bold text-2xl sm:text-3xl text-[#0B1712] tracking-tight">
                    {activeModule.readoutTitle}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#3E4C43] leading-relaxed">
                    {activeModule.summary}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#0B1712]/8">
                  {activeModule.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="text-xs text-[#54645A]">{metric.label}</p>
                      <p className="mt-1 font-mono-tabular text-xl font-medium text-[#0B1712]">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-white border border-[#0B1712]/8 p-4">
                  <p className="text-sm text-[#1F2D24]">{activeModule.recommendation}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 pt-5 border-t border-[#0B1712]/8 flex items-center justify-between gap-4">
              <span className="text-xs text-[#54645A]">English · Swahili · Luganda</span>
              <button
                type="button"
                onClick={() => onOpenAccess('farmer')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#0B1712] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request App</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
