export const SITE_URL = 'https://chaiqafrica.site';
export const APP_URL = 'https://app.chaiqafrica.site/';
export const COMPANY_NAME = 'ChaiQ AgriTech Ltd';
export const BRAND_NAME = 'ChaiQ Africa';
export const BRAND_ALTERNATE_NAME = 'chaiQ';
export const BRAND_TAGLINE = "Africa's Agricultural Operating System.";
export const OG_IMAGE_URL = `${SITE_URL}/assets/aistudio/chaiq-og.jpg`;
export const LOGO_URL = `${SITE_URL}/favicon-512x512.png`;
export const LAST_MODIFIED_DATE = '2027-01-02';

export type SeoPageId =
  | 'home'
  | 'about'
  | 'products'
  | 'partnerships'
  | 'contact'
  | 'sitemap'
  | 'marketplace'
  | 'alerts'
  | 'features'
  | 'feature-ai-crop-diagnosis'
  | 'feature-tea-disease-detection'
  | 'feature-agricultural-recommendations'
  | 'feature-farmer-support'
  | 'solutions'
  | 'solution-tea-farmers'
  | 'solution-agricultural-cooperatives'
  | 'solution-tea-factories'
  | 'solution-agricultural-organizations'
  | 'resources'
  | 'blog'
  | 'article-tea-leaf-diseases-uganda'
  | 'article-tea-farm-management-uganda'
  | 'article-ai-crop-diagnosis-african-tea'
  | 'article-uganda-tea-value-chain'
  | 'privacy'
  | 'terms'
  | 'disclaimer';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  breadcrumbs: BreadcrumbItem[];
  publishedDate?: string;
  modifiedDate?: string;
  noindex?: boolean;
  priority: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  inSitemap?: boolean;
  label: string;
  group: 'Core' | 'Features' | 'Solutions' | 'Resources' | 'Trust & Legal';
}

