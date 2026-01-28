import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar, X, ChevronRight } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    category: "Intern",
    date: "März 2026",
    title: "Neuzugang im Fuhrpark: Unser neuer Absetzkipper.",
    image: "https://lh3.googleusercontent.com/p/AF1QipOCu7d052DnQdbsYvV28FQu4O1QF1kB-lsdx8dD=s1360-w1360-h1020-rw",
    content: "Wir freuen uns, unseren Fuhrpark zu erweitern! Der neue Absetzkipper ist da und ab sofort für Ihre Projekte einsatzbereit. Mit modernster Euro-6-Norm Technik reduzieren wir nicht nur unseren CO2-Fußabdruck, sondern erhöhen auch unsere Flexibilität bei der Containergestellung. Dank des leistungsstarken Krans können wir nun auch an schwer zugänglichen Stellen präzise abladen. Dieser Neuzugang ist Teil unserer kontinuierlichen Investition in Qualität und Zuverlässigkeit für unsere Kunden in Drakenburg und Umgebung."
  },
  {
    id: 2,
    category: "Info",
    date: "Februar 2026",
    title: "Grünschnitt-Saison startet: Jetzt Container bestellen.",
    image: "https://www.breisgau-hochschwarzwald.de/site/Breisgau-Hochschwarzwald-ROOT/get/params_E1592549404/294485/Gr%C3%BCnschnitt-Sammelstelle%20Breisach.jpg",
    content: "Der Frühling naht und die Gärten erwachen zum Leben. Das bedeutet: Es ist Zeit für den Rückschnitt von Hecken und Bäumen. Ab sofort bieten wir wieder unsere speziellen Grünschnitt-Konditionen an. Bestellen Sie jetzt Ihren Container für Gartenabfälle vor, um Engpässe zu vermeiden. Wir kümmern uns um die fachgerechte Kompostierung und Verwertung. Egal ob kleine Menge oder Großprojekt – wir haben die passende Containergröße für Ihren Garteneinsatz."
  },
  {
    id: 3,
    category: "Tipps",
    date: "Januar 2026",
    title: "Kies oder Splitt? Welcher Stein für Ihre Einfahrt?",
    image: "https://www.aco-selbstbau.de/fileadmin/_processed_/e/0/csm_ACO_Kiesstabilisierung_Haus_Philipp_Glaser_kleiner_8ec213832b.jpg?fileVersion=1669238519",
    content: "Die Wahl des richtigen Materials für die Einfahrt ist oft gar nicht so leicht. Kies (runde Steine) wirkt natürlicher, kann aber bei Belastung leichter 'wegrollen'. Splitt (gebrochene Steine) verzahnt sich besser und bietet eine stabilere Oberfläche, ideal für PKW-Stellplätze. In diesem Ratgeber erklären wir Ihnen die Vor- und Nachteile beider Materialien und zeigen Ihnen, welche Körnung für welchen Untergrund am besten geeignet ist. Besuchen Sie uns auch gerne vor Ort, um die Materialien 'in echt' zu sehen."
  }
];

const NewsSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<typeof newsItems[0] | null>(null);

  // Lock body scroll when popup is open
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedItem]);

  const getCategoryColor = (cat: string) => {
    switch(cat) {
      case 'Intern': return 'bg-blue-600 text-white';
      case 'Tipps': return 'bg-green-600 text-white';
      case 'Info': return 'bg-amber-500 text-white';
      default: return 'bg-slate-800 text-white';
    }
  };

  return (
    <>
      <section id="aktuelles" className="bg-slate-50 py-24 border-t border-slate-100 relative">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-slate-200 pb-8">
            <div>
              <span className="inline-block text-primary font-bold tracking-wide uppercase text-sm mb-4">Aktuelles</span>
              <h2 className="text-4xl md:text-6xl font-black text-secondary tracking-tighter uppercase leading-[0.9]">
                Das Neueste <br/><span className="text-slate-400">vom Hof.</span>
              </h2>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 font-bold text-primary hover:gap-3 transition-all">
              Alle Artikel ansehen <ArrowRight size={20} />
            </a>
          </div>

          {/* Editorial Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:h-[600px]">
            
            {/* FEATURE STORY (Left - Span 7) */}
            <div 
              onClick={() => setSelectedItem(newsItems[0])}
              className="lg:col-span-7 relative group rounded-[2rem] overflow-hidden cursor-pointer shadow-xl h-[400px] lg:h-full"
            >
              <img 
                src={newsItems[0].image} 
                alt={newsItems[0].title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                width="800"
                height="600"
              />
              {/* Heavy Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
                <div className="flex items-center gap-4 mb-4">
                   <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getCategoryColor(newsItems[0].category)}`}>
                      {newsItems[0].category}
                   </span>
                   <span className="text-slate-300 text-sm font-medium flex items-center gap-2">
                      <Calendar size={14} /> {newsItems[0].date}
                   </span>
                </div>
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight group-hover:underline decoration-2 underline-offset-8 decoration-primary/80">
                  {newsItems[0].title}
                </h3>
                <div className="flex items-center gap-2 text-white font-bold group-hover:gap-4 transition-all">
                  Zum Artikel <ArrowRight size={20} />
                </div>
              </div>
            </div>

            {/* SIDE STORIES (Right - Span 5) */}
            <div className="lg:col-span-5 flex flex-col gap-6 h-full">
               {newsItems.slice(1).map((item) => (
                 <div 
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className="flex-1 bg-white rounded-3xl p-4 flex gap-6 border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 cursor-pointer group h-auto"
                 >
                    {/* Small Image (Left) */}
                    <div className="w-1/3 relative overflow-hidden rounded-2xl h-full min-h-[140px]">
                       <img 
                         src={item.image} 
                         alt={item.title} 
                         className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                         loading="lazy"
                         decoding="async"
                         width="800"
                         height="600"
                       />
                       <div className="absolute top-2 left-2">
                           <span className={`inline-block px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${getCategoryColor(item.category)}`}>
                             {item.category}
                           </span>
                       </div>
                    </div>

                    {/* Content (Right) */}
                    <div className="w-2/3 flex flex-col justify-center py-2 pr-2">
                       <span className="text-xs font-bold text-slate-400 mb-2 flex items-center gap-1">
                          <Calendar size={12} /> {item.date}
                       </span>
                       <h3 className="text-xl font-bold text-secondary mb-3 leading-snug group-hover:text-primary transition-colors line-clamp-3">
                         {item.title}
                       </h3>
                       <div className="mt-auto flex items-center gap-1 text-sm font-bold text-slate-400 group-hover:text-primary transition-colors">
                          Lesen <ChevronRight size={16} />
                       </div>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          {/* Mobile Button */}
          <div className="mt-12 text-center md:hidden">
             <a href="#" className="inline-flex items-center gap-2 font-bold text-primary hover:gap-3 transition-all">
              Alle Artikel ansehen <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Modal Popup (Split-Screen Design) */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-secondary/90 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedItem(null)}
          ></div>
          
          {/* Split-Screen Content Container */}
          <div className="bg-white rounded-2xl w-full max-w-5xl h-auto max-h-[90vh] md:max-h-[600px] overflow-hidden relative shadow-2xl animate-fade-in-up flex flex-col md:grid md:grid-cols-5">
            
            {/* Left Side: Image Area (Span 2) */}
            <div className="relative md:col-span-2 h-64 md:h-full w-full">
               <img 
                 src={selectedItem.image} 
                 alt={selectedItem.title} 
                 className="w-full h-full object-cover"
                 loading="lazy"
                 decoding="async"
                 width="800"
                 height="600"
               />
               {/* Overlay Gradient (Subtle) */}
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:bg-gradient-to-b md:from-black/10 md:to-transparent"></div>
               
               {/* Tag Top-Left */}
               <div className={`absolute top-6 left-6 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm ${getCategoryColor(selectedItem.category)}`}>
                 {selectedItem.category}
               </div>
            </div>

            {/* Right Side: Content Area (Span 3) */}
            <div className="relative md:col-span-3 bg-white flex flex-col h-full overflow-hidden">
                {/* Close Button (Floating Top Right of Content) */}
                <div className="absolute top-4 right-4 z-10">
                    <button 
                        onClick={() => setSelectedItem(null)}
                        className="p-2 rounded-full text-slate-400 hover:bg-slate-100 hover:text-secondary transition-colors cursor-pointer"
                        aria-label="Schließen"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Scrollable Content Wrapper */}
                <div className="p-8 md:p-10 overflow-y-auto flex-grow custom-scrollbar">
                    
                    {/* Date */}
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                        <Calendar size={14} />
                        {selectedItem.date}
                    </div>
                    
                    {/* Headline */}
                    <h2 className="text-3xl font-extrabold text-slate-900 leading-tight mb-6">
                        {selectedItem.title}
                    </h2>
                    
                    {/* Body Text */}
                    <div className="prose prose-slate prose-p:text-slate-600 prose-p:leading-relaxed max-w-none mb-8">
                        <p>{selectedItem.content}</p>
                        <p className="mt-4 text-sm font-bold text-secondary">
                          Für weitere Informationen oder eine persönliche Beratung stehen wir Ihnen gerne zur Verfügung.
                        </p>
                    </div>

                    {/* CTA Button */}
                    <div className="mt-auto pt-6 border-t border-slate-100">
                        <a 
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                setSelectedItem(null);
                                // Scroll logic similar to other components
                                const el = document.getElementById('container-berater') || document.getElementById('container'); 
                                if (el) {
                                    const top = el.getBoundingClientRect().top + window.scrollY - 100;
                                    window.scrollTo({ top, behavior: 'smooth' });
                                }
                            }}
                            className="inline-flex items-center justify-center gap-2 bg-secondary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary transition-all shadow-lg shadow-slate-200 w-full md:w-auto group cursor-pointer"
                        >
                            <span>Jetzt Container anfragen</span>
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NewsSection;