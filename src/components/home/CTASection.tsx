'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[32px] bg-[#faefe6] border border-[#f3ded2] overflow-hidden p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1c1917] tracking-tight font-serif-display leading-tight">
                Have a story to tell?
              </h2>
              <p className="text-base sm:text-lg text-[#57534e] max-w-xl leading-relaxed">
                Your ideas deserve an audience. Start writing and share your perspective with thousands of passionate readers.
              </p>

              <div className="pt-2">
                <Link
                  href="/write"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1c1917] hover:bg-[#2d2a26] text-white font-medium text-sm sm:text-base shadow-md hover:shadow-lg transition-all"
                >
                  <span>Write Your First Blog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Illustration matching the reference */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[360px] aspect-[4/3] flex items-center justify-center">
                {/* Decorative floating notebook and heart doodles */}
                <svg
                  className="w-full h-full text-[#1c1917]"
                  viewBox="0 0 400 300"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Floating heart doodle */}
                  <path
                    d="M100 80 C90 60 65 65 65 85 C65 105 100 130 100 130 C100 130 135 105 135 85 C135 65 110 60 100 80 Z"
                    stroke="#1c1917"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />

                  {/* Notepad doodle in top right */}
                  <g transform="translate(260, 40) rotate(10)">
                    <rect x="0" y="0" width="60" height="80" rx="6" fill="#ffffff" stroke="#1c1917" strokeWidth="2.5" />
                    <line x1="12" y1="20" x2="48" y2="20" stroke="#1c1917" strokeWidth="2" strokeLinecap="round" />
                    <line x1="12" y1="32" x2="48" y2="32" stroke="#1c1917" strokeWidth="2" strokeLinecap="round" />
                    <line x1="12" y1="44" x2="48" y2="44" stroke="#1c1917" strokeWidth="2" strokeLinecap="round" />
                    <line x1="12" y1="56" x2="35" y2="56" stroke="#1c1917" strokeWidth="2" strokeLinecap="round" />
                  </g>

                  {/* Cozy desk surface */}
                  <path
                    d="M20 280 L380 280"
                    stroke="#1c1917"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {/* Potted plant on right */}
                  <g transform="translate(310, 210)">
                    <path d="M10 40 L40 40 L35 70 L15 70 Z" fill="#c25e36" stroke="#1c1917" strokeWidth="2" />
                    <path d="M25 40 Q25 10 45 15 Q30 25 25 40 Z" fill="#a7f3d0" stroke="#1c1917" strokeWidth="2" />
                    <path d="M25 40 Q15 15 5 25 Q15 32 25 40 Z" fill="#6ee7b7" stroke="#1c1917" strokeWidth="2" />
                  </g>

                  {/* Laptop */}
                  <g transform="translate(130, 180)">
                    {/* Screen */}
                    <path d="M10 10 L85 10 L80 80 L15 80 Z" fill="#94a3b8" stroke="#1c1917" strokeWidth="2.5" />
                    {/* Screen Logo */}
                    <circle cx="48" cy="45" r="5" fill="#f8fafc" />
                    {/* Base keyboard */}
                    <path d="M0 80 L95 80 L105 92 L-10 92 Z" fill="#64748b" stroke="#1c1917" strokeWidth="2.5" />
                  </g>

                  {/* Character sitting and writing happily */}
                  <g transform="translate(190, 130)">
                    {/* Head / Hair */}
                    <ellipse cx="60" cy="50" rx="25" ry="28" fill="#ffedd5" stroke="#1c1917" strokeWidth="2.5" />
                    {/* Hair */}
                    <path
                      d="M38 45 C35 25 50 15 65 15 C80 15 88 25 85 45 C82 35 75 30 65 30 C55 30 45 35 38 45 Z"
                      fill="#1c1917"
                    />
                    {/* Happy Eye & Smile */}
                    <path d="M52 48 Q56 52 60 48" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M68 48 Q72 52 76 48" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />
                    <path d="M60 58 Q64 64 68 58" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" />

                    {/* Torso / Hoodie */}
                    <path
                      d="M35 75 C30 95 20 140 15 150 L110 150 C105 140 95 95 90 75 Z"
                      fill="#292524"
                      stroke="#1c1917"
                      strokeWidth="2.5"
                    />

                    {/* Arms reaching to laptop keyboard */}
                    <path
                      d="M25 105 C10 120 -5 135 -15 142"
                      stroke="#1c1917"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />
                    <path
                      d="M25 105 C10 120 -5 135 -15 142"
                      stroke="#ffedd5"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </g>
                </svg>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