export const ROUTE_SEO: Record<SeoPageId, RouteSeoMeta> = {
  home: {
    path: '/',
    title: 'ChaiQ Africa — Smart Agriculture for Africa',
    description:
      'ChaiQ is an African agricultural technology platform helping tea farmers access crop diagnosis, agricultural insights, farming support and market opportunities.',
    ogType: 'website',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    priority: '1.0',
    changefreq: 'weekly',
    inSitemap: true,
    label: 'Home — ChaiQ Africa',
    group: 'Core',
  },
  about: {
    path: '/about',
    title: 'About Us — Our Mission | ChaiQ Africa',
    description:
      'Learn about ChaiQ AgriTech Ltd, the agricultural technology company building ChaiQ Africa—starting with tea farming technology in Uganda and expanding across Africa.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
    priority: '0.9',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'About Us — Our Mission',
    group: 'Core',
  },
  products: {
    path: '/products',
    title: 'Platform Modules — Scan, Farm, Field & Intelligence | ChaiQ Africa',
    description:
      'Explore the ChaiQ Africa digital agriculture platform: chaiQ Scan (live beta on app.chaiqafrica.site), plus chaiQ Farm, Field and Intelligence in development.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
    ],
    priority: '0.9',
    changefreq: 'weekly',
    inSitemap: true,
    label: 'Products & Modules',
    group: 'Core',
  },
  marketplace: {
    path: '/marketplace',
    title: 'Marketplace — Agricultural Products | ChaiQ Africa',
    description:
      'Planned agricultural marketplace for Uganda tea farmers, sourcing quality tools, approved inputs and buyer connections through ChaiQ AgriTech Ltd.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Marketplace', path: '/marketplace' },
    ],
    priority: '0.9',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Marketplace — Agricultural Products',
    group: 'Core',
  },
  alerts: {
    path: '/alerts',
    title: 'Farmer Alerts — Agricultural Updates | ChaiQ Africa',
    description:
      'Seasonal tea farming advisories, wet-season leaf health vigilance reminders and agricultural updates for Ugandan growers and extension teams from ChaiQ Africa.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Farmer Alerts', path: '/alerts' },
    ],
    priority: '0.9',
    changefreq: 'weekly',
    inSitemap: true,
    label: 'Farmer Alerts — Agricultural Updates',
    group: 'Core',
  },
  partnerships: {
    path: '/partnerships',
    title: 'Partnerships & 60-Day Uganda Tea Pilot | ChaiQ Africa',
    description:
      'Partner with ChaiQ AgriTech Ltd on a proposed 60-day Uganda tea farmer pilot with tea factories, cooperatives, NGOs, government agencies and research teams.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Partnerships', path: '/partnerships' },
    ],
    priority: '0.9',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Partnerships & 60-Day Pilot',
    group: 'Core',
  },
  contact: {
    path: '/contact',
    title: 'Contact — Contact ChaiQ | ChaiQ AgriTech Ltd',
    description:
      'Contact ChaiQ AgriTech Ltd to request a ChaiQ Africa demo on app.chaiqafrica.site, discuss marketplace partnerships or scope a Uganda tea farming pilot.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
    priority: '0.9',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Contact — Contact ChaiQ',
    group: 'Core',
  },
  sitemap: {
    path: '/sitemap',
    title: 'Sitemap | ChaiQ Africa Official Page Directory',
    description:
      'Browse every public page across chaiqafrica.site including crop diagnosis, tea farmer solutions, marketplace, farmer alerts, resources and trust policies.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Sitemap', path: '/sitemap' },
    ],
    priority: '0.5',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Sitemap',
    group: 'Core',
  },
  features: {
    path: '/features',
    title: 'Platform Features — Digital Agriculture Solutions | ChaiQ Africa',
    description:
      'Review genuine ChaiQ Africa capabilities: offline-ready AI crop diagnosis, tea leaf disease detection, practical farming recommendations and farmer support.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Features', path: '/features' },
    ],
    priority: '0.9',
    changefreq: 'weekly',
    inSitemap: true,
    label: 'All Features',
    group: 'Features',
  },
  'feature-ai-crop-diagnosis': {
    path: '/features/ai-crop-diagnosis',
    title: 'AI Crop Diagnosis for African Farmers | ChaiQ Africa',
    description:
      'How ChaiQ Africa supports AI-assisted crop diagnosis on entry-level Android phones, starting with Ugandan tea leaf imaging in low-bandwidth highland fields.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Features', path: '/features' },
      { name: 'AI Crop Diagnosis', path: '/features/ai-crop-diagnosis' },
    ],
    priority: '0.9',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'AI Crop Diagnosis',
    group: 'Features',
  },
  'feature-tea-disease-detection': {
    path: '/features/tea-disease-detection',
    title: 'Crop Diagnosis — Tea Plant Health | ChaiQ Africa',
    description:
      'Tea leaf disease diagnosis built for Uganda’s highland gardens. Capture shoots offline via app.chaiqafrica.site (live beta) to flag blight and pest stress cues.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Features', path: '/features' },
      { name: 'Crop Diagnosis', path: '/features/tea-disease-detection' },
    ],
    priority: '0.9',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Crop Diagnosis — Tea Plant Health',
    group: 'Features',
  },
  'feature-agricultural-recommendations': {
    path: '/features/agricultural-recommendations',
    title: 'Agricultural Recommendations & Advisory Workflows | ChaiQ Africa',
    description:
      'Plain-language crop care suggestions designed alongside local agronomist oversight—distinguishing AI-assisted observations from verified extension advice.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Features', path: '/features' },
      { name: 'Agricultural Recommendations', path: '/features/agricultural-recommendations' },
    ],
    priority: '0.8',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Agricultural Recommendations',
    group: 'Features',
  },
  'feature-farmer-support': {
    path: '/features/farmer-support',
    title: 'Tea Farmer Support & Low-Bandwidth Extension Tools | ChaiQ Africa',
    description:
      'Simple mobile workflows connecting smallholder growers and field scouts with timely crop monitoring, consent-based records and agronomist follow-up support.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Features', path: '/features' },
      { name: 'Farmer Support', path: '/features/farmer-support' },
    ],
    priority: '0.8',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Farmer Support',
    group: 'Features',
  },
  solutions: {
    path: '/solutions',
    title: 'Digital Agriculture Solutions in Africa | ChaiQ Africa',
    description:
      'Smart farming solutions built for tea farmers, agricultural cooperatives, tea factories and development organisations across Uganda and East Africa.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Solutions', path: '/solutions' },
    ],
    priority: '0.9',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'All Solutions',
    group: 'Solutions',
  },
  'solution-tea-farmers': {
    path: '/solutions/tea-farmers',
    title: 'Tea Farmer Solutions — Smart Farming | ChaiQ Africa',
    description:
      'Smart farming for African tea farmers: smartphone leaf checks via app.chaiqafrica.site, plain-language observations and consent-first field records in Uganda.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Solutions', path: '/solutions' },
      { name: 'Tea Farmer Solutions', path: '/solutions/tea-farmers' },
    ],
    priority: '0.9',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Tea Farmer Solutions — Smart Farming',
    group: 'Solutions',
  },
  'solution-agricultural-cooperatives': {
    path: '/solutions/agricultural-cooperatives',
    title: 'Agricultural Cooperative Technology | ChaiQ Africa',
    description:
      'Equip agricultural cooperatives with consistent mobile leaf inspections, grower support queues and consent-governed seasonal reporting.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Solutions', path: '/solutions' },
      { name: 'Agricultural Cooperatives', path: '/solutions/agricultural-cooperatives' },
    ],
    priority: '0.8',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Agricultural Cooperatives',
    group: 'Solutions',
  },
  'solution-tea-factories': {
    path: '/solutions/tea-factories',
    title: 'Tea Factory Technology Solutions — Uganda | ChaiQ Africa',
    description:
      'Gain earlier catchment visibility into green-leaf stress and coordinate extension officer visits with ChaiQ Africa tea factory pilot workflows in Uganda.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Solutions', path: '/solutions' },
      { name: 'Tea Factories', path: '/solutions/tea-factories' },
    ],
    priority: '0.8',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Tea Factories',
    group: 'Solutions',
  },
  'solution-agricultural-organizations': {
    path: '/solutions/agricultural-organizations',
    title: 'Digital Agriculture for NGOs, Agencies & Research | ChaiQ Africa',
    description:
      'Support extension accountability, cultivar research validation and anonymised regional crop monitoring with privacy-preserving ChaiQ Africa field tools.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Solutions', path: '/solutions' },
      { name: 'Agricultural Organizations', path: '/solutions/agricultural-organizations' },
    ],
    priority: '0.8',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Agricultural Organizations',
    group: 'Solutions',
  },
  resources: {
    path: '/resources',
    title: 'Uganda Tea Farming & AgriTech Knowledge Hub | ChaiQ Africa',
    description:
      'Research-informed guides on Ugandan tea leaf diseases, soil and farm management, AI-assisted crop diagnosis and tea supply chain fundamentals.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Resources', path: '/resources' },
    ],
    priority: '0.9',
    changefreq: 'weekly',
    inSitemap: true,
    label: 'Knowledge Hub',
    group: 'Resources',
  },
  blog: {
    path: '/blog',
    title: 'Insights & Articles — African Tea & AgriTech | ChaiQ Africa',
    description:
      'Field guides and technical insights from ChaiQ AgriTech Ltd covering Ugandan tea agronomy, crop health monitoring and responsible agricultural AI.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ],
    priority: '0.7',
    changefreq: 'weekly',
    inSitemap: false, // Canonicalized to /resources to prevent duplicate thin index
    label: 'Blog Index',
    group: 'Resources',
  },
  'article-tea-leaf-diseases-uganda': {
    path: '/resources/common-tea-leaf-diseases-uganda',
    title: 'Common Tea Leaf Diseases in Uganda: Early Field Identification',
    description:
      'Practical guide to recognising symptoms of blister blight, grey blight, brown blight and red rust in Ugandan tea fields, plus cultural prevention practices.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Resources', path: '/resources' },
      { name: 'Tea Leaf Diseases in Uganda', path: '/resources/common-tea-leaf-diseases-uganda' },
    ],
    publishedDate: '2026-12-28',
    modifiedDate: '2027-01-02',
    priority: '0.8',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Tea Leaf Diseases in Uganda',
    group: 'Resources',
  },
  'article-tea-farm-management-uganda': {
    path: '/resources/tea-farm-management-uganda-guide',
    title: 'Tea Farm Management in Uganda: Soil pH, Pruning & Plucking',
    description:
      'Foundational agronomy guide for Ugandan tea gardens covering acidic soil management, balanced nutrition, pruning cycles, water conservation and plucking.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Resources', path: '/resources' },
      { name: 'Tea Farm Management Guide', path: '/resources/tea-farm-management-uganda-guide' },
    ],
    publishedDate: '2026-12-28',
    modifiedDate: '2027-01-02',
    priority: '0.8',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Tea Farm Management Guide',
    group: 'Resources',
  },
  'article-ai-crop-diagnosis-african-tea': {
    path: '/resources/ai-assisted-crop-diagnosis-african-tea',
    title: 'AI-Assisted Crop Diagnosis for African Tea: Benefits & Limits',
    description:
      'How mobile computer vision supports faster tea leaf screening in Uganda—and why local agronomist verification and clear uncertainty handling remain essential.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Resources', path: '/resources' },
      { name: 'AI-Assisted Crop Diagnosis', path: '/resources/ai-assisted-crop-diagnosis-african-tea' },
    ],
    publishedDate: '2026-12-28',
    modifiedDate: '2027-01-02',
    priority: '0.8',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'AI-Assisted Crop Diagnosis',
    group: 'Resources',
  },
  'article-uganda-tea-value-chain': {
    path: '/resources/uganda-tea-value-chain-economics',
    title: 'Uganda Tea Supply Chain & Leaf Quality Economics | ChaiQ Africa',
    description:
      'An overview of how smallholder green leaf flows from Ugandan highland gardens to factories, why leaf quality drives value and where digital records help.',
    ogType: 'article',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Resources', path: '/resources' },
      { name: 'Uganda Tea Supply Chain', path: '/resources/uganda-tea-value-chain-economics' },
    ],
    publishedDate: '2026-12-28',
    modifiedDate: '2027-01-02',
    priority: '0.8',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Uganda Tea Supply Chain',
    group: 'Resources',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy | ChaiQ AgriTech Ltd',
    description:
      'How ChaiQ AgriTech Ltd collects, protects and governs inquiry details and farmer-consented field records aligned with Uganda data protection principles.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy' },
    ],
    priority: '0.4',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Privacy Policy',
    group: 'Trust & Legal',
  },
  terms: {
    path: '/terms',
    title: 'Terms of Service | ChaiQ AgriTech Ltd',
    description:
      'Terms governing public website access, chaiQ Scan live beta evaluation on app.chaiqafrica.site and institutional pilot discussions with ChaiQ AgriTech Ltd.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms of Service', path: '/terms' },
    ],
    priority: '0.4',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Terms of Service',
    group: 'Trust & Legal',
  },
  disclaimer: {
    path: '/disclaimer',
    title: 'Agricultural & AI Disclaimer | ChaiQ AgriTech Ltd',
    description:
      'Important guidance on AI-assisted crop diagnosis limitations, chemical safety instructions and the role of qualified agricultural extension specialists.',
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Agricultural & AI Disclaimer', path: '/disclaimer' },
    ],
    priority: '0.5',
    changefreq: 'monthly',
    inSitemap: true,
    label: 'Agricultural & AI Disclaimer',
    group: 'Trust & Legal',
  },
};

