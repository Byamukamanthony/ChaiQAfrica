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

function resolvePageFromHash(): PageKey {
  const hash = window.location.hash.toLowerCase();
  if (hash.startsWith('#/about')) return 'about';
  if (hash.startsWith('#/products')) return 'products';
  if (hash.startsWith('#/partnerships')) return 'partnerships';
  if (hash.startsWith('#/contact')) return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>(() =>
    resolvePageFromHash()
  );
  const [contactMode, setContactMode] = useState<InquiryMode>('partnership');
  const [preselectedInterest, setPreselectedInterest] = useState<
    string | undefined
  >(undefined);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(resolvePageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageKey) => {
    const target = NAV_ITEMS.find((item) => item.key === page);
    const nextHash = target ? target.path : '#/';
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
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
    <div id="top" className="min-h-screen overflow-x-hidden flex flex-col bg-[#F9FAF8] text-[#111915]">
      <Navbar
        currentPage={currentPage}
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
