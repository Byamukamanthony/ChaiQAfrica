import React from 'react';
import type { PageKey } from '../data/chaiqContent';
import type { SeoPageId } from '../data/seoConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface LegalPageProps {
  pageId: Extract<SeoPageId, 'privacy' | 'terms' | 'disclaimer'>;
  onNavigate: (page: PageKey) => void;
}

const LEGAL_COPY: Record<
  Extract<SeoPageId, 'privacy' | 'terms' | 'disclaimer'>,
  {
    kicker: string;
    title: string;
    updated: string;
    intro: string;
    sections: { heading: string; paragraphs: string[] }[];
  }
> = {
  privacy: {
    kicker: 'Trust & Data Governance',
    title: 'Privacy Policy',
    updated: 'Last updated: December 28, 2026',
    intro:
      'ChaiQ AgriTech Ltd respects the privacy of farmers, cooperative members, extension officers and institutional visitors interacting with chaiqafrica.site and the chaiQ Scan live beta.',
    sections: [
      {
        heading: '1. Information collected through inquiries',
        paragraphs: [
          'When you submit a demonstration or partnership request on chaiqafrica.site, we collect the name, organisation, role, region, preferred contact detail and message you voluntarily provide solely to respond to your inquiry.',
          'Inquiry routing is handled server-side and is never sold or shared with external advertising brokers.',
        ],
      },
      {
        heading: '2. Farmer-consented field records',
        paragraphs: [
          'During live beta testing and proposed pilot programmes, field photos and crop observations are governed by explicit informed consent. Farmers and partner catchments understand what is captured, why it is collected and how they can withdraw participation.',
          'Institutional summaries are designed to remain aggregated and anonymised so individual grower identities are separated from regional trend analysis.',
        ],
      },
      {
        heading: '3. Privacy-safe website analytics',
        paragraphs: [
          'Website analytics (when enabled by configuration) respect browser Do Not Track signals and avoid collecting personal contact details, exact farm coordinates or sensitive agricultural records.',
        ],
      },
      {
        heading: '4. Alignment with Uganda data protection principles',
        paragraphs: [
          'Our data handling principles are aligned with purpose limitation, data minimisation, informed consent and security safeguards under Uganda’s Data Protection and Privacy principles.',
        ],
      },
      {
        heading: '5. Questions or data requests',
        paragraphs: [
          'To request correction or deletion of information submitted via our website, please reach out through our official Contact page.',
        ],
      },
    ],
  },
  terms: {
    kicker: 'Trust & Legal',
    title: 'Terms of Service',
    updated: 'Last updated: December 28, 2026',
    intro:
      'These terms govern public use of chaiqafrica.site and outline honest expectations around chaiQ AgriTech Ltd’s live beta software and institutional pilot discussions.',
    sections: [
      {
        heading: '1. Scope of public content',
        paragraphs: [
          'Content published on chaiqafrica.site introduces chaiQ, our Uganda tea focus, agricultural knowledge guides and proposed institutional workflows. Modules marked “In Development” or “Proposed” represent roadmap plans rather than commercially live guarantees.',
        ],
      },
      {
        heading: '2. Live beta status of chaiQ Scan',
        paragraphs: [
          'chaiQ Scan is offered as a live beta evaluation tool. Availability, features and model performance may evolve as field testing and independent agronomic validation progress.',
        ],
      },
      {
        heading: '3. Acceptable use',
        paragraphs: [
          'Visitors agree not to misuse inquiry forms, attempt unauthorized access to private endpoints or represent AI-assisted outputs as certified laboratory diagnostics or official regulatory endorsements.',
        ],
      },
      {
        heading: '4. Intellectual property',
        paragraphs: [
          'The chaiQ name, brand mark, original website text, visual layouts and software interface remain the property of ChaiQ AgriTech Ltd. Institutional research references belong to their respective owners.',
        ],
      },
      {
        heading: '5. Limitation of liability',
        paragraphs: [
          'ChaiQ AgriTech Ltd makes no warranty regarding specific harvest yields, market prices or complete prevention of agricultural pests or diseases. Final farm management decisions remain the responsibility of growers and qualified advisors.',
        ],
      },
    ],
  },
  disclaimer: {
    kicker: 'Responsible Agricultural AI',
    title: 'Agricultural & AI Disclaimer',
    updated: 'Last updated: December 28, 2026',
    intro:
      'Transparency protects farmers. This notice clarifies what chaiQ’s AI-assisted visual tools and educational guides can—and cannot—do.',
    sections: [
      {
        heading: '1. AI-assisted screening is not a definitive diagnosis',
        paragraphs: [
          'Computer-vision tools such as chaiQ Scan analyse surface visual patterns from smartphone photographs. Lighting, dew, camera blur, overlapping fungal symptoms, pest damage, nutrient deficiency and root-level issues can affect accuracy.',
          'All outputs should be treated as preliminary decision-support cues—not confirmed laboratory diagnoses.',
        ],
      },
      {
        heading: '2. Distinguish AI suggestions from verified agronomy',
        paragraphs: [
          'We design chaiQ workflows to clearly separate AI-generated prompts from guidance verified by qualified agronomists, recognised research institutions or local extension officers.',
        ],
      },
      {
        heading: '3. Pesticide & chemical safety',
        paragraphs: [
          'chaiQ does not prescribe unregistered agro-chemicals or unverified pesticide dosages. Before applying any crop protection product or mineral fertiliser, confirm the issue with a qualified extension specialist and follow locally registered product regulations and approved manufacturer label instructions.',
        ],
      },
      {
        heading: '4. No guaranteed yields or loss prevention',
        paragraphs: [
          'Agricultural outcomes depend heavily on weather, soil acidity, cultivar genetics, timely plucking, labour availability and market conditions. ChaiQ AgriTech Ltd never guarantees yield gains, revenue outcomes or complete disease eradication.',
        ],
      },
    ],
  },
};