export const PRIMARY_SITELINKS: { name: string; pageId: SeoPageId; description: string }[] = [
  {
    name: 'About Us — Our Mission',
    pageId: 'about',
    description: 'ChaiQ AgriTech Ltd’s mission building agricultural technology for Africa.',
  },
  {
    name: 'Tea Farmer Solutions — Smart Farming',
    pageId: 'solution-tea-farmers',
    description: 'Smart farming tools built for Ugandan smallholder tea growers.',
  },
  {
    name: 'Crop Diagnosis — Tea Plant Health',
    pageId: 'feature-tea-disease-detection',
    description: 'Offline-ready tea leaf disease diagnosis via app.chaiqafrica.site.',
  },
  {
    name: 'Marketplace — Agricultural Products',
    pageId: 'marketplace',
    description: 'Planned agricultural inputs, tools and market connections in Uganda.',
  },
  {
    name: 'Farmer Alerts — Agricultural Updates',
    pageId: 'alerts',
    description: 'Seasonal tea advisories and agricultural updates for growers.',
  },
  {
    name: 'Contact — Contact ChaiQ',
    pageId: 'contact',
    description: 'Request a demo, pilot scoping or institutional partnership.',
  },
];

export function resolveCanonicalPath(page: SeoPageId): string {
  // Canonicalize /blog to /resources so there is one strong primary index URL
  if (page === 'blog') return '/resources';
  return ROUTE_SEO[page].path;
}

