import React from 'react';
import { ArrowRight, HelpCircle } from 'lucide-react';

interface QuickActionBannerProps {
  onNavigate: (page: string) => void;
}

const QuickActionBanner: React.FC<QuickActionBannerProps> = ({ onNavigate }) => {
  return (
    <section className="bg-primary py-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark to-primary"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-white backdrop-blur-sm shrink-0">
                 <HelpCircle size={32} />
              </div>
              <div>
                 <h3 className="text-2xl font-black text-white mb-1">Nicht sicher, was Sie brauchen?</h3>
                 <p className="text-blue-100 font-medium">Nutzen Sie unseren digitalen Berater oder das Abfall-ABC.</p>
              </div>
           </div>

           <button 
             onClick={() => {
                onNavigate('container');
                setTimeout(() => {
                    const el = document.getElementById('container-berater');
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
             }}
             className="w-full md:w-auto bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 group"
           >
             Zum Container-Berater
             <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </div>
    </section>
  );
};

export default QuickActionBanner;