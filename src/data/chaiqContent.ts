import { APP_URL, SITE_URL, type SeoPageId } from './seoConfig';

export type PageKey = SeoPageId;

export type ReadinessStatus = 'Live Beta' | 'In Development' | 'Proposed · In Development';

export interface ChaiQProduct {
  id: 'scan' | 'farm' | 'field' | 'intelligence';
  index: string;
  name: string;
  status: ReadinessStatus;
  isLive: boolean;
  audience: string;
  tagline: string;
  summary: string;
  capabilities: string[];
  imageSrc: string;
  homeImageSrc?: string;
  imageAlt: string;
  homeImageAlt?: string;
  imageCaption: string;
  featurePageKey: PageKey;
}

export interface GalleryFrame {
  id: string;
  src: string;
  alt: string;
  title: string;
  region: string;
}

export interface InstitutionalUseCase {
  id: string;
  audience: string;
  focus: string;
  workflowValue: string;
  pilotFit: string;
}

export interface PilotPhase {
  phase: string;
  window: string;
  title: string;
  activities: string[];
}

export interface SitemapPageEntry {
  key: PageKey;
  index: string;
  title: string;
  path: string;
  url: string;
  summary: string;
  sections: string[];
}

export const CHAIQ_SITE_URL = SITE_URL;
export const CHAIQ_APP_URL = APP_URL;

export const NAV_ITEMS: { key: PageKey; label: string; path: string }[] = [
  { key: 'about', label: 'About', path: '/about' },
  { key: 'solution-tea-farmers', label: 'Solutions', path: '/solutions/tea-farmers' },
  { key: 'feature-tea-disease-detection', label: 'Diagnosis', path: '/features/tea-disease-detection' },
  { key: 'marketplace', label: 'Marketplace', path: '/marketplace' },
  { key: 'alerts', label: 'Alerts', path: '/alerts' },
  { key: 'contact', label: 'Contact', path: '/contact' },
];

