import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { TEA_LOTS } from '../data/chaiqContent';
import { ResilientImage } from './ResilientImage';

interface HarvestCollectionProps {
  onRequestSample: (lotName: string) => void;
}

export const HarvestCollection: React.FC<HarvestCollectionProps> = ({ onRequestSample }) => {
  const [selectedLotId, setSelectedLotId] = useState(TEA_LOTS[0].id);
  const activeLot = TEA_LOTS.find((l) => l.id === selectedLotId) ?? TEA_LOTS[0];

  return (
    <section id="harvest" className="py-16 sm:py-24 bg-white border-b border-[#0B1712]/8">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-[#F1F4F0] min-h-[320px] sm:min-h-[400px] flex items-center justify-center p-8 sm:p-12">
            <ResilientImage
              src="/assets/photos/cup_black_tea.jpg"
              alt="Brewed East African black tea in a clear glass cup"
              fallbackTitle="Direct-Origin East African Teas"
              className="w-full h-full max-h-[360px] object-contain mix-blend-multiply"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-sm font-medium text-[#15803D] mb-2">Direct Origin</p>
              <h2
                className="font-sans font-bold text-[#0B1712] tracking-[-0.025em] leading-[1.12] text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)' }}
              >
                Single-origin highland teas.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4B5B51]">
                Hand-picked lots traced directly to partner cooperatives.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {TEA_LOTS.map((lot) => {
                  const isActive = lot.id === selectedLotId;
                  return (
                    <button
                      key={lot.id}
                      type="button"
                      onClick={() => setSelectedLotId(lot.id)}
                      className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] ${
                        isActive
                          ? 'bg-[#0B1712] text-white'
                          : 'bg-[#F1F4F0] text-[#37453D] hover:bg-[#E4EAE2] hover:text-[#0B1712]'
                      }`}
                    >
                      {lot.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#0B1712]/10 bg-[#F9FAF8] p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLot.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between text-xs text-[#54645A]">
                      <span>{activeLot.origin}</span>
                      <span className="font-mono-tabular">{activeLot.altitude}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: activeLot.colorSwatch }}
                      />
                      <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#0B1712]">
                        {activeLot.name}
                      </h3>
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#0B1712]/8">
                      <div>
                        <p className="text-xs text-[#54645A]">Notes</p>
                        <p className="mt-1 text-xs sm:text-sm font-medium text-[#0B1712]">
                          {activeLot.notes}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#54645A]">Brew</p>
                        <p className="mt-1 font-mono-tabular text-xs sm:text-sm font-medium text-[#0B1712]">
                          {activeLot.steepTemp} · {activeLot.steepTime}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#54645A]">Share</p>
                        <p className="mt-1 font-mono-tabular text-xs sm:text-sm font-medium text-[#15803D]">
                          {activeLot.farmerShare}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#54645A] font-mono-tabular">
                {activeLot.harvestWindow}
              </span>
              <button
                type="button"
                onClick={() => onRequestSample(activeLot.name)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#116430] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
              >
                <span>Request Sample</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
