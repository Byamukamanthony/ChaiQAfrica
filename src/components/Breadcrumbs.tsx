import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ROUTE_SEO, type SeoPageId } from '../data/seoConfig';
import type { PageKey } from '../data/chaiqContent';

interface BreadcrumbsProps {
  pageId: SeoPageId;
  onNavigate: (page: PageKey) => void;
}

const PATH_TO_PAGE_ID: Record<string, SeoPageId> = Object.entries(ROUTE_SEO).reduce(
  (acc, [key, meta]) => {
    if (!acc[meta.path]) {
      acc[meta.path] = key as SeoPageId;
    }
    return acc;
  },
  {} as Record<string, SeoPageId>
);

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ pageId, onNavigate }) => {
  const items = ROUTE_SEO[pageId]?.breadcrumbs ?? [];
  if (items.length <= 1) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#4B5B51] dark:text-[#9CB0A3]">
        {items.map((crumb, idx) => {
          const isLast = idx === items.length - 1;
          const targetPage = PATH_TO_PAGE_ID[crumb.path] ?? 'home';
          return (
            <li key={crumb.path} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 text-[#5E6D64]/70 dark:text-[#6B8073]"
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span aria-current="page" className="font-medium text-[#0B1712] dark:text-white">
                  {crumb.name}
                </span>
              ) : (
                <a
                  href={crumb.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(targetPage);
                  }}
                  className="hover:text-[#15803D] dark:hover:text-[#D9F99D] transition-colors"
                >
                  {crumb.name}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
