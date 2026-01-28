import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesBento from './components/ServicesBento';
import ContainerAdvisor from './components/ContainerAdvisor';
import AbfallABC from './components/AbfallABC';
import ProcessSteps from './components/ProcessSteps';
import FAQSection from './components/FAQSection';
import AboutHistory from './components/AboutHistory';
import NewsSection from './components/NewsSection';
import Recruiting from './components/Recruiting';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import TrustStrip from './components/TrustStrip';
import QuickActionBanner from './components/QuickActionBanner';
import WhatsAppWidget from './components/WhatsAppWidget';

// Pages
import ContainerPage from './pages/ContainerPage';
import BaustoffePage from './pages/BaustoffePage';
import AboutPage from './pages/AboutPage';
import NewsPage from './pages/NewsPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import ShopPage from './pages/ShopPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

// Legal Pages
import Impressum from './components/Impressum';
import Datenschutz from './components/Datenschutz';
import AGB from './components/AGB';

type Page = 
  | 'home' 
  | 'container' 
  | 'baustoffe' 
  | 'ueber-uns' 
  | 'aktuelles' 
  | 'kontakt'
  | 'impressum' 
  | 'datenschutz' 
  | 'agb'
  | '404'
  | 'shop'
  | 'login'
  | 'signup';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    const isMobile = window.innerWidth < 768;
    window.scrollTo({ 
      top: 0, 
      behavior: isMobile ? 'auto' : 'smooth' 
    });
  };

  const handleScrollToSection = (id: string) => {
    // If on home page, scroll normally
    if (currentPage === 'home') {
       const element = document.getElementById(id);
       if (element) {
         const headerOffset = 100;
         const elementPosition = element.getBoundingClientRect().top;
         const offsetPosition = elementPosition + window.scrollY - headerOffset;
         const isMobile = window.innerWidth < 768;
         window.scrollTo({ top: offsetPosition, behavior: isMobile ? 'auto' : 'smooth' });
       }
    } else {
       // If not on home page, navigate home then wait to scroll (or just go home)
       setCurrentPage('home');
       setTimeout(() => {
         const element = document.getElementById(id);
         if (element) {
           element.scrollIntoView({ behavior: 'smooth' });
         }
       }, 100);
    }
  };

  // Determine if we should show the standard layout (Navbar/Footer)
  // Shop, Login, Signup are standalone "App" experiences.
  const isFullscreenPage = currentPage === 'shop' || currentPage === 'login' || currentPage === 'signup';

  return (
    <div className="min-h-screen bg-white text-secondary selection:bg-blue-100 selection:text-primary flex flex-col">
      
      {/* Hide Standard Navbar on Fullscreen Pages */}
      {!isFullscreenPage && (
        <Navbar 
          onNavigate={handleNavigate} 
          onScrollToSection={handleScrollToSection}
          currentPage={currentPage} 
        />
      )}
      
      <main className="flex-grow">
        {currentPage === 'home' && (
          <>
            <Hero onNavigate={handleNavigate} />
            <ServicesBento onNavigate={handleNavigate} />
            <TrustStrip onNavigate={handleNavigate} />
            <ProcessSteps />
            <FAQSection />
            <NewsSection />
            <Recruiting />
            <QuickActionBanner onNavigate={handleNavigate} />
          </>
        )}
        
        {/* Main Pages */}
        {currentPage === 'container' && <ContainerPage />}
        {currentPage === 'baustoffe' && <BaustoffePage />}
        {currentPage === 'ueber-uns' && <AboutPage />}
        {currentPage === 'aktuelles' && <NewsPage />}
        {currentPage === 'kontakt' && <ContactPage />}
        
        {/* App Pages */}
        {currentPage === 'shop' && <ShopPage onNavigate={handleNavigate} />}
        {currentPage === 'login' && <LoginPage onNavigate={handleNavigate} />}
        {currentPage === 'signup' && <SignupPage onNavigate={handleNavigate} />}

        {/* Special Pages */}
        {currentPage === '404' && <NotFoundPage onNavigate={handleNavigate} />}

        {/* Legal Pages */}
        {currentPage === 'impressum' && <Impressum />}
        {currentPage === 'datenschutz' && <Datenschutz />}
        {currentPage === 'agb' && <AGB />}
      </main>

      {/* Hide Footer & Widgets on Fullscreen Pages */}
      {!isFullscreenPage && (
        <>
          <Footer 
            onNavigate={handleNavigate} 
            onScrollToSection={handleScrollToSection}
          />
          <CookieConsent />
          <WhatsAppWidget />
        </>
      )}
    </div>
  );
};

export default App;