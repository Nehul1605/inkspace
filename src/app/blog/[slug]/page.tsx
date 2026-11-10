'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft,
  Bookmark,
  Heart,
  Share2,
  MessageSquare,
  Edit3,
  Trash2,
  Check,
  Send,
  Plane,
  Zap,
  Palette,
  Monitor,
  Briefcase,
  GraduationCap,
  Activity,
} from 'lucide-react';
import { Blog, Comment } from '@/lib/types';
import {
  getBlogs,
  getBlogBySlug,
  deleteBlog,
  toggleLikeBlog,
  toggleBookmarkBlog,
  getComments,
  addComment,
  formatDate,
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

// Robust Inline Markdown Parser for bold, italic, inline code, and links
function parseInline(text: string): React.ReactNode[] {
  // Regex to split on **bold**, *italic*, `code`, and [link](url)
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (!part) return null;

    // Bold: **text**
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-bold text-[#111827]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    // Italic: *text*
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={index} className="italic text-[#44403c]">
          {part.slice(1, -1)}
        </em>
      );
    }

    // Inline Code: `text`
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 rounded bg-[#faefe8] text-[#c25e36] font-mono text-sm border border-[#f3ded2]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    // Link: [text](url)
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={index}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#c25e36] underline hover:text-[#9e3f19] font-medium transition-colors"
        >
          {linkMatch[1]}
        </a>
      );
    }

    return part;
  });
}

