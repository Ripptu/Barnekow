import React from 'react';
import PageHero from '../components/PageHero';
import CustomMap from '../components/CustomMap';
import { Mail, MapPin, Send, ArrowRight } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHero 
        title="Lass uns sprechen."
        subtitle="Gerne auch direkt per Du. Wir sind erreichbar."
      />

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
           
           {/* Left Column: Contact Info (5 cols) */}
           <div className="lg:col-span-5 space-y-16">
              
              {/* Huge Phone */}
              <div>
                 <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Telefon</p>
                 <a 
                   href="tel:05024880715" 
                   className="block text-5xl md:text-7xl lg:text-[5rem] font-black text-secondary leading-[0.9] tracking-tighter hover:text-primary transition-colors decoration-4 underline-offset-8"
                 >
                   05024<br/>880 715
                 </a>
                 <p className="mt-4 text-slate-500 font-medium">Mo-Fr: 07:30 - 16:30 Uhr</p>
              </div>

              {/* Address & Mail */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Anschrift</p>
                    <address className="not-italic text-lg text-secondary font-medium leading-relaxed">
                       Barnekow Recycling GmbH<br/>
                       Verdener Landstr. 41<br/>
                       31623 Drakenburg
                    </address>
                 </div>
                 <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Digital</p>
                    <a href="mailto:info@barnekow-recycling.de" className="text-lg text-secondary font-medium hover:text-primary transition-colors border-b border-slate-200 pb-1 hover:border-primary">
                       info@barnekow-recycling.de
                    </a>
                 </div>
              </div>

              {/* Map Preview */}
              <div className="pt-8">
                 <CustomMap className="h-[300px] w-full grayscale contrast-125" />
              </div>
           </div>

           {/* Right Column: Minimal Form (7 cols) */}
           <div className="lg:col-span-7 lg:pt-8">
              <div className="bg-slate-50 p-8 md:p-12">
                  <h3 className="text-3xl font-bold text-secondary mb-12">Oder schreiben Sie uns.</h3>
                  <form className="space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="group">
                           <input 
                              type="text" 
                              className="w-full bg-transparent border-b border-slate-300 py-4 text-xl font-medium text-secondary placeholder:text-slate-400 focus:outline-none focus:border-primary transition-colors" 
                              placeholder="Ihr Name" 
                           />
                        </div>
                        <div className="group">
                           <input 
                              type="tel" 
                              className="w-full bg-transparent border-b border-slate-300 py-4 text-xl font-medium text-secondary placeholder:text-slate-400 focus:outline-none focus:border-primary transition-colors" 
                              placeholder="Telefonnummer" 
                           />
                        </div>
                    </div>
                    
                    <div className="group">
                        <input 
                           type="email" 
                           className="w-full bg-transparent border-b border-slate-300 py-4 text-xl font-medium text-secondary placeholder:text-slate-400 focus:outline-none focus:border-primary transition-colors" 
                           placeholder="E-Mail Adresse" 
                        />
                    </div>

                    <div className="group">
                        <textarea 
                           rows={3} 
                           className="w-full bg-transparent border-b border-slate-300 py-4 text-xl font-medium text-secondary placeholder:text-slate-400 focus:outline-none focus:border-primary transition-colors resize-none" 
                           placeholder="Worum geht es?"
                        ></textarea>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6">
                        <div className="flex items-start gap-3">
                            <input type="checkbox" id="privacy" className="mt-1.5 w-4 h-4 text-primary rounded border-slate-300 focus:ring-primary bg-transparent" />
                            <label htmlFor="privacy" className="text-sm text-slate-500 leading-snug max-w-xs">
                                Ich akzeptiere die <a href="#" className="underline hover:text-primary">Datenschutzbestimmungen</a>.
                            </label>
                        </div>
                        
                        <button type="submit" className="group flex items-center gap-4 bg-secondary text-white px-10 py-5 font-bold text-lg hover:bg-primary transition-all duration-300">
                            Absenden
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                  </form>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;