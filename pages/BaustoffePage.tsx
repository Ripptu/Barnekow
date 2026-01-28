import React, { useState } from 'react';
import PageHero from '../components/PageHero';
import { Truck, Store, Calculator } from 'lucide-react';

// 1. Full Inventory Data
const fullMaterialInventory = [
  { name: "Brauner Splitt (Edel)", category: "Zierkies", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/.Brauner%20Splitt.jpg/picture-200" },
  { name: "Splitt Grau (Standard)", category: "Zierkies", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/Abverkauf%20Materialien/.Splitt.jpg/picture-200" },
  { name: "Gabionenstein (Groß 80mm+)", category: "Gartenbau", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/Abverkauf%20Materialien/.Gabionenstein%2080%20und%20mehr%20mm.jpg/picture-200" },
  { name: "Gabionenstein (Mittel 30-50mm)", category: "Gartenbau", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/Abverkauf%20Materialien/.Gabionenstein%2030-50%20mm.jpg/picture-200" },
  { name: "Gabionenstein (Mittel-Fein 16-32mm - Var A)", category: "Gartenbau", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/Abverkauf%20Materialien/.Gabionenstein%2016-32%20mm.jpg/picture-200" },
  { name: "Gabionenstein (Mittel-Fein 16-32mm - Var B)", category: "Gartenbau", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/Abverkauf%20Materialien/.Gabionenstein%208-16%20mm%20(2).jpg/picture-200" },
  { name: "Naturstein Bunt (Mix)", category: "Ziersteine", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/Abverkauf%20Materialien/.Naturstein%20bunt.jpg/picture-200" },
  { name: "Naturstein Bunt (Grob)", category: "Ziersteine", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/Abverkauf%20Materialien/.Naturstein%20bunt%20(2).jpg/picture-200" },
  { name: "Sandstein", category: "Naturstein", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/.Sandstein.jpg/picture-200" },
  { name: "Gesiebter Mutterboden", category: "Erde & Boden", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/.gesiebter%20Mutterboden%20%2B.jpg/picture-200" },
  { name: "Mauersand (Hell)", category: "Sand", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/.Mauersand.jpg/picture-200" },
  { name: "Maurersand (Dunkler/Fein)", category: "Sand", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/Abverkauf%20Materialien/.Maurersand.jpg/picture-200" },
  { name: "Recyclingschotter", category: "Unterbau", img: "https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/.Recyclingschotter.jpg/picture-200" }
];

const BaustoffePage: React.FC = () => {
  const [length, setLength] = useState<number | ''>('');
  const [width, setWidth] = useState<number | ''>('');
  const [depth, setDepth] = useState<number | ''>('');
  const [material, setMaterial] = useState('kies');
  
  const calculateWeight = () => {
    if(!length || !width || !depth) return 0;
    // Density map (approx t/m3)
    const density: Record<string, number> = {
      'kies': 1.8,
      'sand': 1.5,
      'splitt': 1.6,
      'mutterboden': 1.3
    };
    const volume = length * width * (depth / 100); // m3
    return (volume * density[material]).toFixed(2);
  };

  return (
    <div className="bg-white">
      <PageHero 
        title="Sand, Kies & Splitt."
        subtitle="Direkt ab Hof zum Mitnehmen oder bequem geliefert."
      />

      {/* Service Options */}
      <section className="bg-white pb-12 md:pb-24">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
            <div className="bg-slate-50 p-10 flex flex-col items-start gap-6 border-l-4 border-primary">
                <div className="w-16 h-16 bg-white text-primary rounded-full flex items-center justify-center shrink-0 shadow-sm">
                    <Store size={32} />
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-secondary mb-2">Selbstabholung</h3>
                    <p className="text-slate-500 text-lg leading-relaxed">
                        Kommen Sie einfach mit Ihrem Anhänger vorbei. Wir beladen Sie schnell und unkompliziert mit dem Radlader.
                    </p>
                </div>
            </div>
            <div className="bg-slate-50 p-10 flex flex-col items-start gap-6 border-l-4 border-secondary">
                <div className="w-16 h-16 bg-white text-secondary rounded-full flex items-center justify-center shrink-0 shadow-sm">
                    <Truck size={32} />
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-secondary mb-2">Lieferung</h3>
                    <p className="text-slate-500 text-lg leading-relaxed">
                        Kein Anhänger? Kein Problem. Ab 1m³ liefern wir Kies, Sand & Co. direkt zu Ihrer Baustelle.
                    </p>
                </div>
            </div>
            </div>
        </div>
      </section>

      {/* Gallery Grid Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
           <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
             <div>
                <span className="inline-block text-primary font-bold tracking-wide uppercase text-sm mb-2">Unser Sortiment</span>
                <h2 className="text-4xl md:text-5xl font-black text-secondary tracking-tight">Material-Katalog.</h2>
             </div>
             <p className="text-slate-500 font-medium max-w-md text-right md:text-left">
                Eine Übersicht unserer ständig verfügbaren Lagerbestände.
             </p>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
             {fullMaterialInventory.map((item, idx) => (
               <div 
                  key={idx} 
                  className="group relative aspect-square rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
               >
                 {/* Full Image */}
                 <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700"
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="600"
                 />
                 
                 {/* Dark Gradient Overlay (Bottom) */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity duration-300"></div>

                 {/* Top Right Status Badge */}
                 <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 shadow-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider hidden sm:inline-block">Auf Lager</span>
                 </div>

                 {/* Bottom Content */}
                 <div className="absolute bottom-0 left-0 w-full p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="block text-xs font-bold uppercase tracking-widest text-blue-400 mb-1">{item.category}</span>
                    <h3 className="font-bold text-white text-lg leading-tight group-hover:text-blue-100 transition-colors">{item.name}</h3>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-24 bg-secondary text-white relative overflow-hidden border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
             <div>
                <div className="inline-flex items-center gap-2 text-primary font-bold mb-4 uppercase tracking-wider text-sm">
                  <Calculator size={18} />
                  <span>Mengenrechner</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-none">Wie viel <br/>brauche ich?</h2>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                  Nutzen Sie unseren Rechner für eine grobe Schätzung. Dichte und Feuchtigkeit können das Gewicht beeinflussen.
                </p>
                
                <div className="border border-white/20 p-6">
                   <div className="text-left">
                      <span className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Geschätzter Bedarf</span>
                      <span className="text-6xl font-black text-white">{calculateWeight()} <span className="text-2xl text-primary">t</span></span>
                   </div>
                </div>
             </div>

             <div className="space-y-8">
                   <div className="border-b border-white/20 pb-4">
                     <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Material</label>
                     <select 
                        value={material} 
                        onChange={(e) => setMaterial(e.target.value)}
                        className="w-full bg-transparent text-xl font-bold focus:outline-none appearance-none cursor-pointer"
                     >
                       <option value="kies" className="text-secondary">Kies (ca. 1.8 t/m³)</option>
                       <option value="sand" className="text-secondary">Sand (ca. 1.5 t/m³)</option>
                       <option value="splitt" className="text-secondary">Splitt (ca. 1.6 t/m³)</option>
                       <option value="mutterboden" className="text-secondary">Mutterboden (ca. 1.3 t/m³)</option>
                     </select>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-8">
                      <div className="border-b border-white/20 pb-4">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Länge (m)</label>
                        <input 
                          type="number" 
                          value={length} 
                          onChange={(e) => setLength(parseFloat(e.target.value))}
                          placeholder="10"
                          className="w-full bg-transparent text-xl font-bold focus:outline-none placeholder:text-slate-700"
                        />
                      </div>
                      <div className="border-b border-white/20 pb-4">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Breite (m)</label>
                        <input 
                          type="number" 
                          value={width} 
                          onChange={(e) => setWidth(parseFloat(e.target.value))}
                          placeholder="5"
                          className="w-full bg-transparent text-xl font-bold focus:outline-none placeholder:text-slate-700"
                        />
                      </div>
                   </div>

                   <div className="border-b border-white/20 pb-4">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Tiefe/Höhe (cm)</label>
                      <input 
                        type="number" 
                        value={depth} 
                        onChange={(e) => setDepth(parseFloat(e.target.value))}
                        placeholder="10"
                        className="w-full bg-transparent text-xl font-bold focus:outline-none placeholder:text-slate-700"
                      />
                   </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BaustoffePage;