// High-end Editorial Article Markdown Renderer with Proper Typography
function MarkdownViewer({ content }: { content: string }) {
  if (!content) return null;

  const lines = content.split('\n');
  const blocks: React.ReactNode[] = [];
  let currentList: { type: 'ul' | 'ol'; items: string[] } | null = null;
  let currentQuote: string[] = [];
  let inCodeBlock = false;
  let codeBlockLines: string[] = [];
  let codeBlockLang = '';

  const flushList = () => {
    if (currentList) {
      if (currentList.type === 'ul') {
        blocks.push(
          <ul
            key={`ul-${blocks.length}`}
            className="my-6 pl-6 list-disc space-y-2.5 text-[#374151] text-lg sm:text-[19px] leading-[1.8] marker:text-[#c25e36]"
          >
            {currentList.items.map((it, i) => (
              <li key={i}>{parseInline(it)}</li>
            ))}
          </ul>
        );
      } else {
        blocks.push(
          <ol
            key={`ol-${blocks.length}`}
            className="my-6 pl-6 list-decimal space-y-2.5 text-[#374151] text-lg sm:text-[19px] leading-[1.8] marker:text-[#c25e36] marker:font-semibold"
          >
            {currentList.items.map((it, i) => (
              <li key={i}>{parseInline(it)}</li>
            ))}
          </ol>
        );
      }
      currentList = null;
    }
  };

  const flushQuote = () => {
    if (currentQuote.length > 0) {
      blocks.push(
        <blockquote
          key={`quote-${blocks.length}`}
          className="my-8 pl-6 border-l-4 border-[#c25e36] bg-[#faefe8]/40 py-4 pr-5 rounded-r-2xl italic text-[#292524] text-lg sm:text-xl font-serif-display leading-relaxed"
        >
          {currentQuote.map((q, i) => (
            <p key={i} className="mb-2 last:mb-0">
              {parseInline(q)}
            </p>
          ))}
        </blockquote>
      );
      currentQuote = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    // Code block toggle: ```lang
    if (line.startsWith('```')) {
      if (inCodeBlock) {
        blocks.push(
          <div
            key={`code-${blocks.length}`}
            className="my-6 rounded-2xl overflow-hidden bg-[#1c1917] border border-[#2d2a26] shadow-lg"
          >
            {codeBlockLang && (
              <div className="px-4 py-2 bg-[#2d2a26] text-xs font-mono text-[#a8a29e] uppercase border-b border-[#383531]">
                {codeBlockLang}
              </div>
            )}
            <pre className="p-5 text-sm sm:text-base font-mono text-[#f5f5f4] overflow-x-auto leading-relaxed">
              <code>{codeBlockLines.join('\n')}</code>
            </pre>
          </div>
        );
        inCodeBlock = false;
        codeBlockLines = [];
        codeBlockLang = '';
      } else {
        flushList();
        flushQuote();
        inCodeBlock = true;
        codeBlockLang = line.replace('```', '').trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockLines.push(rawLine);
      continue;
    }

    // Empty line separates blocks
    if (!line) {
      flushList();
      flushQuote();
      continue;
    }

    // Blockquote: > text
    if (line.startsWith('> ')) {
      flushList();
      currentQuote.push(line.replace(/^>\s*/, ''));
      continue;
    } else {
      flushQuote();
    }

    // Bullet list: - item or * item
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const itemText = line.replace(/^[-*]\s+/, '');
      if (!currentList || currentList.type !== 'ul') {
        flushList();
        currentList = { type: 'ul', items: [itemText] };
      } else {
        currentList.items.push(itemText);
      }
      continue;
    }

    // Numbered list: 1. item, 2. item
    const numMatch = line.match(/^\d+\.\s+(.+)$/);
    if (numMatch) {
      const itemText = numMatch[1];
      if (!currentList || currentList.type !== 'ol') {
        flushList();
        currentList = { type: 'ol', items: [itemText] };
      } else {
        currentList.items.push(itemText);
      }
      continue;
    }

    // Not a list item
    flushList();

    // Horizontal Rule: --- or ***
    if (line === '---' || line === '***') {
      blocks.push(<hr key={`hr-${blocks.length}`} className="my-10 border-[#f0eee9]" />);
      continue;
    }

    // Heading 2: ## text
    if (line.startsWith('## ')) {
      blocks.push(
        <h2
          key={`h2-${blocks.length}`}
          className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-[#1c1917] mt-12 mb-4 pt-4 font-serif-display border-t border-[#f0eee9] first:border-t-0 first:pt-0 leading-snug"
        >
          {parseInline(line.replace('## ', ''))}
        </h2>
      );
      continue;
    }

    // Heading 3: ### text
    if (line.startsWith('### ')) {
      blocks.push(
        <h3
          key={`h3-${blocks.length}`}
          className="text-xl sm:text-2xl font-bold text-[#1c1917] mt-9 mb-3 font-serif-display leading-snug"
        >
          {parseInline(line.replace('### ', ''))}
        </h3>
      );
      continue;
    }

    // Heading 4: #### text
    if (line.startsWith('#### ')) {
      blocks.push(
        <h4
          key={`h4-${blocks.length}`}
          className="text-lg sm:text-xl font-bold text-[#1c1917] mt-7 mb-2 font-serif-display leading-snug"
        >
          {parseInline(line.replace('#### ', ''))}
        </h4>
      );
      continue;
    }

    // Regular Paragraph
    blocks.push(
      <p
        key={`p-${blocks.length}`}
        className="text-[#374151] text-lg sm:text-[19px] leading-[1.85] font-normal mb-6"
      >
        {parseInline(line)}
      </p>
    );
  }

  flushList();
  flushQuote();

  return <div className="article-body font-sans">{blocks}</div>;
}

export default function BlogDetailPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params?.slug as string;
  const { user, isAdmin } = useAuth();

  const [blog, setBlog] = useState<Blog | null>(() => {
    if (slug) return getBlogBySlug(slug) || null;
    return null;
  });
  const [loading, setLoading] = useState<boolean>(!blog);
  const [relatedBlogs, setRelatedBlogs] = useState<Blog[]>([]);
  const [comments, setComments] = useState<Comment[]>(() => {
    if (blog) return getComments(blog.id);
    return [];
  });
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(blog?.likes || 0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setReadingProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!slug) return;
    const found = getBlogBySlug(slug);
    if (found) {
      setBlog(found);
      setLikeCount(found.likes || 0);
      setComments(getComments(found.id));

      if (user) {
        setIsBookmarked(found.bookmarkedBy?.includes(user.id) || false);
      }

      // Fetch related blogs from same category
      const all = getBlogs();
      const related = all
        .filter((b) => b.id !== found.id && b.category.toLowerCase() === found.category.toLowerCase())
        .slice(0, 3);
      setRelatedBlogs(related);
    }
    setLoading(false);
  }, [slug, user]);

  const handleLike = () => {
    if (!blog) return;
    const newLikes = toggleLikeBlog(blog.id);
    setLikeCount(newLikes);
    setIsLiked(true);
  };

  const handleBookmark = () => {
    if (!blog) return;
    const userId = user ? user.id : 'guest-user';
    const nowBookmarked = toggleBookmarkBlog(blog.id, userId);
    setIsBookmarked(nowBookmarked);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blog || !newComment.trim()) return;

    const authorName = user ? user.name : 'Guest Reader';
    const authorAvatar = user
      ? user.avatar
      : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face';

    const created = addComment({
      blogId: blog.id,
      authorName,
      authorAvatar,
      content: newComment.trim(),
    });

    setComments((prev) => [...prev, created]);
    setNewComment('');
  };

  const handleDelete = () => {
    if (!blog) return;
    deleteBlog(blog.id);
    router.push('/explore');
  };

  if (loading && !blog) {
    return (
      <div className="py-32 text-center max-w-lg mx-auto px-4">
        <div className="w-10 h-10 border-3 border-[#c25e36] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm font-medium text-[#78716c]">Loading article...</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="py-24 text-center max-w-lg mx-auto px-4">
        <h2 className="text-2xl font-bold text-[#1c1917] font-serif-display mb-3">
          Story Not Found
        </h2>
        <p className="text-[#78716c] mb-6">
          The article you are looking for may have been moved or removed.
        </p>
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1c1917] text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Explore</span>
        </Link>
      </div>
    );
  }

  // Check if current user is author or platform admin
  const isAuthor = user && user.id === blog.author.id;
  const canManage = isAuthor || isAdmin;
  const formattedCategory = blog.category.charAt(0).toUpperCase() + blog.category.slice(1);
  const icon = categoryIcons[blog.category.toLowerCase()] || <Zap className="w-4 h-4" />;

  return (
    <article className="py-8 sm:py-14 bg-white min-h-screen relative">
      {/* Top Reading Progress Bar */}
      <div
        className="fixed top-20 left-0 h-[3px] bg-[#c25e36] z-50 transition-all duration-75"
        style={{ width: `${readingProgress}%` }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation & Management Actions Bar */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#78716c] hover:text-[#c25e36] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all stories</span>
          </Link>

          {/* Edit / Delete actions for Author & Admin */}
          {canManage && (
            <div className="flex items-center gap-2">
              <Link
                href={`/blog/${blog.slug}/edit`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#d6d3d1] hover:border-[#c25e36] text-xs font-medium text-[#1c1917] hover:text-[#c25e36] transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Post</span>
              </Link>
              <button
                type="button"
                onClick={() => setDeleteConfirmOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#fecaca] hover:bg-[#fef2f2] text-xs font-medium text-[#dc2626] transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {deleteConfirmOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-in fade-in">
            <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-[#e7e5e4]">
              <h3 className="text-lg font-bold text-[#1c1917] font-serif-display">
                Delete Article?
              </h3>
              <p className="text-sm text-[#78716c] mt-2 mb-6">
                Are you sure you want to delete &quot;{blog.title}&quot;? This action cannot be undone.
              </p>
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDeleteConfirmOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#d6d3d1] text-xs font-medium text-[#44403c] hover:bg-[#fafaf9]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="px-4 py-2 rounded-full bg-[#dc2626] text-white text-xs font-medium hover:bg-[#b91c1c]"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Category Pill */}
        <div className="mb-4">
          <Link
            href={`/explore?category=${blog.category}`}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#faefe8] border border-[#f3ded2] text-[#c25e36] text-xs font-semibold hover:bg-[#f5e4db] transition-colors"
          >
            {icon}
            <span>{formattedCategory}</span>
          </Link>
        </div>

        {/* Article Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-[#1c1917] tracking-tight leading-[1.15] font-serif-display mb-6">
          {blog.title}
        </h1>

        {/* Excerpt / Subheading */}
        <p className="text-lg sm:text-xl text-[#57534e] leading-relaxed mb-8 font-normal">
          {blog.excerpt}
        </p>

        {/* Author & Stats Row */}
        <div className="py-5 border-y border-[#f0eee9] flex flex-wrap items-center justify-between gap-4 mb-8 text-sm text-[#78716c]">
          {/* Author */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden relative border border-[#e7e5e4]">
              <Image
                src={blog.author.avatar}
                alt={blog.author.name}
                width={44}
                height={44}
                className="object-cover"
              />
            </div>
            <div>
              <div className="font-semibold text-[#1c1917]">{blog.author.name}</div>
              <div className="flex items-center gap-2 text-xs text-[#a8a29e]">
                <span>{formatDate(blog.publishedAt)}</span>
                <span>•</span>
                <span>{blog.readTime}</span>
              </div>
            </div>
          </div>

          {/* Interactive Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Like Button */}
            <button
              type="button"
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                isLiked
                  ? 'bg-[#fee2e2] text-[#dc2626] font-semibold'
                  : 'bg-[#f5f5f4] hover:bg-[#fee2e2] text-[#44403c] hover:text-[#dc2626]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span>{likeCount}</span>
            </button>

            {/* Bookmark Button */}
            <button
              type="button"
              onClick={handleBookmark}
              className={`p-2 rounded-full text-xs font-medium transition-all ${
                isBookmarked
                  ? 'bg-[#c25e36] text-white shadow-sm'
                  : 'bg-[#f5f5f4] hover:bg-[#faefe8] text-[#44403c] hover:text-[#c25e36]'
              }`}
              title="Bookmark story"
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            {/* Share Button */}
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f5f5f4] hover:bg-[#eae8e5] text-xs font-medium text-[#44403c] transition-colors"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-[#22c55e]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied Link!' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Featured Cover Image */}
        <div className="relative w-full h-[260px] sm:h-[380px] lg:h-[460px] rounded-3xl overflow-hidden mb-12 shadow-md bg-[#f5f5f4]">
          <Image
            src={blog.coverImage}
            alt={blog.title}
            width={1200}
            height={700}
            priority
            className="w-full h-full object-cover"
          />
        </div>

        {/* Full Article Content */}
        <div className="max-w-3xl mx-auto">
          <MarkdownViewer content={blog.content} />

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="pt-10 mt-12 border-t border-[#f0eee9]">
              <div className="text-xs font-semibold text-[#a8a29e] uppercase tracking-wider mb-3">
                Filed under
              </div>
              <div className="flex flex-wrap gap-2">
                {blog.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/explore?search=${encodeURIComponent(tag)}`}
                    className="text-xs px-3 py-1.5 rounded-lg bg-[#f5f5f4] hover:bg-[#faefe8] hover:text-[#c25e36] text-[#44403c] font-medium transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Author Card Box */}
          <div className="my-12 p-6 sm:p-8 rounded-2xl bg-[#faf9f5] border border-[#f0eee9] flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <div className="w-16 h-16 rounded-full overflow-hidden relative shrink-0 border-2 border-white shadow-sm">
              <Image
                src={blog.author.avatar}
                alt={blog.author.name}
                width={64}
                height={64}
                className="object-cover"
              />
            </div>
            <div className="text-center sm:text-left space-y-1">
              <div className="text-xs uppercase font-bold tracking-wider text-[#c25e36]">
                Written by
              </div>
              <h3 className="text-xl font-bold text-[#1c1917] font-serif-display">
                {blog.author.name}
              </h3>
              <p className="text-sm text-[#57534e] leading-relaxed">
                {blog.author.bio || 'Writer, creator and storyteller at InkSpace.'}
              </p>
            </div>
          </div>

          {/* Comments Section */}
          <section className="pt-8 border-t border-[#f0eee9]">
            <div className="flex items-center gap-2 mb-6">
              <MessageSquare className="w-5 h-5 text-[#c25e36]" />
              <h3 className="text-2xl font-bold text-[#1c1917] font-serif-display">
                Discussion ({comments.length})
              </h3>
            </div>

            {/* Comment Form */}
            <form onSubmit={handleAddComment} className="mb-8">
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden relative shrink-0 border border-[#e7e5e4] hidden sm:block">
                  <Image
                    src={
                      user
                        ? user.avatar
                        : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face'
                    }
                    alt="Commenter avatar"
                    width={36}
                    height={36}
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <textarea
                    rows={3}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Share your thoughts on this story..."
                    className="w-full p-4 bg-[#f5f5f4] focus:bg-white text-sm rounded-2xl border border-[#e7e5e4] focus:border-[#c25e36] outline-none transition-all placeholder:text-[#a8a29e]"
                  />
                  <div className="flex justify-end mt-2">
                    <button
                      type="submit"
                      disabled={!newComment.trim()}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1c1917] disabled:opacity-50 hover:bg-[#333] text-white text-xs font-semibold transition-colors"
                    >
                      <span>Post Comment</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-4">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="p-4 sm:p-5 rounded-2xl bg-[#faf9f5] border border-[#f0eee9] flex items-start gap-3.5"
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden relative shrink-0 border border-[#e7e5e4]">
                    <Image
                      src={comment.authorAvatar}
                      alt={comment.authorName}
                      width={32}
                      height={32}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-[#1c1917]">
                        {comment.authorName}
                      </span>
                      <span className="text-[11px] text-[#a8a29e]">
                        {formatShortDate(comment.createdAt)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#44403c] leading-relaxed">
                      {comment.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Related Articles */}
          {relatedBlogs.length > 0 && (
            <section className="pt-16 mt-16 border-t border-[#f0eee9]">
              <h3 className="text-2xl font-bold text-[#1c1917] font-serif-display mb-6">
                More stories in {formattedCategory}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedBlogs.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.slug}`}
                    className="group block p-4 rounded-2xl border border-[#f0eee9] hover:border-[#e7e5e4] hover:shadow-md transition-all"
                  >
                    <div className="relative w-full h-44 rounded-xl overflow-hidden mb-3 bg-[#f5f5f4]">
                      <Image
                        src={rel.coverImage}
                        alt={rel.title}
                        width={600}
                        height={400}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h4 className="font-bold text-base text-[#1c1917] group-hover:text-[#c25e36] line-clamp-2 font-serif-display">
                      {rel.title}
                    </h4>
                    <p className="text-xs text-[#78716c] mt-1 line-clamp-1">{rel.excerpt}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

        </div>
      </div>
    </article>
  );
}

