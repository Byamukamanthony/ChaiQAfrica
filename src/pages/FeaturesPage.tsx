import React, { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, AlertCircle } from 'lucide-react';
import { CHAIQ_APP_URL, type PageKey } from '../data/chaiqContent';
import {
  FEATURE_LANDING_PAGES,
  KNOWLEDGE_ARTICLES,
  SOLUTION_LANDING_PAGES,
} from '../data/knowledgeHub';
import { ROUTE_SEO, type SeoPageId } from '../data/seoConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { trackEvent } from '../utils/analytics';

interface FeaturesPageProps {
  pageId: SeoPageId;
  onNavigate: (page: PageKey) => void;
  onRequestDemo: (focus?: string) => void;
}

export const FeaturesPage: React.FC<FeaturesPageProps> = ({
  pageId,
  onNavigate,
  onRequestDemo,
}) => {
  const detail = FEATURE_LANDING_PAGES.find((item) => item.pageId === pageId);

  useEffect(() => {
    if (detail) {
      trackEvent('feature_view', { feature_slug: ROUTE_SEO[detail.pageId].path });
    }
  }, [detail]);

  if (!detail) {
    return (
      <div className="bg-[#F6F8F5] dark:bg-[#07100B]">
        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-12 sm:pb-16">
          <Breadcrumbs pageId="features" onNavigate={onNavigate} />
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D] mb-4">
            Platform Features · chaiQ
          </p>
          <h1 className="font-sans text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.06] tracking-[-0.025em] font-semibold text-[#0B1712] dark:text-white max-w-3xl">
            Practical agricultural intelligence built for real field conditions.
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7] max-w-2xl">
            Explore the genuine capabilities of chaiQ—starting with tea farming in Uganda. We clearly distinguish live beta features from workflows currently in active development.
          </p>
        </section>

        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
          <div className="divide-y divide-[#0B1712]/10 dark:divide-white/10 border-t border-b border-[#0B1712]/10 dark:border-white/10">
            {FEATURE_LANDING_PAGES.map((feature) => {
              const route = ROUTE_SEO[feature.pageId];
              return (
                <article
                  key={feature.pageId}
                  className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  <div className="lg:col-span-5">
                    <div className="overflow-hidden rounded-xl bg-[#0B1712]/5 dark:bg-white/5 aspect-[16/10]">
                      <img
                        src={feature.heroImage}
                        alt={feature.heroAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="font-mono text-[#5E6D64] dark:text-[#8DA194]">
                        {feature.index}
                      </span>
                      <span
                        className={`font-semibold tracking-[0.06em] uppercase ${
                          feature.isLive
                            ? 'text-[#15803D] dark:text-[#D9F99D]'
                            : 'text-[#54645A] dark:text-[#9CB0A3]'
                        }`}
                      >
                        {feature.status}
                      </span>
                    </div>
                    <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1712] dark:text-white">
                      {feature.title}
                    </h2>
                    <p className="text-base leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7] max-w-2xl">
                      {feature.summary}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-5">
                      <a
                        href={route.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(feature.pageId);
                        }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] dark:text-[#D9F99D] hover:text-[#0B1712] dark:hover:text-white transition-colors"
                      >
                        <span>Explore {feature.title}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onRequestDemo(feature.ctaInterest)}
                        className="text-sm font-medium text-[#37453D] dark:text-[#CBD5CE] hover:text-[#0B1712] dark:hover:text-white underline underline-offset-4 cursor-pointer"
                      >
                        {feature.ctaLabel}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-sans text-xl font-semibold text-[#0B1712] dark:text-white">
                Looking for who chaiQ serves or the full platform roadmap?
              </h2>
              <p className="mt-1 text-sm text-[#4B5B51] dark:text-[#9CB0A3]">
                Review our four connected modules (Scan, Farm, Field, Intelligence) or browse institutional solutions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('products');
                }}
                className="text-sm font-semibold text-[#0B1712] dark:text-white hover:text-[#15803D] dark:hover:text-[#D9F99D] underline underline-offset-4"
              >
                Platform Modules
              </a>
              <a
                href="/solutions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('solutions');
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#65A30D] hover:text-white rounded-full transition-colors"
              >
                <span>View Solutions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const relatedArticles = KNOWLEDGE_ARTICLES.filter((art) =>
    detail.relatedArticleIds.includes(art.pageId)
  );
  const relatedSolutions = SOLUTION_LANDING_PAGES.filter((sol) =>
    detail.relatedSolutionIds.includes(sol.pageId)
  );

  return (
    <div className="bg-[#F6F8F5] dark:bg-[#07100B]">
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-16 sm:pb-20">
        <Breadcrumbs pageId={detail.pageId} onNavigate={onNavigate} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D]">
                {detail.kicker}
              </span>
              <span className="text-[#5E6D64] dark:text-[#6B8073]">·</span>
              <span className="font-medium text-[#37453D] dark:text-[#CBD5CE]">
                {detail.status}
              </span>
            </div>
            <h1 className="font-sans text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.06] tracking-[-0.025em] font-semibold text-[#0B1712] dark:text-white">
              {detail.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7] max-w-2xl">
              {detail.summary}
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-4">
              {detail.isLive && (
                <a
                  href={CHAIQ_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('app_visit', { source_page: ROUTE_SEO[detail.pageId].path })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#65A30D] hover:text-white rounded-full transition-colors"
                >
                  <span>Open chaiQ Scan Beta</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onRequestDemo(detail.ctaInterest)}
                className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-full transition-colors cursor-pointer ${
                  detail.isLive
                    ? 'border border-[#0B1712]/15 dark:border-white/20 text-[#0B1712] dark:text-white hover:bg-[#0B1712]/5 dark:hover:bg-white/10'
                    : 'bg-[#84CC16] text-[#0B1712] hover:bg-[#65A30D] hover:text-white'
                }`}
              >
                <span>{detail.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-[#0B1712]/5 dark:bg-white/5 aspect-[4/3]">
              <img
                src={detail.heroImage}
                alt={detail.heroAlt}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#0B1712]/10 dark:border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D] mb-2">
              Field Challenge
            </p>
            <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1712] dark:text-white">
              {detail.problemTitle}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base sm:text-lg leading-relaxed text-[#37453D] dark:text-[#CBD5CE]">
              {detail.problemBody}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#0B1712]/10 dark:border-white/10">
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D] mb-3">
          Workflow
        </p>
        <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1712] dark:text-white mb-10">
          How {detail.title} works in practice
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {detail.howItWorks.map((item) => (
            <div key={item.step} className="pt-5 border-t border-[#0B1712]/12 dark:border-white/15">
              <span className="font-mono text-xs text-[#15803D] dark:text-[#D9F99D]">
                {item.step}
              </span>
              <h3 className="mt-2 font-sans text-lg font-semibold text-[#0B1712] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-[#0B1712]/10 dark:border-white/10">
        <div className="flex items-start gap-3 max-w-3xl">
          <AlertCircle
            className="w-5 h-5 text-[#15803D] dark:text-[#D9F99D] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-2">
            <h2 className="font-sans text-base font-semibold text-[#0B1712] dark:text-white">
              Responsible Use &amp; Readiness Note
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7]">
              {detail.limitationsNote}{' '}
              <a
                href="/disclaimer"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('disclaimer');
                }}
                className="font-medium text-[#15803D] dark:text-[#D9F99D] underline underline-offset-4"
              >
                Read our Agricultural &amp; AI Disclaimer
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 pb-24 border-t border-[#0B1712]/10 dark:border-white/10 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#54645A] dark:text-[#8DA194] mb-4">
            Related Solutions
          </p>
          <ul className="divide-y divide-[#0B1712]/10 dark:divide-white/10">
            {relatedSolutions.map((sol) => (
              <li key={sol.pageId} className="py-4">
                <a
                  href={ROUTE_SEO[sol.pageId].path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(sol.pageId);
                  }}
                  className="group flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-semibold text-[#0B1712] dark:text-white group-hover:text-[#15803D] dark:group-hover:text-[#D9F99D] transition-colors">
                      {sol.title}
                    </p>
                    <p className="text-sm text-[#4B5B51] dark:text-[#9CB0A3]">
                      {sol.audience}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#5E6D64] group-hover:text-[#15803D] dark:group-hover:text-[#D9F99D]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#54645A] dark:text-[#8DA194] mb-4">
            Related Guides
          </p>
          <ul className="divide-y divide-[#0B1712]/10 dark:divide-white/10">
            {relatedArticles.map((art) => (
              <li key={art.pageId} className="py-4">
                <a
                  href={ROUTE_SEO[art.pageId].path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(art.pageId);
                  }}
                  className="group flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-semibold text-[#0B1712] dark:text-white group-hover:text-[#15803D] dark:group-hover:text-[#D9F99D] transition-colors">
                      {art.shortTitle}
                    </p>
                    <p className="text-sm text-[#4B5B51] dark:text-[#9CB0A3]">
                      {art.topic} · {art.readTime}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#5E6D64] group-hover:text-[#15803D] dark:group-hover:text-[#D9F99D]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};
