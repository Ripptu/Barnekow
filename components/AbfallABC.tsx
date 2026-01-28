import React, { useState, useMemo } from 'react';
import { Search, CheckCircle2, AlertTriangle, XCircle, ArrowRight } from 'lucide-react';

interface WasteItem {
  name: string;
  status: 'allowed' | 'warning' | 'forbidden';
  info: string;
}

const wasteData: WasteItem[] = [
  // Allowed
  { name: 'Bauschutt (Rein)', status: 'allowed', info: 'Ziegel, Beton, Fliesen, Keramik. Ohne Anhaftungen.' },
  { name: 'Beton / Betonaufbruch', status: 'allowed', info: 'Sauberer Beton, auch mit Bewehrung.' },
  { name: 'Ziegelsteine', status: 'allowed', info: 'Mauerwerk, Dachziegel (Ton).' },
  { name: 'Keramik / Fliesen', status: 'allowed', info: 'Waschbecken, Toilettenschüsseln, Wandfliesen.' },
  { name: 'Mutterboden / Erde', status: 'allowed', info: 'Naturboden, Sand, Steine.' },
  { name: 'Holz (A1-A3)', status: 'allowed', info: 'Paletten, Möbelholz, Dielen, Verschnitt (unbehandelt/lackiert).' },
  { name: 'Grünschnitt', status: 'allowed', info: 'Äste, Laub, Rasenschnitt, Wurzeln (ohne Erde).' },
  { name: 'Altmetall / Schrott', status: 'allowed', info: 'Rohre, Träger, Heizkörper, Kabel.' },
  { name: 'Glas (Fenster)', status: 'allowed', info: 'Flachglas (ohne Rahmen meist günstiger).' },
  { name: 'Papier / Pappe', status: 'allowed', info: 'Kartons, Verpackungen.' },
  { name: 'Gipskarton (Sortenrein)', status: 'allowed', info: 'Rigipsplatten (muss oft getrennt gesammelt werden).' },
  
  // Warning
  { name: 'Baumischabfall', status: 'warning', info: 'Mix aus Folie, Holz, Papier, Restmüll. Teurer als Bauschutt.' },
  { name: 'Ytong / Porenbeton', status: 'warning', info: 'Muss oft getrennt von Bauschutt entsorgt werden.' },
  { name: 'Gips / Rigips (im Mix)', status: 'warning', info: 'Darf nur in geringen Mengen in den Baumischabfall.' },
  { name: 'Folie / Kunststoffe', status: 'warning', info: 'Verpackungsfolien (bestenfalls sortenrein sammeln).' },
  { name: 'Teppichboden', status: 'warning', info: 'Gilt oft als Baumischabfall oder Sperrmüll.' },
  { name: 'Tapetenreste', status: 'warning', info: 'Kommen in den Baumischabfall.' },
  
  // Forbidden
  { name: 'Dämmwolle (KMF)', status: 'forbidden', info: 'Gefährlicher Abfall! Nur in speziellen KMF-Säcken.' },
  { name: 'Asbest / Eternit', status: 'forbidden', info: 'Gesundheitsgefahr! Nur in Big-Bags nach Vorschrift.' },
  { name: 'Dachpappe (Teerhaltig)', status: 'forbidden', info: 'Sonderabfall. Nicht in den Bauschutt!' },
  { name: 'Autoreifen', status: 'forbidden', info: 'Nicht im Container erlaubt. Separate Abgabe.' },
  { name: 'Flüssige Lacke / Farben', status: 'forbidden', info: 'Sondermüll. Nur ausgehärtet entsorgbar.' },
  { name: 'Holz A4 (Außenbereich)', status: 'forbidden', info: 'Jägerzäune, Bahnschwellen (imprägniert). Sondermüll.' },
  { name: 'Elektrogeräte', status: 'forbidden', info: 'Kühlschränke, TV etc. gehören zum Wertstoffhof.' },
  { name: 'Batterien / Akkus', status: 'forbidden', info: 'Brandgefahr! Niemals in den Container.' },
];

