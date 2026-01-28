import React from 'react';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import CustomMap from './CustomMap';

interface FooterProps {
  onNavigate: (page: string) => void;
  onScrollToSection: (id: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, onScrollToSection }) => {
  const handlePageLink = (page: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(page);
  };

  const handleScrollLink = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    onScrollToSection(id);
  };

  return (
    <footer id="kontakt" className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            {/* Brand Column */}
            <div className="space-y-6">
                 <a href="#" onClick={(e) => handleScrollLink('start', e)} className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                    <span className="font-bold text-xl">B</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-secondary">
                    Barnekow <span className="font-normal text-slate-500">Recycling</span>
                    </span>
                </a>
                <p className="text-slate-500 leading-relaxed font-medium">
                    Ihr zertifizierter Entsorgungsfachbetrieb.
                    <br />
                    Wir schaffen Platz für Neues.
                </p>
                <div className="inline-flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-xs font-bold text-green-700 shadow-sm">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                   Zertifizierter Fachbetrieb
                </div>
            </div>

            {/* Navigation Column */}
            <div>
              <h4 className="font-bold text-secondary text-lg mb-6">Menu</h4>
              <ul className="space-y-4">
                <li><button onClick={(e) => handleScrollLink('start', e)} className="text-slate-500 hover:text-primary transition-colors font-medium">Home</button></li>
                <li><button onClick={(e) => handleScrollLink('container', e)} className="text-slate-500 hover:text-primary transition-colors font-medium">Dienstleistungen</button></li>
                <li><button onClick={(e) => handleScrollLink('aktuelles', e)} className="text-slate-500 hover:text-primary transition-colors font-medium">Aktuelles</button></li>
                <li><button onClick={(e) => handleScrollLink('ueber-uns', e)} className="text-slate-500 hover:text-primary transition-colors font-medium">Über uns</button></li>
                <li><button onClick={(e) => handleScrollLink('kontakt', e)} className="text-slate-500 hover:text-primary transition-colors font-medium">Kontakt</button></li>
              </ul>
            </div>

            {/* Kontakt & Adresse Column (Merged) */}
            <div className="flex flex-col h-full">
                <h4 className="font-bold text-secondary text-lg mb-6">Kontakt</h4>
                <div className="space-y-6 mb-6">
                    <div>
                      <a href="tel:05024880715" className="block text-2xl font-black text-primary hover:text-primary-dark transition-colors tracking-tight">
                          05024 / 880 715
                      </a>
                      <a href="mailto:info@barnekow-recycling.de" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-medium mt-2">
                          <Mail size={16} /> info@barnekow-recycling.de
                      </a>
                    </div>
                    
                    <div className="flex items-start gap-3 text-slate-500 text-sm font-medium">
                        <MapPin size={18} className="shrink-0 mt-1" />
                        <div>
                            Barnekow Recycling GmbH<br />
                            Verdener Landstr. 41<br />
                            31623 Drakenburg
                        </div>
                    </div>
                </div>
                
                {/* Embedded Mini Map */}
                <CustomMap className="w-full h-40 rounded-2xl border border-slate-200 shadow-sm mt-auto" />
            </div>

            {/* Öffnungszeiten Column */}
             <div>
                <h4 className="font-bold text-secondary text-lg mb-6">Öffnungszeiten</h4>
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Mo - Do</span>
                        <span className="font-bold text-secondary bg-slate-100 px-2 py-1 rounded">07:30 - 16:30</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Freitag</span>
                        <span className="font-bold text-secondary bg-slate-100 px-2 py-1 rounded">07:30 - 16:30</span>
                    </div>
                     <div className="h-px bg-slate-100 my-2"></div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-400">Samstag</span>
                        <span className="text-slate-400 font-medium px-2 py-1">Geschlossen</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-slate-400">
            <p>© {new Date().getFullYear()} Barnekow Recycling GmbH.</p>
            <div className="flex gap-8">
                <a href="#" onClick={(e) => handlePageLink('impressum', e)} className="hover:text-secondary transition-colors">Impressum</a>
                <a href="#" onClick={(e) => handlePageLink('datenschutz', e)} className="hover:text-secondary transition-colors">Datenschutz</a>
                <a href="#" onClick={(e) => handlePageLink('agb', e)} className="hover:text-secondary transition-colors">AGB</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;