export const SITEMAP_PAGES: SitemapPageEntry[] = [
  {
    key: 'home',
    index: '01',
    title: 'Home',
    path: '/',
    url: `${CHAIQ_SITE_URL}/`,
    summary:
      'Overview of chaiQ by ChaiQ AgriTech Ltd, the chaiQ Scan live beta, connected modules, farmer & institutional value and Uganda tea focus.',
    sections: [
      'Africa’s Agricultural Operating System Hero',
      'The chaiQ App · Live Beta Spotlight',
      'Four Connected Modules Switcher',
      'Built for Farmers & Organisations',
      'Technology & Responsible AI',
    ],
  },
  {
    key: 'features',
    index: '02',
    title: 'Features',
    path: '/features',
    url: `${CHAIQ_SITE_URL}/features`,
    summary:
      'Platform capabilities including AI crop diagnosis, tea leaf disease detection, agricultural recommendations and farmer support workflows.',
    sections: [
      'AI Crop Diagnosis (/features/ai-crop-diagnosis)',
      'Tea Disease Detection (/features/tea-disease-detection)',
      'Agricultural Recommendations (/features/agricultural-recommendations)',
      'Farmer Support (/features/farmer-support)',
    ],
  },
  {
    key: 'solutions',
    index: '03',
    title: 'Solutions',
    path: '/solutions',
    url: `${CHAIQ_SITE_URL}/solutions`,
    summary:
      'Dedicated digital agriculture solutions for Ugandan tea farmers, agricultural cooperatives, tea factories and agricultural organisations.',
    sections: [
      'Tea Farmers (/solutions/tea-farmers)',
      'Agricultural Cooperatives (/solutions/agricultural-cooperatives)',
      'Tea Factories (/solutions/tea-factories)',
      'Agricultural Organizations (/solutions/agricultural-organizations)',
    ],
  },
  {
    key: 'resources',
    index: '04',
    title: 'Resources & Knowledge Hub',
    path: '/resources',
    url: `${CHAIQ_SITE_URL}/resources`,
    summary:
      'Research-informed Ugandan tea guides covering leaf diseases, farm management, AI-assisted crop diagnosis and tea supply chain economics.',
    sections: [
      'Common Tea Leaf Diseases in Uganda',
      'Tea Farm Management Guide',
      'AI-Assisted Crop Diagnosis in Africa',
      'Uganda Tea Supply Chain & Economics',
    ],
  },
  {
    key: 'about',
    index: '05',
    title: 'About ChaiQ AgriTech Ltd',
    path: '/about',
    url: `${CHAIQ_SITE_URL}/about`,
    summary:
      'Company mission, vision, Uganda tea starting point, expansion trajectory across Kenya and Tanzania, and guiding ethical principles.',
    sections: [
      'Mission & Vision',
      'Why Uganda Tea First',
      'Built to Scale Across Africa',
      'Four Operating Principles',
    ],
  },
  {
    key: 'products',
    index: '06',
    title: 'Products & Roadmap',
    path: '/products',
    url: `${CHAIQ_SITE_URL}/products`,
    summary:
      'Detailed breakdown of chaiQ Scan (live beta) alongside in-development modules chaiQ Farm, chaiQ Field and chaiQ Intelligence.',
    sections: [
      '01. chaiQ Scan · Live Beta',
      '02. chaiQ Farm · In Development',
      '03. chaiQ Field · In Development',
      '04. chaiQ Intelligence · Proposed',
    ],
  },
  {
    key: 'partnerships',
    index: '07',
    title: 'Partnerships & 60-Day Pilot',
    path: '/partnerships',
    url: `${CHAIQ_SITE_URL}/partnerships`,
    summary:
      'Institutional deployment use cases, proposed 60-day Uganda tea farmer pilot phases, deliverables and consent-first data governance.',
    sections: [
      '7 Institutional Partner Categories',
      'Proposed 60-Day Tea Farmer Pilot (3 Phases)',
      'Pilot Deliverables',
      'Privacy, Consent & Statutory Alignment',
    ],
  },
  {
    key: 'contact',
    index: '08',
    title: 'Contact',
    path: '/contact',
    url: `${CHAIQ_SITE_URL}/contact`,
    summary:
      'Demonstration request and institutional partnership scoping form for tea factories, cooperatives, NGOs, agencies and researchers.',
    sections: [
      'Request Demonstration Mode',
      'Institutional Partnership Inquiry Form',
      'Uganda Tea Corridors Scope & Operations',
    ],
  },
  {
    key: 'privacy',
    index: '09',
    title: 'Privacy, Terms & Disclaimer',
    path: '/privacy',
    url: `${CHAIQ_SITE_URL}/privacy`,
    summary:
      'Legal and agricultural trust policies covering privacy protection, beta terms of service and AI-assisted crop diagnosis disclaimers.',
    sections: [
      'Privacy Policy (/privacy)',
      'Terms of Service (/terms)',
      'Agricultural & AI Disclaimer (/disclaimer)',
    ],
  },
];

export const CORE_POSITIONING = {
  lead: 'chaiQ — Africa’s Agricultural',
  accent: 'Operating System',
  subheadline:
    'AI-powered crop diagnosis, practical farming recommendations and digital agricultural intelligence—starting with tea farming in Uganda.',
  originTag: 'ChaiQ AgriTech Ltd · Uganda Tea Focus · chaiQ Scan Live Beta',
};

export const FIELD_GALLERY: GalleryFrame[] = [
  {
    id: 'uganda-tea',
    src: '/assets/photos/uganda_tea.webp',
    alt: 'Tea terraces across Bushenyi hills in Western Uganda',
    title: 'Tea Highlands',
    region: 'Bushenyi, Uganda',
  },
  {
    id: 'leaf-scan',
    src: '/assets/aistudio/image_abf74f74.webp',
    alt: 'Tea farmer scanning fresh tea shoot with the chaiQ mobile app',
    title: 'chaiQ Scan Beta',
    region: 'Field Capture',
  },
  {
    id: 'two-leaves-bud',
    src: '/assets/photos/bud_kenya.webp',
    alt: 'Fresh two leaves and a bud ready for selective plucking',
    title: 'Two Leaves & a Bud',
    region: 'Plucking Standard',
  },
  {
    id: 'farmer-mobile',
    src: '/assets/photos/kenyan_farmer_phone.webp',
    alt: 'East African grower checking crop guidance on a smartphone',
    title: 'Grower Guidance',
    region: 'Low-Bandwidth UI',
  },
  {
    id: 'field-harvest',
    src: '/assets/photos/harvest_rwanda.webp',
    alt: 'Tea harvester plucking green leaf across highland rows',
    title: 'Morning Harvest',
    region: 'Catchment Rows',
  },
  {
    id: 'canopy-mist',
    src: '/assets/photos/hero_highlands.webp',
    alt: 'Misty highland tea estate at dawn',
    title: 'Canopy & Moisture',
    region: 'East African Rift',
  },
];

