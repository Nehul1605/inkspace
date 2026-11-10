'use client';

import { BookOpen, Sparkles, Shield } from 'lucide-react';

export default function ValuesSection() {
  const pillars = [
    {
      icon: <BookOpen className="w-6 h-6 text-[#c25e36]" />,
      title: 'Distraction-Free Reading',
      description:
        'Warm negative space, balanced serif typography, and generous line height designed to quiet mental noise and honor your cognitive focus.',
    },
    {
      icon: <Shield className="w-6 h-6 text-[#c25e36]" />,
      title: 'Author Sovereignty',
      description:
        'You retain full creative rights, authentic byline attribution, and direct ownership of every paragraph you write on our platform.',
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#c25e36]" />,
      title: 'Evergreen Thinking',
      description:
        'We champion slow media over fast outrage. Our algorithms prioritize depth, rigorous systems analysis, and timeless perspectives.',
    },
  ];

  return (
    <section className="py-20 bg-white border-y border-[#f0eee9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="w-6 h-[2px] bg-[#c25e36]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#c25e36]">
              Our Manifesto
            </span>
            <span className="w-6 h-[2px] bg-[#c25e36]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1c1917] tracking-tight font-serif-display">
            Designed for thoughtful minds.
          </h2>
          <p className="text-sm text-[#78716c] mt-2 leading-relaxed">
            InkSpace was founded on a simple conviction: in a culture obsessed with brevity, slow reading and deep writing remain humanity’s sharpest tools.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-[#faf9f5] border border-[#f0eee9] hover:border-[#c25e36]/30 hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#faefe8] flex items-center justify-center mb-5">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1c1917] font-serif-display mb-2.5">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
