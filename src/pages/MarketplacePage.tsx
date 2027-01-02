import React from 'react';
import { ArrowRight, ArrowUpRight, Sprout, Wrench, ShoppingBag, ShieldCheck } from 'lucide-react';
import { CHAIQ_APP_URL, type PageKey } from '../data/chaiqContent';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { trackEvent } from '../utils/analytics';

interface MarketplacePageProps {
  onNavigate: (page: PageKey) => void;
  onRequestDemo: (focus?: string) => void;
}

const MARKETPLACE_CATEGORIES = [
  {
    icon: Sprout,
    title: 'Tea Nursery & Soil Care Essentials',
    status: 'In Development · Supplier Scoping',
    detail:
      'Verified input guidance and sourcing links aligned with acidic highland soil testing and locally registered Ugandan agronomic standards.',
  },
  {
    icon: Wrench,
    title: 'Harvesting & Pruning Equipment',
    status: 'In Development · Supplier Scoping',
    detail:
      'Durable plucking baskets, pruning knives, protective gear and field tools suited to smallholder tea gardens and cooperative depots.',
  },
  {
    icon: ShoppingBag,
    title: 'Market & Off-Taker Connections',
    status: 'Proposed · Pilot Phase',
    detail:
      'Structured communication pathways helping organised farmer groups and tea factories coordinate quality green-leaf supply.',
  },
];

const SAFETY_PRINCIPLES = [
  {
    title: 'No Unverified Listings',
    detail:
      'ChaiQ Africa does not display fabricated product prices, fake stock counts or unvetted chemical sellers.',
  },
  {
    title: 'Regulatory Compliance First',
    detail:
      'Any crop protection product surfaced in future marketplace pilots must meet Ugandan registration and approved label requirements.',
  },
  {
    title: 'Cooperative-Ready Sourcing',
    detail:
      'Designed around how district cooperatives and outgrower associations actually buy tools and inputs together.',
  },
];

export const MarketplacePage: React.FC<MarketplacePageProps> = ({
  onNavigate,
  onRequestDemo,
}) => {
  return (
    <div className="bg-[#F6F8F5] dark:bg-[#07100B]">
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-14 sm:pb-20">
        <Breadcrumbs pageId="marketplace" onNavigate={onNavigate} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D]">
              Marketplace · In Development
            </p>
            <h1 className="font-sans text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.06] tracking-[-0.025em] font-semibold text-[#0B1712] dark:text-white">
              Agricultural products and market opportunities for tea farmers.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7] max-w-2xl">
              ChaiQ AgriTech Ltd is scoping a trusted agricultural marketplace for Uganda—connecting tea farmers, cooperatives and verified suppliers around durable tools, compliant inputs and clearer market access.
            </p>
            <p className="text-sm text-[#54645A] dark:text-[#9CB0A3] max-w-xl">
              Readiness status: Supplier onboarding and pilot scoping are currently underway. Live commercial listings are not yet published on this website.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onRequestDemo('Agricultural Marketplace Supplier / Cooperative Inquiry')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#65A30D] hover:text-white rounded-full transition-colors cursor-pointer"
              >
                <span>Register Supplier or Co-op Interest</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={CHAIQ_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('app_visit', { source_page: '/marketplace' })}
                className="inline-flex items-center gap-1.5 px-6 py-3 text-sm font-semibold border border-[#0B1712]/15 dark:border-white/20 text-[#0B1712] dark:text-white hover:bg-[#0B1712]/5 dark:hover:bg-white/10 rounded-full transition-colors"
              >
                <span>Open ChaiQ App</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-[#0B1712]/5 dark:bg-white/5 aspect-[4/3]">
              <img
                src="/assets/photos/harvest_rwanda.webp"
                alt="Tea harvester gathering fresh green leaf in highland tea rows"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#0B1712]/10 dark:border-white/10">
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D] mb-3">
          Planned Categories
        </p>
        <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1712] dark:text-white mb-10">
          What the ChaiQ Africa marketplace is built to support
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {MARKETPLACE_CATEGORIES.map(({ icon: Icon, title, status, detail }) => (
            <div
              key={title}
              className="pt-5 border-t border-[#0B1712]/12 dark:border-white/15 space-y-2.5"
            >
              <Icon className="w-5 h-5 text-[#15803D] dark:text-[#D9F99D]" aria-hidden="true" />
              <p className="text-xs font-medium text-[#54645A] dark:text-[#8DA194]">{status}</p>
              <h3 className="font-sans text-lg font-semibold text-[#0B1712] dark:text-white">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7]">
                {detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 pb-24 border-t border-[#0B1712]/10 dark:border-white/10">
        <div className="flex items-center gap-2 mb-6">
          <ShieldCheck className="w-5 h-5 text-[#15803D] dark:text-[#D9F99D]" aria-hidden="true" />
          <h2 className="font-sans text-xl sm:text-2xl font-semibold text-[#0B1712] dark:text-white">
            Sourcing Integrity &amp; Standards
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SAFETY_PRINCIPLES.map((item) => (
            <div key={item.title} className="space-y-1.5">
              <h3 className="font-sans text-base font-semibold text-[#0B1712] dark:text-white">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-[#0B1712]/10 dark:border-white/10 flex flex-wrap items-center gap-6 text-sm font-semibold">
          <a
            href="/features/tea-disease-detection"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('feature-tea-disease-detection');
            }}
            className="text-[#15803D] dark:text-[#D9F99D] hover:underline underline-offset-4"
          >
            Crop Diagnosis — Tea Plant Health →
          </a>
          <a
            href="/resources/uganda-tea-value-chain-economics"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('article-uganda-tea-value-chain');
            }}
            className="text-[#0B1712] dark:text-white hover:underline underline-offset-4"
          >
            Uganda Tea Supply Chain Guide →
          </a>
        </div>
      </section>
    </div>
  );
};
