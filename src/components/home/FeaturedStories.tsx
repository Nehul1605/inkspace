'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Bookmark, Calendar, Plane, Zap, Palette, Monitor, Heart, Briefcase, GraduationCap, Activity } from 'lucide-react';
import { Blog } from '@/lib/types';
import { initialBlogs, getBlogs, toggleBookmarkBlog, formatDate } from '@/lib/data';
import { useAuth } from '@/lib/auth';

const categoryIcons: Record<string, React.ReactNode> = {
  travel: <Plane className="w-3.5 h-3.5" />,
  productivity: <Zap className="w-3.5 h-3.5" />,
  design: <Palette className="w-3.5 h-3.5" />,
  technology: <Monitor className="w-3.5 h-3.5" />,
  lifestyle: <Heart className="w-3.5 h-3.5" />,
  business: <Briefcase className="w-3.5 h-3.5" />,
  education: <GraduationCap className="w-3.5 h-3.5" />,
  health: <Activity className="w-3.5 h-3.5" />,
};

const initialFeaturedList = initialBlogs.filter((b) => b.isFeatured).slice(0, 3);

export default function FeaturedStories() {
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [blogs, setBlogs] = useState<Blog[]>(initialFeaturedList);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  useEffect(() => {
    setMounted(true);
    const loadBlogs = () => {
      const all = getBlogs();
      // Pick the 3 featured or first 3
      const featured = all.filter((b) => b.isFeatured);
      const list = featured.length >= 3 ? featured.slice(0, 3) : all.slice(0, 3);
      setBlogs(list);
      if (user) {
        const userBookmarks = list
          .filter((b) => b.bookmarkedBy?.includes(user.id))
          .map((b) => b.id);
        setBookmarkedIds(userBookmarks);
      }
    };

    loadBlogs();
    window.addEventListener('inkspace_blogs_updated', loadBlogs);
    return () => window.removeEventListener('inkspace_blogs_updated', loadBlogs);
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

  const activeBlogs = mounted ? blogs : initialFeaturedList;

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-8 h-[2px] bg-[#c25e36]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#c25e36]">
                Featured Stories
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1c1917] tracking-tight font-serif-display">
              Discover stories from the community.
            </h2>
          </div>

          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c25e36] hover:text-[#a84c26] transition-colors group shrink-0"
          >
            <span>View all articles</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3 Featured Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeBlogs.map((blog, idx) => {
            const isBookmarked = bookmarkedIds.includes(blog.id);
            const icon = categoryIcons[blog.category.toLowerCase()] || <Zap className="w-3.5 h-3.5" />;
            const formattedCategory = blog.category.charAt(0).toUpperCase() + blog.category.slice(1);

            return (
              <article
                key={blog.id}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#f0eee9] hover:border-[#e7e5e4] hover:shadow-xl transition-all duration-300"
              >
                {/* Cover Image Container */}
                <Link href={`/blog/${blog.slug}`} className="relative block w-full h-52 sm:h-56 overflow-hidden bg-[#f5f5f4]">
                  <Image
                    src={blog.coverImage}
                    alt={blog.title}
                    width={800}
                    height={500}
                    suppressHydrationWarning
                    priority={idx === 0}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

                  {/* Category Pill on top left */}
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#1c1917] text-xs font-semibold shadow-sm">
                    <span className="text-[#c25e36]">{icon}</span>
                    <span>{formattedCategory}</span>
                  </div>

                  {/* Bookmark Button on top right */}
                  <button
                    type="button"
                    onClick={(e) => handleBookmark(e, blog.id)}
                    aria-label="Bookmark article"
                    className={`absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isBookmarked
                        ? 'bg-[#c25e36] text-white shadow-md'
                        : 'bg-white/80 hover:bg-white text-[#44403c] shadow-sm backdrop-blur-md'
                    }`}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`}
                    />
                  </button>
                </Link>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <Link href={`/blog/${blog.slug}`} className="block">
                      <h3 className="text-xl font-bold text-[#1c1917] group-hover:text-[#c25e36] transition-colors leading-snug line-clamp-2 font-serif-display">
                        {blog.title}
                      </h3>
                    </Link>
                  </div>

                  {/* Author & Date Footer */}
                  <div className="pt-6 mt-4 border-t border-[#f5f5f4] flex items-center justify-between text-xs text-[#78716c]">
                    {/* Author & Read Time */}
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-full overflow-hidden relative shrink-0 border border-[#e7e5e4]">
                        <Image
                          src={blog.author.avatar}
                          alt={blog.author.name}
                          width={28}
                          height={28}
                          className="object-cover"
                        />
                      </div>
                      <div className="truncate">
                        <span className="font-medium text-[#292524]">By {blog.author.name}</span>
                        <span className="mx-1.5 text-[#a8a29e]">•</span>
                        <span>{blog.readTime}</span>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="flex items-center gap-1.5 shrink-0 text-[#78716c]">
                      <Calendar className="w-3.5 h-3.5 text-[#a8a29e]" />
                      <span>{formatDate(blog.publishedAt)}</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

