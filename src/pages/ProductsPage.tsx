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
          src="/assets/photos/uganda_tea.jpg"
          alt="Tea plantations across highland terraces in Uganda"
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
      <section className="bg-[#F9FAF8] py-12 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="rounded-2xl border border-[#0B1712]/10 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[340px] bg-[#0B1712]">
                <img
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07140D]/80 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <p className="text-xs text-[#D9F99D]">{product.imageCaption}</p>
                </div>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-tabular font-semibold text-[#54645A]">
                      {product.index}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`font-semibold ${
                        product.isLive ? 'text-[#15803D]' : 'text-[#54645A]'
                      }`}
                    >
                      {product.status}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#54645A]">{product.audience}</span>
                  </div>

                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0B1712]">
                    {product.name}
                  </h2>

                  <p className="text-sm sm:text-base text-[#3E4C43]">
                    {product.summary}
                  </p>

                  <ul className="pt-3 border-t border-[#0B1712]/8 space-y-2.5">
                    {product.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-[#1F2D24]"
                      >
                        <Check
                          className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-[#0B1712]/8 flex flex-wrap items-center justify-between gap-3">
                  {product.isLive && (
                    <a
                      href={CHAIQ_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full bg-[#84CC16] text-[#0B1712] hover:bg-[#65A30D] hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open ChaiQ App</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onRequestDemo(
                        product.id === 'scan'
                          ? 'ChaiQ Scan Live Beta Demonstration'
                          : product.id === 'intelligence'
                            ? 'ChaiQ Intelligence Institutional Briefing'
                            : 'ChaiQ Farm / Field Co-Design Discussion'
                      )
                    }
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      product.isLive
                        ? 'border border-[#0B1712]/16 bg-[#F9FAF8] text-[#0B1712] hover:bg-[#0B1712] hover:text-white'
                        : 'bg-[#0B1712] text-white hover:bg-[#15803D]'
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

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#4B5B51]">
              Ready to test ChaiQ Scan in our proposed 60-day pilot?
            </p>
            <button
              type="button"
              onClick={() => onNavigate('partnerships')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#0B1712] cursor-pointer"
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
