import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  onScrollToSection: (id: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, onScrollToSection, currentPage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Opening Hours Logic
  const [status, setStatus] = useState({ text: '', color: '', dot: '' });

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
      const hour = now.getHours();
      const min = now.getMinutes();
      const totalMin = hour * 60 + min;

      // Config: Mon(1)-Fri(5) 07:30 (450) - 16:30 (990)
      // Closing soon starts at 16:00 (960)

      let newStatus = { 
        text: 'Wir öffnen Mo. 07:30', 
        color: 'bg-slate-100 text-slate-500', 
        dot: 'bg-slate-400' 
      };

      if (day >= 1 && day <= 5) {
        if (totalMin >= 450 && totalMin < 960) {
           // Open: 07:30 - 16:00
           newStatus = { text: 'Geöffnet • Rufen Sie an', color: 'bg-green-50 text-green-600', dot: 'bg-green-500' };
        } else if (totalMin >= 960 && totalMin < 990) {
           // Closing Soon: 16:00 - 16:30
           newStatus = { text: 'Gleich Feierabend (bis 16:30)', color: 'bg-orange-50 text-orange-600', dot: 'bg-orange-500' };
        } else if (totalMin < 450) {
           // Before 07:30 on weekday
           newStatus = { text: 'Wir öffnen um 07:30', color: 'bg-slate-100 text-slate-500', dot: 'bg-slate-400' };
        } else {
           // After 16:30 on weekday
           const nextDayText = day === 5 ? 'Mo. 07:30' : 'Morgen 07:30';
           newStatus = { text: `Wir öffnen ${nextDayText}`, color: 'bg-slate-100 text-slate-500', dot: 'bg-slate-400' };
        }
      } else {
        // Weekend
        newStatus = { text: 'Wir öffnen Mo. 07:30', color: 'bg-slate-100 text-slate-500', dot: 'bg-slate-400' };
      }
      setStatus(newStatus);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const isHome = currentPage === 'home';
  const navBackground = !isHome || scrolled || mobileMenuOpen
    ? 'bg-white/90 backdrop-blur-md shadow-sm py-4'
    : 'bg-transparent py-6';

  const logoColor = !isHome || scrolled ? 'text-secondary' : 'text-slate-900';
  const logoSubColor = !isHome || scrolled ? 'text-slate-500' : 'text-slate-700';
  const linkColor = !isHome || scrolled ? 'text-slate-600' : 'text-slate-800';
  const buttonStyle = !isHome || scrolled
    ? 'bg-slate-100 text-secondary hover:bg-slate-200'
    : 'bg-white/50 backdrop-blur text-slate-900 hover:bg-white';

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBackground}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => handleLinkClick('home')} className="flex items-center gap-2 group cursor-pointer border-none bg-transparent">
            <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${logoColor}`}>
              Barnekow <span className={`font-normal ${logoSubColor}`}>Recycling</span>
            </span>
          </button>
          
          {/* Desktop Navigation */}
          <div className={`hidden md:flex items-center gap-8 text-sm font-bold transition-colors duration-300 ${linkColor}`}>
            <button onClick={() => handleLinkClick('home')} className={`hover:text-primary transition-colors cursor-pointer bg-transparent border-none ${currentPage === 'home' ? 'text-primary' : ''}`}>Home</button>
            <button onClick={() => handleLinkClick('container')} className={`hover:text-primary transition-colors cursor-pointer bg-transparent border-none ${currentPage === 'container' ? 'text-primary' : ''}`}>Container</button>
            <button onClick={() => handleLinkClick('baustoffe')} className={`hover:text-primary transition-colors cursor-pointer bg-transparent border-none ${currentPage === 'baustoffe' ? 'text-primary' : ''}`}>Baustoffe</button>
            <button onClick={() => handleLinkClick('aktuelles')} className={`hover:text-primary transition-colors cursor-pointer bg-transparent border-none ${currentPage === 'aktuelles' ? 'text-primary' : ''}`}>Aktuelles</button>
            <button onClick={() => handleLinkClick('ueber-uns')} className={`hover:text-primary transition-colors cursor-pointer bg-transparent border-none ${currentPage === 'ueber-uns' ? 'text-primary' : ''}`}>Über uns</button>
            <button onClick={() => handleLinkClick('kontakt')} className={`hover:text-primary transition-colors cursor-pointer bg-transparent border-none ${currentPage === 'kontakt' ? 'text-primary' : ''}`}>Kontakt</button>
            
            {/* Shop Link */}
            <button onClick={() => handleLinkClick('shop')} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors text-xs font-bold uppercase tracking-wide opacity-80 hover:opacity-100">
               <ShoppingBag size={12} />
               Online Shop
            </button>
          </div>

          {/* Action Button & Status Badge */}
          <div className="hidden md:flex flex-col items-end gap-1.5">
            {/* Dynamic Status Badge */}
            {status.text && (
              <div className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide transition-colors duration-300 ${status.color}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${status.dot} animate-pulse`}></div>
                {status.text}
              </div>
            )}

            <a 
              href="tel:05024880715" 
              className={`flex items-center gap-2 border border-transparent px-6 py-3 rounded-2xl font-bold transition-all duration-300 hover:scale-105 active:scale-95 ${buttonStyle}`}
            >
              <Phone size={18} className="text-primary" />
              <span>05024 / 880 715</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            {/* Mobile Status Dot (Simple) */}
            <div className={`w-2.5 h-2.5 rounded-full ${status.dot} animate-pulse`}></div>

            <button 
              className={`p-2 rounded-lg transition-colors ${!isHome || scrolled ? 'text-slate-600 hover:bg-slate-50' : 'text-slate-800 hover:bg-white/20'}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden overflow-y-auto">
          <div className="flex flex-col gap-6 text-lg font-medium text-slate-800 pb-10">
            <button onClick={() => handleLinkClick('home')} className="text-left border-b border-slate-100 pb-4">Home</button>
            <button onClick={() => handleLinkClick('container')} className="text-left border-b border-slate-100 pb-4">Container</button>
            <button onClick={() => handleLinkClick('baustoffe')} className="text-left border-b border-slate-100 pb-4">Baustoffe</button>
            <button onClick={() => handleLinkClick('aktuelles')} className="text-left border-b border-slate-100 pb-4">Aktuelles</button>
            <button onClick={() => handleLinkClick('ueber-uns')} className="text-left border-b border-slate-100 pb-4">Über uns</button>
            <button onClick={() => handleLinkClick('kontakt')} className="text-left border-b border-slate-100 pb-4">Kontakt</button>
            <button onClick={() => handleLinkClick('shop')} className="text-left border-b border-slate-100 pb-4 flex items-center gap-2 text-primary">
                <ShoppingBag size={16} /> Online Shop
            </button>
            
            <div className="mt-4">
              {/* Mobile Full Status Badge */}
              <div className={`inline-flex px-3 py-1.5 rounded-full items-center gap-2 text-xs font-bold uppercase tracking-wide mb-4 ${status.color}`}>
                <div className={`w-2 h-2 rounded-full ${status.dot} animate-pulse`}></div>
                {status.text}
              </div>

              <a 
                href="tel:05024880715" 
                className="flex justify-center items-center gap-2 bg-primary text-white px-5 py-4 rounded-2xl font-bold shadow-lg shadow-blue-500/20"
              >
                <Phone size={20} />
                <span>05024 / 880 715</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;