import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CHAIQ_APP_URL, PRODUCTS, PageKey } from '../data/chaiqContent';

interface ProductsPageProps {
  onNavigate: (page: PageKey) => void;
  onRequestDemo: (focus?: string) => void;
}

type ReadinessFilter = 'all' | 'live' | 'dev';

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onNavigate,
  onRequestDemo,
}) => {
  const [filter, setFilter] = useState<ReadinessFilter>('all');

  const visibleProducts = PRODUCTS.filter((product) => {
    if (filter === 'live') return product.isLive;
    if (filter === 'dev') return !product.isLive;
    return true;
  });

  return (
    <div>
      {/* Full-Bleed Field Scanning Hero */}
      <section className="relative overflow-hidden bg-[#0B1712] text-white py-14 sm:py-24">
        <img
          src="/assets/photos/uganda_tea.webp"
          alt="Tea plantations across highland terraces in Uganda"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07140D]/90 via-[#07140D]/55 to-[#07140D]/30"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-[#BBF7D0] mb-3">
              Products &amp; Readiness
            </p>
            <h1
              className="font-display font-bold text-white tracking-[-0.03em] leading-[1.08] text-balance"
              style={{ fontSize: 'clamp(1.9rem, 4vw, 3.4rem)' }}
            >
              Field tools today,
              <br />
              <span className="italic font-medium text-[#D9F99D]">
                connected intelligence ahead
              </span>
            </h1>

            <div
              role="group"
              aria-label="Filter products by readiness"
              className="mt-7 inline-flex flex-wrap gap-1 p-1 rounded-full bg-white/15 backdrop-blur-md"
            >
              {(
                [
                  { key: 'all', label: 'All (4)' },
                  { key: 'live', label: 'Live Beta (1)' },
                  { key: 'dev', label: 'In Development (3)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`px-3.5 sm:px-4 py-2 min-h-[38px] text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab.key
                      ? 'bg-white text-[#0B1712]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photo-Driven Product Grid */}
      <section className="bg-[#F6F8F5] dark:bg-[#07100B] py-14 sm:py-22">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#0B1712]/10 dark:divide-white/10">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group py-11 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-stretch"
            >
              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden min-h-[260px] sm:min-h-[350px] bg-[#0B1712] ring-1 ring-[#0B1712]/10 dark:ring-white/12">
                <img
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050E09]/85 via-[#07140D]/15 to-transparent"
                />
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <p className="text-xs font-medium text-[#D9F99D]">{product.imageCaption}</p>
                </div>
              </div>

              <div className="lg:col-span-6 py-1 sm:py-2 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-tabular font-semibold text-[#54645A] dark:text-[#8DA194]">
                      {product.index}.
                    </span>
                    <span aria-hidden="true" className="dark:text-white/40">·</span>
                    <span
                      className={`font-semibold ${
                        product.isLive
                          ? 'text-[#15803D] dark:text-[#86EFAC]'
                          : 'text-[#54645A] dark:text-[#8DA194]'
                      }`}
                    >
                      {product.status}
                    </span>
                    <span aria-hidden="true" className="dark:text-white/40">·</span>
                    <span className="text-[#54645A] dark:text-[#8DA194]">{product.audience}</span>
                  </div>

                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0B1712] dark:text-white">
                    {product.name}
                  </h2>

                  <p className="text-sm sm:text-base text-[#3E4C43] dark:text-[#CBD5CE]">
                    {product.summary}
                  </p>

                  <ul className="pt-3 border-t border-[#0B1712]/10 dark:border-white/10 space-y-2.5">
                    {product.capabilities.map((cap) => (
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

                <div className="mt-7 pt-5 border-t border-[#0B1712]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  {product.isLive && (
                    <a
                      href={CHAIQ_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full bg-[#84CC16] text-[#0B1712] hover:bg-[#65A30D] hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open chaiQ App</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={`/${product.featurePageKey.replace('feature-', 'features/')}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(product.featurePageKey);
                    }}
                    className="text-sm font-semibold text-[#15803D] dark:text-[#D9F99D] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    Feature Details →
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onRequestDemo(
                        product.id === 'scan'
                          ? 'chaiQ Scan Live Beta Demonstration'
                          : product.id === 'intelligence'
                            ? 'chaiQ Intelligence Institutional Briefing'
                            : 'chaiQ Farm / Field Co-Design Discussion'
                      )
                    }
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      product.isLive
                        ? 'border border-[#0B1712]/16 dark:border-white/20 bg-white dark:bg-[#101E17] text-[#0B1712] dark:text-white hover:bg-[#0B1712] dark:hover:bg-white hover:text-white dark:hover:text-[#0B1712]'
                        : 'bg-[#0B1712] dark:bg-[#84CC16] text-white dark:text-[#0B1712] hover:bg-[#15803D] dark:hover:bg-[#A3E635]'
                    }`}
                  >
                    <span>
                      {product.isLive ? 'Request Beta Demo' : `Discuss ${product.name}`}
                    </span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}

          <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#4B5B51] dark:text-[#B4C2B8]">
              Ready to test chaiQ Scan in our proposed 60-day pilot?
            </p>
            <button
              type="button"
              onClick={() => onNavigate('partnerships')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#86EFAC] hover:text-[#0B1712] dark:hover:text-white cursor-pointer"
            >
              <span>View 60-Day Pilot Plan</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
