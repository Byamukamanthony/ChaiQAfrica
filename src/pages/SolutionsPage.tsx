import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageKey } from '../data/chaiqContent';
import {
  FEATURE_LANDING_PAGES,
  KNOWLEDGE_ARTICLES,
  SOLUTION_LANDING_PAGES,
} from '../data/knowledgeHub';
import { ROUTE_SEO, type SeoPageId } from '../data/seoConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface SolutionsPageProps {
  pageId: SeoPageId;
  onNavigate: (page: PageKey) => void;
  onRequestDemo: (focus?: string) => void;
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({
  pageId,
  onNavigate,
  onRequestDemo,
}) => {
  const detail = SOLUTION_LANDING_PAGES.find((item) => item.pageId === pageId);

  if (!detail) {
    return (
      <div className="bg-[#F6F8F5] dark:bg-[#07100B]">
        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-12 sm:pb-16">
          <Breadcrumbs pageId="solutions" onNavigate={onNavigate} />
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D] mb-4">
            Solutions · Uganda &amp; East Africa
          </p>
          <h1 className="font-sans text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.06] tracking-[-0.025em] font-semibold text-[#0B1712] dark:text-white max-w-3xl">
            Digital agriculture tailored to every role in the tea catchment.
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7] max-w-2xl">
            From smallholder growers checking fresh shoots offline to tea factories, cooperatives and research agencies coordinating extension support under informed consent.
          </p>
        </section>

        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="divide-y divide-[#0B1712]/10 dark:divide-white/10 border-t border-b border-[#0B1712]/10 dark:border-white/10">
            {SOLUTION_LANDING_PAGES.map((solution) => {
              const route = ROUTE_SEO[solution.pageId];
              return (
                <article
                  key={solution.pageId}
                  className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  <div className="lg:col-span-5">
                    <div className="overflow-hidden rounded-xl bg-[#0B1712]/5 dark:bg-white/5 aspect-[16/10]">
                      <img
                        src={solution.heroImage}
                        alt={solution.heroAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#54645A] dark:text-[#8DA194]">
                      {solution.index} · {solution.audience}
                    </p>
                    <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1712] dark:text-white">
                      {solution.title}
                    </h2>
                    <p className="text-base leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7] max-w-2xl">
                      {solution.summary}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-5">
                      <a
                        href={route.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(solution.pageId);
                        }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] dark:text-[#D9F99D] hover:text-[#0B1712] dark:hover:text-white transition-colors"
                      >
                        <span>Explore Solution</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <a
                        href="/partnerships"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('partnerships');
                        }}
                        className="text-sm font-medium text-[#37453D] dark:text-[#CBD5CE] hover:text-[#0B1712] dark:hover:text-white underline underline-offset-4"
                      >
                        60-Day Pilot Overview
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  const relatedFeatures = FEATURE_LANDING_PAGES.filter((feat) =>
    detail.relatedFeatureIds.includes(feat.pageId)
  );
  const relatedArticles = KNOWLEDGE_ARTICLES.filter((art) =>
    detail.relatedArticleIds.includes(art.pageId)
  );

  return (
    <div className="bg-[#F6F8F5] dark:bg-[#07100B]">
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-16 sm:pb-20">
        <Breadcrumbs pageId={detail.pageId} onNavigate={onNavigate} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D]">
              {detail.kicker} · {detail.audience}
            </p>
            <h1 className="font-sans text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.06] tracking-[-0.025em] font-semibold text-[#0B1712] dark:text-white">
              {detail.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7] max-w-2xl">
              {detail.summary}
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onRequestDemo(detail.ctaInterest)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#65A30D] hover:text-white rounded-full transition-colors cursor-pointer"
              >
                <span>Discuss a Pilot or Demo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="/partnerships"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('partnerships');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-[#0B1712]/15 dark:border-white/20 text-[#0B1712] dark:text-white hover:bg-[#0B1712]/5 dark:hover:bg-white/10 rounded-full transition-colors"
              >
                View 60-Day Pilot Plan
              </a>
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

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#0B1712]/10 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D] mb-2">
            Challenges Addressed
          </p>
          <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1712] dark:text-white">
            Real operational pressures on the ground
          </h2>
        </div>
        <div className="lg:col-span-7">
          <ul className="divide-y divide-[#0B1712]/10 dark:divide-white/10">
            {detail.challenges.map((challenge, idx) => (
              <li key={challenge} className="py-4 flex items-start gap-4">
                <span className="font-mono text-xs text-[#15803D] dark:text-[#D9F99D] mt-1">
                  0{idx + 1}
                </span>
                <p className="text-base leading-relaxed text-[#37453D] dark:text-[#CBD5CE]">
                  {challenge}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#0B1712]/10 dark:border-white/10">
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D] mb-3">
          How chaiQ Supports This Role
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
          {detail.workflows.map((wf) => (
            <div key={wf.title} className="pt-5 border-t border-[#0B1712]/12 dark:border-white/15">
              <h3 className="font-sans text-xl font-semibold text-[#0B1712] dark:text-white">
                {wf.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7]">
                {wf.detail}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm sm:text-base leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7] max-w-3xl">
          <strong className="text-[#0B1712] dark:text-white font-semibold">Pilot role:</strong>{' '}
          {detail.pilotRole}
        </p>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 pb-24 border-t border-[#0B1712]/10 dark:border-white/10 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#54645A] dark:text-[#8DA194] mb-4">
            Connected Features
          </p>
          <ul className="divide-y divide-[#0B1712]/10 dark:divide-white/10">
            {relatedFeatures.map((feat) => (
              <li key={feat.pageId} className="py-4">
                <a
                  href={ROUTE_SEO[feat.pageId].path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(feat.pageId);
                  }}
                  className="group flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-semibold text-[#0B1712] dark:text-white group-hover:text-[#15803D] dark:group-hover:text-[#D9F99D] transition-colors">
                      {feat.title}
                    </p>
                    <p className="text-sm text-[#4B5B51] dark:text-[#9CB0A3]">{feat.status}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#5E6D64] group-hover:text-[#15803D] dark:group-hover:text-[#D9F99D]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#54645A] dark:text-[#8DA194] mb-4">
            Recommended Reading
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
