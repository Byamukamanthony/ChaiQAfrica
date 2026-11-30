import React from 'react';
import { ChaiQLogo } from './ChaiQLogo';

interface FooterProps {
  onOpenAccess: (mode?: 'farmer' | 'buyer') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAccess }) => {
  return (
    <footer className="bg-[#F9FAF8] py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <a href="#top" className="inline-flex items-center" aria-label="Back to top">
            <ChaiQLogo size="sm" tone="dark" />
          </a>
          <p className="text-xs text-[#54645A]">
            © {new Date().getFullYear()} chaiQ Africa · East Africa
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-sm text-[#4B5B51]">
          <a href="#platform" className="hover:text-[#0B1712] transition-colors">
            App
          </a>
          <a href="#impact" className="hover:text-[#0B1712] transition-colors">
            Impact
          </a>
          <a href="#harvest" className="hover:text-[#0B1712] transition-colors">
            Teas
          </a>
          <a href="#stories" className="hover:text-[#0B1712] transition-colors">
            Stories
          </a>
          <button
            type="button"
            onClick={() => onOpenAccess('buyer')}
            className="hover:text-[#0B1712] transition-colors cursor-pointer"
          >
            Samples
          </button>
          <a href="mailto:hello@chaiq.africa" className="hover:text-[#0B1712] transition-colors">
            hello@chaiq.africa
          </a>
        </nav>
      </div>
    </footer>
  );
};
