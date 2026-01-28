import React from 'react';
import { Bot, RefreshCcw, UserCircle, Globe, GitMerge, Zap } from 'lucide-react';

const features = [
  {
    icon: <Bot size={24} />,
    title: "Predictive Intelligence",
    description: "Sees customer behavior 10-30 seconds ahead with scary accuracy."
  },
  {
    icon: <RefreshCcw size={24} />,
    title: "Recovery Engine",
    description: "Transforms 10% cart recovery into 47% using AI psychology."
  },
  {
    icon: <UserCircle size={24} />,
    title: "Individual Agents",
    description: "Know what categories and products visitors will explore next with 67% accuracy."
  },
  {
    icon: <Globe size={24} />,
    title: "Multi Language AI",
    description: "Native fluency in 50+ languages with cultural intelligence."
  },
  {
    icon: <MessageCircleIcon />,
    title: "Channel Orchestration",
    description: "Perfect channel selection across Email, SMS, WhatsApp, Voice, Push."
  },
  {
    icon: <GitMerge size={24} />,
    title: "Trigger Campaigns",
    description: "React to billions of events with ML-discovered segments."
  }
];

function MessageCircleIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
    )
}

const FeaturesGrid: React.FC = () => {
  return (
    <section className="bg-black py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-brand-green text-sm font-semibold mb-4">■ What's inside Markopolo?</p>
          <h2 className="text-4xl font-serif max-w-2xl leading-tight text-white">
            The complete AI marketing platform built for consumer brands
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="group p-8 border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 hover:border-brand-green/30 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-20 bg-brand-green/5 rounded-full blur-3xl -mr-10 -mt-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mb-6 text-white group-hover:text-brand-green group-hover:border-brand-green transition-colors">
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
        
        {/* Additional "Cards" row below grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">
            <div className="h-64 rounded-xl relative overflow-hidden group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" alt="ID" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                    <h4 className="text-lg font-bold text-white mb-2">Visitor Identification</h4>
                    <p className="text-xs text-gray-300">Track visitor behavior to predict purchase intent with 91% accuracy.</p>
                </div>
            </div>
            <div className="h-64 rounded-xl relative overflow-hidden group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" alt="Recover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                    <h4 className="text-lg font-bold text-white mb-2">Abandon Cart Recovery</h4>
                    <p className="text-xs text-gray-300">Detect when visitors are about to leave. Send targeted messages instantly.</p>
                </div>
            </div>
            <div className="h-64 rounded-xl relative overflow-hidden group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" alt="Personal" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                    <h4 className="text-lg font-bold text-white mb-2">1:1 Personalisation</h4>
                    <p className="text-xs text-gray-300">384 data points create individual customer profiles for hyper-relevance.</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;