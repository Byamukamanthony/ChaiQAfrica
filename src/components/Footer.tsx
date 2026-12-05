import React from 'react';
import { ChaiQLogo } from './ChaiQLogo';
import { CHAIQ_APP_URL, NAV_ITEMS, PageKey } from '../data/chaiqContent';

interface FooterProps {
  onNavigate: (page: PageKey) => void;
  onRequestDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onRequestDemo }) => {
  return (
    <footer className="bg-[#F9FAF8] dark:bg-[#08110C] border-t border-[#0B1712]/8 dark:border-white/10 py-10 sm:py-12">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
        <div className="space-y-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-flex items-center"
            aria-label="ChaiQ Home"
          >
            <ChaiQLogo size="sm" tone="dark" />
          </a>
          <p className="text-xs text-[#54645A] dark:text-[#8DA194]">
            © {new Date().getFullYear()} ChaiQ · Agricultural Intelligence for Africa · Starting in Uganda
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#4B5B51] dark:text-[#CBD5CE]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.key);
              }}
              className="hover:text-[#0B1712] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/sitemap"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('sitemap');
            }}
            className="hover:text-[#0B1712] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Sitemap
          </a>
          <a
            href={CHAIQ_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0B1712] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            ChaiQ App
          </a>
          <button
            type="button"
            onClick={onRequestDemo}
            className="font-semibold text-[#15803D] dark:text-[#86EFAC] hover:text-[#0B1712] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Demonstration
          </button>
        </nav>
      </div>
    </footer>
  );
};
