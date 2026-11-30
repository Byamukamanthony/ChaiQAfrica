import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FARMER_STORIES } from '../data/chaiqContent';
import { ResilientImage } from './ResilientImage';

export const FarmerVoices: React.FC = () => {
  const [index, setIndex] = useState(0);
  const current = FARMER_STORIES[index];

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? FARMER_STORIES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === FARMER_STORIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="stories" className="py-16 sm:py-24 bg-[#0B1712] text-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#13261E]">
              <ResilientImage
                src="/assets/photos/harvest_rwanda.jpg"
                alt="East African tea farmer harvesting fresh green leaves in highland rows"
                fallbackTitle="Voices from the Fields"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono-tabular text-xs text-[#86EFAC]">VOICES FROM THE FIELDS</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#86EFAC] mb-4">Cooperative Impact</p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-7"
                >
                  <blockquote
                    className="font-sans font-semibold text-white leading-[1.32] tracking-[-0.02em]"
                    style={{ fontSize: 'clamp(1.35rem, 2.3vw, 1.95rem)' }}
                  >
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>

                  <div className="pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                    <div>
                      <p className="text-base font-semibold text-white">{current.name}</p>
                      <p className="mt-0.5 text-sm text-white/70">{current.role}</p>
                      <p className="mt-0.5 font-mono-tabular text-xs text-white/55">
                        {current.region}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="text-xs text-white/60">{current.outcomeLabel}</p>
                      <p className="mt-1 font-mono-tabular text-xl font-semibold text-[#86EFAC]">
                        {current.outcomeValue}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-9 pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {FARMER_STORIES.map((story, i) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      i === index
                        ? 'bg-[#65A30D] text-[#0B1712]'
                        : 'bg-white/8 text-white/75 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    {story.name.split(' ')[0]}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous story"
                  className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next story"
                  className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
