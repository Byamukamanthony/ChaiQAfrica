import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  APP_OVERVIEW,
  CHAIQ_APP_URL,
  CORE_POSITIONING,
  FARMER_BENEFITS,
  INSTITUTIONAL_BENEFITS,
  PageKey,
  PRODUCTS,
  TECHNOLOGY_PILLARS,
  ChaiQProduct,
} from '../data/chaiqContent';
import { AtmosphericBackdrop } from '../components/AtmosphericBackdrop';

interface HomePageProps {
  onNavigate: (page: PageKey) => void;
  onRequestDemo: (focus?: string) => void;
}

const HERO_SCENES = [
  {
    id: 'uganda',
    label: 'Highlands',
    src: '/assets/photos/uganda_tea.webp',
    alt: 'Green tea plantations across Bushenyi hills, Uganda',
  },
  {
    id: 'scan',
    label: 'Leaf Scan',
    src: '/assets/photos/bud_kenya.webp',
    alt: 'Fresh two leaves and a bud tea shoot ready for inspection',
  },
  {
    id: 'harvest',
    label: 'Harvest',
    src: '/assets/photos/harvest_rwanda.webp',
    alt: 'Harvester plucking fresh green tea shoots at dawn',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onRequestDemo,
}) => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeAppStepId, setActiveAppStepId] = useState(
    APP_OVERVIEW.steps[0].id
  );
  const [activeProductId, setActiveProductId] =
    useState<ChaiQProduct['id']>('scan');

  const activeHero = HERO_SCENES[heroIndex];
  const activeAppStep =
    APP_OVERVIEW.steps.find((s) => s.id === activeAppStepId) ??
    APP_OVERVIEW.steps[0];
  const activeProduct =
    PRODUCTS.find((p) => p.id === activeProductId) ?? PRODUCTS[0];

  useEffect(() => {
    const preloadUrls = [
      '/assets/photos/bud_kenya.webp',
      '/assets/photos/harvest_rwanda.webp',
      '/assets/aistudio/image_abf74f74.webp',
      '/assets/photos/farmer_picking.webp',
      '/assets/photos/kenyan_farmer_phone.webp',
      '/assets/photos/hero_highlands.webp',
    ];
    const timer = window.setTimeout(() => {
      preloadUrls.forEach((src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      });
    }, 250);
    return () => window.clearTimeout(timer);
  }, []);

  const scrollToOverview = () => {
    const el = document.getElementById('home-statement');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1. Full-Bleed Uganda Tea Hero with Interactive Switch Bar */}
      <section className="relative overflow-hidden bg-[#0B1712] text-white min-h-[68vh] sm:min-h-[76vh] flex flex-col justify-end">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeHero.src}
            src={activeHero.src}
            alt={activeHero.alt}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            initial={{ opacity: 0.45, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.45 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050E09]/92 via-[#07140D]/50 to-[#07140D]/26"
        />

        <div className="relative z-10 max-w-[1240px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-24 pb-7 sm:pb-8 flex flex-col justify-between gap-8 sm:gap-12">
          {/* Top Bar Row: Origin Tag + Restored Hero Switch Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-medium text-[#BBF7D0]">
              {CORE_POSITIONING.originTag}
            </p>

            <div
              role="group"
              aria-label="Hero field scene switcher"
              className="inline-flex items-center gap-0.5 bg-[#07140D]/45 backdrop-blur-md border border-white/18 p-0.5 rounded-full self-start sm:self-auto"
            >
              {HERO_SCENES.map((scene, idx) => {
                const isActive = heroIndex === idx;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setHeroIndex(idx)}
                    aria-pressed={isActive}
                    className={`relative px-2.5 py-1 rounded-full text-[11px] font-medium tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-[#0B1712]' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="heroScenePill"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 rounded-full bg-white/95"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{scene.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dominant Headline & Dual CTAs */}
          <div className="max-w-3xl">
            <h1
              className="font-display font-bold text-white tracking-[-0.03em] leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(1.95rem, 4.4vw, 3.85rem)' }}
            >
              {CORE_POSITIONING.lead}
              <br />
              <span className="italic font-medium text-[#D9F99D]">
                {CORE_POSITIONING.accent}
              </span>
            </h1>

            <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-white/90 leading-relaxed max-w-lg">
              {CORE_POSITIONING.subheadline}
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onRequestDemo('chaiQ Scan Live Beta Demonstration')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#A3E635] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Demo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('partnerships')}
                className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-medium text-white border border-white/45 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore 60-Day Pilot
              </button>
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="pt-4 sm:pt-5 border-t border-white/20 flex flex-wrap items-center justify-between gap-3 text-xs text-white/85">
            <button
              type="button"
              onClick={scrollToOverview}
              className="inline-flex items-center gap-1.5 font-medium hover:text-white transition-colors min-h-[36px] cursor-pointer"
            >
              <span>SCROLL</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-white/85">
              <span>Tea Farming in Uganda</span>
              <span aria-hidden="true">·</span>
              <span>chaiQ Scan Live Beta</span>
              <span aria-hidden="true">·</span>
              <span>Proposed 60-Day Pilot</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clean Editorial Statement */}
      <section
        id="home-statement"
        className="bg-white dark:bg-[#0B1712] border-b border-[#0B1712]/8 dark:border-white/10 py-14 sm:py-24"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-[#15803D] dark:text-[#86EFAC] mb-3 sm:mb-4">
            Uganda Tea Infrastructure
          </p>

          <h2
            className="font-display font-medium text-[#0B1712] dark:text-white tracking-[-0.02em] leading-[1.22] max-w-5xl text-balance"
            style={{ fontSize: 'clamp(1.5rem, 3.1vw, 2.7rem)' }}
          >
            Built for farmers, tea factories, cooperatives, and agricultural
            organisations{' '}
            <span className="italic font-normal text-[#4B5B51] dark:text-[#9CB0A2]">
              delivering field-grounded intelligence across Africa.
            </span>
          </h2>
        </div>
      </section>

      {/* 2b. The chaiQ Mobile App Spotlight */}
      <section className="bg-white dark:bg-[#0B1712] border-b border-[#0B1712]/8 dark:border-white/10 py-14 sm:py-22">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#15803D] dark:text-[#86EFAC] mb-2">
                {APP_OVERVIEW.kicker}
              </p>
              <h2
                className="font-display font-bold text-[#0B1712] dark:text-white tracking-[-0.02em] leading-[1.1] text-balance"
                style={{ fontSize: 'clamp(1.7rem, 3vw, 2.55rem)' }}
              >
                {APP_OVERVIEW.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#3E4C43] dark:text-[#CBD5CE] leading-relaxed max-w-lg">
                {APP_OVERVIEW.summary}
              </p>
            </div>

            <div className="divide-y divide-[#0B1712]/8 dark:divide-white/10 border-y border-[#0B1712]/8 dark:border-white/10">
              {APP_OVERVIEW.steps.map((step) => {
                const isSelected = step.id === activeAppStepId;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveAppStepId(step.id)}
                    className={`w-full text-left py-4 px-4 transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#F3F6F0] dark:bg-[#112218]'
                        : 'hover:bg-[#F8FAF7] dark:hover:bg-[#0E1C14]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-display font-semibold text-base ${
                          isSelected
                            ? 'text-[#0B1712] dark:text-white'
                            : 'text-[#37453D] dark:text-[#CBD5CE]'
                        }`}
                      >
                        <span
                          className={`font-tabular mr-2.5 text-xs ${
                            isSelected
                              ? 'text-[#15803D] dark:text-[#84CC16]'
                              : 'text-[#54645A] dark:text-[#8DA194]'
                          }`}
                        >
                          {step.index}.
                        </span>
                        {step.title}
                      </span>
                      {isSelected && (
                        <ArrowRight
                          className="w-4 h-4 text-[#15803D] dark:text-[#84CC16] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p
                      className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                        isSelected
                          ? 'text-[#3E4C43] dark:text-[#E2EAE4]'
                          : 'text-[#54645A] dark:text-[#8DA194]'
                      }`}
                    >
                      {step.caption}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#54645A] dark:text-[#8DA194]">
                {APP_OVERVIEW.platformNote}
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={CHAIQ_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#65A30D] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open chaiQ App</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onRequestDemo('chaiQ Scan Live Beta Demonstration')
                  }
                  className="text-xs font-semibold text-[#37453D] dark:text-[#CBD5CE] hover:text-[#0B1712] dark:hover:text-white py-2 cursor-pointer whitespace-nowrap"
                >
                  Request Demo →
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden min-h-[280px] sm:min-h-[420px] bg-[#0B1712] ring-1 ring-[#0B1712]/10 dark:ring-white/12">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeAppStep.imageSrc}
                src={activeAppStep.imageSrc}
                alt={activeAppStep.imageAlt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050E09]/88 via-[#07140D]/15 to-transparent"
            />
            <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8 text-white">
              <p className="text-xs font-tabular text-[#D9F99D]">
                Step {activeAppStep.index} · chaiQ Mobile App
              </p>
              <p className="mt-1 font-display font-bold text-xl sm:text-2xl">
                {activeAppStep.title}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Product Overview */}
      <section className="bg-[#F6F8F5] dark:bg-[#07100B] border-b border-[#0B1712]/8 dark:border-white/10 py-14 sm:py-22">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-xs font-medium text-[#15803D] dark:text-[#86EFAC] mb-2">
                Products &amp; Roadmap
              </p>
              <h2
                className="font-display font-bold text-[#0B1712] dark:text-white tracking-[-0.025em] leading-[1.08]"
                style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.75rem)' }}
              >
                Four Connected Modules
                <br />
                <span className="italic font-medium text-[#15803D] dark:text-[#D9F99D]">
                  One Clear Readiness Standard
                </span>
              </h2>
            </div>

            <p className="text-sm text-[#4B5B51] dark:text-[#B4C2B8] max-w-xs">
              chaiQ Scan is active in live beta; Farm, Field, and Intelligence are
              in development.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="chaiQ Product Modules"
            className="flex flex-wrap gap-2 mb-6 sm:mb-8"
          >
            {PRODUCTS.map((product) => {
              const isSelected = product.id === activeProductId;
              return (
                <button
                  key={product.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveProductId(product.id)}
                  className={`px-3.5 sm:px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B1712] dark:bg-[#84CC16] text-white dark:text-[#0B1712]'
                      : 'bg-white dark:bg-[#101E17] border border-[#0B1712]/12 dark:border-white/12 text-[#37453D] dark:text-[#CBD5CE] hover:text-[#0B1712] dark:hover:text-white'
                  }`}
                >
                  <span className="font-tabular">{product.index}.</span>{' '}
                  {product.name}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-stretch">
            <div className="lg:col-span-7 relative rounded-2xl overflow-hidden min-h-[260px] sm:min-h-[400px] bg-[#0B1712] ring-1 ring-[#0B1712]/10 dark:ring-white/12">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeProduct.homeImageSrc ?? activeProduct.imageSrc}
                  src={activeProduct.homeImageSrc ?? activeProduct.imageSrc}
                  alt={activeProduct.homeImageAlt ?? activeProduct.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0.45 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.45 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0 w-full h-full object-cover object-[center_22%]"
                />
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050E09]/88 via-[#07140D]/15 to-transparent"
              />
              <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8 text-white">
                <p className="text-xs font-medium text-[#D9F99D]">
                  {activeProduct.imageCaption}
                </p>
                <p className="mt-1 font-display font-bold text-2xl sm:text-3xl">
                  {activeProduct.name}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 py-2 sm:py-4 flex flex-col justify-between">
              <div className="space-y-4 sm:space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`font-semibold ${
                      activeProduct.isLive
                        ? 'text-[#15803D] dark:text-[#86EFAC]'
                        : 'text-[#54645A] dark:text-[#8DA194]'
                    }`}
                  >
                    {activeProduct.status}
                  </span>
                  <span aria-hidden="true" className="dark:text-white/40">·</span>
                  <span className="text-[#54645A] dark:text-[#8DA194]">{activeProduct.audience}</span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0B1712] dark:text-white">
                  {activeProduct.tagline}
                </h3>

                <p className="text-sm text-[#3E4C43] dark:text-[#CBD5CE] leading-relaxed">
                  {activeProduct.summary}
                </p>

                <ul className="pt-4 border-t border-[#0B1712]/10 dark:border-white/12 space-y-2.5">
                  {activeProduct.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-sm text-[#1F2D24] dark:text-[#E2EAE4]"
                    >
                      <Check
                        className="w-4 h-4 text-[#15803D] dark:text-[#86EFAC] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#0B1712]/10 dark:border-white/12 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={`/${activeProduct.featurePageKey.replace('feature-', 'features/')}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(activeProduct.featurePageKey);
                  }}
                  className="text-xs font-semibold text-[#54645A] dark:text-[#8DA194] hover:text-[#0B1712] dark:hover:text-white py-1"
                >
                  Explore Feature →
                </a>
                <div className="flex items-center gap-4">
                  {activeProduct.isLive && (
                    <a
                      href={CHAIQ_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#15803D] dark:text-[#D9F99D] hover:text-[#0B1712] dark:hover:text-white py-1 whitespace-nowrap"
                    >
                      <span>Open App</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onRequestDemo(
                        activeProduct.isLive
                          ? 'chaiQ Scan Live Beta Demonstration'
                          : 'chaiQ Farm / Field Co-Design Discussion'
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#86EFAC] hover:text-[#0B1712] dark:hover:text-white py-1 cursor-pointer whitespace-nowrap"
                  >
                    <span>Request Demo</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Simplistic Farmer & Institutional Value Split */}
      <section className="bg-white dark:bg-[#0B1712] border-b border-[#0B1712]/8 dark:border-white/10 py-12 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-8 sm:mb-12">
            <p className="text-xs font-medium text-[#15803D] dark:text-[#86EFAC] mb-2">Shared Value</p>
            <h2
              className="font-display font-bold text-[#0B1712] dark:text-white tracking-[-0.025em] leading-[1.1]"
              style={{ fontSize: 'clamp(1.65rem, 3vw, 2.4rem)' }}
            >
              Built for Farmers &amp; Organisations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#0B1712]/10 dark:divide-white/12 border-t border-[#0B1712]/10 dark:border-white/12">
            <div className="py-6 md:pt-8 md:pb-2 md:pr-10">
              <p className="text-xs font-semibold text-[#15803D] dark:text-[#86EFAC] mb-2">
                For Farmers
              </p>
              <h3 className="font-display font-bold text-lg sm:text-xl text-[#0B1712] dark:text-white mb-4 sm:mb-5">
                Better field information
              </h3>
              <ul className="space-y-3">
                {FARMER_BENEFITS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#1F2D24] dark:text-[#E2EAE4]"
                  >
                    <Check
                      className="w-4 h-4 text-[#15803D] dark:text-[#86EFAC] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href="/solutions/tea-farmers"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('solution-tea-farmers');
                }}
                className="inline-flex items-center gap-1.5 mt-6 text-xs font-semibold text-[#15803D] dark:text-[#D9F99D] hover:underline underline-offset-4"
              >
                <span>Solutions for Tea Farmers</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="py-6 md:pt-8 md:pb-2 md:pl-10">
              <p className="text-xs font-semibold text-[#15803D] dark:text-[#86EFAC] mb-2">
                For Agricultural Organisations
              </p>
              <h3 className="font-display font-bold text-lg sm:text-xl text-[#0B1712] dark:text-white mb-4 sm:mb-5">
                Better institutional decisions
              </h3>
              <ul className="space-y-3">
                {INSTITUTIONAL_BENEFITS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#1F2D24] dark:text-[#E2EAE4]"
                  >
                    <Check
                      className="w-4 h-4 text-[#15803D] dark:text-[#86EFAC] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href="/solutions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('solutions');
                }}
                className="inline-flex items-center gap-1.5 mt-6 text-xs font-semibold text-[#15803D] dark:text-[#D9F99D] hover:underline underline-offset-4"
              >
                <span>Solutions for Co-ops, Factories &amp; NGOs</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Technology, Responsible AI & 60-Day Pilot CTA */}
      <section className="relative overflow-hidden bg-[#0B1712] text-white py-12 sm:py-20">
        <AtmosphericBackdrop
          src="/assets/photos/hero_highlands.webp"
          alt="Highland tea plantation landscape"
          tone="dark"
          opacity="medium"
          mask="edges"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#86EFAC] mb-2">
                Technology &amp; Responsible AI
              </p>
              <h2
                className="font-display font-bold text-white tracking-[-0.025em] leading-[1.08]"
                style={{ fontSize: 'clamp(1.65rem, 3vw, 2.55rem)' }}
              >
                Grounded Field Engineering
              </h2>
            </div>

            <p className="text-sm text-white/75 max-w-sm">
              Built around rural constraints, agronomist oversight, and explicit
              grower consent.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {TECHNOLOGY_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border-t border-white/20 pt-5"
              >
                <p className="text-xs font-tabular font-semibold text-[#86EFAC]">
                  {pillar.index}.
                </p>
                <h3 className="mt-2 font-display font-bold text-base sm:text-lg text-white">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm text-white/75 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
            <div>
              <p className="text-xs font-medium text-[#D9F99D]">
                Proposed 60-Day Tea Farmer Pilot · Uganda
              </p>
              <h3 className="mt-1 font-display font-bold text-xl sm:text-2xl text-white">
                Partner with ChaiQ AgriTech Ltd in the field.
              </h3>
              <p className="mt-1.5 text-xs text-white/70">
                <a
                  href="/marketplace"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('marketplace');
                  }}
                  className="hover:text-[#D9F99D] underline underline-offset-4"
                >
                  Marketplace
                </a>
                <span className="mx-2">·</span>
                <a
                  href="/alerts"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('alerts');
                  }}
                  className="hover:text-[#D9F99D] underline underline-offset-4"
                >
                  Farmer Alerts
                </a>
                <span className="mx-2">·</span>
                <a
                  href="/resources"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('resources');
                  }}
                  className="hover:text-[#D9F99D] underline underline-offset-4"
                >
                  Uganda tea guides
                </a>
                <span className="mx-2">·</span>
                <a
                  href="/disclaimer"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('disclaimer');
                  }}
                  className="hover:text-[#D9F99D] underline underline-offset-4"
                >
                  Agricultural &amp; AI Disclaimer
                </a>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onRequestDemo('Proposed 60-Day Tea Farmer Pilot (Uganda)')
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#A3E635] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Pilot Demo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('partnerships')}
                className="inline-flex items-center justify-center gap-1.5 px-6 py-3 min-h-[44px] text-sm font-medium text-white border border-white/30 hover:bg-white/10 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Pilot Deliverables</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
