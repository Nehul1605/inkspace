'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Monitor,
  Heart,
  Plane,
  Briefcase,
  Palette,
  GraduationCap,
  Activity,
  Zap,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { getCategories, getInitialCategories } from '@/lib/data';

const categoryIconMap: Record<string, React.ReactNode> = {
  technology: <Monitor className="w-4 h-4" />,
  lifestyle: <Heart className="w-4 h-4" />,
  travel: <Plane className="w-4 h-4" />,
  business: <Briefcase className="w-4 h-4" />,
  design: <Palette className="w-4 h-4" />,
  education: <GraduationCap className="w-4 h-4" />,
  health: <Activity className="w-4 h-4" />,
  productivity: <Zap className="w-4 h-4" />,
};

export default function CategoriesSection() {
  const [mounted, setMounted] = useState(false);
  const [categories, setCategories] = useState(getInitialCategories);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setMounted(true);
    const refresh = () => setCategories(getCategories());
    refresh();
    window.addEventListener('inkspace_blogs_updated', refresh);
    return () => window.removeEventListener('inkspace_blogs_updated', refresh);
  }, []);

  const activeCategories = mounted ? categories : getInitialCategories();
  const displayedCategories = showAll ? activeCategories : activeCategories.slice(0, 7);

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-8 h-[2px] bg-[#c25e36]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#c25e36]">
                Explore Categories
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1c1917] tracking-tight font-serif-display">
              Find what interests you.
            </h2>
          </div>

          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#d6d3d1] hover:border-[#c25e36] hover:text-[#c25e36] text-sm font-medium text-[#1c1917] transition-all group shrink-0"
          >
            <span>Browse all</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Category Pills Row matching reference image */}
        <div className="flex flex-wrap items-center gap-3">
          {displayedCategories.map((cat) => {
            const icon = categoryIconMap[cat.slug.toLowerCase()] || <Zap className="w-4 h-4" />;
            return (
              <Link
                key={cat.slug}
                href={`/explore?category=${cat.slug}`}
                className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#fbfaf8] hover:bg-[#faefe8] border border-[#ebe8e2] hover:border-[#f3ded2] text-[#292524] hover:text-[#c25e36] text-sm font-medium transition-all shadow-xs hover:shadow-sm"
              >
                <span className="text-[#78716c] group-hover:text-[#c25e36] transition-colors">
                  {icon}
                </span>
                <span>{cat.name}</span>
              </Link>
            );
          })}

          {/* "More ˅" Button */}
          {!showAll && categories.length > 7 && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#fbfaf8] hover:bg-[#faefe8] border border-[#ebe8e2] hover:border-[#f3ded2] text-[#57534e] hover:text-[#c25e36] text-sm font-medium transition-all"
            >
              <span>More</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

