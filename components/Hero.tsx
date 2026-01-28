import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface HeroProps {
  onNavigate: (page: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  
  const handleHeroAction = (targetId: string) => {
    // 1. Switch Page
    onNavigate('container');
    
    // 2. Wait for page render then scroll
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if(el) {
        const headerOffset = 100;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        const isMobile = window.innerWidth < 768;
        window.scrollTo({
          top: offsetPosition, 
          behavior: isMobile ? 'auto' : 'smooth'
        });
      }
    }, 100);
  };

  return (
    <section id="start" className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden">
      
      {/* Background Image Layer - Full Screen */}
      <div className="absolute inset-0 z-0">
         <img 
            src="https://i.postimg.cc/w9tTKCY0/Barnekow-Recycling-Gmb-H.webp" 
            alt="Barnekow Truck Background" 
            className="w-full h-full object-cover object-center scale-105 will-change-transform"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
         />
         {/* Lighter Gradient Overlay: Reduced opacity as requested */}
         <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/20 to-white/90"></div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 flex flex-col items-center text-center relative z-10">
        
        {/* Top Badge: Google Reviews */}
        <a href="https://www.google.com/search?q=Barnekow+Recycling+GmbH+Rezensionen" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-1 py-1 pr-5 rounded-full bg-white border border-slate-100 shadow-md mb-8 hover:scale-105 transition-transform duration-300 cursor-pointer group no-underline">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm border border-slate-50 shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.11c-.22-.66-.35-1.36-.35-2.11s.13-1.45.35-2.11V7.05H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.95l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51z" fill="#EA4335"/>
                </svg>
            </div>
            <div className="flex flex-col items-start justify-center h-full leading-none gap-0.5">
                <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-900 text-sm">4.0</span>
                    <div className="flex text-yellow-400 gap-0.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    </div>
                </div>
                <span className="text-[11px] font-medium text-slate-400 group-hover:text-blue-600 transition-colors">25 Bewertungen</span>
            </div>
        </a>

        {/* Massive Headline */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-secondary tracking-tighter leading-[0.85] mb-8 max-w-7xl mx-auto drop-shadow-sm">
          <span className="font-serif italic font-medium tracking-normal">Entsorgung</span> <br className="hidden md:block" />
          <span className="uppercase text-primary"> & Baustoffe.</span>
        </h1>

        {/* Subline */}
        <p className="text-xl md:text-2xl text-slate-800 font-medium mb-10 tracking-tight max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
          Containerdienst, Recycling und Baustoffe für private Bauherren und Gewerbe. <span className="font-bold text-slate-900">Einfach. Schnell. Zuverlässig.</span>
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-20 w-full sm:w-auto">
          <button 
            onClick={() => handleHeroAction('container-berater')}
            className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-blue-600/20 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 border border-transparent cursor-pointer"
          >
            Container wählen
            <ArrowRight size={20} />
          </button>
          <button 
            onClick={() => handleHeroAction('container-details')}
            className="w-full sm:w-auto bg-white/80 backdrop-blur text-secondary border border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:border-slate-300 transition-all flex items-center justify-center shadow-lg shadow-slate-200/20 cursor-pointer"
          >
            Preise ansehen
          </button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce text-slate-500">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;