export const LegalPage: React.FC<LegalPageProps> = ({ pageId, onNavigate }) => {
  const doc = LEGAL_COPY[pageId];

  return (
    <div className="bg-[#F6F8F5] dark:bg-[#07100B]">
      <div className="max-w-[780px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-24">
        <Breadcrumbs pageId={pageId} onNavigate={onNavigate} />
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#15803D] dark:text-[#D9F99D] mb-3">
          {doc.kicker}
        </p>
        <h1 className="font-sans text-[clamp(2.1rem,4.2vw,3.1rem)] leading-[1.08] tracking-[-0.025em] font-semibold text-[#0B1712] dark:text-white">
          {doc.title}
        </h1>
        <p className="mt-3 text-xs text-[#54645A] dark:text-[#8DA194]">{doc.updated}</p>
        <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#4B5B51] dark:text-[#B2C2B7]">
          {doc.intro}
        </p>

        <div className="mt-10 divide-y divide-[#0B1712]/10 dark:divide-white/10 border-t border-[#0B1712]/10 dark:border-white/10">
          {doc.sections.map((section) => (
            <section key={section.heading} className="py-8 space-y-3">
              <h2 className="font-sans text-xl font-semibold text-[#0B1712] dark:text-white">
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
            </section>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-[#0B1712]/10 dark:border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {(['privacy', 'terms', 'disclaimer'] as const).map((key) => (
            <a
              key={key}
              href={`/${key}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(key);
              }}
              className={
                key === pageId
                  ? 'font-semibold text-[#15803D] dark:text-[#D9F99D]'
                  : 'text-[#4B5B51] dark:text-[#9CB0A3] hover:text-[#0B1712] dark:hover:text-white'
              }
            >
              {key === 'privacy'
                ? 'Privacy Policy'
                : key === 'terms'
                  ? 'Terms of Service'
                  : 'Agricultural & AI Disclaimer'}
            </a>
          ))}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="text-[#4B5B51] dark:text-[#9CB0A3] hover:text-[#0B1712] dark:hover:text-white"
          >
            Contact ChaiQ AgriTech Ltd
          </a>
        </div>
      </div>
    </div>
  );
};
