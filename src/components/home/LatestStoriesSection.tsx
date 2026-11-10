'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, Bookmark, Eye } from 'lucide-react';
import { Blog } from '@/lib/types';
import { getBlogs, toggleBookmarkBlog, formatDate, initialBlogs } from '@/lib/data';
import { useAuth } from '@/lib/auth';

const filterCategories = [
  { label: 'All Stories', value: 'all' },
  { label: 'Technology', value: 'technology' },
  { label: 'Productivity', value: 'productivity' },
  { label: 'Design', value: 'design' },
  { label: 'Business', value: 'business' },
  { label: 'Lifestyle', value: 'lifestyle' },
];

export default function LatestStoriesSection() {
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs);
  const [activeCategory, setActiveCategory] = useState('all');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  useEffect(() => {
    setMounted(true);
    const loadData = () => {
      const all = getBlogs();
      setBlogs(all);
      if (user) {
        setBookmarkedIds(all.filter((b) => b.bookmarkedBy?.includes(user.id)).map((b) => b.id));
      }
    };

    loadData();
    window.addEventListener('inkspace_blogs_updated', loadData);
    return () => window.removeEventListener('inkspace_blogs_updated', loadData);
  }, [user]);

  const handleBookmark = (e: React.MouseEvent, blogId: string) => {
    e.preventDefault();
    e.stopPropagation();
    const userId = user ? user.id : 'guest-user';
    const isNowBookmarked = toggleBookmarkBlog(blogId, userId);
    setBookmarkedIds((prev) =>
      isNowBookmarked ? [...prev, blogId] : prev.filter((id) => id !== blogId)
    );
  };

  // Safe SSR-consistent blogs list during initial hydration
  const activeBlogsList = mounted ? blogs : initialBlogs;

  const filteredBlogs = activeBlogsList.filter((b) => {
    if (activeCategory === 'all') return true;
    return b.category.toLowerCase() === activeCategory.toLowerCase();
  });

  const leadStory = filteredBlogs[0];
  const secondaryStories = filteredBlogs.slice(1, 5);

  if (!leadStory) return null;

  return (
    <section className="py-16 sm:py-24 bg-[#faf9f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#f0eee9]">
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-8 h-[2px] bg-[#c25e36]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#c25e36]">
                Editorial Feed
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1c1917] tracking-tight font-serif-display">
              Latest Reads & Perspectives
            </h2>
            <p className="text-sm text-[#78716c] mt-1.5 max-w-xl">
              Fresh long-form essays, architecture patterns, and mindful insights curated by our editorial team.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {filterCategories.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat.value
                    ? 'bg-[#1c1917] text-white shadow-xs'
                    : 'bg-white text-[#78716c] hover:text-[#1c1917] border border-[#e7e5e4]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Magazine Grid: 1 Large Lead Story on Left + 4 Compact Stories on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Lead Story (7 cols) */}
          <div className="lg:col-span-7">
            <Link
              href={`/blog/${leadStory.slug}`}
              className="group block bg-white rounded-3xl p-6 sm:p-8 border border-[#f0eee9] hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between"
            >
              <div>
                {/* Cover Image */}
                <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden mb-6 bg-[#f5f5f4]">
                  <Image
                    src={leadStory.coverImage}
                    alt={leadStory.title}
                    width={800}
                    height={500}
                    suppressHydrationWarning
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/95 text-[#c25e36] shadow-md backdrop-blur-xs">
                      {leadStory.category}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleBookmark(e, leadStory.id)}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs shadow-md flex items-center justify-center text-[#78716c] hover:text-[#c25e36] transition-colors"
                  >
                    <Bookmark
                      className={`w-4 h-4 ${
                        bookmarkedIds.includes(leadStory.id) ? 'fill-[#c25e36] text-[#c25e36]' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl font-bold text-[#1c1917] group-hover:text-[#c25e36] transition-colors font-serif-display mb-3 leading-snug">
                  {leadStory.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm sm:text-base text-[#57534e] leading-relaxed line-clamp-3 mb-6">
                  {leadStory.excerpt}
                </p>
              </div>

              {/* Author & Metadata Footer */}
              <div className="pt-4 border-t border-[#f5f5f4] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full overflow-hidden relative border border-[#e7e5e4]">
                    <Image
                      src={leadStory.author.avatar}
                      alt={leadStory.author.name}
                      width={36}
                      height={36}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1c1917]">{leadStory.author.name}</div>
                    <div className="text-[11px] text-[#78716c]">
                      {formatDate(leadStory.publishedAt)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-[#78716c]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {leadStory.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {leadStory.views || 0}
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Secondary 4 Stories (5 cols) */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            {secondaryStories.map((story) => (
              <Link
                key={story.id}
                href={`/blog/${story.slug}`}
                className="group block bg-white rounded-2xl p-4 sm:p-5 border border-[#f0eee9] hover:shadow-md transition-all duration-200"
              >
                <div className="flex gap-4">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-[#f5f5f4]">
                    <Image
                      src={story.coverImage}
                      alt={story.title}
                      width={120}
                      height={120}
                      suppressHydrationWarning
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#c25e36] block mb-1">
                        {story.category}
                      </span>
                      <h4 className="font-bold text-[#1c1917] text-sm sm:text-base leading-snug group-hover:text-[#c25e36] transition-colors line-clamp-2 font-serif-display">
                        {story.title}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-[#78716c] pt-2">
                      <span className="font-medium text-[#1c1917] truncate max-w-[120px]">
                        {story.author.name}
                      </span>
                      <span className="flex items-center gap-1 text-[#a8a29e]">
                        <Clock className="w-3 h-3" />
                        {story.readTime}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}

            <Link
              href="/explore"
              className="w-full py-3.5 rounded-2xl bg-white hover:bg-[#faefe8] border border-[#e7e5e4] hover:border-[#c25e36] text-xs font-bold text-[#1c1917] hover:text-[#c25e36] flex items-center justify-center gap-2 transition-all group"
            >
              <span>Explore all {blogs.length} articles</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