export const PRODUCTS: ChaiQProduct[] = [
  {
    id: 'scan',
    index: '01',
    name: 'chaiQ Scan',
    status: 'Live Beta',
    isLive: true,
    audience: 'Farmers & Scouts',
    tagline: 'Offline-ready mobile leaf inspection.',
    summary: 'Active field beta on Android and web for early tea leaf stress, blight cues and shoot checks.',
    capabilities: [
      'Guided leaf photo capture in natural highland light',
      'Early blight and foliar stress visual screening',
      'Low-bandwidth Android field workflow',
    ],
    imageSrc: '/assets/aistudio/image_abf74f74.webp',
    homeImageSrc: '/assets/photos/farmer_picking.webp',
    imageAlt: 'Tea grower scanning fresh shoot with the chaiQ mobile app',
    homeImageAlt: 'East African tea grower plucking green tea leaves in the field',
    imageCaption: 'Live Beta · Mobile shoot inspection',
    featurePageKey: 'feature-tea-disease-detection',
  },
  {
    id: 'farm',
    index: '02',
    name: 'chaiQ Farm',
    status: 'In Development',
    isLive: false,
    audience: 'Smallholder Growers',
    tagline: 'Digital plot logs and plucking records.',
    summary: 'In development to help growers track pruning rounds, plots and seasonal care.',
    capabilities: [
      'Plot profiles and clone records',
      'Plucking round and delivery logs',
      'Grower-controlled record sharing',
    ],
    imageSrc: '/assets/photos/kenyan_farmer_phone.webp',
    imageAlt: 'East African farmer checking records on a mobile phone',
    imageCaption: 'In Development · Grower logbook',
    featurePageKey: 'feature-farmer-support',
  },
  {
    id: 'field',
    index: '03',
    name: 'chaiQ Field',
    status: 'In Development',
    isLive: false,
    audience: 'Extension & NGOs',
    tagline: 'Coordinated field visits and agronomy support.',
    summary: 'In development for factory officers and NGO agronomists logging farm visits.',
    capabilities: [
      'Standardised field visit checklists',
      'Catchment follow-up queues',
      'Verified canopy and pest notes',
    ],
    imageSrc: '/assets/photos/harvest_rwanda.webp',
    imageAlt: 'Tea harvester plucking fresh green leaf in highland tea rows',
    imageCaption: 'In Development · Extension workflow',
    featurePageKey: 'feature-agricultural-recommendations',
  },
  {
    id: 'intelligence',
    index: '04',
    name: 'chaiQ Intelligence',
    status: 'Proposed · In Development',
    isLive: false,
    audience: 'Factories, Ministries & Research',
    tagline: 'Consent-governed regional insights.',
    summary: 'Proposed analytics layer turning anonymised field signals into supply visibility.',
    capabilities: [
      'Catchment quality and stress trends',
      'Anonymised seasonal readiness maps',
      'Research-ready exportable datasets',
    ],
    imageSrc: '/assets/photos/hero_highlands.webp',
    imageAlt: 'Highland tea plantation landscape in mist',
    imageCaption: 'Proposed · Institutional analytics',
    featurePageKey: 'feature-ai-crop-diagnosis',
  },
];

export const FARMER_BENEFITS = [
  'Clear visual leaf guidance in plain language',
  'Built for entry-level Android phones offline',
  'Explicit consent over plot data sharing',
];

