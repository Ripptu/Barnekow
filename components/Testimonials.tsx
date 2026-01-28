import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const tabs = ["CROs", "Head of Marketing", "Founders"];

const Testimonials: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-black py-24 relative overflow-hidden">
      {/* Background Abstract */}
      <div className="absolute inset-0 z-0">
         <img 
            src="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2670&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-20 blur-sm" 
            alt="Abstract"
         />
         <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-12">
            <p className="text-brand-green text-sm font-semibold mb-4">■ Actionable intelligence & results</p>
            <h2 className="text-4xl font-serif max-w-2xl leading-tight mb-8">
                Markopolo delivers transformative results for every role in your consumer brand
            </h2>

            <div className="flex gap-8 border-b border-white/10 pb-4">
                {tabs.map((tab, idx) => (
                    <button 
                        key={idx}
                        onClick={() => setActiveTab(idx)}
                        className={`text-sm font-medium pb-4 -mb-4 transition-colors relative ${
                            activeTab === idx ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                        }`}
                    >
                        {tab}
                        {activeTab === idx && (
                            <motion.div 
                                layoutId="underline" 
                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-green" 
                            />
                        )}
                    </button>
                ))}
            </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
           {/* Stats Cards */}
           <div className="grid grid-cols-2 gap-4 h-full content-start">
              <div className="glass-card p-6 rounded-xl flex flex-col justify-between h-48">
                  <span className="text-4xl font-bold text-brand-green">43%</span>
                  <span className="text-sm text-gray-300">cart recovery vs. 12% industry baseline</span>
              </div>
              <div className="glass-card p-6 rounded-xl flex flex-col justify-between h-48">
                  <span className="text-4xl font-bold text-brand-green">67%</span>
                  <span className="text-sm text-gray-300">mobile conversion lift through behavioral intent prediction</span>
              </div>
              <div className="glass-card p-6 rounded-xl flex flex-col justify-between h-48 col-span-2 md:col-span-1">
                  <span className="text-4xl font-bold text-brand-green">2.4s</span>
                  <span className="text-sm text-gray-300">response time: AI predicts exit intent</span>
              </div>
           </div>

           {/* Testimonial Card */}
           <AnimatePresence mode="wait">
             <motion.div 
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden glass-card group"
             >
                <img 
                    src={activeTab === 0 ? "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2574&auto=format&fit=crop" : activeTab === 1 ? "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop" : "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop"} 
                    alt="Person" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                
                <div className="absolute top-10 left-10 max-w-xs">
                     <p className="text-xl md:text-2xl font-serif leading-relaxed text-gray-200">
                        {activeTab === 0 
                            ? "From 12% to 43% Cart Recovery for Carnival Internet within 30 days." 
                            : activeTab === 1 
                            ? "We stopped guessing what customers wanted and started knowing."
                            : "The ROI was evident in the first week. It pays for itself."}
                     </p>
                </div>

                <div className="absolute bottom-10 left-10">
                    <div className="bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10 inline-block">
                        <p className="font-bold text-white">
                            {activeTab === 0 ? "Alec Paterson" : activeTab === 1 ? "Sarah Jenkins" : "Michael Ross"}
                        </p>
                        <p className="text-xs text-gray-400">
                            {activeTab === 0 ? "Director, Dotlines UK" : activeTab === 1 ? "CMO, TechFlow" : "Founder, EcomGlobal"}
                        </p>
                    </div>
                </div>
             </motion.div>
           </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;