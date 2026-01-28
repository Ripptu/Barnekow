import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { ShoppingCart, User, LogOut, ChevronLeft, ArrowRight } from 'lucide-react';

// --- SUPABASE SETUP ---
const SUPABASE_URL = 'https://mxydyfqvvclgterodyjj.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14eWR5ZnF2dmNsZ3Rlcm9keWpqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk2MjU3NjEsImV4cCI6MjA4NTIwMTc2MX0.QlanLCT9-dvrnEKfHz7OEnRQbO27wRrZJHXV-6UscMU';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

interface ShopPageProps {
  onNavigate: (page: string) => void;
}

const ShopPage: React.FC<ShopPageProps> = ({ onNavigate }) => {
  const [user, setUser] = useState<any>(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setUser(session?.user ?? null);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const addToCart = () => {
    setCartCount(prev => prev + 1);
    // Visual feedback could be added here
  };

  const handleCheckout = () => {
    if (cartCount === 0) {
      alert("Ihr Warenkorb ist leer!");
      return;
    }
    // Stripe Placeholder
    alert("Hier würde jetzt der Stripe Checkout starten! (Keys fehlen noch)");
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* --- SHOP HEADER --- */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
            <button onClick={() => onNavigate('home')} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors">
                <ChevronLeft size={20} /> <span className="hidden sm:inline">Zurück</span>
            </button>

            <span className="font-extrabold text-2xl tracking-tight text-slate-900">
                Barnekow<span className="text-primary">Shop</span>
            </span>
            
            <div className="flex items-center gap-6">
                <button onClick={handleCheckout} className="relative p-2 text-slate-600 hover:text-primary transition-colors">
                    <ShoppingCart size={24} />
                    {cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-bounce">
                            {cartCount}
                        </span>
                    )}
                </button>

                <div className="flex items-center gap-3">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-slate-500 hidden md:block">Hallo, {user.email}</span>
                            <button 
                                onClick={handleLogout} 
                                className="text-sm font-bold text-red-500 hover:text-red-700 flex items-center gap-1"
                            >
                                <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <button 
                                onClick={() => onNavigate('login')} 
                                className="text-sm font-bold text-slate-700 hover:text-primary"
                            >
                                Login
                            </button>
                            <button 
                                onClick={() => onNavigate('signup')} 
                                className="bg-primary text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-primary-dark transition-all shadow-lg shadow-blue-500/20"
                            >
                                Registrieren
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Container bestellen.</h1>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                Wählen Sie Ihre Größe und zahlen Sie bequem online. Wir liefern zum Wunschtermin.
            </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Product 1 */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                <div className="h-56 bg-slate-100 relative overflow-hidden">
                    <img 
                        src="https://barnekow-recycling-drakenburg.com/.cm4all/uproc.php/0/.Brauner%20Splitt.jpg/picture-200" 
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        alt="Bauschutt Container"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold text-slate-900 shadow-sm uppercase tracking-wider">
                        Bestseller
                    </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">7m³ Bauschutt</h3>
                    <p className="text-slate-500 text-sm mb-6">Ideal für Sanierungen. Inkl. 7 Tage Stellzeit und Entsorgung.</p>
                    
                    <div className="mt-auto flex items-center justify-between">
                        <span className="text-3xl font-black text-primary">289<span className="text-lg">,00 €</span></span>
                        <button 
                            onClick={addToCart} 
                            className="bg-slate-900 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-primary transition-colors active:scale-90 shadow-lg"
                        >
                            <PlusIcon />
                        </button>
                    </div>
                </div>
            </div>

            {/* Product 2 */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                <div className="h-56 bg-orange-50 relative overflow-hidden flex items-center justify-center">
                     <span className="text-6xl group-hover:scale-125 transition-transform duration-300">🚛</span>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">10m³ Baumisch</h3>
                    <p className="text-slate-500 text-sm mb-6">Für gemischte Abfälle (Holz, Papier, Kunststoffe). Alles außer Sondermüll.</p>
                    
                    <div className="mt-auto flex items-center justify-between">
                        <span className="text-3xl font-black text-primary">450<span className="text-lg">,00 €</span></span>
                         <button 
                            onClick={addToCart} 
                            className="bg-slate-900 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-primary transition-colors active:scale-90 shadow-lg"
                        >
                            <PlusIcon />
                        </button>
                    </div>
                </div>
            </div>

            {/* Product 3 */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                <div className="h-56 bg-green-50 relative overflow-hidden flex items-center justify-center">
                    <span className="text-6xl group-hover:scale-125 transition-transform duration-300">🌳</span>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">5m³ Grünschnitt</h3>
                    <p className="text-slate-500 text-sm mb-6">Für Gartenabfälle, Äste, Laub und Rasenschnitt.</p>
                    
                    <div className="mt-auto flex items-center justify-between">
                        <span className="text-3xl font-black text-primary">199<span className="text-lg">,00 €</span></span>
                         <button 
                            onClick={addToCart} 
                            className="bg-slate-900 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-primary transition-colors active:scale-90 shadow-lg"
                        >
                            <PlusIcon />
                        </button>
                    </div>
                </div>
            </div>

        </div>

        {/* Trust Footer */}
        <div className="mt-20 pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-center items-center gap-8 text-slate-400 text-sm font-bold uppercase tracking-wider">
            <span className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div> Sicher bezahlen</span>
            <span className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div> SSL Verschlüsselt</span>
            <span className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div> Rechnung per Mail</span>
        </div>

      </main>
    </div>
  );
};

const PlusIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5v14M5 12h14"/>
    </svg>
)

export default ShopPage;