import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Brauche ich eine Stellgenehmigung?",
    answer: "Nur wenn der Container auf öffentlicher Straße steht (z.B. Parkbucht, Gehweg). Auf Ihrem Privatgrundstück benötigen Sie keine Genehmigung. Wir helfen Ihnen gerne beim Antrag bei der Stadt, falls eine Aufstellung im öffentlichen Raum nötig ist."
  },
  {
    question: "Wie lange darf der Container stehen?",
    answer: "14 Tage mietfrei. Das ist in unserer Pauschale standardmäßig enthalten. Danach berechnen wir eine kleine Standgebühr pro Tag. Sprechen Sie uns einfach an, wenn Ihr Projekt länger dauert."
  },
  {
    question: "Wie breit muss die Einfahrt sein?",
    answer: "Mindestens 3 Meter Durchfahrtsbreite und ca. 3,50 Meter Höhe, damit unser LKW sicher rangieren kann. Bitte achten Sie auch darauf, dass der Untergrund für das Gewicht des LKWs geeignet ist."
  },
  {
    question: "Kann ich auch als Privatperson bestellen?",
    answer: "Ja, absolut! Wir liefern auch für kleine Gartenprojekte, Entrümpelungen oder private Renovierungen. Die Bezahlung erfolgt bequem per Rechnung oder direkt beim Fahrer."
  }
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
           <span className="inline-block text-primary font-bold tracking-wide uppercase text-sm mb-4 bg-blue-50 px-4 py-2 rounded-full">
            FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-secondary mb-6 tracking-tight">
            Häufige Fragen.
          </h2>
          <p className="text-xl text-slate-500 font-medium">
            Alles was Sie wissen müssen.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-slate-300 bg-white"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer group"
              >
                <span className="text-lg font-bold text-secondary pr-8 group-hover:text-primary transition-colors">{faq.question}</span>
                <span className={`p-2 rounded-full transition-all duration-300 ${openIndex === index ? 'bg-primary text-white rotate-180' : 'bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-primary'}`}>
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <div 
                className={`grid transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden px-6">
                   <p className="text-slate-500 font-medium leading-relaxed border-t border-slate-100 pt-4">
                    {faq.answer}
                   </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;