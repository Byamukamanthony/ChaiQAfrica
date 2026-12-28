import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, ShieldAlert } from 'lucide-react';
import type { PageKey } from '../data/chaiqContent';
import {
  AUTHORITY_OPPORTUNITIES,
  FEATURE_LANDING_PAGES,
  KNOWLEDGE_ARTICLES,
  KNOWLEDGE_TOPICS,
  SOLUTION_LANDING_PAGES,
} from '../data/knowledgeHub';
import { ROUTE_SEO, type SeoPageId } from '../data/seoConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { trackEvent } from '../utils/analytics';

interface ResourcesPageProps {
  pageId: SeoPageId;
  onNavigate: (page: PageKey) => void;
  onRequestDemo: (focus?: string) => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({
  pageId,
  onNavigate,
  onRequestDemo,
}) => {
  const [activeTopic, setActiveTopic] =
    useState<(typeof KNOWLEDGE_TOPICS)[number]>('All');

  const article = KNOWLEDGE_ARTICLES.find((item) => item.pageId === pageId);

  useEffect(() => {
    if (article) {
      trackEvent('article_read', { article_slug: article.slug, topic: article.topic });
    }
  }, [article]);

  if (!article) {
    const filtered =
      activeTopic === 'All'
        ? KNOWLEDGE_ARTICLES
        : KNOWLEDGE_ARTICLES.filter((art) => art.topic === activeTopic);

    return (
      <div className="bg-[#F6F8F5] dark:bg-[#07100B]">
        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10">
          <Breadcrumbs pageId="resources" onNavigate={onNavigate} />
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D] mb-4">
            Knowledge Hub · Uganda Tea Agronomy &amp; AgriTech
          </p>
          <h1 className="font-sans text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.06] tracking-[-0.025em] font-semibold text-[#0B1712] dark:text-white max-w-3xl">
            Practical tea farming guides and agricultural intelligence briefs.
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7] max-w-2xl">
            Field-oriented reference material prepared by ChaiQ AgriTech Ltd, anchored in Ugandan smallholder tea realities and institutional agronomy standards.
          </p>

          <div
            role="tablist"
            aria-label="Filter resources by topic"
            className="mt-8 flex flex-wrap gap-2 border-b border-[#0B1712]/10 dark:border-white/10 pb-4"
          >
            {KNOWLEDGE_TOPICS.map((topic) => {
              const selected = activeTopic === topic;
              return (
                <button
                  key={topic}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveTopic(topic)}
                  className={`px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0B1712] dark:bg-[#84CC16] text-white dark:text-[#0B1712]'
                      : 'text-[#4B5B51] dark:text-[#B2C2B7] hover:text-[#0B1712] dark:hover:text-white'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </section>

        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="divide-y divide-[#0B1712]/10 dark:divide-white/10">
            {filtered.map((item) => (
              <article
                key={item.pageId}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-4">
                  <div className="overflow-hidden rounded-xl bg-[#0B1712]/5 dark:bg-white/5 aspect-[16/10]">
                    <img
                      src={item.heroImage}
                      alt={item.heroAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="lg:col-span-8 space-y-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#54645A] dark:text-[#8DA194]">
                    <span className="font-semibold uppercase tracking-[0.08em] text-[#15803D] dark:text-[#D9F99D]">
                      {item.topic}
                    </span>
                    <span>·</span>
                    <span>{item.region}</span>
                    <span>·</span>
                    <span>{item.readTime}</span>
                  </div>
                  <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1712] dark:text-white">
                    <a
                      href={ROUTE_SEO[item.pageId].path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.pageId);
                      }}
                      className="hover:text-[#15803D] dark:hover:text-[#D9F99D] transition-colors"
                    >
                      {item.title}
                    </a>
                  </h2>
                  <p className="text-base leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7] max-w-2xl">
                    {item.summary}
                  </p>
                  <div className="pt-2">
                    <a
                      href={ROUTE_SEO[item.pageId].path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.pageId);
                      }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] dark:text-[#D9F99D] hover:text-[#0B1712] dark:hover:text-white transition-colors"
                    >
                      <span>Read Field Guide</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 pb-24 border-t border-[#0B1712]/10 dark:border-white/10">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D] mb-2">
              Collaboration &amp; Knowledge Exchange
            </p>
            <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1712] dark:text-white">
              Building credible, Uganda-first agricultural references
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5B51] dark:text-[#B2C2B7]">
              We welcome agronomic review, research validation and co-authored guides with institutions working directly with East African smallholder growers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {AUTHORITY_OPPORTUNITIES.map((opp) => (
              <div
                key={opp.category}
                className="pt-5 border-t border-[#0B1712]/12 dark:border-white/15 space-y-1.5"
              >
                <h3 className="font-sans text-base font-semibold text-[#0B1712] dark:text-white">
                  {opp.category}
                </h3>
                <p className="text-xs text-[#54645A] dark:text-[#8DA194]">{opp.examples}</p>
                <p className="text-sm leading-relaxed text-[#37453D] dark:text-[#CBD5CE] pt-1">
                  {opp.approach}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const relatedFeature = FEATURE_LANDING_PAGES.find(
    (item) => item.pageId === article.relatedFeatureId
  );
  const relatedSolution = SOLUTION_LANDING_PAGES.find(
    (item) => item.pageId === article.relatedSolutionId
  );

  return (
    <article className="bg-[#F6F8F5] dark:bg-[#07100B]">
      <header className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10">
        <Breadcrumbs pageId={article.pageId} onNavigate={onNavigate} />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#54645A] dark:text-[#8DA194] mb-4">
          <span className="font-semibold uppercase tracking-[0.12em] text-[#15803D] dark:text-[#D9F99D]">
            {article.topic}
          </span>
          <span>·</span>
          <span>{article.region}</span>
          <span>·</span>
          <span>{article.readTime}</span>
        </div>
        <h1 className="font-sans text-[clamp(2rem,4vw,3.15rem)] leading-[1.1] tracking-[-0.025em] font-semibold text-[#0B1712] dark:text-white">
          {article.title}
        </h1>
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7]">
          {article.summary}
        </p>
        <div className="mt-6 pt-5 border-t border-[#0B1712]/10 dark:border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#54645A] dark:text-[#8DA194]">
          <span>By {article.author}</span>
          <span>Published {article.publishedDate}</span>
          <span>Reviewed {article.reviewedDate}</span>
        </div>
      </header>

      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="overflow-hidden rounded-2xl bg-[#0B1712]/5 dark:bg-white/5 aspect-[16/9]">
          <img
            src={article.heroImage}
            alt={article.heroAlt}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="max-w-[780px] mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-12">
        <section className="py-6 border-t border-b border-[#0B1712]/10 dark:border-white/10">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-[#15803D] dark:text-[#D9F99D] mb-4">
            Key Takeaways
          </h2>
          <ul className="space-y-2.5 text-sm sm:text-base text-[#1E2A23] dark:text-[#DCE6DF]">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#15803D] dark:bg-[#84CC16] shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="font-sans text-2xl font-semibold tracking-tight text-[#0B1712] dark:text-white">
              {section.heading}
            </h2>
            {section.paragraphs.map((para) => (
              <p
                key={para}
                className="text-base leading-[1.75] text-[#37453D] dark:text-[#CBD5CE]"
              >
                {para}
              </p>
            ))}
            {section.bullets && (
              <ul className="space-y-3 pt-1">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-base leading-[1.65] text-[#37453D] dark:text-[#CBD5CE]"
                  >
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#15803D] dark:bg-[#84CC16] shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="pt-8 border-t border-[#0B1712]/10 dark:border-white/10">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-4 h-4 text-[#15803D] dark:text-[#D9F99D]" aria-hidden="true" />
            <h2 className="font-sans text-base font-semibold text-[#0B1712] dark:text-white">
              Institutional References
            </h2>
          </div>
          <ul className="divide-y divide-[#0B1712]/8 dark:divide-white/10 text-sm">
            {article.references.map((ref) => (
              <li key={ref.label} className="py-3">
                <p className="font-medium text-[#0B1712] dark:text-white">{ref.label}</p>
                <p className="text-[#54645A] dark:text-[#8DA194]">{ref.context}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-6 border-t border-[#0B1712]/10 dark:border-white/10 flex items-start gap-3">
          <ShieldAlert
            className="w-5 h-5 text-[#15803D] dark:text-[#D9F99D] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7]">
            This guide provides educational agronomic context and does not replace site-specific laboratory testing or advice from qualified agricultural extension officers. For chemical inputs, rely solely on locally registered products and approved label instructions.{' '}
            <a
              href="/disclaimer"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('disclaimer');
              }}
              className="font-medium text-[#15803D] dark:text-[#D9F99D] underline underline-offset-4"
            >
              View full disclaimer
            </a>
            .
          </p>
        </section>

        <section className="pt-8 border-t border-[#0B1712]/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.12em] font-semibold text-[#54645A] dark:text-[#8DA194]">
              Continue Exploring
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
              {relatedFeature && (
                <a
                  href={ROUTE_SEO[relatedFeature.pageId].path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(relatedFeature.pageId);
                  }}
                  className="text-[#15803D] dark:text-[#D9F99D] hover:underline underline-offset-4"
                >
                  {relatedFeature.title}
                </a>
              )}
              {relatedSolution && (
                <a
                  href={ROUTE_SEO[relatedSolution.pageId].path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(relatedSolution.pageId);
                  }}
                  className="text-[#0B1712] dark:text-white hover:underline underline-offset-4"
                >
                  {relatedSolution.title}
                </a>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onRequestDemo('Proposed 60-Day Tea Farmer Pilot (Uganda)')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#65A30D] hover:text-white rounded-full transition-colors cursor-pointer shrink-0"
          >
            <span>Discuss a Uganda Pilot</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </section>
      </div>
    </article>
  );
};
