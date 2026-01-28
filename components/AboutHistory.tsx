import React from 'react';

const AboutHistory: React.FC = () => {
  return (
    <section id="ueber-uns" className="bg-white py-24 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(90deg, #0f172a 1px, transparent 1px)', backgroundSize: '40px 100%' }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-20">
          
          {/* Left Side: Story & Timeline */}
          <div>
            <span className="inline-block text-primary font-bold tracking-wide uppercase text-sm mb-4 bg-blue-50 px-4 py-2 rounded-full">
              Über uns
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-secondary mb-6 leading-[1.1] tracking-tight">
              Tradition trifft <br /> Moderne.
            </h2>
            <p className="text-xl text-slate-500 leading-relaxed mb-12 font-medium">
              Vom kleinen Fuhrbetrieb zum modernen Recycling-Zentrum. Wir verbinden handwerkliche Tradition mit innovativer Entsorgungstechnik.
            </p>

            {/* Timeline */}
            <div className="relative pl-8 border-l-2 border-slate-100 space-y-12 ml-4">
              {/* Item 1 */}
              <div className="relative">
                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-slate-300 ring-1 ring-slate-100"></span>
                <h4 className="text-lg font-bold text-secondary mb-1">Gründung</h4>
                <p className="text-slate-500">Start als Familienbetrieb mit dem Ziel, zuverlässige Transporte in der Region anzubieten.</p>
              </div>
              {/* Item 2 */}
              <div className="relative">
                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-slate-400 ring-1 ring-slate-100"></span>
                <h4 className="text-lg font-bold text-secondary mb-1">Expansion</h4>
                <p className="text-slate-500">Erweiterung des Lagerplatzes in Drakenburg und Ausbau des Leistungsangebots.</p>
              </div>
              {/* Item 3 */}
              <div className="relative">
                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-primary ring-4 ring-blue-50"></span>
                <h4 className="text-lg font-bold text-secondary mb-1">Heute</h4>
                <p className="text-slate-500">Zertifizierter Entsorgungsfachbetrieb mit modernstem Fuhrpark und digitaler Auftragsabwicklung.</p>
              </div>
            </div>
          </div>

          {/* Right Side: Visual Proof / Collage */}
          <div className="relative h-[600px] w-full mt-8 lg:mt-0">
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50/50 rounded-full blur-3xl -z-10"></div>
            
            {/* Image 1: Old/History (Top Left) */}
            <div className="absolute top-0 left-0 w-3/5 h-3/5 rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-10">
               <img 
                 src="https://lh3.googleusercontent.com/p/AF1QipNoXpCXwiXhZl69YBE9q6vQVXUIz1EkXkq7kRLP=s1360-w1360-h1020-rw" 
                 alt="Historischer LKW" 
                 className="w-full h-full object-cover filter grayscale sepia-[.3]"
                 loading="lazy"
                 decoding="async"
                 width="800"
                 height="600"
               />
               <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-slate-900">
                 Die Anfänge
               </div>
            </div>

            {/* Image 2: Modern (Bottom Right) */}
            <div className="absolute bottom-0 right-0 w-3/4 h-3/4 rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-20">
               <img 
                 src="https://i.postimg.cc/9V94Tjqh/hf-20260128-161335-5b17321b-5a63-4918-8de6-940a3662d723.jpg" 
                 alt="Moderner Barnekow LKW" 
                 className="w-full h-full object-cover"
                 loading="lazy"
                 decoding="async"
                 width="800"
                 height="600"
               />
               <div className="absolute bottom-6 right-6 bg-primary/90 backdrop-blur px-4 py-2 rounded-xl text-sm font-bold text-white shadow-lg">
                 State of the Art
               </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-slate-100">
            <div className="flex flex-col items-center md:items-start p-6 bg-slate-50 rounded-2xl hover:bg-blue-50 transition-colors duration-300">
                <span className="text-4xl md:text-5xl font-black text-primary mb-2">15+</span>
                <span className="text-lg font-bold text-secondary">Jahre Erfahrung</span>
            </div>
            <div className="flex flex-col items-center md:items-start p-6 bg-slate-50 rounded-2xl hover:bg-blue-50 transition-colors duration-300">
                <span className="text-4xl md:text-5xl font-black text-primary mb-2">12</span>
                <span className="text-lg font-bold text-secondary">Mitarbeiter</span>
            </div>
            <div className="flex flex-col items-center md:items-start p-6 bg-slate-50 rounded-2xl hover:bg-blue-50 transition-colors duration-300">
                <span className="text-4xl md:text-5xl font-black text-primary mb-2">100%</span>
                <span className="text-lg font-bold text-secondary">Leidenschaft</span>
            </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHistory;