import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Recruiting: React.FC = () => {
  return (
    <section className="bg-white py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image */}
          <div className="relative h-[500px] lg:h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50 group">
             <img 
               src="https://i.postimg.cc/MWtg5Y9f/hf-20260128-190236-3dbb8279-00ce-48e0-a51e-170503a6482f.webp" 
               alt="Barnekow Team Truck" 
               className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
               loading="lazy"
               decoding="async"
               width="800"
               height="600"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent"></div>
             
             {/* Floating Badge */}
             <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur px-6 py-4 rounded-2xl shadow-lg border border-white/50 animate-fade-in-up">
                <p className="text-primary font-bold text-lg mb-1">Wir stellen ein!</p>
                <p className="text-slate-500 text-sm font-medium">Komm ins Team.</p>
             </div>
          </div>

          {/* Right: Content */}
          <div className="lg:pl-8">
            <span className="inline-block text-primary font-bold tracking-wide uppercase text-sm mb-4 bg-blue-50 px-4 py-2 rounded-full">
              Karriere bei Barnekow
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-secondary mb-8 leading-[1.1] tracking-tight">
              Helden der <br/> Straße gesucht.
            </h2>
            <p className="text-xl text-slate-500 leading-relaxed mb-10 font-medium">
              Du hast einen LKW-Führerschein und Bock auf geregelte Arbeitszeiten im Nahverkehr? Komm ins Team Barnekow. Wir bieten einen sicheren Arbeitsplatz in einem familiären Umfeld.
            </p>

            <ul className="space-y-4 mb-12">
              {[
                "Faire Bezahlung & pünktliches Gehalt", 
                "Moderner Fuhrpark (Mercedes-Benz)", 
                "Jeden Abend zuhause",
                "Unbefristeter Arbeitsvertrag"
              ].map((benefit, idx) => (
                <li key={idx} className="flex items-center gap-3 text-lg font-bold text-slate-700">
                  <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                  {benefit}
                </li>
              ))}
            </ul>

            <button className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-blue-600/20 hover:scale-105 active:scale-95 flex items-center gap-2 group">
              Jetzt bewerben
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Recruiting;