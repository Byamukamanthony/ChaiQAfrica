import React from 'react';
import { ArrowRight, ArrowUpRight, Bell, CloudRain, Scissors, ShieldAlert } from 'lucide-react';
import { CHAIQ_APP_URL, type PageKey } from '../data/chaiqContent';
import { ROUTE_SEO } from '../data/seoConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { trackEvent } from '../utils/analytics';

interface AlertsPageProps {
  onNavigate: (page: PageKey) => void;
  onRequestDemo: (focus?: string) => void;
}

const SEASONAL_ADVISORIES = [
  {
    icon: CloudRain,
    category: 'Wet-Season Vigilance',
    window: 'Highland Rain & Morning Mist',
    title: 'Monitor young tea shoots for early foliar blight cues',
    summary:
      'Cool, damp mornings in Western and Central Uganda raise fungal pressure on tender shoots. Inspect both upper and lower leaf surfaces during regular plucking rounds and document unusual spots early.',
    actionLabel: 'Read Tea Leaf Diseases Guide',
    targetPage: 'article-tea-leaf-diseases-uganda' as PageKey,
  },
  {
    icon: Scissors,
    category: 'Canopy & Soil Care',
    window: 'Seasonal Farm Maintenance',
    title: 'Keep field drains clear and plan pruning around moisture',
    summary:
      'Clear contour drains before heavy rains to protect root health, balance shade tree cover to improve airflow across tea rows, and avoid heavy pruning during prolonged dry spells.',
    actionLabel: 'Read Tea Farm Management Guide',
    targetPage: 'article-tea-farm-management-uganda' as PageKey,
  },
  {
    icon: Bell,
    category: 'Plucking Quality',
    window: 'Routine 7–14 Day Cycles',
    title: 'Prioritise selective two-leaves-and-a-bud plucking',
    summary:
      'Consistent harvest intervals keep shoot tables vigorous, reduce overgrown wet foliage and support stronger green-leaf intake assessments at factory collection centres.',
    actionLabel: 'Explore Tea Farmer Solutions',
    targetPage: 'solution-tea-farmers' as PageKey,
  },
];

export const AlertsPage: React.FC<AlertsPageProps> = ({
  onNavigate,
  onRequestDemo,
}) => {
  return (
    <div className="bg-[#F6F8F5] dark:bg-[#07100B]">
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-14 sm:pb-20">
        <Breadcrumbs pageId="alerts" onNavigate={onNavigate} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D]">
              Farmer Alerts · Agricultural Updates
            </p>
            <h1 className="font-sans text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.06] tracking-[-0.025em] font-semibold text-[#0B1712] dark:text-white">
              Seasonal tea advisories and practical field updates.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7] max-w-2xl">
              ChaiQ Africa shares research-informed seasonal reminders for Ugandan tea farmers, cooperatives and factory extension officers. Automated catchment-level push and SMS alerts are planned as part of our 60-day pilot roadmap.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <a
                href={CHAIQ_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('app_visit', { source_page: '/alerts' })}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B1712] bg-[#84CC16] hover:bg-[#65A30D] hover:text-white rounded-full transition-colors"
              >
                <span>Inspect Leaves in ChaiQ App</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onRequestDemo('Farmer Alerts & Extension Pilot Discussion')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-[#0B1712]/15 dark:border-white/20 text-[#0B1712] dark:text-white hover:bg-[#0B1712]/5 dark:hover:bg-white/10 rounded-full transition-colors cursor-pointer"
              >
                <span>Request Pilot Alerts Briefing</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-[#0B1712]/5 dark:bg-white/5 aspect-[4/3]">
              <img
                src="/assets/photos/hero_highlands.webp"
                alt="Misty highland tea estate at dawn in East Africa"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-[#0B1712]/10 dark:border-white/10">
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D] mb-3">
          Seasonal Field Advisories
        </p>
        <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1712] dark:text-white mb-10">
          Key reminders for Uganda tea catchments
        </h2>
        <div className="divide-y divide-[#0B1712]/10 dark:divide-white/10 border-t border-b border-[#0B1712]/10 dark:border-white/10">
          {SEASONAL_ADVISORIES.map(({ icon: Icon, category, window: timing, title, summary, actionLabel, targetPage }) => (
            <article key={title} className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#15803D] dark:text-[#D9F99D]">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{category}</span>
                </div>
                <p className="text-xs text-[#54645A] dark:text-[#8DA194]">{timing}</p>
              </div>
              <div className="lg:col-span-8 space-y-3">
                <h3 className="font-sans text-xl sm:text-2xl font-semibold text-[#0B1712] dark:text-white">
                  {title}
                </h3>
                <p className="text-base leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7] max-w-2xl">
                  {summary}
                </p>
                <a
                  href={ROUTE_SEO[targetPage].path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(targetPage);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] dark:text-[#D9F99D] hover:underline underline-offset-4"
                >
                  <span>{actionLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 border-t border-[#0B1712]/10 dark:border-white/10 flex items-start gap-3 max-w-3xl">
        <ShieldAlert
          className="w-5 h-5 text-[#15803D] dark:text-[#D9F99D] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-sm leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7]">
          These seasonal updates offer general educational context rather than real-time outbreak forecasts. Always confirm local pest, disease or weather notices with your district agricultural office, tea factory extension team or recognised institutions such as NARO and MAAIF Uganda.{' '}
          <a
            href="/disclaimer"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('disclaimer');
            }}
            className="font-medium text-[#15803D] dark:text-[#D9F99D] underline underline-offset-4"
          >
            Read Agricultural &amp; AI Disclaimer
          </a>
          .
        </p>
      </section>
    </div>
  );
};
