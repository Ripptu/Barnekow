import React from 'react';
import { ShieldCheck, Calendar, MapPin, ArrowRight } from 'lucide-react';

interface TrustStripProps {
  onNavigate: (page: string) => void;
}

const TrustStrip: React.FC<TrustStripProps> = ({ onNavigate }) => {
  return (
    <section className="bg-slate-50 py-16 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Trust Indicators */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 w-full md:w-auto">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-primary shrink-0 shadow-sm">
                   <Calendar size={24} />
                </div>
                <div>
                   <p className="font-bold text-secondary text-lg">Seit 2005</p>
                   <p className="text-sm text-slate-500 font-medium">Erfahrung, die zählt.</p>
                </div>
             </div>
             
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-primary shrink-0 shadow-sm">
                   <ShieldCheck size={24} />
                </div>
                <div>
                   <p className="font-bold text-secondary text-lg">Zertifiziert</p>
                   <p className="text-sm text-slate-500 font-medium">Entsorgungsfachbetrieb.</p>
                </div>
             </div>

             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-primary shrink-0 shadow-sm">
                   <MapPin size={24} />
                </div>
                <div>
                   <p className="font-bold text-secondary text-lg">Regional</p>
                   <p className="text-sm text-slate-500 font-medium">Vor Ort in Drakenburg.</p>
                </div>
             </div>
          </div>

          {/* Action */}
          <button 
            onClick={() => onNavigate('ueber-uns')}
            className="group flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors whitespace-nowrap"
          >
            Mehr über uns
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>

        </div>
      </div>
    </section>
  );
};

export default TrustStrip;