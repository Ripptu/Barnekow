import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'approaching' | 'loading' | 'departing'>('idle');

  useEffect(() => {
    // Check local storage to see if user has already consented
    const consent = localStorage.getItem('barnekow-cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    // Phase 1: The Approach (Slow & Heavy) - 2.5s
    setPhase('approaching');
    
    // Phase 2: The Loading (Pause) - after 2.5s
    setTimeout(() => {
      setPhase('loading');
    }, 2500);

    // Phase 3: The Getaway (Fast) - after 2.5s + 0.8s
    setTimeout(() => {
      setPhase('departing');
    }, 3300);

    // Phase 4: Cleanup - after animation finishes
    setTimeout(() => {
      localStorage.setItem('barnekow-cookie-consent', 'all');
      setIsVisible(false);
    }, 3900);
  };

  const handleEssential = () => {
    localStorage.setItem('barnekow-cookie-consent', 'essential');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  // Helper to determine truck position styles
  const getTruckClasses = () => {
    switch (phase) {
      case 'idle':
        // Start off-screen RIGHT (120vw)
        return 'left-[120vw] opacity-100'; 
      case 'approaching':
        // Drive slowly to the banner (left-0 approx)
        return 'left-0 duration-[2500ms] ease-out'; 
      case 'loading':
        // Pause at banner position
        return 'left-0 duration-0 animate-rumble';
      case 'departing':
        // Speed off-screen LEFT
        return '-left-[100vw] duration-[600ms] ease-in';
      default:
        return '';
    }
  };

  // Helper for banner styles
  const getBannerClasses = () => {
      if (phase === 'loading' || phase === 'departing') {
          // Shrink into the truck
          return 'scale-0 opacity-0 translate-x-10 translate-y-4';
      }
      return 'scale-100 opacity-100';
  };

  return (
    <>
      {/* The Banner */}
      <div 
        className={`fixed bottom-6 left-6 z-[60] max-w-sm w-[calc(100%-3rem)] transition-all duration-700 ease-in-out origin-bottom-left
          ${phase === 'idle' ? 'animate-slide-up' : ''}
          ${getBannerClasses()}
        `}
      >
         <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-white/50 ring-1 ring-black/5">
           <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-xl text-primary shrink-0 shadow-sm">
                  <Cookie size={24} />
              </div>
              <div>
                  <h3 className="font-bold text-secondary text-lg mb-1">Datenschutz & Kekse 🍪</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5">
                      Wir nutzen nur essenzielle Cookies für die Funktion (z.B. den Container-Berater).
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                      <button 
                          onClick={handleAccept}
                          className="bg-primary hover:bg-primary-dark text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-500/20 hover:scale-105 active:scale-95 cursor-pointer"
                      >
                          Alles akzeptieren
                      </button>
                      <button 
                          onClick={handleEssential}
                          className="text-slate-400 hover:text-secondary text-xs font-bold px-2 py-2 transition-colors cursor-pointer"
                      >
                          Nur Essenzielle
                      </button>
                  </div>
              </div>
           </div>
         </div>
      </div>

      {/* The Cleanup Truck 🚛 */}
      <div 
        id="cookie-truck" 
        className={`fixed bottom-2 z-[70] text-8xl transition-all pointer-events-none select-none scale-x-[-1] ${getTruckClasses()}`}
      >
        🚛
      </div>

      <style>{`
        @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
            animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes rumble {
            0% { transform: rotate(0deg) translateY(0); }
            25% { transform: rotate(1deg) translateY(-1px); }
            50% { transform: rotate(-1deg) translateY(1px); }
            75% { transform: rotate(1deg) translateY(-1px); }
            100% { transform: rotate(0deg) translateY(0); }
        }
        .animate-rumble {
            animation: rumble 0.2s linear infinite;
        }
      `}</style>
    </>
  );
};

export default CookieConsent;