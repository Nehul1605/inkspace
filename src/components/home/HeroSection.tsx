'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Pen,
  BookOpen,
  PenLine,
  Folder,
  Star,
} from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-6 pb-8 sm:pt-8 sm:pb-12 bg-[#fdfbf9]">
      
      {/* ========================================================================= */}
      {/* ORGANIC DESIGN BACKGROUND SHAPES (Exact Vector Match to Reference Image)  */}
      {/* ========================================================================= */}

      {/* 1. Large Top-Right Warm Peach Sweeping Organic Wave */}
      <div className="absolute top-0 right-0 w-[540px] h-[520px] pointer-events-none select-none -z-10 overflow-hidden hidden sm:block">
        <svg viewBox="0 0 540 520" fill="none" className="w-full h-full">
          <path
            d="M 120 0 C 240 70, 380 40, 540 0 L 540 520 C 440 470, 320 420, 220 320 C 120 220, 60 100, 120 0 Z"
            fill="#faede2"
            fillOpacity="0.88"
          />
        </svg>
      </div>

      {/* 2. Soft Upper-Left Organic Petal */}
      <div className="absolute top-8 left-0 w-[260px] h-[300px] pointer-events-none select-none -z-10 overflow-hidden hidden sm:block">
        <svg viewBox="0 0 260 300" fill="none" className="w-full h-full">
          <path
            d="M 0 40 C 100 50, 140 140, 100 220 C 60 270, 0 300, 0 300 Z"
            fill="#faede2"
            fillOpacity="0.65"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* ======================================================================= */}
        {/* HERO MAIN ROW: HEADLINE + CTA (LEFT) & HERO VISUAL CARD (RIGHT)          */}
        {/* ======================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-4 sm:py-6">
          
          {/* Left Column: Headline and Call-to-actions */}
          <div className="lg:col-span-6 space-y-5">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#faefe8] border border-[#f3ded2] text-[#44403c] text-xs sm:text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-[#c25e36]" />
              <span>A Community Blog Platform</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] font-bold text-[#1c1917] tracking-tight font-serif-display">
              Ideas worth
              <br />
              sharing.
              <br />
              Stories worth <span className="text-[#c25e36] italic font-normal">reading.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#57534e] max-w-lg font-normal leading-relaxed">
              Discover fresh perspectives, share your knowledge and inspire the world through your words.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1c1917] hover:bg-[#2d2a26] text-white font-medium text-sm sm:text-base shadow-md hover:shadow-lg transition-all"
              >
                <span>Explore Blogs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/write"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#fafaf9] text-[#1c1917] hover:text-[#c25e36] border border-[#e5dcd6] hover:border-[#c25e36] font-medium text-sm sm:text-base shadow-xs transition-all"
              >
                <Pen className="w-4 h-4 text-[#c25e36]" />
                <span>Start Writing</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Visual with Desk Image, Floating Badge & Doodles */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end pt-4 pb-2">
            {/* Outer card wrapper */}
            <div className="relative w-full max-w-[480px] lg:max-w-[510px]">

              {/* Warm organic blush shape behind card */}
              <div 
                className="absolute -inset-4 bg-[#faefe8] -z-10 rounded-[40px] pointer-events-none select-none hidden sm:block"
                style={{
                  borderRadius: '50% 45% 55% 40% / 45% 50% 40% 55%',
                  transform: 'rotate(-1.5deg) scale(1.05)',
                }}
              />

              {/* Sunburst sparks doodle — positioned outside top-right corner curve */}
              <div
                className="absolute select-none pointer-events-none z-20 text-[#1c1917]"
                style={{ top: '-14px', right: '-16px' }}
              >
                <svg width="38" height="38" viewBox="0 0 38 38" fill="none" className="stroke-current stroke-2">
                  <path d="M19 4V14" strokeLinecap="round" />
                  <path d="M30 8L22 16" strokeLinecap="round" />
                  <path d="M34 19H24" strokeLinecap="round" />
                </svg>
              </div>

              {/* Curved loop doodle — positioned outside bottom-right corner, looping under & out */}
              <div
                className="absolute select-none pointer-events-none z-20 text-[#1c1917]"
                style={{ bottom: '-18px', right: '-24px' }}
              >
                <svg width="76" height="54" viewBox="0 0 76 54" fill="none" className="stroke-current stroke-2">
                  <path d="M 6 28 C 22 48, 48 50, 60 38 C 68 28, 66 14, 54 16 C 42 18, 42 32, 64 42" strokeLinecap="round" />
                </svg>
              </div>

              {/* Image Card: Exact 16:9 ratio to show 100% of left books and desk content */}
              <div
                className="relative overflow-hidden shadow-2xl border-4 border-white w-full bg-[#fafaf9]"
                style={{ borderRadius: '28px', aspectRatio: '16 / 9' }}
              >
                <Image
                  src="/images/hero-blog-desk.jpg"
                  alt="Creative desk with coffee mug, laptop, and handwritten blog ideas"
                  width={1024}
                  height={576}
                  priority
                  style={{ objectFit: 'cover', objectPosition: 'left center' }}
                  className="w-full h-full"
                />
                {/* Subtle soft gradient at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Social Proof Badge: Positioned at top-left of image card (Exact match to Reference Images) */}
              <div
                className="absolute bg-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-full flex items-center gap-3 z-30 select-none shadow-[0_12px_28px_-4px_rgba(0,0,0,0.14),0_6px_10px_-4px_rgba(0,0,0,0.05)] border border-[#f0eee9]"
                style={{
                  top: '-24px',
                  left: '32px',
                  whiteSpace: 'nowrap',
                }}
              >
                {/* Overlapping Avatars */}
                <div className="flex -space-x-2 shrink-0">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white overflow-hidden relative shadow-sm">
                    <Image
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face"
                      alt="Reader"
                      width={32}
                      height={32}
                      className="object-cover"
                    />
                  </div>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white overflow-hidden relative shadow-sm">
                    <Image
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
                      alt="Reader"
                      width={32}
                      height={32}
                      className="object-cover"
                    />
                  </div>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white overflow-hidden relative shadow-sm">
                    <Image
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face"
                      alt="Reader"
                      width={32}
                      height={32}
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Text */}
                <div className="text-xs sm:text-sm font-bold text-[#1c1917] leading-tight text-left">
                  <div>Join 10K+ readers</div>
                  <div className="text-[10px] sm:text-[11px] text-[#78716c] font-normal">in our community</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* ======================================================================= */}
        {/* SECTION 2: HERO KEY METRICS BAR (Horizontal, Airy, with Filled Star)     */}
        {/* ======================================================================= */}
        <div className="pt-6 sm:pt-8 pb-4 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 items-center">
          
          {/* Metric 1: Engaged Readers */}
          <div className="flex items-center justify-center lg:justify-start gap-4 lg:pr-6">
            <BookOpen className="w-8 h-8 text-[#c25e36] stroke-[1.6] shrink-0" />
            <div className="text-left">
              <div className="text-2xl sm:text-[28px] font-bold font-serif-display text-[#1c1917] leading-tight">
                10,000+
              </div>
              <div className="text-xs text-[#78716c] font-normal mt-0.5">
                Engaged Readers
              </div>
            </div>
          </div>

          {/* Metric 2: Stories Published */}
          <div 
            className="flex items-center justify-center lg:justify-start gap-4 lg:px-8"
            style={{ borderLeft: '1px solid #ebd8cc' }}
          >
            <PenLine className="w-8 h-8 text-[#c25e36] stroke-[1.6] shrink-0" />
            <div className="text-left">
              <div className="text-2xl sm:text-[28px] font-bold font-serif-display text-[#1c1917] leading-tight">
                500+
              </div>
              <div className="text-xs text-[#78716c] font-normal mt-0.5">
                Stories Published
              </div>
            </div>
          </div>

          {/* Metric 3: Curated Categories */}
          <div 
            className="flex items-center justify-center lg:justify-start gap-4 lg:px-8"
            style={{ borderLeft: '1px solid #ebd8cc' }}
          >
            <Folder className="w-8 h-8 text-[#c25e36] stroke-[1.6] shrink-0" />
            <div className="text-left">
              <div className="text-2xl sm:text-[28px] font-bold font-serif-display text-[#1c1917] leading-tight">
                8 Topics
              </div>
              <div className="text-xs text-[#78716c] font-normal mt-0.5">
                Curated Categories
              </div>
            </div>
          </div>

          {/* Metric 4: Quality Craft (With Star FILLED) */}
          <div 
            className="flex items-center justify-center lg:justify-start gap-4 lg:pl-8"
            style={{ borderLeft: '1px solid #ebd8cc' }}
          >
            <Star className="w-7 h-7 text-[#c25e36] fill-[#c25e36] shrink-0" />
            <div className="text-left">
              <div className="text-2xl sm:text-[28px] font-bold font-serif-display text-[#1c1917] leading-tight">
                Zero Ads
              </div>
              <div className="text-xs text-[#78716c] font-normal mt-0.5">
                100% Quality Craft
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
