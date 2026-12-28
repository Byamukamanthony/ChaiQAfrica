import type { SeoPageId } from './seoConfig';

export interface CapabilityLandingData {
  pageId: Extract<
    SeoPageId,
    | 'feature-ai-crop-diagnosis'
    | 'feature-tea-disease-detection'
    | 'feature-agricultural-recommendations'
    | 'feature-farmer-support'
  >;
  index: string;
  title: string;
  kicker: string;
  status: 'Live Beta' | 'In Development';
  isLive: boolean;
  summary: string;
  heroImage: string;
  heroAlt: string;
  problemTitle: string;
  problemBody: string;
  howItWorks: { step: string; title: string; detail: string }[];
  limitationsNote: string;
  relatedArticleIds: SeoPageId[];
  relatedSolutionIds: SeoPageId[];
  ctaLabel: string;
  ctaInterest: string;
}

export interface SolutionLandingData {
  pageId: Extract<
    SeoPageId,
    | 'solution-tea-farmers'
    | 'solution-agricultural-cooperatives'
    | 'solution-tea-factories'
    | 'solution-agricultural-organizations'
  >;
  index: string;
  title: string;
  kicker: string;
  audience: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  challenges: string[];
  workflows: { title: string; detail: string }[];
  pilotRole: string;
  relatedFeatureIds: SeoPageId[];
  relatedArticleIds: SeoPageId[];
  ctaInterest: string;
}

export interface KnowledgeArticle {
  pageId: Extract<
    SeoPageId,
    | 'article-tea-leaf-diseases-uganda'
    | 'article-tea-farm-management-uganda'
    | 'article-ai-crop-diagnosis-african-tea'
    | 'article-uganda-tea-value-chain'
  >;
  slug: string;
  topic: 'Tea Diseases' | 'Tea Farm Management' | 'Agricultural Intelligence' | 'Tea Agribusiness';
  region: string;
  title: string;
  shortTitle: string;
  summary: string;
  readTime: string;
  publishedDate: string;
  reviewedDate: string;
  author: string;
  heroImage: string;
  heroAlt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  references: {
    label: string;
    context: string;
  }[];
  relatedFeatureId: SeoPageId;
  relatedSolutionId: SeoPageId;
}

