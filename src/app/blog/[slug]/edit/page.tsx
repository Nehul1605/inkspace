'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Save,
  Trash2,
  Eye,
  Edit2,
  Bold,
  Italic,
  Heading2,
  Quote,
  List,
} from 'lucide-react';
import { Blog } from '@/lib/types';
import { getBlogBySlug, updateBlog, deleteBlog, getCategories } from '@/lib/data';

export default function EditBlogPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params?.slug as string;

  const [blog, setBlog] = useState<Blog | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [content, setContent] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [activeTab, setActiveTab] = useState<'write' | 'preview'>('write');
  const [saving, setSaving] = useState(false);

  const categories = getCategories();

  useEffect(() => {
    if (!slug) return;
    const found = getBlogBySlug(slug);
    if (found) {
      setBlog(found);
      setTitle(found.title);
      setCategory(found.category);
      setExcerpt(found.excerpt);
      setCoverImage(found.coverImage);
      setContent(found.content);
      setTagsInput(found.tags ? found.tags.join(', ') : '');
    }
  }, [slug]);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blog) return;

    setSaving(true);
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    updateBlog(blog.id, {
      title,
      category,
      excerpt,
      coverImage,
      content,
      tags,
    });

    setSaving(false);
    router.push(`/blog/${blog.slug}`);
  };

  const handleDelete = () => {
    if (!blog) return;
    if (window.confirm('Are you sure you want to delete this blog?')) {
      deleteBlog(blog.id);
      router.push('/explore');
    }
  };

  const insertMarkdown = (prefix: string, suffix: string = '') => {
    setContent((prev) => prev + `\n${prefix}Text${suffix}`);
  };

  if (!blog) {
    return (
      <div className="py-20 text-center text-sm text-[#78716c]">
        Loading article details...
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-16 bg-[#faf9f5] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href={`/blog/${blog.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#78716c] hover:text-[#c25e36]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Cancel and back</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#fecaca] text-xs font-semibold text-[#dc2626] hover:bg-[#fef2f2] transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Blog</span>
            </button>
            <button
              type="button"
              onClick={handleUpdate}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-6 py-2 rounded-full bg-[#c25e36] hover:bg-[#a84c26] text-white text-xs font-semibold transition-all shadow-sm"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Saving...' : 'Update Article'}</span>
            </button>
          </div>
        </div>

        {/* Editor Card */}
        <form onSubmit={handleUpdate} className="bg-white rounded-3xl p-6 sm:p-10 border border-[#f0eee9] shadow-sm space-y-6">
          <div className="border-b border-[#f0eee9] pb-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1c1917] font-serif-display">
              Edit Story
            </h1>
            <p className="text-sm text-[#78716c] mt-1">
              Revise your story, update media, or adjust tags.
            </p>
          </div>

          {/* Title */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-2">
              Article Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-2xl sm:text-3xl font-bold font-serif-display text-[#1c1917] p-3 rounded-xl border border-[#e7e5e4] focus:border-[#c25e36] outline-none"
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
                className="w-full p-3 rounded-xl border border-[#e7e5e4] text-sm text-[#1c1917] focus:border-[#c25e36] outline-none"
              />
            </div>
          </div>

          {/* Cover Image URL */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-2">
              Cover Image URL
            </label>
            <input
              type="url"
              required
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className="w-full p-3 rounded-xl border border-[#e7e5e4] text-sm text-[#1c1917] focus:border-[#c25e36] outline-none"
            />
            {coverImage && (
              <div className="mt-3 relative w-full max-w-sm h-48 rounded-xl overflow-hidden border border-[#e7e5e4]">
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
              Short Excerpt
            </label>
            <textarea
              rows={2}
              required
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full p-3 rounded-xl border border-[#e7e5e4] text-sm text-[#1c1917] focus:border-[#c25e36] outline-none"
            />
          </div>

          {/* Content with Write / Preview Tabs */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#78716c]">
                Story Content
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

            {/* Markdown Toolbar */}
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
                rows={12}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full p-4 rounded-b-xl border border-[#e7e5e4] text-base text-[#1c1917] focus:border-[#c25e36] outline-none leading-relaxed font-sans"
              />
            ) : (
              <div className="p-6 rounded-xl border border-[#e7e5e4] bg-[#faf9f5] min-h-[300px] prose">
                <p className="whitespace-pre-wrap leading-relaxed">{content}</p>
              </div>
            )}
          </div>

          {/* Submit */}
          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#1c1917] hover:bg-[#333] text-white font-medium text-sm transition-all shadow-md"
            >
              <Save className="w-4 h-4" />
              <span>Save & Publish Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

