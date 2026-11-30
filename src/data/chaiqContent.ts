export interface DiagnosticModule {
  id: 'scan' | 'harvest' | 'ledger';
  index: string;
  title: string;
  summary: string;
  locationLabel: string;
  readoutTitle: string;
  recommendation: string;
  metrics: { label: string; value: string }[];
}

export interface EducationTrack {
  id: 'soil' | 'plucking' | 'finance';
  title: string;
  duration: string;
  languages: string;
  description: string;
  takeaways: string[];
}

export interface TeaLot {
  id: string;
  name: string;
  origin: string;
  altitude: string;
  harvestWindow: string;
  farmerShare: string;
  notes: string;
  steepTemp: string;
  steepTime: string;
  colorSwatch: string;
}

export interface FarmerStory {
  id: string;
  name: string;
  role: string;
  region: string;
  quote: string;
  outcomeLabel: string;
  outcomeValue: string;
}

export const HERO_METRICS = [
  { value: '2,400+', label: 'Partner growers' },
  { value: '+38%', label: 'Grade-A leaf yield' },
  { value: '4 Regions', label: 'East African highlands' },
  { value: '84%', label: 'Direct co-op return' },
];

export const DIAGNOSTIC_MODULES: DiagnosticModule[] = [
  {
    id: 'scan',
    index: '01',
    title: 'Leaf Scan',
    summary: 'Spot blight, mites, and nutrient stress offline with any smartphone camera.',
    locationLabel: 'Kabarole · 1,620 m',
    readoutTitle: 'Canopy Health Check',
    recommendation: 'Healthy flush emergence. Mulch border rows to retain morning moisture.',
    metrics: [
      { label: 'Vitality', value: '94 / 100' },
      { label: 'Blight Risk', value: '6%' },
      { label: 'Pluck Window', value: '36 hrs' },
    ],
  },
  {
    id: 'harvest',
    index: '02',
    title: 'Harvest Window',
    summary: 'Ridge-level dew and rainfall forecasts pinpoint optimal morning plucking hours.',
    locationLabel: 'Kericho · 2,040 m',
    readoutTitle: 'Morning Pluck Timing',
    recommendation: 'Optimal pick 06:30–10:30 EAT after mist clears for peak aroma.',
    metrics: [
      { label: 'Moisture', value: '18.4%' },
      { label: 'Shade Cover', value: '32%' },
      { label: 'Target Grade', value: 'GFOP' },
    ],
  },
  {
    id: 'ledger',
    index: '03',
    title: 'Co-op Ledger',
    summary: 'Digital weigh-in slips and direct lot payouts replace middleman guesswork.',
    locationLabel: 'Musanze · Lot #09',
    readoutTitle: 'Direct Lot Settlement',
    recommendation: 'Lot #09 cleared for export. Mobile payout settled within 48 hours.',
    metrics: [
      { label: 'Batch Weight', value: '1,480 kg' },
      { label: 'Price Uplift', value: '+29%' },
      { label: 'Traceability', value: '100%' },
    ],
  },
];

export const EDUCATION_TRACKS: EducationTrack[] = [
  {
    id: 'soil',
    title: 'Soil & Shade',
    duration: '6 Lessons',
    languages: 'English · Luganda · Swahili',
    description: 'Native canopy intercropping and organic pruning mulch for volcanic soils.',
    takeaways: [
      'Dry-season moisture retention',
      'Zero-cost pruning compost',
      'Hillside watershed buffers',
    ],
  },
  {
    id: 'plucking',
    title: 'Plucking Standards',
    duration: '4 Guides',
    languages: 'English · Runyoro · Kinyarwanda',
    description: 'Visual training for two-leaves-and-a-bud selectivity and aeration.',
    takeaways: [
      'Shoot readiness by altitude',
      'Aeration to prevent leaf scorch',
      '7-day plucking cadence',
    ],
  },
  {
    id: 'finance',
    title: 'Co-op Finance',
    duration: '5 Workshops',
    languages: 'English · Swahili',
    description: 'Simple digital records and direct specialty contracting for cooperatives.',
    takeaways: [
      'Clear auction grade pricing',
      'Pooling specialty micro-lots',
      'Fast mobile payouts',
    ],
  },
];

export const TEA_LOTS: TeaLot[] = [
  {
    id: 'rwenzori-black',
    name: 'Rwenzori Black',
    origin: 'Kabarole, Uganda',
    altitude: '1,650 m',
    harvestWindow: 'First Flush · Mar–May',
    farmerShare: '84% to co-op',
    notes: 'Malt · Dark Honey · Bergamot',
    steepTemp: '95 °C',
    steepTime: '3.5 min',
    colorSwatch: '#7C2D12',
  },
  {
    id: 'nandi-purple',
    name: 'Highland Purple',
    origin: 'Nandi Hills, Kenya',
    altitude: '2,100 m',
    harvestWindow: 'Cool Season · Jun–Aug',
    farmerShare: '86% to co-op',
    notes: 'Wild Hibiscus · Stone Fruit',
    steepTemp: '85 °C',
    steepTime: '3 min',
    colorSwatch: '#6B21A8',
  },
  {
    id: 'virunga-green',
    name: 'Virunga Green',
    origin: 'Musanze, Rwanda',
    altitude: '1,920 m',
    harvestWindow: 'Morning Pick · Year-Round',
    farmerShare: '85% to co-op',
    notes: 'Sweet Pea · Lemongrass',
    steepTemp: '78 °C',
    steepTime: '2 min',
    colorSwatch: '#15803D',
  },
  {
    id: 'kampala-chai',
    name: 'Heritage Chai',
    origin: 'Fort Portal & Mbale',
    altitude: '1,580 m',
    harvestWindow: 'Dry Flush · Dec–Feb',
    farmerShare: '84% to co-op',
    notes: 'Cardamom · Ginger · Clove',
    steepTemp: '98 °C',
    steepTime: '4 min',
    colorSwatch: '#B45309',
  },
];

export const FARMER_STORIES: FarmerStory[] = [
  {
    id: 'grace',
    name: 'Grace Komuhangi',
    role: 'Chairwoman, Kabarole Co-op',
    region: 'Western Uganda · 1,640 m',
    quote:
      'Now our growers scan shoots early in Luganda, prune on time, and sell unified Grade-A lots directly.',
    outcomeLabel: 'Grade-A Consistency',
    outcomeValue: '58% → 86%',
  },
  {
    id: 'joseph',
    name: 'Joseph Kiprono',
    role: 'Agronomist, Rift Outgrowers',
    region: 'Kericho, Kenya · 2,050 m',
    quote:
      'Offline diagnostics and exact moisture windows turned tea farming from guesswork into steady family income.',
    outcomeLabel: 'Seasonal Income',
    outcomeValue: '+34% uplift',
  },
  {
    id: 'aline',
    name: 'Aline Mukamana',
    role: 'Quality Lead, Virunga Growers',
    region: 'Musanze, Rwanda · 1,920 m',
    quote:
      'Buyers want plot-level traceability. chaiQ gives our cooperative clean batch records right from the field.',
    outcomeLabel: 'Traceable Lots',
    outcomeValue: '100% direct',
  },
];
