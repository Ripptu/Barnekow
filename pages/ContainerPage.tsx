import React from 'react';
import PageHero from '../components/PageHero';
import ContainerAdvisor from '../components/ContainerAdvisor';
import AbfallABC from '../components/AbfallABC';
import FAQSection from '../components/FAQSection';

const ContainerPage: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHero 
        title="Containerdienst."
        subtitle="Von 5m³ bis 40m³. Für private Bauherren und Gewerbe."
      />

      {/* Section 1: The Tool */}
      {/* Wrapper to give it the requested slate-50 background immediately after hero */}
      <div className="bg-slate-50 border-b border-slate-200">
         {/* We pass a prop or override style to remove top padding/border from Advisor if needed, 
             but typically standard padding looks good inside this colored section. */}
         <ContainerAdvisor />
      </div>

      {/* Section 2: Size Table */}
      <section id="container-details" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
           <div className="mb-16 max-w-2xl">
              <span className="text-primary font-bold uppercase tracking-wider text-sm mb-2 block">Daten & Fakten</span>
              <h2 className="text-4xl font-black text-secondary mb-6 tracking-tight">
                Unsere Größen im Detail.
              </h2>
              <p className="text-slate-500 text-lg">
                Maße sind ca. Angaben und können je nach Container-Typ leicht variieren.
              </p>
           </div>

           <div className="overflow-x-auto">
             <table className="w-full min-w-[800px] border-collapse text-left">
               <thead>
                 <tr className="border-b-2 border-slate-100">
                   <th className="py-6 pr-6 font-bold text-secondary text-lg">Größe</th>
                   <th className="py-6 px-6 font-bold text-secondary text-lg">Maße (L x B x H)</th>
                   <th className="py-6 px-6 font-bold text-secondary text-lg">Empfohlen für</th>
                   <th className="py-6 pl-6 font-bold text-secondary text-lg">System</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 <tr className="group hover:bg-slate-50 transition-colors">
                   <td className="py-6 pr-6 font-bold text-primary text-2xl">5 m³</td>
                   <td className="py-6 px-6 text-slate-600 font-mono">3,00 x 1,80 x 1,25 m</td>
                   <td className="py-6 px-6 text-slate-600">Badrenovierung, kleiner Polterabend, Erdaushub</td>
                   <td className="py-6 pl-6"><span className="inline-block border border-slate-200 text-slate-500 px-3 py-1 rounded text-xs font-bold uppercase tracking-wide">Absetzer</span></td>
                 </tr>
                 <tr className="group hover:bg-slate-50 transition-colors">
                   <td className="py-6 pr-6 font-bold text-primary text-2xl">7 m³</td>
                   <td className="py-6 px-6 text-slate-600 font-mono">3,50 x 1,80 x 1,45 m</td>
                   <td className="py-6 px-6 text-slate-600">Gartenumgestaltung, Entrümpelung</td>
                   <td className="py-6 pl-6"><span className="inline-block border border-slate-200 text-slate-500 px-3 py-1 rounded text-xs font-bold uppercase tracking-wide">Absetzer</span></td>
                 </tr>
                 <tr className="group hover:bg-slate-50 transition-colors">
                   <td className="py-6 pr-6 font-bold text-primary text-2xl">10 m³</td>
                   <td className="py-6 px-6 text-slate-600 font-mono">4,00 x 1,80 x 1,75 m</td>
                   <td className="py-6 px-6 text-slate-600">Große Entrümpelungen, leichter Bauschutt</td>
                   <td className="py-6 pl-6"><span className="inline-block border border-slate-200 text-slate-500 px-3 py-1 rounded text-xs font-bold uppercase tracking-wide">Absetzer</span></td>
                 </tr>
                  <tr className="group hover:bg-slate-50 transition-colors">
                   <td className="py-6 pr-6 font-bold text-primary text-2xl">20-40 m³</td>
                   <td className="py-6 px-6 text-slate-600 font-mono">6,00 x 2,30 x 2,25 m</td>
                   <td className="py-6 px-6 text-slate-600">Gewerbe, Großbaustellen, Holz (Volumen)</td>
                   <td className="py-6 pl-6"><span className="inline-block bg-secondary text-white border border-secondary px-3 py-1 rounded text-xs font-bold uppercase tracking-wide">Abroller</span></td>
                 </tr>
               </tbody>
             </table>
           </div>
        </div>
      </section>

      {/* Abfall ABC */}
      <AbfallABC />

      {/* FAQ */}
      <FAQSection />
    </div>
  );
};

export default ContainerPage;