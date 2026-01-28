import React from 'react';
import PageHero from '../components/PageHero';
import NewsSection from '../components/NewsSection';
import CustomMap from '../components/CustomMap';
import { Phone, Clock, MapPin } from 'lucide-react';

const NewsPage: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHero 
        title="Aktuelles."
        subtitle="Neuigkeiten, Tipps und Geschichten aus unserem Alltag."
      />

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
           
           {/* Main Content (News Grid) - 8 cols */}
           <div className="lg:col-span-8">
               {/* We remove the padding/container from NewsSection since we are handling layout here */}
               <div className="[&>section]:py-0 [&>section]:border-none [&>section_.max-w-7xl]:px-0">
                  <NewsSection />
               </div>
           </div>

           {/* Sidebar - 4 cols */}
           <div className="lg:col-span-4 space-y-12 lg:sticky lg:top-32">
              
              <div className="border-t-4 border-primary pt-6">
                 <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Schnellkontakt</h3>
                 <a href="tel:05024880715" className="block text-4xl font-black text-secondary mb-2 hover:text-primary transition-colors">
                    05024 /<br/>880 715
                 </a>
                 <p className="text-slate-500 font-medium">Mo-Fr: 07:30 - 16:30 Uhr</p>
              </div>

              <div className="border-t-4 border-slate-200 pt-6">
                 <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Standort</h3>
                 <p className="text-lg font-bold text-secondary mb-4">
                    Barnekow Recycling GmbH<br/>
                    <span className="text-slate-500 font-medium">Verdener Landstr. 41<br/>31623 Drakenburg</span>
                 </p>
                 <CustomMap className="h-48 w-full grayscale contrast-125" />
              </div>

           </div>

        </div>
      </div>
    </div>
  );
};

export default NewsPage;