import React from 'react';
import { PhoneCall, Truck, Recycle } from 'lucide-react';

const ProcessSteps: React.FC = () => {
  return (
    <section className="bg-white py-24 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4 tracking-tight">So einfach geht's.</h2>
          <p className="text-slate-500 text-lg">In drei Schritten zu mehr Platz und Ordnung.</p>
        </div>
        
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Connector Line (Desktop) - behind the icons */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 -z-10"></div>

          {/* Step 1 */}
          <div className="group flex flex-col items-center">
            <div className="w-24 h-24 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-blue-500/5 flex items-center justify-center text-primary mb-8 relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-blue-500/10">
              <PhoneCall size={32} strokeWidth={1.5} />
              <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shadow-lg border-2 border-white">1</div>
            </div>
            <h3 className="text-xl font-bold text-secondary mb-3">Anrufen / Auswählen</h3>
            <p className="text-slate-500 max-w-xs leading-relaxed">Wählen Sie Ihren Container oder Baustoff online oder rufen Sie uns direkt an.</p>
          </div>

          {/* Step 2 */}
          <div className="group flex flex-col items-center">
             <div className="w-24 h-24 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-blue-500/5 flex items-center justify-center text-primary mb-8 relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-blue-500/10">
              <Truck size={32} strokeWidth={1.5} />
              <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shadow-lg border-2 border-white">2</div>
            </div>
            <h3 className="text-xl font-bold text-secondary mb-3">Lieferung</h3>
            <p className="text-slate-500 max-w-xs leading-relaxed">Wir liefern pünktlich zum Wunschtermin an Ihren Standort in der Region.</p>
          </div>

          {/* Step 3 */}
          <div className="group flex flex-col items-center">
             <div className="w-24 h-24 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-blue-500/5 flex items-center justify-center text-primary mb-8 relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-blue-500/10">
              <Recycle size={32} strokeWidth={1.5} />
              <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shadow-lg border-2 border-white">3</div>
            </div>
            <h3 className="text-xl font-bold text-secondary mb-3">Abholung & Recycling</h3>
            <p className="text-slate-500 max-w-xs leading-relaxed">Nach Füllung holen wir ab und entsorgen fachgerecht und zertifiziert.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;