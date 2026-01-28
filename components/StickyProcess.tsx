import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { User, MessageCircle, ShoppingCart, Search, Zap } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "Visitor Identification",
    subtitle: "Identify up to 20% of anonymous visitors",
    description: "We identify and track anonymous shoppers from their first session, giving you behavioral insights before they ever buy.",
    color: "#D4F252"
  },
  {
    id: 2,
    title: "Behavioral Intelligence",
    subtitle: "Turn every click into conversion intelligence",
    description: "We analyze 384 behavioral signals - from hesitation patterns to product comparisons - creating unique profiles for each visitor. No more generic segments.",
    color: "#D4F252"
  },
  {
    id: 3,
    title: "Multichannel Outreach",
    subtitle: "Reach customers when and how they prefer",
    description: "AI-powered timing sends personalized messages via email, SMS, WhatsApp, or voice calls. Each touchpoint builds on previous interactions.",
    color: "#D4F252"
  }
];

const StickyProcess: React.FC = () => {
  return (
    <section className="bg-black py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <p className="text-brand-green text-sm font-semibold mb-4">■ How it works</p>
          <h2 className="text-4xl md:text-5xl font-serif max-w-2xl leading-tight">
            Personalized marketing to each visitor’s behavior, interests & timing
          </h2>
        </div>

        <div className="relative">
          {steps.map((step, index) => (
            <StickyStep key={step.id} step={step} isLast={index === steps.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface StepProps {
  step: typeof steps[0];
  isLast: boolean;
}

const StickyStep: React.FC<StepProps> = ({ step, isLast }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0.3, 1, 1, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const highlightColor = useTransform(scrollYProgress, [0, 0.5, 1], ["#333", "#D4F252", "#333"]);

  return (
    <div ref={ref} className="min-h-screen grid md:grid-cols-2 gap-10 items-center py-20">
      
      {/* Left Text Content */}
      <motion.div style={{ opacity }} className="relative pl-10 border-l border-white/10">
        {/* Timeline Marker */}
        <motion.div 
          style={{ backgroundColor: highlightColor }}
          className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-sm transition-colors duration-500"
        />
        
        {/* Connection Line */}
        {!isLast && (
           <div className="absolute left-[-1px] top-2.5 bottom-[-100%] w-[1px] bg-white/10" />
        )}

        <h4 className="text-sm font-semibold text-brand-green mb-2">{step.title}</h4>
        <h3 className="text-2xl font-bold mb-4">{step.subtitle}</h3>
        <p className="text-gray-400 leading-relaxed text-lg">{step.description}</p>
      </motion.div>

      {/* Right Visual Content */}
      <motion.div style={{ scale, opacity }} className="relative h-[400px] md:h-[500px] w-full">
        {step.id === 1 && <VisualStepOne />}
        {step.id === 2 && <VisualStepTwo />}
        {step.id === 3 && <VisualStepThree />}
      </motion.div>
    </div>
  );
};

// Custom Visual Components for each step

const VisualStepOne = () => (
  <div className="relative w-full h-full glass-card rounded-2xl overflow-hidden p-6 flex flex-col items-center justify-center">
    <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 to-black/50 z-0"></div>
    <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2670&auto=format&fit=crop" className="absolute inset-0 opacity-20 object-cover w-full h-full mix-blend-overlay" alt="bg"/>
    
    {/* Mock UI Elements */}
    <div className="relative z-10 w-full max-w-sm bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-2xl">
      <div className="flex items-center gap-4 border-b border-white/10 pb-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gray-700 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80" alt="User" />
        </div>
        <div>
          <div className="text-white font-medium">Michelle</div>
          <div className="text-xs text-brand-green">User since Oct 8, 2024</div>
        </div>
        <span className="ml-auto bg-brand-green text-black text-xs font-bold px-2 py-1 rounded">Eligible</span>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between text-xs text-gray-400">
          <span>Viewed product</span>
          <span>11:20am</span>
        </div>
        <div className="flex justify-between text-xs text-gray-400">
          <span>Comparing</span>
          <span>11:25am</span>
        </div>
        <div className="flex justify-between text-xs text-white">
          <span>Added to cart</span>
          <span>11:30am</span>
        </div>
      </div>
    </div>
    
    {/* Floating Avatars */}
    <div className="absolute top-10 flex gap-2">
       {[1,2,3,4].map(i => (
         <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-gray-600 overflow-hidden shadow-lg animate-pulse" style={{animationDelay: `${i*0.2}s`}}>
           <img src={`https://randomuser.me/api/portraits/thumb/men/${i+10}.jpg`} alt="visitor" />
         </div>
       ))}
    </div>
  </div>
);

const VisualStepTwo = () => (
  <div className="relative w-full h-full glass-card rounded-2xl overflow-hidden p-6">
    <div className="absolute inset-0 bg-gradient-to-tl from-brand-green/10 to-transparent z-0"></div>
    
    <div className="relative z-10 h-full flex flex-col justify-center items-center gap-4">
      <div className="glass-card px-4 py-2 rounded-full text-xs font-mono text-brand-green border-brand-green/30 animate-bounce">
        2x viewed size guide
      </div>
      
      <div className="relative w-full max-w-md h-64 border border-dashed border-white/20 rounded-xl flex items-center justify-center">
         <div className="absolute top-4 right-4 text-xs text-gray-500">Session Replay</div>
         
         <div className="flex flex-col items-center gap-2">
            <Zap className="text-brand-green w-8 h-8" />
            <span className="font-semibold">Behavioral Pattern Detected</span>
         </div>

         {/* Logic Nodes */}
         <div className="absolute bottom-4 left-4 text-[10px] bg-white/10 px-2 py-1 rounded">Started checkout process</div>
         <div className="absolute bottom-10 right-10 text-[10px] bg-white/10 px-2 py-1 rounded">Hesitated 2.3s</div>
      </div>
    </div>
  </div>
);

const VisualStepThree = () => (
  <div className="relative w-full h-full glass-card rounded-2xl overflow-hidden flex items-center justify-center p-8">
     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
     
     <div className="relative z-10 w-full max-w-xs space-y-4">
        <motion.div 
           initial={{ x: -20, opacity: 0 }}
           whileInView={{ x: 0, opacity: 1 }}
           className="bg-gray-800/80 backdrop-blur border border-white/10 p-4 rounded-tr-xl rounded-tl-xl rounded-br-xl"
        >
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
             <span className="flex items-center gap-1"><MessageCircle size={10} /> Email</span>
             <span>07:00 PM</span>
          </div>
          <p className="text-sm">Hey Sarah, here's your back-in-stock update.</p>
        </motion.div>

        <div className="flex justify-center py-2">
           <div className="text-[10px] text-gray-500 border border-white/10 rounded-full px-2 py-1 flex items-center gap-1">
             <div className="w-1.5 h-1.5 bg-brand-green rounded-full animate-ping"></div> optimizing best wait time
           </div>
        </div>

        <motion.div 
           initial={{ x: 20, opacity: 0 }}
           whileInView={{ x: 0, opacity: 1 }}
           transition={{ delay: 0.2 }}
           className="bg-brand-green/10 border border-brand-green/20 p-4 rounded-tr-xl rounded-tl-xl rounded-bl-xl ml-auto"
        >
           <div className="flex items-center justify-between text-xs text-brand-green mb-1">
             <span className="flex items-center gap-1"><MessageCircle size={10} /> SMS</span>
             <span>09:30 AM</span>
          </div>
          <p className="text-sm text-gray-200">We found 2 items that match your style.</p>
        </motion.div>
     </div>
  </div>
);

export default StickyProcess;