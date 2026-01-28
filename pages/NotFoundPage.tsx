import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (page: string) => void;
}

const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-24 text-center bg-white relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-50 rounded-full blur-3xl -z-10"></div>

      {/* Visual: Empty Container */}
      <div className="relative mb-12 group">
         <div className="w-64 h-64 relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-200 border-4 border-white transform rotate-3 transition-transform duration-700 hover:rotate-0">
             <img 
               src="https://images.unsplash.com/photo-1530587191325-3fdbfd2d6c68?q=80&w=600&auto=format&fit=crop" 
               alt="Leerer Container" 
               className="w-full h-full object-cover filter grayscale contrast-125"
               loading="lazy"
               decoding="async"
               width="800"
               height="600"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
             
             {/* 404 Badge */}
             <div className="absolute bottom-4 right-4 bg-primary text-white font-black text-3xl px-4 py-2 rounded-xl shadow-lg border-2 border-white/20">
                404
             </div>
         </div>
      </div>

      <h1 className="text-4xl md:text-6xl font-black text-secondary mb-6 tracking-tight max-w-2xl mx-auto leading-tight">
        404 - Hier ist nichts zu holen.
      </h1>
      
      <p className="text-xl text-slate-500 font-medium max-w-lg mx-auto mb-12 leading-relaxed">
        Die Seite, die Sie suchen, wurde wahrscheinlich schon recycelt.
      </p>

      <button 
        onClick={() => onNavigate('home')}
        className="bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-blue-600/20 hover:scale-105 active:scale-95 flex items-center gap-3 group"
      >
        <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
        Zurück zur Startseite
      </button>
    </div>
  );
};

export default NotFoundPage;