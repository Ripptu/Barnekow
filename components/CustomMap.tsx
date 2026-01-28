import React from 'react';
import { MapPin } from 'lucide-react';

interface CustomMapProps {
  className?: string;
}

const CustomMap: React.FC<CustomMapProps> = ({ className }) => {
  return (
    <div className={`relative overflow-hidden bg-slate-200 group isolate ${className}`}>
      {/* Iframe with CSS Filters for "Blue-Gray Snazzy Maps" look */}
      <iframe 
        title="Barnekow Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2432.883908852355!2d9.222383315804362!3d52.68600097984594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b0191bd754593f%3A0x88985c490089069d!2sBarnekow%20Recycling%20GmbH!5e0!3m2!1sde!2sde!4v1677688000000!5m2!1sde!2sde" 
        width="100%" 
        height="100%" 
        style={{ 
            border: 0, 
            filter: 'grayscale(100%) contrast(1.1) opacity(0.85) sepia(0.2) hue-rotate(190deg)' 
        }} 
        loading="lazy"
        className="w-full h-full transition-all duration-700 pointer-events-none sm:pointer-events-auto" 
      ></iframe>

      {/* Blue Tint Overlay to unify the color scheme */}
      <div className="absolute inset-0 bg-primary/10 pointer-events-none mix-blend-overlay"></div>

      {/* Custom Pin (Centered absolutely to overlay the default pin) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full pointer-events-none pb-1 mt-[-20px]">
        <div className="relative flex flex-col items-center">
            {/* Pin Head */}
            <div className="w-14 h-14 bg-primary rounded-full border-[3px] border-white shadow-2xl flex items-center justify-center relative z-10 transform transition-transform duration-300 group-hover:-translate-y-2">
                 <span className="font-black text-white text-xl">B</span>
            </div>
            {/* Pin Point */}
            <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[14px] border-t-primary -mt-[1px] relative z-0"></div>
            
            {/* Pulse Ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/30 rounded-full animate-ping -z-10"></div>
            
            {/* Shadow on map */}
            <div className="absolute -bottom-4 w-8 h-2 bg-black/20 blur-sm rounded-full"></div>
        </div>
      </div>

      {/* Floating Info Card */}
      <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-auto sm:right-6 sm:w-auto bg-white/95 backdrop-blur p-4 rounded-xl shadow-lg border border-slate-200 animate-fade-in-up">
         <div className="flex items-start gap-3">
            <div className="bg-primary/10 p-2 rounded-lg text-primary shrink-0">
                <MapPin size={18} />
            </div>
            <div>
                <p className="font-bold text-secondary text-sm leading-tight mb-1">Einfahrt für PKW & LKW hier</p>
                <p className="text-xs text-slate-500 font-medium">Verdener Landstr. 41</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default CustomMap;