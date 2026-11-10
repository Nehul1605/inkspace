'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { TrendingUp, Clock } from 'lucide-react';
import { Blog } from '@/lib/types';
import { getBlogs, formatShortDate, initialBlogs } from '@/lib/data';

const initialTrendingList = [...initialBlogs]
  .sort((a, b) => (b.views || 0) + (b.likes || 0) * 3 - ((a.views || 0) + (a.likes || 0) * 3))
  .slice(0, 6);

export default function TrendingSection() {
  const [mounted, setMounted] = useState(false);
  const [trendingBlogs, setTrendingBlogs] = useState<Blog[]>(initialTrendingList);

  useEffect(() => {
    setMounted(true);
    const loadTrending = () => {
      const all = getBlogs();
      // Sort by views or likes to get top 6
      const sorted = [...all]
        .sort((a, b) => (b.views || 0) + (b.likes || 0) * 3 - ((a.views || 0) + (a.likes || 0) * 3))
        .slice(0, 6);
      setTrendingBlogs(sorted);
    };

    loadTrending();
    window.addEventListener('inkspace_blogs_updated', loadTrending);
    return () => window.removeEventListener('inkspace_blogs_updated', loadTrending);
  }, []);

  const activeTrending = mounted ? trendingBlogs : initialTrendingList;

  if (activeTrending.length === 0) return null;

  return (
    <section className="py-12 bg-white border-b border-[#f0eee9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-2.5 mb-8">
          <div className="w-8 h-8 rounded-full bg-[#faefe8] flex items-center justify-center text-[#c25e36]">
            <TrendingUp className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#1c1917]">
            Trending this week on InkSpace
          </h2>
        </div>

        {/* 6 Grid Items with Numbered Ranking */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
          {activeTrending.map((blog, idx) => {
            const rank = String(idx + 1).padStart(2, '0');
            return (
              <div key={blog.id} className="flex items-start gap-4 group">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#e7e5e4] group-hover:text-[#c25e36] transition-colors font-serif-display select-none shrink-0 w-10">
                  {rank}
                </span>

                <div className="space-y-2 flex-1 min-w-0">
                  {/* Author line */}
                  <div className="flex items-center gap-2 text-xs text-[#78716c]">
                    <div className="w-5 h-5 rounded-full overflow-hidden relative shrink-0">
                      <Image
                        src={blog.author.avatar}
                        alt={blog.author.name}
                        width={20}
                        height={20}
                        className="object-cover"
                      />
                    </div>
                    <span className="font-semibold text-[#1c1917] truncate">{blog.author.name}</span>
                    <span>•</span>
                    <span className="uppercase text-[10px] font-bold text-[#c25e36]">{blog.category}</span>
                  </div>

                  {/* Title */}
                  <Link href={`/blog/${blog.slug}`} className="block">
                    <h3 className="font-bold text-[#1c1917] text-base leading-snug group-hover:text-[#c25e36] transition-colors line-clamp-2 font-serif-display">
                      {blog.title}
                    </h3>
                  </Link>

                  {/* Date & Read time */}
                  <div className="flex items-center gap-2 text-[11px] text-[#a8a29e]">
                    <span>{formatShortDate(blog.publishedAt)}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {blog.readTime}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

