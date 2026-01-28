import React from 'react';
import PageHero from '../components/PageHero';
import Recruiting from '../components/Recruiting';
import { Heart, ShieldCheck, MapPin } from 'lucide-react';

const team = [
  {
    name: "Wolfgang Bötel",
    role: "Geschäftsführung",
    image: "https://www.facility-management.de/imgs/2/2/5/8/9/8/3/113108d443a25d03.jpeg" 
  },
  {
    name: "Das Dispositionsteam",
    role: "Büro & Planung",
    image: "https://rohrreinigungsschnelldienst.de/wp-content/uploads/2025/04/Standort09.jpg"
  },
  {
    name: "Unsere Fahrer",
    role: "Fuhrpark",
    image: "https://www.daimlertruck.com/fileadmin/press/5/3/D530230/cms.jpeg"
  }
];

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHero 
        title="Tradition & Zukunft."
        subtitle="Seit 15 Jahren Ihr Partner für Entsorgung in Drakenburg."
      />

      {/* Section 1: Split Layout (History & Image) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Col: Text (5 cols) */}
            <div className="lg:col-span-5 pt-8">
               <span className="text-primary font-bold uppercase tracking-wider text-sm mb-6 block">Unsere Geschichte</span>
               <div className="prose prose-lg prose-slate text-slate-500 leading-relaxed font-medium">
                 <p className="mb-6">
                   Was als kleiner Familienbetrieb begann, hat sich zu einem der leistungsstärksten Entsorgungsfachbetriebe der Region entwickelt.
                 </p>
                 <p className="mb-6">
                   Drakenburg ist unsere Heimat. Hier kennen wir jeden Winkel und viele unserer Kunden persönlich. Diese Nähe ist unser Antrieb. Wir verbinden handwerkliche Tradition mit modernster Logistik – nicht weil es schick klingt, sondern weil es funktioniert.
                 </p>
                 <p>
                   Heute steht Barnekow Recycling für Zuverlässigkeit, zertifizierte Umweltstandards und ein Team, das anpackt. Wir entsorgen nicht nur, wir schaffen Platz für Neues.
                 </p>
               </div>
               
               <div className="mt-12 grid grid-cols-2 gap-8 border-t border-slate-100 pt-8">
                  <div>
                    <span className="block text-4xl font-black text-secondary mb-1">2009</span>
                    <span className="text-sm text-slate-400 font-bold uppercase">Gründung</span>
                  </div>
                  <div>
                    <span className="block text-4xl font-black text-secondary mb-1">12+</span>
                    <span className="text-sm text-slate-400 font-bold uppercase">Mitarbeiter</span>
                  </div>
               </div>
            </div>

            {/* Right Col: Image (7 cols) - Freestanding Editorial Look */}
            <div className="lg:col-span-7 relative group cursor-default">
               <div className="relative rounded-[2rem] overflow-hidden bg-slate-100 aspect-[4/5] md:aspect-[16/10] shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.01]">
                  <img 
                    src="https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/.20190712_120403.jpg/picture-1600?_=16be6589348" 
                    alt="Barnekow Hof und Team" 
                    className="w-full h-full object-cover filter grayscale brightness-110 contrast-125 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="600"
                  />
                  {/* Overlay Gradient for text readability if needed, or subtle tint */}
                  <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0"></div>
                  
                  {/* Floating Caption */}
                  <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur px-6 py-4 rounded-xl shadow-lg max-w-xs transform transition-all duration-500 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="font-bold text-secondary text-sm">Der Betriebshof in Drakenburg.</p>
                    <p className="text-xs text-slate-500">Herzstück unserer Logistik.</p>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Team Section (Clean Grid) */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
           <div className="mb-20 border-b border-slate-200 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
             <h2 className="text-4xl md:text-5xl font-black text-secondary">Das Team.</h2>
             <p className="text-slate-500 font-medium max-w-md text-right md:text-left">Menschen, die anpacken. Jeden Tag.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
             {team.map((member, idx) => (
               <div key={idx} className="group">
                 <div className="aspect-[4/5] overflow-hidden bg-slate-200 mb-6 relative rounded-2xl shadow-sm">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover filter grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" 
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="600"
                    />
                 </div>
                 <div>
                    <h3 className="text-xl font-bold text-secondary mb-1">{member.name}</h3>
                    <p className="text-primary font-bold uppercase text-xs tracking-wider">{member.role}</p>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Recruiting */}
      <Recruiting />
    </div>
  );
};

export default AboutPage;