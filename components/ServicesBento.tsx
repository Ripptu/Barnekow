import React from 'react';
import { ArrowRight, Home, Factory, Award } from 'lucide-react';

interface ServicesBentoProps {
  onNavigate: (page: string) => void;
}

const ServicesBento: React.FC<ServicesBentoProps> = ({ onNavigate }) => {
  
  return (
    <section id="services" className="bg-white py-24 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
           <h2 className="text-3xl md:text-5xl font-bold text-secondary tracking-tight mb-4">Unsere Leistungen.</h2>
           <p className="text-slate-500 max-w-2xl text-lg">Alles aus einer Hand für Ihr Bauprojekt in der Region.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Containerdienst (Spans 2) - Links to Container Page */}
            <div 
                onClick={() => onNavigate('container')}
                className="col-span-1 md:col-span-2 group relative h-[400px] rounded-3xl overflow-hidden bg-slate-50 border border-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 cursor-pointer"
            >
                <div className="absolute inset-0">
                    {/* Real Image: Container Truck */}
                    <img 
                        src="https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/.20190712_120631.jpg/picture-1600?_=16be6587fc0" 
                        alt="Containerdienst LKW" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                        width="800"
                        height="600"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/40 to-transparent"></div>
                </div>
                <div className="absolute bottom-0 left-0 p-8 md:p-10 w-full">
                    <h3 className="text-3xl font-bold text-white mb-2">Containerdienst</h3>
                    <p className="text-slate-200 mb-6 max-w-md font-medium">5m³ bis 40m³. Für Bauschutt, Holz und mehr. Wir stellen und holen ab.</p>
                    <div className="flex items-center gap-2 text-blue-300 font-bold group-hover:gap-4 transition-all">
                        Zu den Größen <ArrowRight size={20} />
                    </div>
                </div>
            </div>

            {/* Card 2: Baustoffe (Vertical) - Links to Baustoffe Page */}
            <div 
                onClick={() => onNavigate('baustoffe')}
                className="col-span-1 group relative h-[400px] rounded-3xl overflow-hidden bg-slate-50 border border-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 cursor-pointer"
            >
                <div className="absolute top-6 right-6 z-10 bg-white/90 backdrop-blur text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    Ab Hof
                </div>
                <div className="absolute inset-0">
                    {/* Real Image: Gravel/Sand Pile */}
                    <img 
                        src="https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/.20190712_121127.jpg/picture-1600?_=16be65952b0" 
                        alt="Baustoffe Kies Sand" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                        width="800"
                        height="600"
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent"></div>
                </div>
                <div className="absolute bottom-0 left-0 p-8 md:p-10 w-full">
                    <h3 className="text-2xl font-bold text-white mb-2">Baustoffe</h3>
                    <p className="text-slate-200 text-sm font-medium mb-4">Kies, Sand & Splitt direkt zum Mitnehmen oder liefern lassen.</p>
                     <div className="flex items-center gap-2 text-blue-300 font-bold group-hover:gap-4 transition-all text-sm">
                        Sortiment ansehen <ArrowRight size={16} />
                    </div>
                </div>
            </div>

            {/* Card 3: Privat & Gewerbe (Full Width) - Informational / Links to Contact */}
            <div 
                onClick={() => onNavigate('kontakt')}
                className="col-span-1 md:col-span-3 rounded-3xl bg-white border border-slate-100 p-8 md:p-12 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 flex flex-col md:flex-row items-center justify-between gap-8 cursor-pointer"
            >
                <div className="text-center md:text-left max-w-lg">
                    <h3 className="text-2xl font-bold text-secondary mb-2">Privat & Gewerbe</h3>
                    <p className="text-slate-500 font-medium">Wir entsorgen für private Häuslebauer, Gartenprojekte und industrielle Großbaustellen.</p>
                </div>
                
                <div className="flex items-center gap-4 sm:gap-8 md:gap-16 justify-center w-full md:w-auto">
                    <div className="flex flex-col items-center gap-3 text-slate-400 group/icon">
                        <div className="p-4 bg-slate-50 rounded-2xl group-hover/icon:bg-blue-50 group-hover/icon:text-primary transition-colors duration-300">
                             <Home size={28} />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Privat</span>
                    </div>
                    <div className="w-px h-12 bg-slate-100 hidden sm:block"></div>
                     <div className="flex flex-col items-center gap-3 text-slate-400 group/icon">
                        <div className="p-4 bg-slate-50 rounded-2xl group-hover/icon:bg-blue-50 group-hover/icon:text-primary transition-colors duration-300">
                             <Factory size={28} />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Gewerbe</span>
                    </div>
                    <div className="w-px h-12 bg-slate-100 hidden sm:block"></div>
                     <div className="flex flex-col items-center gap-3 text-slate-400 group/icon">
                        <div className="p-4 bg-slate-50 rounded-2xl group-hover/icon:bg-blue-50 group-hover/icon:text-primary transition-colors duration-300">
                             <Award size={28} />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Zertifiziert</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesBento;