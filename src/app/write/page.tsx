'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Pen,
  Eye,
  Edit2,
  Bold,
  Italic,
  Heading2,
  Quote,
  List,
  Upload,
  Lock,
  X,
  Sparkles,
} from 'lucide-react';
import { addBlog, getCategories } from '@/lib/data';
import { useAuth } from '@/lib/auth';
import GoogleSignInButton from '@/components/auth/GoogleSignInButton';

const imagePresets = [
  { label: 'Desk & Coffee', url: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&h=700&fit=crop' },
  { label: 'Mountains & Trail', url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&h=700&fit=crop' },
  { label: 'Modern Architecture', url: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=700&fit=crop' },
  { label: 'Tech & Code', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=700&fit=crop' },
  { label: 'Books & Reading', url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=700&fit=crop' },
];

export default function WriteBlogPage() {
  const router = useRouter();
  const { user, isAdmin } = useAuth();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('technology');
  const [excerpt, setExcerpt] = useState('');
  const [coverImage, setCoverImage] = useState(imagePresets[0].url);
  const [content, setContent] = useState('');
  const [tagsInput, setTagsInput] = useState('Writing, Ideas');
  const [activeTab, setActiveTab] = useState<'write' | 'preview'>('write');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [draftRestoredNotice, setDraftRestoredNotice] = useState(false);

  const categories = getCategories();

  // Restore draft if available
  useEffect(() => {
    try {
      const saved = localStorage.getItem('inkspace_draft_blog');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.title || parsed.content) {
          setTitle(parsed.title || '');
          setCategory(parsed.category || 'technology');
          setExcerpt(parsed.excerpt || '');
          setCoverImage(parsed.coverImage || imagePresets[0].url);
          setContent(parsed.content || '');
          setTagsInput(parsed.tagsInput || 'Writing, Ideas');
          setDraftRestoredNotice(true);
          setTimeout(() => setDraftRestoredNotice(false), 4000);
        }
      }
    } catch (e) {
      console.error('Failed to restore draft', e);
    }
  }, []);

  // Auto-save draft on changes
  useEffect(() => {
    if (title || content) {
      try {
        localStorage.setItem(
          'inkspace_draft_blog',
          JSON.stringify({ title, category, excerpt, coverImage, content, tagsInput })
        );
      } catch (e) {
        console.error('Failed to auto-save draft', e);
      }
    }
  }, [title, category, excerpt, coverImage, content, tagsInput]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setCoverImage(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const calculateReadTime = (text: string) => {
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
  };

  const generateSlug = (rawTitle: string) => {
    return rawTitle
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-')
      .trim();
  };

  const executePublish = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setIsSubmitting(true);

    const slug = generateSlug(title) || 'story-' + Date.now();
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    // Current verified author info
    const author = {
      id: user.id,
      name: user.name,
      avatar: user.avatar,
      bio: user.bio,
    };

    const newBlog = addBlog({
      title: title.trim(),
      slug,
      excerpt: excerpt.trim() || title.slice(0, 140) + '...',
      content: content.trim(),
      coverImage: coverImage.trim() || imagePresets[0].url,
      category: category.toLowerCase(),
      tags: tags.length > 0 ? tags : ['General'],
      author,
      readTime: calculateReadTime(content),
      isPublished: true,
      isFeatured: isAdmin,
    });

    try {
      localStorage.removeItem('inkspace_draft_blog');
    } catch (e) {
      console.error(e);
    }

    setIsSubmitting(false);
    router.push(`/blog/${newBlog.slug}`);
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('Please enter both a title and story content.');
      return;
    }

    // Strict sign-in enforcement: guests must authenticate before publishing
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    executePublish();
  };

  const insertMarkdown = (prefix: string, suffix: string = '') => {
    setContent((prev) => prev + `\n${prefix}Heading or text${suffix}`);
  };

  return (
    <div className="py-10 sm:py-16 bg-[#faf9f5] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#78716c] hover:text-[#c25e36] mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to home</span>
            </Link>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1c1917] tracking-tight font-serif-display">
              Create a New Story
            </h1>
          </div>

          {/* Author Status Badge */}
          {user ? (
            <div className="flex items-center gap-2.5 bg-white px-4 py-2 rounded-full border border-[#e7e5e4] shadow-xs text-xs">
              <span className="text-[#78716c]">Author:</span>
              <span className="font-semibold text-[#1c1917]">{user.name}</span>
              <span
                className={`px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                  isAdmin
                    ? 'bg-[#faefe8] text-[#c25e36]'
                    : 'bg-[#f5f5f4] text-[#57534e]'
                }`}
              >
                {isAdmin ? 'Admin' : 'Author'}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-[#e7e5e4] shadow-xs text-xs">
              <span className="text-[#78716c]">Writing as Guest.</span>
              <Link
                href="/auth/signin"
                className="text-[#c25e36] font-semibold hover:underline"
              >
                Sign in
              </Link>
              <span className="text-[#a8a29e]">for author profile</span>
            </div>
          )}
        </div>

        {/* Draft Restored Banner */}
        {draftRestoredNotice && (
          <div className="mb-6 p-4 rounded-2xl bg-[#f0fdf4] border border-[#bbf7d0] text-xs text-[#166534] flex items-center justify-between animate-in fade-in">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#16a34a]" />
              <span>We restored your unsaved story draft from your previous session!</span>
            </div>
            <button
              type="button"
              onClick={() => setDraftRestoredNotice(false)}
              className="text-[#16a34a] hover:text-[#14532d] font-bold"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Editor Card */}
        <form onSubmit={handlePublish} className="bg-white rounded-3xl p-6 sm:p-10 border border-[#f0eee9] shadow-sm space-y-6">
          
          {/* Title Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-2">
              Story Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. The Architecture of Serenity: Designing Spaces for Calm"
              className="w-full text-2xl sm:text-3xl font-bold font-serif-display text-[#1c1917] placeholder:text-[#a8a29e] p-3 rounded-xl border border-[#e7e5e4] focus:border-[#c25e36] outline-none"
            />
          </div>

          {/* Category & Tags Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 rounded-xl border border-[#e7e5e4] text-sm text-[#1c1917] focus:border-[#c25e36] outline-none bg-white cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-2">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="Productivity, Habits, Mindset"
                className="w-full p-3 rounded-xl border border-[#e7e5e4] text-sm text-[#1c1917] focus:border-[#c25e36] outline-none"
              />
            </div>
          </div>

          {/* Cover Image URL & Presets */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#78716c]">
                Cover Image
              </label>
              <span className="text-xs text-[#a8a29e]">Select a preset or paste Unsplash URL</span>
            </div>

            <input
              type="url"
              required
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://images.unsplash.com/photo-..."
              className="w-full p-3 rounded-xl border border-[#e7e5e4] text-sm text-[#1c1917] focus:border-[#c25e36] outline-none mb-3"
            />

            {/* Presets & Upload Row */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#e7e5e4] bg-[#faf9f5] hover:border-[#c25e36] text-xs font-medium text-[#44403c] transition-colors shadow-xs">
                <Upload className="w-3.5 h-3.5 text-[#c25e36]" />
                <span>Upload from Device</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileUpload}
                />
              </label>

              {imagePresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setCoverImage(preset.url)}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                    coverImage === preset.url
                      ? 'bg-[#faefe8] border-[#c25e36] text-[#c25e36] font-semibold'
                      : 'bg-[#faf9f5] border-[#e7e5e4] text-[#57534e] hover:border-[#c25e36]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Preview of Cover Image */}
            {coverImage && (
              <div className="relative w-full max-w-sm h-48 rounded-xl overflow-hidden border border-[#e7e5e4] shadow-xs">
                <Image
                  src={coverImage}
                  alt="Cover preview"
                  width={400}
                  height={250}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-2">
              Short Summary / Excerpt
            </label>
            <textarea
              rows={2}
              required
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="A brief teaser hook that appears on the homepage and explore cards..."
              className="w-full p-3 rounded-xl border border-[#e7e5e4] text-sm text-[#1c1917] focus:border-[#c25e36] outline-none"
            />
          </div>

          {/* Content with Write & Preview Tabs */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#78716c]">
                Story Content (Markdown supported)
              </label>
              <div className="flex items-center gap-1 bg-[#f5f5f4] p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveTab('write')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold ${
                    activeTab === 'write' ? 'bg-white shadow-xs text-[#1c1917]' : 'text-[#78716c]'
                  }`}
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Write</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('preview')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold ${
                    activeTab === 'preview' ? 'bg-white shadow-xs text-[#1c1917]' : 'text-[#78716c]'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>Preview</span>
                </button>
              </div>
            </div>

            {/* Quick Markdown Formatting Toolbar */}
            {activeTab === 'write' && (
              <div className="flex items-center gap-1 p-2 bg-[#faf9f5] border border-b-0 border-[#e7e5e4] rounded-t-xl text-[#78716c]">
                <button
                  type="button"
                  onClick={() => insertMarkdown('**', '**')}
                  className="p-1.5 hover:bg-white rounded hover:text-[#1c1917]"
                  title="Bold"
                >
                  <Bold className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('*', '*')}
                  className="p-1.5 hover:bg-white rounded hover:text-[#1c1917]"
                  title="Italic"
                >
                  <Italic className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('### ')}
                  className="p-1.5 hover:bg-white rounded hover:text-[#1c1917]"
                  title="Heading"
                >
                  <Heading2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('> ')}
                  className="p-1.5 hover:bg-white rounded hover:text-[#1c1917]"
                  title="Quote"
                >
                  <Quote className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('- ')}
                  className="p-1.5 hover:bg-white rounded hover:text-[#1c1917]"
                  title="Bullet list"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {activeTab === 'write' ? (
              <textarea
                rows={14}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your story here... Use ### for subheadings, > for quotes, and - for bullet points."
                className="w-full p-4 rounded-b-xl border border-[#e7e5e4] text-base text-[#1c1917] focus:border-[#c25e36] outline-none leading-relaxed font-sans placeholder:text-[#a8a29e]"
              />
            ) : (
              <div className="p-6 rounded-xl border border-[#e7e5e4] bg-[#faf9f5] min-h-[350px]">
                {content.trim() ? (
                  <p className="whitespace-pre-wrap leading-relaxed text-[#292524]">{content}</p>
                ) : (
                  <p className="text-sm text-[#a8a29e] italic">No content written yet. Switch to Write tab to begin.</p>
                )}
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#f0eee9]">
            <div className="text-xs text-[#78716c]">
              Estimated read time: <span className="font-semibold text-[#1c1917]">{calculateReadTime(content)}</span>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="px-5 py-2.5 rounded-full border border-[#d6d3d1] hover:border-[#a8a29e] text-xs font-semibold text-[#57534e]"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#1c1917] hover:bg-[#333] text-white font-medium text-sm transition-all shadow-md"
              >
                <Pen className="w-4 h-4 text-[#c25e36]" />
                <span>{isSubmitting ? 'Publishing...' : 'Publish to InkSpace'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Strict Sign-In Required Modal (Option B) */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-[#f0eee9] shadow-2xl relative text-center">
            <button
              type="button"
              onClick={() => setShowAuthModal(false)}
              className="absolute right-4 top-4 text-[#a8a29e] hover:text-[#1c1917] p-1.5 rounded-full hover:bg-[#f5f5f4] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-full bg-[#faefe8] text-[#c25e36] flex items-center justify-center mx-auto mb-4">
              <Lock className="w-6 h-6" />
            </div>

            <h3 className="text-2xl font-bold font-serif-display text-[#1c1917] mb-2">
              Sign In to Publish
            </h3>
            <p className="text-xs text-[#78716c] mb-6 leading-relaxed">
              Your story draft has been securely auto-saved. Please sign in or create an account so this article is credited to your author profile.
            </p>

            <div className="space-y-3">
              <GoogleSignInButton label="Continue with Google" />

              <div className="relative my-4 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#f0eee9]" />
                </div>
                <span className="relative bg-white px-3 text-[10px] font-bold text-[#a8a29e] uppercase tracking-wider">
                  or with email
                </span>
              </div>

              <Link
                href="/auth/signin?redirect=/write"
                className="w-full py-3 px-4 rounded-xl border border-[#e7e5e4] hover:bg-[#fafaf9] text-xs font-semibold text-[#1c1917] flex items-center justify-center transition-colors"
              >
                Sign In with Existing Account
              </Link>
              <Link
                href="/auth/signup?redirect=/write"
                className="w-full py-3 px-4 rounded-xl bg-[#1c1917] hover:bg-[#333] text-white text-xs font-semibold flex items-center justify-center transition-colors shadow-xs"
              >
                Create a Free Account
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