export const FEATURE_LANDING_PAGES: CapabilityLandingData[] = [
  {
    pageId: 'feature-ai-crop-diagnosis',
    index: '01',
    title: 'AI Crop Diagnosis',
    kicker: 'Feature · Field Intelligence',
    status: 'Live Beta',
    isLive: true,
    summary:
      'Smartphone-assisted visual inspection built to help African farmers and field scouts flag crop stress cues early—even on entry-level Android devices with limited rural connectivity.',
    heroImage: '/assets/aistudio/image_abf74f74.webp',
    heroAlt: 'Tea grower capturing a fresh tea shoot image for AI-assisted crop inspection',
    problemTitle: 'Delayed identification costs smallholder growers harvest quality',
    problemBody:
      'Across highland farming regions in Uganda, qualified agronomists cover thousands of dispersed plots. Visual leaf abnormalities often spread before an extension officer can visit. chaiQ Scan brings guided photo capture directly into the field so scouts and farmers can document early visual symptoms rapidly.',
    howItWorks: [
      {
        step: '01',
        title: 'Guided field image capture',
        detail:
          'Users frame leaves or shoots in natural overcast daylight with simple visual framing cues suited to everyday smartphone cameras.',
      },
      {
        step: '02',
        title: 'Preliminary AI-assisted screening',
        detail:
          'The live beta highlights visual stress patterns and flags uncertain images clearly rather than forcing false certainty.',
      },
      {
        step: '03',
        title: 'Review with local agronomy knowledge',
        detail:
          'Observations serve as decision-support signals to prioritise verification with factory extension teams, cooperatives or qualified Ugandan agronomists.',
      },
    ],
    limitationsNote:
      'AI-assisted screening is not a definitive laboratory diagnosis. Lighting, camera blur, overlapping symptoms and unseen root or soil factors can affect results. Always verify uncertain cases and chemical interventions with qualified extension officers and local regulations.',
    relatedArticleIds: [
      'article-ai-crop-diagnosis-african-tea',
      'article-tea-leaf-diseases-uganda',
    ],
    relatedSolutionIds: ['solution-tea-farmers', 'solution-agricultural-cooperatives'],
    ctaLabel: 'Open chaiQ Scan Beta',
    ctaInterest: 'chaiQ Scan Live Beta Demonstration',
  },
  {
    pageId: 'feature-tea-disease-detection',
    index: '02',
    title: 'Tea Disease Detection',
    kicker: 'Feature · Uganda Tea Focus',
    status: 'Live Beta',
    isLive: true,
    summary:
      'Focused visual screening for Ugandan tea leaves—built to help growers, pluckers and scouts notice early foliar stress, fungal spot patterns and pest cues across smallholder gardens.',
    heroImage: '/assets/photos/bud_kenya.webp',
    heroAlt: 'Fresh two leaves and a bud tea shoot ready for visual leaf health inspection',
    problemTitle: 'Wet highland seasons heighten foliar risk in tea gardens',
    problemBody:
      'Tea is a perennial crop plucked every 7 to 14 days in Uganda’s western and central belts. Humid morning mist and dense canopies create conditions where blistered, spotted or discoloured leaves affect shoot vigour and green-leaf intake quality if missed early.',
    howItWorks: [
      {
        step: '01',
        title: 'Inspect upper and lower surfaces',
        detail:
          'Focus on young shoots (two leaves and a bud) as well as maintenance foliage showing lesions, yellowing, curl or powdery patches.',
      },
      {
        step: '02',
        title: 'Document symptom clusters',
        detail:
          'Consistent mobile capture creates a clear visual record scouts can compare across plucking rounds and wet or dry spells.',
      },
      {
        step: '03',
        title: 'Route severe cases to extension support',
        detail:
          'Escalate recurring or spreading patches to tea factory officers, district agricultural staff or research partners for confirmation.',
      },
    ],
    limitationsNote:
      'chaiQ does not prescribe unregistered pesticides or unverified chemical dosages. Any crop protection treatment must follow qualified agronomic advice, product label instructions and Ugandan regulatory guidance.',
    relatedArticleIds: [
      'article-tea-leaf-diseases-uganda',
      'article-tea-farm-management-uganda',
    ],
    relatedSolutionIds: ['solution-tea-factories', 'solution-tea-farmers'],
    ctaLabel: 'Try Tea Leaf Inspection',
    ctaInterest: 'chaiQ Scan Live Beta Demonstration',
  },
  {
    pageId: 'feature-agricultural-recommendations',
    index: '03',
    title: 'Agricultural Recommendations',
    kicker: 'Feature · Decision Support',
    status: 'In Development',
    isLive: false,
    summary:
      'Plain-language agronomic care suggestions being developed with Ugandan tea realities in mind—clearly separating AI-generated observations from verified extension guidance.',
    heroImage: '/assets/photos/farmer_picking.webp',
    heroAlt: 'Tea grower selecting tender green tea shoots in a highland field',
    problemTitle: 'Farmers need clear next steps, not technical jargon',
    problemBody:
      'Raw labels or generic internet advice rarely match local elevation, rainfall, soil acidity or plucking schedules. chaiQ is designing practical recommendation checklists covering cultural practices, hygiene, canopy management and timely escalation.',
    howItWorks: [
      {
        step: '01',
        title: 'Plain-language guidance',
        detail:
          'Recommendations focus on readable, actionable field practices tailored for farmers and field scouts working offline.',
      },
      {
        step: '02',
        title: 'Cultural-first framing',
        detail:
          'Emphasis on sanitation, selective plucking, shade regulation, drainage and soil testing prior to discussing input interventions.',
      },
      {
        step: '03',
        title: 'Clear source labelling',
        detail:
          'Every suggestion distinguishes between AI-assisted field prompts and agronomist-reviewed reference material.',
      },
    ],
    limitationsNote:
      'Recommendation workflows are currently in development and co-design. chaiQ never guarantees yield increases, income outcomes or complete disease prevention.',
    relatedArticleIds: [
      'article-tea-farm-management-uganda',
      'article-ai-crop-diagnosis-african-tea',
    ],
    relatedSolutionIds: ['solution-tea-farmers', 'solution-agricultural-organizations'],
    ctaLabel: 'Co-Design Recommendations',
    ctaInterest: 'chaiQ Farm / Field Co-Design Discussion',
  },
  {
    pageId: 'feature-farmer-support',
    index: '04',
    title: 'Farmer Support',
    kicker: 'Feature · Extension & Records',
    status: 'In Development',
    isLive: false,
    summary:
      'Low-bandwidth digital support tools in development to help farmers, cooperative leads and extension officers coordinate follow-up visits while keeping grower data under explicit consent.',
    heroImage: '/assets/photos/kenyan_farmer_phone.webp',
    heroAlt: 'East African farmer reviewing digital crop support on a mobile phone',
    problemTitle: 'Fragmented field notes slow down extension follow-through',
    problemBody:
      'Paper logbooks and ad-hoc phone calls make it hard for cooperatives and tea factories to know which plots need follow-up first after heavy rain, pruning or pest pressure. Structured mobile checklists help small teams prioritise genuinely urgent visits.',
    howItWorks: [
      {
        step: '01',
        title: 'Consent-first grower records',
        detail:
          'Farmers decide what observations are shared with partner cooperatives, factories or extension programmes.',
      },
      {
        step: '02',
        title: 'Targeted visit queues',
        detail:
          'Planned chaiQ Field workflows allow officers to prioritise plots with repeated leaf stress notes rather than visiting blindly.',
      },
      {
        step: '03',
        title: 'Lightweight rural sync',
        detail:
          'Compact data payloads designed to save locally and synchronise whenever basic mobile coverage returns.',
      },
    ],
    limitationsNote:
      'Farmer support dashboards and extension queues (chaiQ Farm and chaiQ Field) are in active development and proposed for validation in our 60-day Uganda pilot.',
    relatedArticleIds: [
      'article-uganda-tea-value-chain',
      'article-tea-farm-management-uganda',
    ],
    relatedSolutionIds: ['solution-agricultural-cooperatives', 'solution-agricultural-organizations'],
    ctaLabel: 'Discuss Pilot Support',
    ctaInterest: 'Proposed 60-Day Tea Farmer Pilot (Uganda)',
  },
];

export const SOLUTION_LANDING_PAGES: SolutionLandingData[] = [
  {
    pageId: 'solution-tea-farmers',
    index: '01',
    title: 'Solutions for Tea Farmers',
    kicker: 'Solution · Smallholder Growers',
    audience: 'Ugandan Smallholder Tea Growers',
    summary:
      'Accessible mobile leaf screening and plain-language field observations designed for everyday Android phones—helping tea farmers notice stress earlier and make more informed decisions.',
    heroImage: '/assets/photos/farmer_picking.webp',
    heroAlt: 'Ugandan smallholder tea farmer inspecting leaves in the garden',
    challenges: [
      'Identifying leaf spots, discoloration and pest cues early between infrequent extension visits.',
      'Working in highland areas with intermittent mobile signal and expensive data bundles.',
      'Protecting privacy and control over plot-level observations.',
    ],
    workflows: [
      {
        title: 'Fast leaf checks with chaiQ Scan (Live Beta)',
        detail: 'Capture fresh shoots on a standard Android smartphone to review visual cues right in the garden.',
      },
      {
        title: 'Seasonal plot history with chaiQ Farm (In Development)',
        detail: 'Future grower logbook for tracking pruning cycles, plucking rounds and field notes.',
      },
    ],
    pilotRole:
      'Smallholder participants in our proposed 60-day Uganda pilot help test real-world usability, field lighting and clarity of guidance under explicit informed consent.',
    relatedFeatureIds: ['feature-tea-disease-detection', 'feature-ai-crop-diagnosis'],
    relatedArticleIds: ['article-tea-leaf-diseases-uganda', 'article-tea-farm-management-uganda'],
    ctaInterest: 'chaiQ Scan Live Beta Demonstration',
  },
  {
    pageId: 'solution-agricultural-cooperatives',
    index: '02',
    title: 'Solutions for Agricultural Cooperatives',
    kicker: 'Solution · Grower Groups',
    audience: 'Tea & Smallholder Cooperatives',
    summary:
      'Give cooperative field leaders structured, consistent crop monitoring tools to support member gardens without costly field hardware.',
    heroImage: '/assets/photos/kenyan_farmer_phone.webp',
    heroAlt: 'Cooperative member checking crop guidance on a mobile phone',
    challenges: [
      'Coordinating agronomic advice consistently across hundreds of member plots.',
      'Spotting emerging leaf stress patterns across sub-catchments before plucking quality declines.',
      'Maintaining transparent, consent-logged records trusted by member farmers.',
    ],
    workflows: [
      {
        title: 'Standardised scout observations',
        detail: 'Equip cooperative lead farmers and scouts with one repeatable mobile inspection flow.',
      },
      {
        title: 'Aggregated member health visibility (In Development)',
        detail: 'Review anonymised catchment patterns to schedule group trainings and follow-up visits.',
      },
    ],
    pilotRole:
      'Cooperatives co-design member sensitisation, consent collection and weekly reporting workflows tailored to real collection schedules.',
    relatedFeatureIds: ['feature-farmer-support', 'feature-tea-disease-detection'],
    relatedArticleIds: ['article-uganda-tea-value-chain', 'article-tea-farm-management-uganda'],
    ctaInterest: 'Proposed 60-Day Tea Farmer Pilot (Uganda)',
  },
  {
    pageId: 'solution-tea-factories',
    index: '03',
    title: 'Solutions for Tea Factories',
    kicker: 'Solution · Processors & Estates',
    audience: 'Tea Factories & Outgrower Teams',
    summary:
      'Connect outgrower leaf monitoring with field extension priorities so tea factories gain earlier catchment visibility into green-leaf health and plucking quality.',
    heroImage: '/assets/photos/harvest_rwanda.webp',
    heroAlt: 'Tea harvester gathering green leaf for factory supply in East African highlands',
    challenges: [
      'Limited visibility into field-level stress across dispersed outgrower gardens prior to collection.',
      'Stretching small factory extension teams across large catchment areas.',
      'Aligning consistent selective plucking standards (two leaves and a bud) at scale.',
    ],
    workflows: [
      {
        title: 'Outgrower field scanning (Live Beta)',
        detail: 'Scouts document visual shoot health and stress clusters directly at farm and collection points.',
      },
      {
        title: 'Catchment follow-up intelligence (Proposed)',
        detail: 'Anonymised, consent-governed heatmaps and seasonal trend summaries to focus factory agronomy support.',
      },
    ],
    pilotRole:
      'Tea factories serve as primary catchment hosts for the proposed 60-day Uganda field pilot evaluating scout workflows and extension coordination.',
    relatedFeatureIds: ['feature-tea-disease-detection', 'feature-agricultural-recommendations'],
    relatedArticleIds: ['article-uganda-tea-value-chain', 'article-tea-leaf-diseases-uganda'],
    ctaInterest: 'chaiQ Intelligence Institutional Briefing',
  },
  {
    pageId: 'solution-agricultural-organizations',
    index: '04',
    title: 'Solutions for Agricultural Organizations',
    kicker: 'Solution · NGOs, Agencies & Research',
    audience: 'NGOs, Government Agencies & Universities',
    summary:
      'Support field validation, transparent extension outreach and privacy-preserving crop monitoring aligned with Ugandan data protection principles.',
    heroImage: '/assets/photos/hero_highlands.webp',
    heroAlt: 'East African highland tea catchment landscape at dawn',
    challenges: [
      'Validating AI-assisted agricultural tools honestly against real cultivar conditions in Uganda.',
      'Tracking extension visits and farmer support reach reliably in low-bandwidth zones.',
      'Balancing regional crop insight needs with strict protection of smallholder personal data.',
    ],
    workflows: [
      {
        title: 'Independent field validation',
        detail: 'Partner with research teams to evaluate model strengths, edge cases and cultivar differences.',
      },
      {
        title: 'Purpose-limited, aggregated datasets (Proposed)',
        detail: 'Separate individual farm identity from district-level crop stress trends.',
      },
    ],
    pilotRole:
      'NGOs, ministries and universities contribute agronomic review, independent accuracy testing and statutory alignment during pilot phases.',
    relatedFeatureIds: ['feature-farmer-support', 'feature-ai-crop-diagnosis'],
    relatedArticleIds: ['article-ai-crop-diagnosis-african-tea', 'article-uganda-tea-value-chain'],
    ctaInterest: 'Research & Validation Collaboration',
  },
];

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    pageId: 'article-tea-leaf-diseases-uganda',
    slug: 'common-tea-leaf-diseases-uganda',
    topic: 'Tea Diseases',
    region: 'Uganda · East Africa',
    title: 'Common Tea Leaf Diseases in Uganda: Early Field Identification',
    shortTitle: 'Tea Leaf Diseases in Uganda',
    summary:
      'A field-oriented guide to recognising common foliar symptoms—blister blight, grey blight, brown blight and red rust—in Ugandan tea gardens, with practical cultural prevention steps.',
    readTime: '6 min read',
    publishedDate: '2026-12-28',
    reviewedDate: '2026-12-28',
    author: 'ChaiQ AgriTech Ltd Agronomy & Research Desk',
    heroImage: '/assets/photos/bud_kenya.webp',
    heroAlt: 'Close-up of fresh green tea shoots and leaves used to inspect plant health',
    keyTakeaways: [
      'Check young two-leaves-and-a-bud shoots and older maintenance leaves separately, especially after heavy rain and morning mist.',
      'Fungal leaf blights often appear with overlapping brown or greyish spots; lab or extension confirmation helps avoid misidentification.',
      'Cultural practices—timely plucking, drainage, balanced shade and sanitation—form the first line of defence.',
      'Never apply unregistered chemicals or guessed dosages; consult qualified agricultural extension officers and official label instructions.',
    ],
    sections: [
      {
        heading: 'Why early leaf inspection matters in Uganda',
        paragraphs: [
          'Tea grown across Western and Central Uganda thrives in cool highland rainfall, mist and acidic soils. Those same humid microclimates allow fungal and algal foliar issues to establish quietly—especially when gardens are heavily shaded, waterlogged or plucked late.',
          'Regular visual checks during normal plucking rounds help growers and scouts notice clusters of discoloured, spotted or curled leaves before widespread defoliation weakens bush vigour.',
        ],
      },
      {
        heading: 'Visual symptoms commonly monitored on tea leaves',
        paragraphs: [
          'Multiple conditions can cause spots or discoloration on Camellia sinensis. Scouts should record the leaf age, weather history and spread pattern alongside photos:',
        ],
        bullets: [
          'Blister-like spots on young shoots: Pale, translucent spots that may swell beneath the leaf surface and later turn brown or necrotic under cool, wet overcast weather.',
          'Grey blight patterns: Irregular greyish-brown lesions with concentric rings and tiny dark fruiting specks, commonly starting on older or injured foliage.',
          'Brown blight patches: Dark brown to reddish-brown blotches along leaf margins or tips, frequently appearing on sun-scorched, nutrient-stressed or mechanically damaged leaves.',
          'Red rust (algal leaf spot): Raised orange-rust powdery patches on mature leaves or stems, often linked to poor drainage, high humidity, heavy shade or low plant vigour.',
        ],
      },
      {
        heading: 'Cultural management and prevention first',
        paragraphs: [
          'Before considering any external input, recognised East African tea agronomy guidance prioritises cultural prevention that strengthens the bush and reduces prolonged leaf wetness:',
        ],
        bullets: [
          'Maintain consistent selective plucking rounds so tender shoots do not become overgrown or excessively dense.',
          'Regulate shade tree canopies to balance sunlight penetration and airflow through the tea rows.',
          'Keep field drains clear to prevent waterlogging around tea roots during intense rainy seasons.',
          'Improve overall plant vigour through soil pH monitoring and balanced nutrition based on verified soil tests.',
          'Avoid plucking or moving wet diseased foliage unnecessarily between heavily affected and healthy blocks.',
        ],
      },
      {
        heading: 'Important note on crop protection inputs',
        paragraphs: [
          'Visual photo screening—whether by eye or through AI-assisted tools like chaiQ Scan—cannot replace laboratory confirmation or qualified agronomic advice. Nutrient deficiencies, hail bruising, mite injury and sun scorch often mimic fungal leaf spots.',
          'If a disease appears to be spreading across a catchment, contact your tea factory extension officer, district agricultural production office or recognised research institutions such as NARO Uganda. Any pesticide use must rely strictly on locally registered products, verified agronomic guidance and the manufacturer’s approved label instructions.',
        ],
      },
    ],
    references: [
      {
        label: 'National Agricultural Research Organisation (NARO) Uganda',
        context: 'Ugandan crop research and extension verification reference',
      },
      {
        label: 'Ministry of Agriculture, Animal Industry and Fisheries (MAAIF) Uganda',
        context: 'Agricultural advisory and agro-chemical registration framework',
      },
      {
        label: 'Food and Agriculture Organization (FAO)',
        context: 'Integrated pest management and smallholder tea health principles',
      },
    ],
    relatedFeatureId: 'feature-tea-disease-detection',
    relatedSolutionId: 'solution-tea-farmers',
  },
  {
    pageId: 'article-tea-farm-management-uganda',
    slug: 'tea-farm-management-uganda-guide',
    topic: 'Tea Farm Management',
    region: 'Uganda · East Africa',
    title: 'Tea Farm Management in Uganda: Soil pH, Nutrition, Pruning & Plucking',
    shortTitle: 'Tea Farm Management Guide',
    summary:
      'Foundational tea plantation management practices for Ugandan smallholders—covering acidic soil conditions, organic matter, pruning tables, moisture retention and selective plucking.',
    readTime: '7 min read',
    publishedDate: '2026-12-28',
    reviewedDate: '2026-12-28',
    author: 'ChaiQ AgriTech Ltd Agronomy & Research Desk',
    heroImage: '/assets/photos/uganda_tea.webp',
    heroAlt: 'Terraced green tea estates stretching across hills in Western Uganda',
    keyTakeaways: [
      'Tea requires well-drained, acidic soils (typically pH 4.5 to 5.5); test soil before applying lime or heavy fertilisers.',
      'Selective plucking of two leaves and a bud protects both bush recovery and green-leaf quality at the factory.',
      'Timely pruning resets the plucking table and improves sunlight distribution across mature tea bushes.',
      'Mulching, contour planting and drainage ditches conserve water and reduce erosion on highland slopes.',
    ],
    sections: [
      {
        heading: 'Soil management and acidity balance',
        paragraphs: [
          'Unlike many annual food crops, tea is adapted specifically to deep, well-drained acidic soils. When soil pH drifts above the optimal band, tea bushes struggle to absorb key nutrients efficiently even when fertiliser is applied.',
          'Rather than applying inputs by habit, farmers and cooperatives benefit from periodic soil testing through recognised agricultural laboratories so nutrition decisions reflect actual plot deficiencies.',
        ],
      },
      {
        heading: 'Balanced nutrition and organic matter',
        paragraphs: [
          'Continuous plucking removes vegetative biomass from the field every season. Maintaining organic matter—such as leaving healthy pruning litter inside the inter-rows—supports soil structure, microbial life and moisture retention during dry spells.',
          'When mineral fertilisers are recommended, base timing and rates on soil tests, rainfall patterns and guidance from qualified extension teams rather than generic estimates.',
        ],
      },
      {
        heading: 'Pruning cycles and canopy maintenance',
        paragraphs: [
          'As tea bushes mature over several years, plucking tables rise and become awkward to harvest evenly. Scheduled pruning during suitable moisture conditions brings the bush back to an accessible height, clears dead wood and stimulates fresh productive shoots.',
          'Avoid pruning during severe drought stress, and give bushes adequate recovery time before bringing them back into regular tipping and plucking rounds.',
        ],
      },
      {
        heading: 'Water conservation and selective plucking',
        paragraphs: [
          'On hilly East African tea slopes, contour drains, vegetated bunds and ground cover reduce runoff and keep topsoil in place. During harvest, focusing consistently on fine green leaf—two leaves and a bud—maintains healthy shoot regeneration and supports better factory intake assessments.',
        ],
      },
    ],
    references: [
      {
        label: 'Tea Research Institute / KALRO (East Africa)',
        context: 'Regional highland tea agronomy and soil management reference',
      },
      {
        label: 'NARO Uganda',
        context: 'Local soil testing and perennial crop management guidance',
      },
      {
        label: 'FAO Tea Production Manuals',
        context: 'Smallholder plucking standards, pruning and soil conservation practices',
      },
    ],
    relatedFeatureId: 'feature-agricultural-recommendations',
    relatedSolutionId: 'solution-tea-farmers',
  },
  {
    pageId: 'article-ai-crop-diagnosis-african-tea',
    slug: 'ai-assisted-crop-diagnosis-african-tea',
    topic: 'Agricultural Intelligence',
    region: 'Uganda · Kenya · Tanzania',
    title: 'AI-Assisted Crop Diagnosis for African Tea: Practical Value & Limits',
    shortTitle: 'AI-Assisted Crop Diagnosis',
    summary:
      'An honest look at how mobile computer vision assists tea leaf inspection in low-bandwidth rural areas—and why human agronomists, data privacy and uncertainty disclosures remain vital.',
    readTime: '5 min read',
    publishedDate: '2026-12-28',
    reviewedDate: '2026-12-28',
    author: 'ChaiQ AgriTech Ltd Agronomy & Research Desk',
    heroImage: '/assets/aistudio/image_abf74f74.webp',
    heroAlt: 'Tea farmer holding a fresh shoot while scanning with the chaiQ mobile app',
    keyTakeaways: [
      'AI image models work best as rapid early-warning screening tools alongside human extension officers.',
      'Rural African deployments must account for overcast highland light, entry-level Android cameras and weak mobile signal.',
      'Clear uncertainty messaging protects farmers from acting on low-confidence predictions.',
      'Informed grower consent is essential before any farm image or location signal is shared with institutions.',
    ],
    sections: [
      {
        heading: 'Where mobile AI genuinely helps tea catchments',
        paragraphs: [
          'Agricultural extension teams in Uganda, Kenya and Tanzania rarely have the staffing needed to visit every smallholder garden weekly. Smartphone-assisted screening helps farmers and scouts document suspicious leaves quickly, organise field photos consistently and flag recurring patterns across neighbouring plots.',
        ],
      },
      {
        heading: 'Engineering for rural reality, not lab conditions',
        paragraphs: [
          'A model that only works under bright studio lighting or constant 4G coverage fails in rural East Africa. Practical tools must tolerate diffused morning mist, dew on leaves, modest smartphone sensors and offline capture flows that sync lightweight payloads later.',
        ],
      },
      {
        heading: 'Communicating uncertainty responsibly',
        paragraphs: [
          'No agricultural AI system is 100% accurate. Nutrient stress, soil compaction, drought and fungal lesions can look similar in a single leaf photograph. Responsible tools clearly state confidence limits, avoid guaranteeing yields or preventing losses, and guide uncertain cases to qualified extension personnel.',
        ],
      },
      {
        heading: 'Consent-first agricultural intelligence',
        paragraphs: [
          'Digital crop monitoring builds trust only when farmers understand how their observations are used. At ChaiQ AgriTech Ltd, grower consent and privacy separation—keeping personal farm identity distinct from anonymised institutional summaries—are core design principles aligned with Uganda’s data protection framework.',
        ],
      },
    ],
    references: [
      {
        label: 'FAO Digital Agriculture Guidelines',
        context: 'Responsible digital advisory and farmer-centric AI design principles',
      },
      {
        label: 'Uganda Data Protection and Privacy Principles',
        context: 'Purpose-limited collection and informed consent considerations',
      },
    ],
    relatedFeatureId: 'feature-ai-crop-diagnosis',
    relatedSolutionId: 'solution-agricultural-organizations',
  },
  {
    pageId: 'article-uganda-tea-value-chain',
    slug: 'uganda-tea-value-chain-economics',
    topic: 'Tea Agribusiness',
    region: 'Uganda · East Africa',
    title: 'Understanding Uganda’s Tea Supply Chain: Leaf Quality & Digital Records',
    shortTitle: 'Uganda Tea Supply Chain',
    summary:
      'How green leaf moves from smallholder gardens to Ugandan tea factories, why consistent plucking quality matters to processing economics, and how structured field records support coordination.',
    readTime: '6 min read',
    publishedDate: '2026-12-28',
    reviewedDate: '2026-12-28',
    author: 'ChaiQ AgriTech Ltd Agronomy & Research Desk',
    heroImage: '/assets/photos/harvest_rwanda.webp',
    heroAlt: 'Harvester plucking fresh green tea shoots across highland catchment rows',
    keyTakeaways: [
      'Green leaf quality begins in the garden—coarse, damaged or diseased shoots directly affect factory processing outcomes.',
      'Smallholder outgrowers supply a large share of weekly factory intake across Uganda’s tea corridors.',
      'Digital field and visit logs reduce blind spots between plucking cycles, extension outreach and factory intake.',
      'Practical technology must fit existing cooperative and factory workflows without expensive hardware barriers.',
    ],
    sections: [
      {
        heading: 'From highland plot to factory trough',
        paragraphs: [
          'Unlike annual grain crops harvested once or twice a year, tea flows continuously from smallholder gardens and estates to local factories via collection centres. Because fresh green leaf begins deteriorating within hours of plucking, timely transport, careful handling and consistent shoot standards are central to supply-chain performance.',
        ],
      },
      {
        heading: 'Why green-leaf quality shapes farm and factory economics',
        paragraphs: [
          'Factories depend on tender, healthy shoots to process competitive made tea grades. When leaf disease, drought stress or coarse plucking increases, both processing efficiency and rejection pressure rise across the catchment—affecting farmers, cooperatives and buyers alike.',
        ],
      },
      {
        heading: 'The coordination gap digital records help close',
        paragraphs: [
          'Many outgrower networks still rely on fragmented paper tallies and reactive field visits. Structured digital records—built on everyday Android phones—can help cooperatives and factories track recurring stress areas earlier, target extension training more fairly and document verifiable field support visits over time.',
        ],
      },
      {
        heading: 'Starting focused in Uganda before regional expansion',
        paragraphs: [
          'By focusing first on tea farming workflows in Uganda, ChaiQ AgriTech Ltd aims to validate practical, consent-first tools directly with local catchments before adapting the operating system for neighbouring tea belts in Kenya, Tanzania and broader African agricultural markets.',
        ],
      },
    ],
    references: [
      {
        label: 'MAAIF Uganda Sector Context',
        context: 'Perennial cash crop value-chain and smallholder extension alignment',
      },
      {
        label: 'FAO Tea Value Chain Studies',
        context: 'East African smallholder tea economics and green-leaf quality standards',
      },
    ],
    relatedFeatureId: 'feature-farmer-support',
    relatedSolutionId: 'solution-tea-factories',
  },
];

export const KNOWLEDGE_TOPICS = [
  'All',
  'Tea Diseases',
  'Tea Farm Management',
  'Agricultural Intelligence',
  'Tea Agribusiness',
] as const;

export const AUTHORITY_OPPORTUNITIES = [
  {
    category: 'Ugandan Research & Public Bodies',
    examples: 'NARO Uganda, MAAIF extension networks, university agriculture faculties',
    approach: 'Share pilot accuracy reviews, cultivar validation findings and open agronomy briefs.',
  },
  {
    category: 'Tea Sector & Cooperative Ecosystems',
    examples: 'Tea factories, district cooperative unions, smallholder outgrower associations',
    approach: 'Co-author practical field guides and publish transparent pilot learnings (with consent).',
  },
  {
    category: 'African AgriTech & Innovation Hubs',
    examples: 'Kampala tech hubs, East African agri-innovation accelerators and sector conferences',
    approach: 'Contribute authentic product notes, field engineering talks and verified company profiles.',
  },
  {
    category: 'Development & Agricultural Media',
    examples: 'Reputable African agriculture publications, FAO knowledge exchanges and DFI portals',
    approach: 'Provide expert-reviewed commentary on offline-ready AI and smallholder data privacy.',
  },
];
