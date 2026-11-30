import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';
import { EDUCATION_TRACKS, EducationTrack } from '../data/chaiqContent';
import { ResilientImage } from './ResilientImage';

const REGION_CHECKS = [
  { name: 'Kabarole', elevation: '1,650 m', rainfall: 'Optimal', readiness: 'Peak Flush' },
  { name: 'Kericho', elevation: '2,040 m', rainfall: 'High Mist', readiness: 'Morning Pick' },
  { name: 'Nyeri', elevation: '1,880 m', rainfall: 'Balanced', readiness: 'Ready in 2d' },
  { name: 'Musanze', elevation: '1,920 m', rainfall: 'Volcanic Dew', readiness: 'Peak Flush' },
];

export const ImpactBento: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState(REGION_CHECKS[0].name);
  const [activeTrackId, setActiveTrackId] = useState<EducationTrack['id']>('soil');

  const regionData = REGION_CHECKS.find((r) => r.name === selectedRegion) ?? REGION_CHECKS[0];
  const activeTrack = EDUCATION_TRACKS.find((t) => t.id === activeTrackId) ?? EDUCATION_TRACKS[0];

  return (
    <section id="impact" className="py-16 sm:py-24 bg-[#F9FAF8] border-b border-[#0B1712]/8">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#15803D] mb-2">Mission &amp; Impact</p>
          <h2
            className="font-sans font-bold text-[#0B1712] tracking-[-0.025em] leading-[1.12] text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)' }}
          >
            Built for the highlands.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Pillar 01: Dark Forest Surface (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl bg-[#0B1712] text-white p-8 sm:p-10 flex flex-col justify-between min-h-[380px]"
          >
            <div>
              <p className="text-xs font-mono-tabular text-[#86EFAC] mb-4">
                01. Accessible AI
              </p>
              <h3 className="font-sans font-bold text-2xl sm:text-3xl tracking-tight text-white text-balance">
                Offline diagnostics on any Android phone.
              </h3>
              <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed max-w-[44ch]">
                Fast leaf scans and harvest alerts without constant mobile data.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/12">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="text-xs text-white/70">Highland Ridge</span>
                <div className="flex flex-wrap gap-1.5">
                  {REGION_CHECKS.map((reg) => (
                    <button
                      key={reg.name}
                      type="button"
                      onClick={() => setSelectedRegion(reg.name)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedRegion === reg.name
                          ? 'bg-[#65A30D] text-[#0B1712]'
                          : 'bg-white/8 text-white/80 hover:bg-white/15'
                      }`}
                    >
                      {reg.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-2">
                <div>
                  <p className="text-xs text-white/60">Elevation</p>
                  <p className="mt-1 font-mono-tabular text-base sm:text-lg font-medium text-white">
                    {regionData.elevation}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-white/60">Moisture</p>
                  <p className="mt-1 font-mono-tabular text-base sm:text-lg font-medium text-white">
                    {regionData.rainfall}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-white/60">Status</p>
                  <p className="mt-1 font-mono-tabular text-base sm:text-lg font-medium text-[#86EFAC]">
                    {regionData.readiness}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Pillar 02: Sustainable Canopy Cultivation (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-2xl bg-white border border-[#0B1712]/10 overflow-hidden flex flex-col justify-between"
          >
            <div className="relative aspect-[4/3] w-full bg-[#F1F4F0] overflow-hidden">
              <ResilientImage
                src="/assets/photos/uganda_tea.jpg"
                alt="Ugandan tea plantation terraces bordered by highland trees"
                fallbackTitle="Ugandan Tea Highlands"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-7 sm:p-8">
              <p className="text-xs font-mono-tabular text-[#15803D] mb-2">
                02. Shade &amp; Soil
              </p>
              <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#0B1712] tracking-tight">
                Regenerative canopy farming.
              </h3>
              <p className="mt-2 text-sm text-[#4B5B51] leading-relaxed">
                Native shade trees and organic mulch lift quality while protecting watersheds.
              </p>
            </div>
          </motion.div>

          {/* Pillar 03: Interactive Education Curriculum */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-12 rounded-2xl bg-[#F1F4F0] border border-[#0B1712]/8 p-7 sm:p-9"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-mono-tabular text-[#15803D]">
                  03. Grower Training
                </p>
                <h3 className="font-sans font-bold text-2xl sm:text-3xl text-[#0B1712] tracking-tight text-balance">
                  Audio agronomy in local languages.
                </h3>

                <div className="pt-2 flex flex-col gap-1.5">
                  {EDUCATION_TRACKS.map((track) => {
                    const isSelected = track.id === activeTrackId;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setActiveTrackId(track.id)}
                        className={`text-left px-4 py-3 rounded-xl border transition-colors duration-150 cursor-pointer flex items-center justify-between gap-4 ${
                          isSelected
                            ? 'bg-white border-[#0B1712]/15 text-[#0B1712]'
                            : 'bg-transparent border-transparent text-[#4B5B51] hover:bg-white/60 hover:text-[#0B1712]'
                        }`}
                      >
                        <span className="text-sm font-semibold">{track.title}</span>
                        <span className="text-xs font-mono-tabular text-[#54645A] whitespace-nowrap shrink-0">
                          {track.duration}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-xl border border-[#0B1712]/8 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="relative h-44 sm:h-52 w-full rounded-lg overflow-hidden bg-[#F1F4F0]">
                  <ResilientImage
                    src="/assets/photos/bud_kenya.jpg"
                    alt="Fresh two leaves and a bud tea shoot in Kenyan highlands"
                    fallbackTitle="Two Leaves and a Bud"
                    className="w-full h-full object-cover object-[center_72%]"
                  />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTrack.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    <p className="text-xs text-[#54645A]">{activeTrack.languages}</p>

                    <div>
                      <h4 className="font-sans font-bold text-xl sm:text-2xl text-[#0B1712]">
                        {activeTrack.title}
                      </h4>
                      <p className="mt-2 text-sm sm:text-base text-[#3E4C43]">
                        {activeTrack.description}
                      </p>
                    </div>

                    <ul className="space-y-2.5 pt-4 border-t border-[#0B1712]/8">
                      {activeTrack.takeaways.map((point) => (
                        <li key={point} className="flex items-center gap-3 text-sm text-[#1F2D24]">
                          <Check className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