export const APP_OVERVIEW = {
  kicker: 'The chaiQ App · Live Beta',
  title: 'Pocket agronomy for tea fields.',
  summary:
    'Built by ChaiQ AgriTech Ltd for standard Android smartphones to help Uganda tea growers and scouts inspect leaves and log field observations—even with weak mobile signal.',
  platformNote: 'Android & Web · Offline-Ready · English Field Support',
  steps: [
    {
      id: 'capture',
      index: '01',
      title: 'Point & Scan Leaves',
      caption: 'Capture fresh tea shoots in natural field light.',
      imageSrc: '/assets/aistudio/image_abf74f74.webp',
      imageAlt: 'Tea farmer holding fresh shoot while scanning with the chaiQ mobile app',
    },
    {
      id: 'screen',
      index: '02',
      title: 'Offline Visual Check',
      caption: 'Flag early blight, pest stress or shoot readiness without 4G.',
      imageSrc: '/assets/photos/bud_kenya.webp',
      imageAlt: 'Close-up of fresh tea shoots and leaves in highland field light',
    },
    {
      id: 'guide',
      index: '03',
      title: 'Plain-Language Guidance',
      caption: 'Review next steps clearly and verify uncertain cases with local extension teams.',
      imageSrc: '/assets/photos/kenyan_farmer_phone.webp',
      imageAlt: 'East African farmer reviewing mobile guidance on a hillside farm',
    },
  ],
};

export const INSTITUTIONAL_BENEFITS = [
  'Earlier visibility into catchment leaf stress',
  'Targeted deployment of extension visits',
  'Consent-logged, research-grade field records',
];

export const TECHNOLOGY_PILLARS = [
  {
    index: '01',
    title: 'Field-Trained Vision',
    detail: 'Built for overcast highland light and everyday smartphone cameras.',
  },
  {
    index: '02',
    title: 'Agronomist-Guided',
    detail: 'AI flags visual cues; qualified local experts lead action.',
  },
  {
    index: '03',
    title: 'Low-Bandwidth Sync',
    detail: 'Lightweight payloads built for rural mobile coverage.',
  },
  {
    index: '04',
    title: 'Strict Boundaries',
    detail: 'Clear beta limits, zero fabricated yield promises.',
  },
];

export const ABOUT_CONTENT = {
  mission:
    'Build Africa’s agricultural operating system—starting with practical agricultural intelligence for tea farming in Uganda.',
  vision:
    'Farmers and agricultural organisations across Uganda, Kenya, Tanzania and beyond making timely decisions grounded in shared, ethical field data.',
  focusCards: [
    {
      index: '01',
      title: 'Why Uganda Tea First',
      detail:
        'Perennial smallholder plots supply factories weekly—making leaf quality and extension timing decisive.',
      imageSrc: '/assets/photos/uganda_tea.webp',
      imageAlt: 'Tea estates in Western Uganda',
    },
    {
      index: '02',
      title: 'Built to Scale Across Africa',
      detail:
        'Field workflows validated in Ugandan tea adapt naturally to Kenya, Tanzania and broader smallholder crops.',
      imageSrc: '/assets/photos/bud_kenya.webp',
      imageAlt: 'Close view of fresh green tea shoots',
    },
  ],
  principles: [
    {
      index: '01',
      title: 'Informed Consent',
      detail: 'Growers understand and approve what is captured.',
    },
    {
      index: '02',
      title: 'Honest Readiness',
      detail: 'Live beta separated clearly from planned tools.',
    },
    {
      index: '03',
      title: 'Rural Accessibility',
      detail: 'Designed for everyday phones and low bandwidth.',
    },
    {
      index: '04',
      title: 'Privacy Separation',
      detail: 'Institutional insights never expose private farm identity.',
    },
  ],
};

