import React, { useState } from 'react';
import { 
  Check, RefreshCcw, X,
  Hammer, Trees, Sofa, Layers, 
  Car, Truck, Home, Phone, Mail,
  Info, ArrowRight, Search
} from 'lucide-react';

const ContainerAdvisor: React.FC = () => {
  const [step, setStep] = useState(1);
  const [wasteType, setWasteType] = useState<string | null>(null);
  const [amount, setAmount] = useState<string | null>(null);

  // Scroll helper - Smart Desktop-Only Smooth Scroll
  const scrollToAbfallABC = () => {
    const el = document.getElementById('abfall-abc');
    if (el) {
      const headerOffset = 100;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      const isMobile = window.innerWidth < 768;
      
      window.scrollTo({ 
        top: offsetPosition, 
        behavior: isMobile ? 'auto' : 'smooth' 
      });
    }
  };

  const reset = () => {
    setStep(1);
    setWasteType(null);
    setAmount(null);
  };

  const handleNextStep = () => {
    if (step === 1 && wasteType) setStep(2);
    if (step === 2 && amount) setStep(3);
  };

  const handleAmountSelect = (amt: string) => {
    setAmount(amt);
    setStep(3); // Keep auto-advance for step 2 (simple amount)
  };

  const getRecommendation = () => {
    if (!wasteType || !amount) return null;

    let title = "";
    let description = "";
    let size = "";
    
    // Recommendation Logic
    if (wasteType === 'bauschutt') {
        if (amount === 'small') { 
            size = "5m³ Absetzcontainer"; 
            title = "Der Kompakte"; 
            description = "Ideal für kleine Renovierungen im Bad oder WC. Passt in fast jede Einfahrt.";
        } else if (amount === 'medium') { 
            size = "7m³ Absetzcontainer"; 
            title = "Der Allrounder"; 
            description = "Unser Standard für Bauschutt. Perfekt für Abbrucharbeiten oder Sanierungen.";
        } else { 
            size = "10m³ Absetzcontainer"; 
            title = "Das Schwergewicht"; 
            description = "Für größere Abbruchprojekte. Bitte beachten Sie das Gewicht bei reinen Erdmassen.";
        }
    } else {
        // Green, Bulky, Mix (Lighter materials)
        if (amount === 'small') { 
            size = "5m³ - 7m³ Container"; 
            title = "Ideal für den Garten"; 
            description = "Ausreichend für den jährlichen Hecken- und Baumschnitt eines normalen Gartens.";
        } else if (amount === 'medium') { 
            size = "10m³ Absetzcontainer"; 
            title = "Viel Platz"; 
            description = "Für Haushaltsauflösungen oder umfangreiche Gartenumgestaltungen.";
        } else { 
            size = "20m³ - 40m³ Abrollcontainer"; 
            title = "Die Großraumlösung"; 
            description = "Für komplette Entkernungen, große Rodungen oder Gewerbeabfälle.";
        }
    }

    return { size, title, description };
  };

  const recommendation = getRecommendation();

  return (
    <section id="container-berater" className="py-24 bg-slate-50 relative overflow-hidden border-t border-slate-200">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-green-100/40 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
            <div className="text-center mb-12">
                <span className="inline-block text-primary font-bold tracking-wide uppercase text-sm mb-4 bg-white px-4 py-2 rounded-full shadow-sm">
                    Container Berater
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-secondary tracking-tight">
                    Finden Sie den perfekten Container.
                </h2>
                <p className="mt-4 text-slate-500 text-lg">
                    Beantworten Sie zwei Fragen und wir empfehlen Ihnen die passende Größe.
                </p>
            </div>

            <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden min-h-[600px] flex flex-col transition-all duration-500">
                
                {/* Progress Bar */}
                <div className="h-1.5 bg-slate-100 w-full flex">
                    <div 
                        className="h-full bg-primary transition-all duration-700 ease-out"
                        style={{ width: step === 1 ? '33%' : step === 2 ? '66%' : '100%' }}
                    ></div>
                </div>

                <div className="p-6 md:p-12 flex-grow flex flex-col justify-center relative">
                    
                    {/* STEP 1: Waste Type */}
                    {step === 1 && (
                        <div className="animate-fade-in w-full h-full flex flex-col">
                            <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-secondary">Was möchten Sie entsorgen?</h3>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                                <SmartWasteCard 
                                    id="bauschutt"
                                    icon={<Hammer size={28} />} 
                                    label="Bauschutt" 
                                    sub="Steine, Beton, Fliesen"
                                    badge="€ Am günstigsten"
                                    badgeColor="bg-green-100 text-green-700"
                                    isSelected={wasteType === 'bauschutt'}
                                    onSelect={() => setWasteType('bauschutt')}
                                    delay={0}
                                    allowed={["Ziegel", "Mauerwerk", "Beton", "Fliesen", "Keramik"]}
                                    forbidden={["Ytong", "Gips", "Holz", "Folie", "Erde"]}
                                />
                                <SmartWasteCard 
                                    id="gruen"
                                    icon={<Trees size={28} />} 
                                    label="Grünschnitt" 
                                    sub="Gartenabfälle"
                                    badge="€ Günstig"
                                    badgeColor="bg-green-100 text-green-700"
                                    isSelected={wasteType === 'gruen'}
                                    onSelect={() => setWasteType('gruen')}
                                    delay={100}
                                    allowed={["Äste (bis 15cm)", "Laub", "Rasen", "Sträucher"]}
                                    forbidden={["Wurzelstöcke", "Erde", "Steine", "Plastik"]}
                                />
                                <SmartWasteCard 
                                    id="baumisch"
                                    icon={<Layers size={28} />} 
                                    label="Baumisch" 
                                    sub="Renovierungsmix"
                                    badge="€€ Allrounder"
                                    badgeColor="bg-yellow-100 text-yellow-800"
                                    isSelected={wasteType === 'baumisch'}
                                    onSelect={() => setWasteType('baumisch')}
                                    delay={200}
                                    allowed={["Tapeten", "Rohre", "Holz", "Kabel", "Kunststoffe"]}
                                    forbidden={["Dämmwolle", "Asbest", "Farben", "Teerpappe"]}
                                />
                                <SmartWasteCard 
                                    id="sperr"
                                    icon={<Sofa size={28} />} 
                                    label="Sperrmüll" 
                                    sub="Entrümpelung"
                                    badge="€€ Wohnungsauflösung"
                                    badgeColor="bg-blue-100 text-blue-800"
                                    isSelected={wasteType === 'sperr'}
                                    onSelect={() => setWasteType('sperr')}
                                    delay={300}
                                    allowed={["Möbel", "Teppiche", "Matratzen", "Einrichtung"]}
                                    forbidden={["E-Geräte", "Bauabfall", "Autoreifen", "Chemie"]}
                                />
                            </div>

                            {/* Helpers & Actions */}
                            <div className="flex flex-col items-center gap-8 mt-auto">
                                <button 
                                    onClick={scrollToAbfallABC}
                                    className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors text-sm font-medium group"
                                >
                                    <Search size={16} />
                                    <span>Nicht sicher, was das ist? <span className="underline decoration-slate-300 group-hover:decoration-primary">Nutzen Sie unser Abfall-ABC.</span></span>
                                </button>

                                <div className="h-px w-full max-w-xs bg-slate-100"></div>

                                <button
                                    onClick={handleNextStep}
                                    disabled={!wasteType}
                                    className={`
                                        flex items-center gap-2 px-10 py-4 rounded-full font-bold text-lg transition-all duration-300
                                        ${wasteType 
                                            ? 'bg-primary text-white shadow-xl shadow-blue-500/20 hover:bg-primary-dark hover:scale-105 active:scale-95' 
                                            : 'bg-slate-100 text-slate-300 cursor-not-allowed'}
                                    `}
                                >
                                    Weiter
                                    <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* STEP 2: Amount */}
                    {step === 2 && (
                        <div className="animate-fade-in w-full h-full flex flex-col">
                            <button 
                                onClick={() => setStep(1)} 
                                className="absolute top-0 left-0 text-sm text-slate-400 hover:text-secondary font-bold flex items-center gap-1 transition-colors p-4"
                            >
                                ← Zurück
                            </button>
                            <h3 className="text-2xl md:text-3xl font-bold text-center mb-10 text-secondary mt-8">Wie viel ungefähr?</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                <OptionCard 
                                    icon={<Car size={36} />} 
                                    label="Kleine Menge" 
                                    sub="Passt in einen Kombi"
                                    onClick={() => handleAmountSelect('small')} 
                                    delay={0}
                                />
                                <OptionCard 
                                    icon={<Truck size={36} />} 
                                    label="Mittlere Menge" 
                                    sub="1-2 PKW-Anhänger"
                                    onClick={() => handleAmountSelect('medium')} 
                                    delay={100}
                                />
                                <OptionCard 
                                    icon={<Home size={36} />} 
                                    label="Große Menge" 
                                    sub="Halbes Haus / Entrümpelung"
                                    onClick={() => handleAmountSelect('large')} 
                                    delay={200}
                                />
                            </div>
                        </div>
                    )}

                    {/* STEP 3: Result */}
                    {step === 3 && recommendation && (
                        <div className="text-center animate-fade-in w-full">
                             <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm ring-4 ring-green-50 animate-bounce-short">
                                <Check size={40} strokeWidth={3} />
                             </div>
                             
                             <h3 className="text-lg font-bold text-slate-400 uppercase tracking-wider mb-2">Unsere Empfehlung</h3>
                             <h2 className="text-4xl md:text-5xl font-black text-secondary mb-4">{recommendation.size}</h2>
                             
                             <div className="bg-slate-50 rounded-2xl p-6 max-w-lg mx-auto mb-10 border border-slate-100">
                                <p className="text-xl text-primary font-bold mb-2">{recommendation.title}</p>
                                <p className="text-slate-500 font-medium">{recommendation.description}</p>
                             </div>
                             
                             <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <button 
                                    onClick={() => setStep(4)}
                                    className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-blue-600/20 hover:scale-105 active:scale-95 cursor-pointer"
                                >
                                    Jetzt anfragen
                                </button>
                                <button onClick={reset} className="flex items-center gap-2 px-6 py-4 rounded-xl font-bold text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer">
                                    <RefreshCcw size={18} /> Neu starten
                                </button>
                             </div>
                        </div>
                    )}

                    {/* STEP 4: Contact Options */}
                    {step === 4 && recommendation && (
                        <div className="animate-fade-in w-full flex flex-col items-center text-center">
                            {/* Back Link - Minimal X */}
                            <button 
                                onClick={() => setStep(3)} 
                                className="absolute top-6 left-6 p-2 text-slate-400 hover:text-secondary hover:bg-slate-100 rounded-full transition-all cursor-pointer"
                                aria-label="Zurück"
                            >
                                <X size={24} />
                            </button>

                            <h2 className="text-3xl md:text-4xl font-black text-secondary mb-4 mt-8">Anfrage für {recommendation.size}</h2>
                            <p className="text-slate-500 text-lg mb-10 max-w-md mx-auto">
                                Wir haben den Container für Sie reserviert. Wie möchten Sie bestellen?
                            </p>

                            <div className="flex flex-col gap-4 w-full max-w-sm mx-auto">
                                {/* Primary Phone Button */}
                                <a 
                                    href="tel:05024880715" 
                                    className="w-full bg-green-600 text-white px-8 py-5 rounded-2xl font-bold text-xl hover:bg-green-700 transition-all shadow-xl shadow-green-600/20 hover:scale-105 active:scale-95 flex items-center justify-center gap-3 animate-pulse cursor-pointer no-underline"
                                >
                                    <Phone size={24} />
                                    Jetzt anrufen
                                </a>
                                <div className="text-center text-xs font-bold text-slate-400 -mt-2 mb-2">05024 / 880 715</div>
                                
                                {/* Secondary Email Button */}
                                <a 
                                    href={`mailto:info@barnekow-recycling.de?subject=Anfrage ${recommendation.size}`}
                                    className="w-full bg-white text-secondary border-2 border-slate-100 px-8 py-5 rounded-2xl font-bold text-lg hover:border-slate-300 hover:bg-slate-50 transition-all flex items-center justify-center gap-3 cursor-pointer no-underline"
                                >
                                    <Mail size={24} />
                                    Schriftliches Angebot
                                </a>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
        <style>{`
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in {
                animation: fadeIn 0.5s ease-out forwards;
            }
            @keyframes bounceShort {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
            }
            .animate-bounce-short {
                animation: bounceShort 0.5s ease-in-out;
            }
        `}</style>
    </section>
  );
};

// --- Sub-Components ---

// 1. Simple Card (Used for Step 2)
interface OptionProps {
    icon: React.ReactNode;
    label: string;
    sub: string;
    onClick: () => void;
    delay: number;
}
const OptionCard: React.FC<OptionProps> = ({ icon, label, sub, onClick, delay }) => (
    <button 
        onClick={onClick}
        style={{ animationDelay: `${delay}ms` }}
        className="animate-fade-in opacity-0 flex flex-col items-center justify-center p-8 border-2 border-slate-100 rounded-3xl hover:border-primary/30 hover:bg-blue-50/50 transition-all duration-300 group h-full w-full text-center hover:shadow-lg hover:-translate-y-1 cursor-pointer"
    >
        <div className="p-4 bg-slate-50 rounded-2xl text-slate-400 group-hover:text-primary group-hover:bg-white mb-6 transition-all duration-300 shadow-sm">
            {icon}
        </div>
        <div className="font-bold text-lg text-secondary mb-2">{label}</div>
        <div className="text-sm text-slate-500 font-medium leading-tight">{sub}</div>
    </button>
);

// 2. Smart Card (Used for Step 1 - Waste Types)
interface SmartCardProps {
    id: string;
    icon: React.ReactNode;
    label: string;
    sub: string;
    badge: string;
    badgeColor: string;
    isSelected: boolean;
    onSelect: () => void;
    delay: number;
    allowed: string[];
    forbidden: string[];
}

const SmartWasteCard: React.FC<SmartCardProps> = ({ 
    icon, label, sub, badge, badgeColor, isSelected, onSelect, delay, allowed, forbidden 
}) => {
    const [isMobileInfoOpen, setIsMobileInfoOpen] = useState(false);

    const toggleMobileInfo = (e: React.MouseEvent) => {
        e.stopPropagation(); // Don't select the card, just toggle info
        setIsMobileInfoOpen(!isMobileInfoOpen);
    };

    return (
        <div 
            style={{ animationDelay: `${delay}ms` }}
            onClick={onSelect}
            className={`
                relative group overflow-hidden animate-fade-in opacity-0 rounded-[2rem] border-2 cursor-pointer transition-all duration-300 h-[280px]
                ${isSelected 
                    ? 'border-primary bg-blue-50 ring-2 ring-blue-500/20 shadow-lg' 
                    : 'border-slate-100 bg-white hover:border-blue-200 hover:shadow-xl'}
            `}
        >
            {/* --- Main Content (Visible by Default) --- */}
            <div className="absolute inset-0 p-6 flex flex-col items-center text-center">
                {/* Badge */}
                <div className={`text-[10px] font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-6 ${badgeColor}`}>
                    {badge}
                </div>

                {/* Icon */}
                <div className={`
                    p-4 rounded-2xl mb-4 transition-colors duration-300
                    ${isSelected ? 'bg-white text-primary shadow-sm' : 'bg-slate-50 text-slate-400 group-hover:text-primary group-hover:bg-blue-50'}
                `}>
                    {icon}
                </div>

                {/* Text */}
                <div className="font-bold text-xl text-secondary mb-1">{label}</div>
                <div className={`text-sm font-medium transition-colors ${isSelected ? 'text-blue-600' : 'text-slate-400'}`}>
                    {sub}
                </div>

                {/* Mobile Info Button (Visible only on touch/small screens functionally, but we show it always for clarity) */}
                <button 
                    onClick={toggleMobileInfo}
                    className="md:hidden absolute top-4 right-4 p-2 text-slate-300 hover:text-primary transition-colors z-20"
                >
                    <Info size={20} />
                </button>
            </div>

            {/* --- Detail Overlay (Slide Up on Hover or Info Click) --- */}
            <div className={`
                absolute inset-0 bg-white p-6 flex flex-col z-10 transition-transform duration-300 ease-in-out
                ${isMobileInfoOpen ? 'translate-y-0' : 'translate-y-full group-hover:translate-y-0'}
            `}>
                <div className="text-center mb-4 pb-2 border-b border-slate-100 flex justify-between items-center">
                    <span className="font-bold text-secondary text-sm">Das darf rein:</span>
                    {/* Mobile Close Button inside overlay */}
                    <button onClick={toggleMobileInfo} className="md:hidden text-slate-400">
                        <X size={16} />
                    </button>
                </div>
                
                <div className="space-y-3 text-xs overflow-y-auto custom-scrollbar">
                    <div>
                        <div className="flex items-center gap-1 font-bold text-green-700 mb-1">
                            <Check size={12} strokeWidth={3} /> Erlaubt
                        </div>
                        <p className="text-slate-500 leading-snug">{allowed.join(', ')}.</p>
                    </div>
                    <div>
                         <div className="flex items-center gap-1 font-bold text-red-600 mb-1">
                            <X size={12} strokeWidth={3} /> Verboten
                        </div>
                        <p className="text-slate-500 leading-snug">{forbidden.join(', ')}.</p>
                    </div>
                </div>
                
                {/* Overlay visual hint at bottom if needed */}
                <div className="mt-auto pt-2 text-center">
                    <div className="text-[10px] text-primary font-bold uppercase tracking-wider">
                        {isSelected ? 'Ausgewählt' : 'Klicken zum Wählen'}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContainerAdvisor;