import { useEffect, useState } from 'react';
import { PageKey, NAV_ITEMS } from './data/chaiqContent';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InquiryMode } from './components/InquiryForm';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { PartnershipsPage } from './pages/PartnershipsPage';
import { ContactPage } from './pages/ContactPage';
import { SitemapPage } from './pages/SitemapPage';

const PAGE_PATHS: Record<PageKey, string> = {
  home: '/',
  about: '/about',
  products: '/products',
  partnerships: '/partnerships',
  contact: '/contact',
  sitemap: '/sitemap',
};

const PAGE_TITLES: Record<PageKey, string> = {
  home: 'chaiQ — Agricultural Intelligence for Africa',
  about: 'About — chaiQ Agricultural Intelligence',
  products: 'Products — chaiQ Agricultural Intelligence',
  partnerships: 'Partnerships & 60-Day Pilot — chaiQ',
  contact: 'Contact & Demo Request — chaiQ',
  sitemap: 'Sitemap — chaiQ Agricultural Intelligence',
};

function resolvePageFromLocation(): PageKey {
  const hash = window.location.hash.toLowerCase();
  if (hash) {
    if (hash.startsWith('#/about')) return 'about';
    if (hash.startsWith('#/products')) return 'products';
    if (hash.startsWith('#/partnerships')) return 'partnerships';
    if (hash.startsWith('#/contact')) return 'contact';
    if (hash.startsWith('#/sitemap')) return 'sitemap';
    if (hash === '#/' || hash === '#') return 'home';
  }

  const pathname = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (pathname === '/about') return 'about';
  if (pathname === '/products') return 'products';
  if (pathname === '/partnerships') return 'partnerships';
  if (pathname === '/contact') return 'contact';
  if (pathname === '/sitemap') return 'sitemap';

  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>(() =>
    resolvePageFromLocation()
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
    document.title = PAGE_TITLES[currentPage];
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
      setCurrentPage(resolvePageFromLocation());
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
    const targetNav = NAV_ITEMS.find((item) => item.key === page);
    const nextPath = targetNav ? targetNav.path : PAGE_PATHS[page] ?? '/';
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