export const INSTITUTIONAL_USE_CASES: InstitutionalUseCase[] = [
  {
    id: 'factories',
    audience: 'Tea Factories',
    focus: 'Green-leaf quality',
    workflowValue: 'Spot catchment blight early and align plucking quality.',
    pilotFit: 'Primary catchment pilot host.',
  },
  {
    id: 'cooperatives',
    audience: 'Agricultural Cooperatives',
    focus: 'Member support',
    workflowValue: 'Give member growers consistent field checks and records.',
    pilotFit: 'Co-design cooperative reporting workflows.',
  },
  {
    id: 'farmer-orgs',
    audience: 'Farmer Organisations',
    focus: 'Grassroots agronomy',
    workflowValue: 'Strengthen member capacity without costly hardware.',
    pilotFit: 'Lead consent and grower sensitisation.',
  },
  {
    id: 'ngos',
    audience: 'NGOs & Programmes',
    focus: 'Extension tracking',
    workflowValue: 'Log verifiable field visits and training reach.',
    pilotFit: 'Evaluate smallholder adoption metrics.',
  },
  {
    id: 'government',
    audience: 'Government Agencies',
    focus: 'Crop monitoring',
    workflowValue: 'Review aggregated district pest and stress trends.',
    pilotFit: 'Regulatory and extension alignment.',
  },
  {
    id: 'universities',
    audience: 'Universities & Research',
    focus: 'Field validation',
    workflowValue: 'Validate cultivar diagnostics and model accuracy.',
    pilotFit: 'Independent pilot accuracy review.',
  },
  {
    id: 'agribusiness',
    audience: 'Agricultural Businesses',
    focus: 'Supply resilience',
    workflowValue: 'Support outgrower networks with structured agronomy.',
    pilotFit: 'Scope supplier field integration.',
  },
];

export const PILOT_PHASES: PilotPhase[] = [
  {
    phase: 'Phase 01',
    window: 'Days 1–15',
    title: 'Consent & Onboarding',
    activities: [
      'Confirm catchment site and partner leads',
      'Record informed grower consent',
      'Activate chaiQ Scan beta devices',
    ],
  },
  {
    phase: 'Phase 02',
    window: 'Days 16–45',
    title: 'Field Scanning',
    activities: [
      'Capture leaf scans during plucking cycles',
      'Track rural connectivity and UX',
      'Review edge cases with agronomists',
    ],
  },
  {
    phase: 'Phase 03',
    window: 'Days 46–60',
    title: 'Joint Evaluation',
    activities: [
      'Compile anonymised pilot findings',
      'Hold partner and grower review',
      'Scope chaiQ Farm, Field & Intelligence rollout',
    ],
  },
];

export const PILOT_DELIVERABLES = [
  'Configured chaiQ Scan beta access for pilot participants',
  'Informed-consent protocol tailored to partner catchment',
  'Bi-weekly anonymised field observation summaries',
  'Joint evaluation report with next-stage recommendations',
];

export const PRIVACY_CONSENT_POINTS = [
  {
    title: 'Informed Consent',
    description: 'Farmers approve capture and may withdraw anytime.',
  },
  {
    title: 'Purpose-Limited',
    description: 'Data supports agreed agronomy—never sold externally.',
  },
  {
    title: 'Aggregated Insights',
    description: 'Institutional views protect individual grower identity.',
  },
  {
    title: 'Statutory Alignment',
    description: 'Aligned with Uganda Data Protection & Privacy principles.',
  },
];

export const INSTITUTION_TYPE_OPTIONS = [
  'Tea Factory',
  'Agricultural Cooperative',
  'Farmer Organisation',
  'NGO / Development Programme',
  'Government Agricultural Agency',
  'University / Research Institution',
  'Agricultural Business',
] as const;

export const PILOT_INTEREST_OPTIONS = [
  'Proposed 60-Day Tea Farmer Pilot (Uganda)',
  'chaiQ Scan Live Beta Demonstration',
  'chaiQ Farm / Field Co-Design Discussion',
  'chaiQ Intelligence Institutional Briefing',
  'Research & Validation Collaboration',
] as const;

export const CONTACT_OPERATIONS = [
  {
    label: 'Company',
    value: 'ChaiQ AgriTech Ltd',
  },
  {
    label: 'Official Domain',
    value: 'chaiqafrica.site',
  },
  {
    label: 'Initial Market',
    value: 'Uganda Tea Corridors · Expanding to Kenya & Tanzania',
  },
  {
    label: 'Follow-Up',
    value: 'Within 2 business days via your reply channel',
  },
];