const AbfallABC: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = useMemo(() => {
    if (!searchTerm) return [];
    return wasteData.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.info.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleTagClick = (tag: string) => {
    setSearchTerm(tag);
  };

  const getStatusConfig = (status: WasteItem['status']) => {
    switch (status) {
      case 'allowed': 
        return {
          icon: <CheckCircle2 className="text-green-500 shrink-0" size={28} />,
          border: 'border-green-100',
          bg: 'bg-white hover:border-green-300 hover:shadow-green-100/50',
          badge: 'bg-green-100 text-green-700',
          text: 'Erlaubt'
        };
      case 'warning': 
        return {
          icon: <AlertTriangle className="text-yellow-500 shrink-0" size={28} />,
          border: 'border-yellow-100',
          bg: 'bg-white hover:border-yellow-300 hover:shadow-yellow-100/50',
          badge: 'bg-yellow-100 text-yellow-800',
          text: 'Achtung'
        };
      case 'forbidden': 
        return {
          icon: <XCircle className="text-red-500 shrink-0" size={28} />,
          border: 'border-red-100',
          bg: 'bg-red-50/30 hover:border-red-300 hover:shadow-red-100/50',
          badge: 'bg-red-100 text-red-700',
          text: 'Verboten'
        };
    }
  };

  return (
    <section id="abfall-abc" className="py-24 bg-slate-50 relative z-20 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-bold tracking-wide uppercase text-sm mb-4 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
            Abfall-ABC
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-secondary mb-4 tracking-tight">
            Das Barnekow Abfall-ABC.
          </h2>
          <p className="text-xl text-slate-500 font-medium">
            Unsicher, was in den Container darf? Einfach eintippen.
          </p>

          {/* Massive Search Input */}
          <div className="mt-12 relative group max-w-2xl mx-auto">
            <input 
              type="text" 
              placeholder="Suche nach Material (z.B. Ziegel, Dämmung, Reifen)..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-6 py-6 text-xl rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:scale-[1.02] transition-all duration-300 placeholder:text-slate-300 text-secondary font-medium"
            />
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={28} />
          </div>
        </div>

        {/* Content Area */}
        <div className="max-w-5xl mx-auto min-h-[300px]">
          
          {/* Initial State: Empty Search */}
          {searchTerm.length === 0 && (
            <div className="flex flex-col items-center justify-center pt-8 animate-fade-in">
              <p className="text-slate-400 font-medium mb-6 text-sm uppercase tracking-wider">Oft gesucht:</p>
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => handleTagClick('Bauschutt')}
                  className="bg-white border border-slate-200 hover:border-primary hover:text-primary px-6 py-3 rounded-full text-slate-600 font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                >
                  🧱 Bauschutt
                </button>
                <button 
                  onClick={() => handleTagClick('Grünschnitt')}
                  className="bg-white border border-slate-200 hover:border-primary hover:text-primary px-6 py-3 rounded-full text-slate-600 font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                >
                  🌳 Grünschnitt
                </button>
                <button 
                  onClick={() => handleTagClick('Holz')}
                  className="bg-white border border-slate-200 hover:border-primary hover:text-primary px-6 py-3 rounded-full text-slate-600 font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                >
                  🪵 Altholz
                </button>
              </div>
            </div>
          )}

          {/* Active State: Results Grid */}
          {searchTerm.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
              {filteredItems.map((item, idx) => {
                const config = getStatusConfig(item.status);
                return (
                  <div 
                    key={idx} 
                    className={`p-6 rounded-2xl border-2 transition-all duration-300 shadow-sm ${config.bg} ${config.border}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-bold text-xl text-secondary">{item.name}</h3>
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${config.badge}`}>
                            {config.text}
                          </span>
                        </div>
                      </div>
                      {config.icon}
                    </div>
                    <p className="text-slate-600 font-medium leading-relaxed">
                      {item.info}
                    </p>
                  </div>
                );
              })}

              {filteredItems.length === 0 && (
                <div className="col-span-full text-center py-12">
                   <div className="inline-block p-8 rounded-3xl bg-white border border-slate-100 shadow-lg">
                      <p className="text-slate-500 font-medium text-lg mb-4">
                        Kein Material gefunden für "<span className="text-secondary font-bold">{searchTerm}</span>".
                      </p>
                      <a href="tel:05024880715" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
                        Rufen Sie uns kurz an <ArrowRight size={18} />
                      </a>
                   </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
      <style>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default AbfallABC;