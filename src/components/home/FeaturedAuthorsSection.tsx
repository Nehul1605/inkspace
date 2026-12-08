'use client';

import Link from 'next/link';
import Image from 'next/image';
import { initialUsers } from '@/lib/data';
import { ArrowRight, Pen } from 'lucide-react';

export default function FeaturedAuthorsSection() {
  return (
    <section className="py-20 bg-[#faf9f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-8 h-[2px] bg-[#c25e36]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#c25e36]">
                Editorial Voices
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1c1917] tracking-tight font-serif-display">
              Meet our curated authors.
            </h2>
            <p className="text-sm text-[#78716c] mt-1.5">
              Passionate thinkers sharing real-world engineering, design, and mindfulness insights.
            </p>
          </div>

          <Link
            href="/write"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1c1917] hover:bg-[#333] text-white text-xs font-semibold shadow-xs transition-colors shrink-0"
          >
            <Pen className="w-3.5 h-3.5 text-[#c25e36]" />
            <span>Apply as Contributor</span>
          </Link>
        </div>

        {/* Authors Grid (2 balanced rows of 4 real community voices) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {initialUsers.slice(0, 8).map((author, idx) => (
            <div
              key={author.id}
              className="bg-white rounded-3xl p-6 border border-[#f0eee9] hover:shadow-lg transition-all duration-300 text-center flex flex-col justify-between"
            >
              <div>
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border-2 border-white shadow-md relative">
                  <Image
                    src={author.avatar}
                    alt={author.name}
                    width={80}
                    height={80}
                    className="object-cover"
                  />
                </div>

                <h3 className="font-bold text-lg text-[#1c1917] font-serif-display">
                  {author.name}
                </h3>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#faefe8] text-[#c25e36] my-1.5">
                  {author.role === 'admin'
                    ? 'Chief Editor'
                    : idx < 4
                    ? 'Staff Writer'
                    : 'Community Writer'}
                </span>

                <p className="text-xs text-[#78716c] leading-relaxed line-clamp-3 mt-1">
                  {author.bio}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-[#f5f5f4]">
                <Link
                  href={`/explore?search=${encodeURIComponent(author.name)}`}
                  className="text-xs font-semibold text-[#1c1917] hover:text-[#c25e36] inline-flex items-center gap-1 group"
                >
                  <span>View Published Works</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

