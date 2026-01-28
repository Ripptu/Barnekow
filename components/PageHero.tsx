import React from 'react';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string; // Kept for interface compatibility, but ignored in this style
}

const PageHero: React.FC<PageHeroProps> = ({ title, subtitle }) => {
  return (
    <section className="bg-white pt-40 pb-12 md:pt-48 md:pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-secondary uppercase tracking-tighter mb-8 leading-[0.9]">
          {title}
        </h1>
        
        {subtitle && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
             <p className="text-xl md:text-2xl text-slate-500 font-serif italic max-w-2xl leading-relaxed">
               {subtitle}
             </p>
             {/* Decorative element or scroll hint could go here */}
          </div>
        )}

        <div className="w-full h-px bg-slate-200 mt-16 md:mt-24"></div>
      </div>
    </section>
  );
};

export default PageHero;