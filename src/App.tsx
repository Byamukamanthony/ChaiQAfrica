import { useEffect, useState } from 'react';
import { PageKey } from './data/chaiqContent';
import {
  buildStructuredDataGraph,
  OG_IMAGE_URL,
  resolveCanonicalPath,
  resolvePageIdFromPathname,
  ROUTE_SEO,
  SITE_URL,
} from './data/seoConfig';
import { trackPageView } from './utils/analytics';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InquiryMode } from './components/InquiryForm';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { PartnershipsPage } from './pages/PartnershipsPage';
import { ContactPage } from './pages/ContactPage';
import { SitemapPage } from './pages/SitemapPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { LegalPage } from './pages/LegalPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { AlertsPage } from './pages/AlertsPage';

function upsertMetaTag(
  selector: string,
  attributes: Record<string, string>,
  content: string
) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attributes).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(
  selector: string,
  attributes: Record<string, string>,
  href: string
) {
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    Object.entries(attributes).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function syncHeadSeo(page: PageKey) {
  const meta = ROUTE_SEO[page];
  const canonicalUrl = `${SITE_URL}${resolveCanonicalPath(page)}`;

  document.title = meta.title;
  upsertMetaTag('meta[name="description"]', { name: 'description' }, meta.description);
  upsertMetaTag(
    'meta[name="robots"]',
    { name: 'robots' },
    meta.noindex ? 'noindex, follow' : 'index, follow'
  );
  upsertLinkTag('link[rel="canonical"]', { rel: 'canonical' }, canonicalUrl);
  upsertLinkTag(
    'link[rel="alternate"][hreflang="en-UG"]',
    { rel: 'alternate', hreflang: 'en-UG' },
    canonicalUrl
  );
  upsertLinkTag(
    'link[rel="alternate"][hreflang="en"]',
    { rel: 'alternate', hreflang: 'en' },
    canonicalUrl
  );
  upsertLinkTag(
    'link[rel="alternate"][hreflang="x-default"]',
    { rel: 'alternate', hreflang: 'x-default' },
    canonicalUrl
  );

  upsertMetaTag('meta[property="og:title"]', { property: 'og:title' }, meta.title);
  upsertMetaTag(
    'meta[property="og:description"]',
    { property: 'og:description' },
    meta.description
  );
  upsertMetaTag(
    'meta[property="og:type"]',
    { property: 'og:type' },
    meta.ogType ?? 'website'
  );
  upsertMetaTag('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  upsertMetaTag('meta[property="og:image"]', { property: 'og:image' }, OG_IMAGE_URL);

  upsertMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
  upsertMetaTag(
    'meta[name="twitter:description"]',
    { name: 'twitter:description' },
    meta.description
  );
  upsertMetaTag('meta[name="twitter:image"]', { name: 'twitter:image' }, OG_IMAGE_URL);

  let jsonLd = document.getElementById('chaiq-jsonld') as HTMLScriptElement | null;
  if (!jsonLd) {
    jsonLd = document.createElement('script');
    jsonLd.id = 'chaiq-jsonld';
    jsonLd.type = 'application/ld+json';
    document.head.appendChild(jsonLd);
  }
  jsonLd.textContent = JSON.stringify(buildStructuredDataGraph(page));
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>(() =>
    resolvePageIdFromPathname(window.location.pathname, window.location.hash)
  );
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  );
  const [contactMode, setContactMode] = useState<InquiryMode>('partnership');
  const [preselectedInterest, setPreselectedInterest] = useState<
    string | undefined
  >(undefined);

  useEffect(() => {
    syncHeadSeo(currentPage);
    trackPageView(ROUTE_SEO[currentPage].path, ROUTE_SEO[currentPage].title);
  }, [currentPage]);

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!media) return;
    const handleMediaChange = (event: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('chaiq_site_theme')) {
          document.documentElement.classList.toggle('dark', event.matches);
          setIsDark(event.matches);
        }
      } catch {
        // Ignore storage errors
      }
    };
    media.addEventListener('change', handleMediaChange);
    return () => media.removeEventListener('change', handleMediaChange);
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('chaiq_site_theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    const onLocationChange = () => {
      setCurrentPage(
        resolvePageIdFromPathname(window.location.pathname, window.location.hash)
      );
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  const navigate = (page: PageKey) => {
    const nextPath = ROUTE_SEO[page]?.path ?? '/';
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestDemo = (focus?: string) => {
    setContactMode('demo');
    if (focus) {
      setPreselectedInterest(focus);
    }
    navigate('contact');
  };

  const isFeaturesRoute =
    currentPage === 'features' || currentPage.startsWith('feature-');
  const isSolutionsRoute =
    currentPage === 'solutions' || currentPage.startsWith('solution-');
  const isResourcesRoute =
    currentPage === 'resources' ||
    currentPage === 'blog' ||
    currentPage.startsWith('article-');
  const isLegalRoute =
    currentPage === 'privacy' ||
    currentPage === 'terms' ||
    currentPage === 'disclaimer';

  return (
    <div
      id="top"
      className="min-h-screen overflow-x-hidden flex flex-col bg-[#F6F8F5] dark:bg-[#07100B] text-[#111915] dark:text-[#F1F5F2]"
    >
      <Navbar
        currentPage={currentPage}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onNavigate={(page) => {
          if (page === 'contact') {
            setContactMode('partnership');
          }
          navigate(page);
        }}
        onRequestDemo={() => handleRequestDemo()}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onRequestDemo={handleRequestDemo}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            onNavigate={navigate}
            onRequestDemo={handleRequestDemo}
          />
        )}
        {currentPage === 'products' && (
          <ProductsPage
            onNavigate={navigate}
            onRequestDemo={handleRequestDemo}
          />
        )}
        {currentPage === 'partnerships' && (
          <PartnershipsPage preselectedInterest={preselectedInterest} />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            initialMode={contactMode}
            preselectedInterest={preselectedInterest}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'sitemap' && (
          <SitemapPage
            onNavigate={navigate}
            onRequestDemo={handleRequestDemo}
          />
        )}
        {isFeaturesRoute && (
          <FeaturesPage
            pageId={currentPage}
            onNavigate={navigate}
            onRequestDemo={handleRequestDemo}
          />
        )}
        {isSolutionsRoute && (
          <SolutionsPage
            pageId={currentPage}
            onNavigate={navigate}
            onRequestDemo={handleRequestDemo}
          />
        )}
        {isResourcesRoute && (
          <ResourcesPage
            pageId={currentPage}
            onNavigate={navigate}
            onRequestDemo={handleRequestDemo}
          />
        )}
        {currentPage === 'marketplace' && (
          <MarketplacePage
            onNavigate={navigate}
            onRequestDemo={handleRequestDemo}
          />
        )}
        {currentPage === 'alerts' && (
          <AlertsPage
            onNavigate={navigate}
            onRequestDemo={handleRequestDemo}
          />
        )}
        {isLegalRoute && (
          <LegalPage pageId={currentPage} onNavigate={navigate} />
        )}
      </main>

      <Footer
        onNavigate={(page) => {
          if (page === 'contact') {
            setContactMode('partnership');
          }
          navigate(page);
        }}
        onRequestDemo={() => handleRequestDemo()}
      />
    </div>
  );
}
