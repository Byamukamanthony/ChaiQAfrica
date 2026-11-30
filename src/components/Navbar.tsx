import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ChaiQLogo } from './ChaiQLogo';

interface NavbarProps {
  onOpenAccess: (mode?: 'farmer' | 'buyer') => void;
}

const NAV_LINKS = [
  { label: 'App', href: '#platform' },
  { label: 'Impact', href: '#impact' },
  { label: 'Teas', href: '#harvest' },
  { label: 'Stories', href: '#stories' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenAccess }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F9FAF8]/92 backdrop-blur-md border-b border-[#0B1712]/8">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          aria-label="chaiQ Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-md"
        >
          <ChaiQLogo size="sm" tone="dark" />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#37453D]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0B1712] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#15803D] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenAccess('farmer')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1712] hover:bg-[#15803D] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
          >
            Get App
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B1712] hover:bg-[#0B1712]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#0B1712]/8 bg-[#F9FAF8] px-5 py-5 space-y-4">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleMobileNav(link.href);
                }}
                className="py-3 px-2 text-base font-medium text-[#111915] hover:text-[#15803D] border-b border-[#0B1712]/6"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAccess('farmer');
            }}
            className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0B1712] hover:bg-[#15803D] rounded-lg transition-colors cursor-pointer"
          >
            Get App
          </button>
        </div>
      )}
    </header>
  );
};
