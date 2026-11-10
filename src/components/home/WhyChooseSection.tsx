'use client';

import { Zap, Users, ShieldCheck } from 'lucide-react';

export default function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden pt-3 sm:pt-4 pb-8 sm:pb-12 bg-[#fdfbf9] border-b border-[#f0eee9]">
      
      {/* Decorative botanical branch / leaves doodle at bottom-left */}
      <div 
        className="pointer-events-none select-none hidden md:block -z-10"
        style={{ position: 'absolute', bottom: '-4px', left: '-8px' }}
      >
        <svg width="160" height="150" viewBox="0 0 160 150" fill="none">
          <path d="M 10 145 C 30 115, 60 75, 80 30" stroke="#d9c2b4" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 80 30 C 72 10, 95 0, 110 12 C 118 28, 102 44, 80 30 Z" fill="#faeee5" stroke="#d9c2b4" strokeWidth="1.8" />
          <path d="M 54 65 C 34 50, 34 26, 56 34 C 68 40, 66 60, 54 65 Z" fill="#faeee5" stroke="#d9c2b4" strokeWidth="1.8" />
          <path d="M 32 98 C 14 90, 18 66, 38 74 C 50 80, 46 94, 32 98 Z" fill="#faeee5" stroke="#d9c2b4" strokeWidth="1.8" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Left Column: Why Choose Pill & Serif Headline */}
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#faeee5] border border-[#f3ded2] text-[#c25e36] text-xs font-semibold">
              <span className="text-[11px]">✦</span>
              <span>Why Choose InkSpace?</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[34px] leading-[1.18] font-bold text-[#1c1917] tracking-tight font-serif-display">
              A better place for
              <br />
              <span className="italic font-normal">readers</span> and <span className="text-[#c25e36] italic font-normal">writers.</span>
            </h2>
          </div>

          {/* Right Column: 3 Feature Cards in a row */}
          <div 
            className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '1rem',
            }}
          >
            
            {/* Card 1: Share Your Ideas */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#f0eee9] shadow-[0_4px_16px_-4px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-[#f3ded2] transition-all group">
              <div className="w-9 h-9 rounded-xl bg-[#faeee5] flex items-center justify-center text-[#c25e36] mb-3 group-hover:scale-105 transition-transform">
                <Zap className="w-4 h-4 fill-[#c25e36]/20" />
              </div>
              <h3 className="font-bold text-[#1c1917] text-sm sm:text-base mb-1 font-serif-display">
                Share Your Ideas
              </h3>
              <p className="text-xs text-[#78716c] leading-relaxed">
                Write and publish your thoughts in minutes with distraction-free authoring.
              </p>
            </div>

            {/* Card 2: Discover Amazing Content */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#f0eee9] shadow-[0_4px_16px_-4px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-[#f3ded2] transition-all group">
              <div className="w-9 h-9 rounded-xl bg-[#faeee5] flex items-center justify-center text-[#c25e36] mb-3 group-hover:scale-105 transition-transform">
                <Users className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-[#1c1917] text-sm sm:text-base mb-1 font-serif-display">
                Discover Amazing Content
              </h3>
              <p className="text-xs text-[#78716c] leading-relaxed">
                Explore long-form curated stories from a vibrant global community.
              </p>
            </div>

            {/* Card 3: A Focused Experience */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#f0eee9] shadow-[0_4px_16px_-4px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-[#f3ded2] transition-all group">
              <div className="w-9 h-9 rounded-xl bg-[#faeee5] flex items-center justify-center text-[#c25e36] mb-3 group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-[#1c1917] text-sm sm:text-base mb-1 font-serif-display">
                A Focused Experience
              </h3>
              <p className="text-xs text-[#78716c] leading-relaxed">
                Zero popups, zero intrusive ads. Just pure, clean typographic elegance.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
