import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { ChaiQLogo } from './ChaiQLogo';
import { NAV_ITEMS, PageKey } from '../data/chaiqContent';

interface NavbarProps {
  currentPage: PageKey;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageKey) => void;
  onRequestDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  isDark,
  onToggleTheme,
  onNavigate,
  onRequestDemo,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageKey
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F6F8F5]/92 dark:bg-[#07100B]/92 backdrop-blur-md border-b border-[#0B1712]/8 dark:border-white/10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="chaiQ Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] dark:focus-visible:ring-[#84CC16] rounded-md"
        >
          <ChaiQLogo size="sm" tone="dark" />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#37453D] dark:text-[#CBD5CE]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentPage === item.key ||
              (item.key === 'feature-tea-disease-detection' &&
                (currentPage === 'features' || currentPage.startsWith('feature-'))) ||
              (item.key === 'solution-tea-farmers' &&
                (currentPage === 'solutions' || currentPage.startsWith('solution-')));
            return (
              <a
                key={item.key}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#15803D] dark:after:bg-[#84CC16] after:origin-left after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] dark:focus-visible:ring-[#84CC16] rounded-sm ${
                  isActive
                    ? 'text-[#0B1712] dark:text-white font-semibold after:scale-x-100'
                    : 'hover:text-[#0B1712] dark:hover:text-white after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#0B1712]/12 dark:border-white/15 bg-white dark:bg-[#101E17] text-[#0B1712] dark:text-[#D9F99D] hover:bg-[#0B1712]/5 dark:hover:bg-[#162A20] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] dark:focus-visible:ring-[#84CC16]"
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onRequestDemo}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 lg:px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#65A30D] hover:text-white rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] dark:focus-visible:ring-[#84CC16] focus-visible:ring-offset-2"
          >
            <span>Request Demo</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B1712] dark:text-white hover:bg-[#0B1712]/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#0B1712]/8 dark:border-white/10 bg-[#F9FAF8] dark:bg-[#08110C] px-4 sm:px-6 py-4 space-y-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPage === item.key ||
                (item.key === 'feature-tea-disease-detection' &&
                  (currentPage === 'features' || currentPage.startsWith('feature-'))) ||
                (item.key === 'solution-tea-farmers' &&
                  (currentPage === 'solutions' || currentPage.startsWith('solution-')));
              return (
                <a
                  key={item.key}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] flex items-center px-2 text-base border-b border-[#0B1712]/6 dark:border-white/10 ${
                    isActive
                      ? 'font-semibold text-[#15803D] dark:text-[#D9F99D]'
                      : 'font-medium text-[#111915] dark:text-[#E2EAE4] hover:text-[#15803D] dark:hover:text-[#D9F99D]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestDemo();
            }}
            className="w-full min-h-[44px] py-3 px-4 text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#65A30D] hover:text-white rounded-full transition-colors cursor-pointer"
          >
            Request Demo
          </button>
        </div>
      )}
    </header>
  );
};
