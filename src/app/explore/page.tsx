'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  Bookmark,
  Calendar,
  ArrowUpDown,
  Plane,
  Zap,
  Palette,
  Monitor,
  Heart,
  Briefcase,
  GraduationCap,
  Activity,
} from 'lucide-react';
import { Blog } from '@/lib/types';
import {
  getBlogs,
  getCategories,
  getInitialCategories,
  toggleBookmarkBlog,
  initialBlogs,
  formatShortDate,
} from '@/lib/data';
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

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const { user } = useAuth();
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'readTime'>('latest');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [categories, setCategories] = useState(getInitialCategories);

  useEffect(() => {
    setCategories(getCategories());
  }, []);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    if (searchParams.get('search')) {
      setSearchQuery(searchParams.get('search') || '');
    }
  }, [searchParams]);

  useEffect(() => {
    const loadBlogs = () => {
      const all = getBlogs();
      setBlogs(all);
      setCategories(getCategories());
      if (user) {
        const userBookmarks = all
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

  // Filter & Sort Logic
  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      blog.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      searchQuery.trim() === '' ||
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.author.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    if (sortBy === 'popular') return (b.likes || 0) - (a.likes || 0);
    if (sortBy === 'readTime') {
      const aMin = parseInt(a.readTime) || 0;
      const bMin = parseInt(b.readTime) || 0;
      return aMin - bMin;
    }
    // latest
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });

  return (
    <div className="py-10 sm:py-16 bg-white min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-8 h-[2px] bg-[#c25e36]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#c25e36]">
              Explore Articles
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#1c1917] tracking-tight font-serif-display">
            Dive into captivating stories and ideas.
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#57534e]">
            Browse community articles across technology, design, mindful living, and beyond.
          </p>
        </div>

        {/* Search & Sort Controls Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-6 border-b border-[#f0eee9] mb-8">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#78716c] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, tag, or author..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#f5f5f4] hover:bg-[#eeecea] focus:bg-white text-sm rounded-full border border-transparent focus:border-[#c25e36] outline-none transition-all placeholder:text-[#a8a29e]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#78716c] hover:text-[#1c1917]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 self-end md:self-auto">
            <ArrowUpDown className="w-4 h-4 text-[#78716c]" />
            <span className="text-xs text-[#78716c] font-medium uppercase tracking-wider">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-sm bg-[#f5f5f4] text-[#1c1917] border border-[#e7e5e4] rounded-full px-3.5 py-2 outline-none focus:border-[#c25e36] cursor-pointer"
            >
              <option value="latest">Latest First</option>
              <option value="popular">Most Liked</option>
              <option value="readTime">Quick Reads</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills (Scrollable on mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium shrink-0 transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#1c1917] text-white shadow-sm'
                : 'bg-[#f5f5f4] hover:bg-[#eae8e5] text-[#44403c]'
            }`}
          >
            All Articles ({blogs.length})
          </button>

          {categories.map((cat) => {
            const isSelected = selectedCategory.toLowerCase() === cat.slug.toLowerCase();
            const icon = categoryIcons[cat.slug.toLowerCase()] || <Zap className="w-3.5 h-3.5" />;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium shrink-0 transition-all ${
                  isSelected
                    ? 'bg-[#c25e36] text-white shadow-sm'
                    : 'bg-[#f5f5f4] hover:bg-[#faefe8] text-[#44403c] hover:text-[#c25e36]'
                }`}
              >
                <span>{icon}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Results Counter */}
        <div className="text-xs font-medium text-[#78716c] uppercase tracking-wider mb-6">
          Showing {sortedBlogs.length} {sortedBlogs.length === 1 ? 'article' : 'articles'}
          {selectedCategory !== 'all' && ` in ${selectedCategory}`}
          {searchQuery && ` matching "${searchQuery}"`}
        </div>

        {/* Blog Cards Grid */}
        {sortedBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedBlogs.map((blog) => {
              const isBookmarked = bookmarkedIds.includes(blog.id);
              const icon = categoryIcons[blog.category.toLowerCase()] || <Zap className="w-3.5 h-3.5" />;
              const formattedCategory = blog.category.charAt(0).toUpperCase() + blog.category.slice(1);

              return (
                <article
                  key={blog.id}
                  className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#f0eee9] hover:border-[#e7e5e4] hover:shadow-xl transition-all duration-300"
                >
                  {/* Image Container */}
                  <Link href={`/blog/${blog.slug}`} className="relative block w-full h-52 sm:h-56 overflow-hidden bg-[#f5f5f4]">
                    <Image
                      src={blog.coverImage}
                      alt={blog.title}
                      width={800}
                      height={500}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

                    {/* Category Pill */}
                    <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#1c1917] text-xs font-semibold shadow-sm">
                      <span className="text-[#c25e36]">{icon}</span>
                      <span>{formattedCategory}</span>
                    </div>

                    {/* Bookmark Button */}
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
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </Link>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <Link href={`/blog/${blog.slug}`} className="block">
                        <h2 className="text-xl font-bold text-[#1c1917] group-hover:text-[#c25e36] transition-colors leading-snug line-clamp-2 font-serif-display">
                          {blog.title}
                        </h2>
                      </Link>
                      <p className="mt-2 text-sm text-[#57534e] line-clamp-2 leading-relaxed">
                        {blog.excerpt}
                      </p>
                    </div>

                    {/* Tags */}
                    {blog.tags && blog.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {blog.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-[#f5f5f4] text-[#78716c]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Footer Row */}
                    <div className="pt-5 mt-4 border-t border-[#f5f5f4] flex items-center justify-between text-xs text-[#78716c]">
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
                          <span className="font-medium text-[#292524]">{blog.author.name}</span>
                          <span className="mx-1 text-[#a8a29e]">•</span>
                          <span>{blog.readTime}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 text-[#78716c]">
                        <Calendar className="w-3.5 h-3.5 text-[#a8a29e]" />
                        <span>{formatShortDate(blog.publishedAt)}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20 px-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#faefe8] text-[#c25e36] flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#1c1917] font-serif-display">
              No articles found
            </h3>
            <p className="text-sm text-[#78716c] mt-2 mb-6">
              We couldn&apos;t find any stories matching your current filter. Try adjusting your search or selecting a different category.
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-full bg-[#1c1917] text-white text-sm font-medium hover:bg-[#333]"
              >
                Reset Filters
              </button>
              <Link
                href="/write"
                className="px-5 py-2.5 rounded-full border border-[#d6d3d1] hover:border-[#c25e36] text-[#1c1917] hover:text-[#c25e36] text-sm font-medium"
              >
                Write an Article
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm text-[#78716c]">Loading articles...</div>}>
      <ExploreContent />
    </Suspense>
  );
}

