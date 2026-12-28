import React from 'react';
import { ArrowRight, ArrowUpRight, FileCode2, Globe } from 'lucide-react';
import { CHAIQ_APP_URL, type PageKey } from '../data/chaiqContent';
import { ROUTE_SEO, SITE_URL, type SeoPageId } from '../data/seoConfig';

interface SitemapPageProps {
  onNavigate: (page: PageKey) => void;
  onRequestDemo: (focus?: string) => void;
}

const GROUPS = ['Core', 'Features', 'Solutions', 'Resources', 'Trust & Legal'] as const;

export const SitemapPage: React.FC<SitemapPageProps> = ({
  onNavigate,
  onRequestDemo,
}) => {
  const indexableEntries = (Object.entries(ROUTE_SEO) as [SeoPageId, (typeof ROUTE_SEO)[SeoPageId]][])
    .filter(([, meta]) => meta.inSitemap !== false);

  return (
    <div>
      <section className="bg-[#0B1712] text-white py-14 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#BBF7D0] mb-3">
              Official Site Directory · {SITE_URL.replace('https://', '')}
            </p>
            <h1
              className="font-display font-bold tracking-[-0.03em] leading-[1.06]"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)' }}
            >
              chaiQ Sitemap
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
              Every indexable public page across {SITE_URL.replace('https://', '')}—organized by platform features, solutions, Uganda tea resources and trust policies.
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

      <section className="bg-white dark:bg-[#0B1712] border-b border-[#0B1712]/8 dark:border-white/10 py-14 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#15803D] dark:text-[#86EFAC] mb-2">
                Public Index
              </p>
              <h2
                className="font-display font-bold text-[#0B1712] dark:text-white tracking-[-0.025em]"
                style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}
              >
                {indexableEntries.length} Indexable Pages
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#54645A] dark:text-[#8DA194]">
              ChaiQ AgriTech Ltd
            </p>
          </div>

          {GROUPS.map((groupName) => {
            const entries = indexableEntries.filter(([, meta]) => meta.group === groupName);
            return (
              <div key={groupName} className="space-y-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#15803D] dark:text-[#D9F99D] pb-2 border-b border-[#0B1712]/10 dark:border-white/10">
                  {groupName} ({entries.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                  {entries.map(([pageId, meta]) => (
                    <article key={pageId} className="flex flex-col justify-between gap-2 pb-4 border-b border-[#0B1712]/6 dark:border-white/8">
                      <div>
                        <p className="text-xs font-tabular text-[#54645A] dark:text-[#8DA194]">
                          {meta.path}
                        </p>
                        <h4 className="mt-1 font-display font-semibold text-base text-[#0B1712] dark:text-white">
                          <a
                            href={meta.path}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(pageId);
                            }}
                            className="hover:text-[#15803D] dark:hover:text-[#D9F99D] transition-colors inline-flex items-center gap-1.5"
                          >
                            <span>{meta.label}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </h4>
                        <p className="mt-1 text-xs text-[#4B5B51] dark:text-[#9CB0A3] leading-relaxed">
                          {meta.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#F6F8F5] dark:bg-[#07100B] py-14 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href={CHAIQ_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 px-5 py-4 rounded-xl border border-[#0B1712]/12 dark:border-white/12 bg-white dark:bg-[#101E17] text-sm font-semibold text-[#0B1712] dark:text-white hover:border-[#15803D] dark:hover:border-[#84CC16] transition-colors"
          >
            <span className="inline-flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-[#15803D] dark:text-[#D9F99D]" aria-hidden="true" />
              <span>chaiQ Scan Live Beta App</span>
            </span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            href="/manifest.webmanifest"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 px-5 py-4 rounded-xl border border-[#0B1712]/12 dark:border-white/12 bg-white dark:bg-[#101E17] text-sm font-semibold text-[#0B1712] dark:text-white hover:border-[#15803D] dark:hover:border-[#84CC16] transition-colors"
          >
            <span className="inline-flex items-center gap-2.5">
              <FileCode2 className="w-4 h-4 text-[#15803D] dark:text-[#D9F99D]" aria-hidden="true" />
              <span>Web App Manifest</span>
            </span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => onRequestDemo('chaiQ Scan Live Beta Demonstration')}
            className="inline-flex items-center justify-center gap-2 px-5 py-4 text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#A3E635] rounded-xl transition-colors cursor-pointer"
          >
            <span>Request Demonstration</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