export function resolvePageIdFromPathname(rawPathname: string, rawHash = ''): SeoPageId {
  const hash = rawHash.toLowerCase();
  if (hash) {
    const cleanHash = hash.replace(/^#/, '').replace(/\/+$/, '') || '/';
    const matchedHash = (Object.keys(ROUTE_SEO) as SeoPageId[]).find(
      (key) => ROUTE_SEO[key].path === cleanHash
    );
    if (matchedHash) return matchedHash;
    if (cleanHash === '/partners') return 'partnerships';
  }

  const pathname = rawPathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (pathname === '/partners') return 'partnerships';

  const matched = (Object.keys(ROUTE_SEO) as SeoPageId[]).find(
    (key) => ROUTE_SEO[key].path === pathname
  );
  return matched ?? 'home';
}

export function buildStructuredDataGraph(page: SeoPageId): Record<string, unknown> {
  const meta = ROUTE_SEO[page];
  const canonicalUrl = `${SITE_URL}${resolveCanonicalPath(page)}`;

  const organizationNode: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BRAND_NAME,
    legalName: COMPANY_NAME,
    alternateName: [BRAND_ALTERNATE_NAME, 'ChaiQ'],
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 512,
      height: 512,
    },
    image: OG_IMAGE_URL,
    description:
      'ChaiQ AgriTech Ltd is an African agricultural technology company operating ChaiQ Africa—helping tea farmers access crop diagnosis, agricultural insights, farming support and market opportunities.',
    areaServed: [
      { '@type': 'Country', name: 'Uganda' },
      { '@type': 'Country', name: 'Kenya' },
      { '@type': 'Country', name: 'Tanzania' },
    ],
    knowsAbout: [
      'Agricultural technology in Africa',
      'Tea farming technology in Uganda',
      'Tea leaf disease diagnosis',
      'Tea farmer support',
      'Agricultural marketplaces in Uganda',
      'Digital agriculture solutions in Africa',
      'Smart farming for African tea farmers',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'partnerships and demonstrations',
        url: `${SITE_URL}/contact`,
        areaServed: 'UG',
        availableLanguage: ['en'],
      },
    ],
  };

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: BRAND_NAME,
    alternateName: BRAND_ALTERNATE_NAME,
    url: `${SITE_URL}/`,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-UG',
  };

  const softwareNode: Record<string, unknown> = {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#software`,
    name: 'chaiQ Scan',
    alternateName: 'ChaiQ Africa App',
    url: APP_URL,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Android',
    description:
      'Offline-ready agricultural intelligence and AI-assisted tea leaf inspection tool (live beta) developed by ChaiQ AgriTech Ltd.',
    provider: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-UG',
  };

  const webPageNode: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-UG',
  };

  const breadcrumbNode: Record<string, unknown> = {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: meta.breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  };

  const graph: Record<string, unknown>[] = [
    organizationNode,
    websiteNode,
    softwareNode,
    webPageNode,
    breadcrumbNode,
  ];

  if (page === 'home') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#sitelinks`,
      name: 'ChaiQ Africa Primary Sections',
      itemListElement: PRIMARY_SITELINKS.map((item, idx) => ({
        '@type': 'SiteNavigationElement',
        position: idx + 1,
        name: item.name,
        description: item.description,
        url: `${SITE_URL}${ROUTE_SEO[item.pageId].path}`,
      })),
    });
  }

  if (meta.ogType === 'article') {
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: meta.title,
      description: meta.description,
      url: canonicalUrl,
      image: OG_IMAGE_URL,
      datePublished: meta.publishedDate ?? LAST_MODIFIED_DATE,
      dateModified: meta.modifiedDate ?? LAST_MODIFIED_DATE,
      author: {
        '@type': 'Organization',
        name: `${COMPANY_NAME} Agronomy & Research Desk`,
        url: `${SITE_URL}/about`,
      },
      publisher: { '@id': `${SITE_URL}/#organization` },
      mainEntityOfPage: { '@id': `${canonicalUrl}#webpage` },
      inLanguage: 'en-UG',
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
