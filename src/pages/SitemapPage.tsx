import React from 'react';
import { ArrowRight, ArrowUpRight, FileCode2, Globe } from 'lucide-react';
import {
  CHAIQ_APP_URL,
  PageKey,
  PRODUCTS,
  SITEMAP_PAGES,
} from '../data/chaiqContent';

interface SitemapPageProps {
  onNavigate: (page: PageKey) => void;
  onRequestDemo: (focus?: string) => void;
}

export const SitemapPage: React.FC<SitemapPageProps> = ({
  onNavigate,
  onRequestDemo,
}) => {
  return (
    <div>
      {/* 1. Editorial Sitemap Header */}
      <section className="bg-[#0B1712] text-white py-14 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#BBF7D0] mb-3">
              Site Directory
            </p>
            <h1
              className="font-display font-bold tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)' }}
            >
              ChaiQ Sitemap
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
              Every page across the ChaiQ agricultural intelligence platform,
              along with direct access to the live ChaiQ web application and
              XML search engine sitemap.
            </p>
          </div>

          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#A3E635] rounded-full transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <FileCode2 className="w-4 h-4" aria-hidden="true" />
            <span>View sitemap.xml</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 2. All Website Pages Grid */}
      <section className="bg-white border-b border-[#0B1712]/8 py-12 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-10">
            <div>
              <p className="text-xs font-medium text-[#15803D] mb-2">
                Primary Routes
              </p>
              <h2
                className="font-display font-bold text-[#0B1712] tracking-[-0.025em] leading-[1.1]"
                style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}
              >
                All Website Pages ({SITEMAP_PAGES.length})
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#54645A]">
              Canonical domain: chaiq-africa.vercel.app
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SITEMAP_PAGES.map((page) => (
              <article
                key={page.key}
                className="rounded-2xl border border-[#0B1712]/10 bg-[#F9FAF8] p-5 sm:p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-tabular font-semibold text-[#15803D]">
                      {page.index}.
                    </span>
                    <span className="text-[11px] font-tabular text-[#54645A] bg-white border border-[#0B1712]/10 px-2.5 py-0.5 rounded-full">
                      {page.path}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#0B1712]">
                    {page.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#3E4C43] leading-relaxed">
                    {page.summary}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-[#0B1712]/8 space-y-1.5">
                    {page.sections.map((section) => (
                      <li
                        key={section}
                        className="text-xs text-[#4B5B51] flex items-start gap-2"
                      >
                        <span
                          aria-hidden="true"
                          className="text-[#15803D] font-semibold"
                        >
                          ·
                        </span>
                        <span>{section}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#0B1712]/8 flex items-center justify-between gap-3">
                  <a
                    href={page.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(page.key);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#0B1712] transition-colors"
                  >
                    <span>Open {page.title}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Platform Modules & External App */}
      <section className="bg-[#F9FAF8] py-12 sm:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          <div className="lg:col-span-7 rounded-2xl border border-[#0B1712]/10 bg-white p-5 sm:p-8">
            <p className="text-xs font-medium text-[#15803D] mb-2">
              Product Architecture
            </p>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0B1712] mb-5">
              Connected ChaiQ Modules
            </h2>

            <div className="divide-y divide-[#0B1712]/8">
              {PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-display font-semibold text-sm sm:text-base text-[#0B1712]">
                      <span className="font-tabular text-xs text-[#15803D] mr-2">
                        {product.index}.
                      </span>
                      {product.name}
                    </p>
                    <p className="text-xs text-[#4B5B51] mt-0.5">
                      {product.tagline}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`text-xs font-semibold ${
                        product.isLive ? 'text-[#15803D]' : 'text-[#54645A]'
                      }`}
                    >
                      {product.status}
                    </span>
                    <a
                      href="/products"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('products');
                      }}
                      className="text-xs font-semibold text-[#0B1712] hover:text-[#15803D] whitespace-nowrap"
                    >
                      Details →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#0B1712] text-white p-5 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#86EFAC] mb-2">
                Live Application &amp; Crawl Index
              </p>
              <h2 className="font-display font-bold text-xl sm:text-2xl">
                ChaiQ App &amp; XML Index
              </h2>
              <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                Launch the ChaiQ Scan live beta web application directly or
                submit the XML sitemap in Google Search Console.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={CHAIQ_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-semibold transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#D9F99D]" aria-hidden="true" />
                  <span>ChaiQ Live App (chaiq-app.vercel.app)</span>
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-semibold transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <FileCode2
                    className="w-4 h-4 text-[#D9F99D]"
                    aria-hidden="true"
                  />
                  <span>XML Sitemap (/sitemap.xml)</span>
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() =>
                  onRequestDemo('ChaiQ Scan Live Beta Demonstration')
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#A3E635] rounded-full transition-colors cursor-pointer"
              >
                <span>Request Demonstration</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
