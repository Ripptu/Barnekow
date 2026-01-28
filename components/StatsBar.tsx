import React from 'react';

const StatsBar: React.FC = () => {
  return (
    <section className="bg-black py-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-end">
        <div>
          <h3 className="text-2xl md:text-3xl font-medium max-w-xs leading-snug">
            Recover lost revenue, <br />
            automatically.
          </h3>
        </div>
        <div className="flex gap-16 md:justify-end">
          <div>
            <p className="text-sm text-gray-400 mb-1">Total revenue recovered</p>
            <p className="text-4xl md:text-5xl font-serif text-white">$54m+</p>
          </div>
          <div>
            <p className="text-sm text-gray-400 mb-1">Avg. recovery rate</p>
            <p className="text-4xl md:text-5xl font-serif text-white">35%</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsBar;