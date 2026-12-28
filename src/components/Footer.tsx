import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ChaiQLogo } from './ChaiQLogo';
import { CHAIQ_APP_URL, type PageKey } from '../data/chaiqContent';
import { ROUTE_SEO, SITE_URL } from '../data/seoConfig';
import { trackEvent } from '../utils/analytics';

interface FooterProps {
  onNavigate: (page: PageKey) => void;
  onRequestDemo: () => void;
}

const FOOTER_GROUPS: { heading: string; pages: PageKey[] }[] = [
  {
    heading: 'Platform',
    pages: [
      'features',
      'feature-ai-crop-diagnosis',
      'feature-tea-disease-detection',
      'feature-agricultural-recommendations',
      'feature-farmer-support',
      'products',
    ],
  },
  {
    heading: 'Solutions',
    pages: [
      'solutions',
      'solution-tea-farmers',
      'solution-agricultural-cooperatives',
      'solution-tea-factories',
      'solution-agricultural-organizations',
    ],
  },
  {
    heading: 'Resources',
    pages: [
      'resources',
      'article-tea-leaf-diseases-uganda',
      'article-tea-farm-management-uganda',
      'article-ai-crop-diagnosis-african-tea',
      'article-uganda-tea-value-chain',
    ],
  },
  {
    heading: 'Company & Trust',
    pages: [
      'about',
      'partnerships',
      'contact',
      'privacy',
      'terms',
      'disclaimer',
      'sitemap',
    ],
  },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onRequestDemo }) => {
  return (
    <footer className="bg-[#F6F8F5] dark:bg-[#07100B] border-t border-[#0B1712]/8 dark:border-white/10 py-14 sm:py-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center"
              aria-label="chaiQ Home"
            >
              <ChaiQLogo size="sm" tone="dark" />
            </a>
            <p className="text-sm text-[#4B5B51] dark:text-[#9CB0A3] leading-relaxed max-w-xs">
              Africa’s Agricultural Operating System—developed by ChaiQ AgriTech Ltd, starting with tea farming in Uganda.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
              <a
                href={CHAIQ_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('app_visit', { source_page: 'footer' })}
                className="inline-flex items-center gap-1 font-semibold text-[#15803D] dark:text-[#D9F99D] hover:text-[#0B1712] dark:hover:text-white transition-colors"
              >
                <span>chaiQ App</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onRequestDemo}
                className="font-semibold text-[#0B1712] dark:text-white hover:text-[#15803D] dark:hover:text-[#D9F99D] transition-colors cursor-pointer"
              >
                Request Demo
              </button>
            </div>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8"
          >
            {FOOTER_GROUPS.map((group) => (
              <div key={group.heading} className="space-y-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1712] dark:text-white">
                  {group.heading}
                </h2>
                <ul className="space-y-2 text-sm text-[#4B5B51] dark:text-[#A9BCB0]">
                  {group.pages.map((pageKey) => {
                    const meta = ROUTE_SEO[pageKey];
                    return (
                      <li key={pageKey}>
                        <a
                          href={meta.path}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(pageKey);
                          }}
                          className="hover:text-[#15803D] dark:hover:text-[#D9F99D] transition-colors"
                        >
                          {meta.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-[#0B1712]/8 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#54645A] dark:text-[#8DA194]">
          <p>
            © {new Date().getFullYear()} ChaiQ AgriTech Ltd · {SITE_URL.replace('https://', '')} · Uganda, expanding to Kenya &amp; Tanzania
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0B1712] dark:hover:text-white transition-colors"
            >
              XML Sitemap
            </a>
            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0B1712] dark:hover:text-white transition-colors"
            >
              robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
