'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  BookOpen,
  Bookmark,
  Pen,
  Edit3,
  Trash2,
  LogOut,
  CheckCircle,
} from 'lucide-react';
import { Blog } from '@/lib/types';
import { getBlogs, deleteBlog, formatDate } from '@/lib/data';
import { useAuth } from '@/lib/auth';

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout, updateProfile } = useAuth();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [activeTab, setActiveTab] = useState<'my-blogs' | 'bookmarks' | 'settings'>('my-blogs');
  const [nameInput, setNameInput] = useState('');
  const [bioInput, setBioInput] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setNameInput(user.name);
      setBioInput(user.bio);
    }
  }, [user]);

  useEffect(() => {
    const loadData = () => {
      setBlogs(getBlogs());
    };
    loadData();
    window.addEventListener('inkspace_blogs_updated', loadData);
    return () => window.removeEventListener('inkspace_blogs_updated', loadData);
  }, []);

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Delete "${title}"?`)) {
      deleteBlog(id);
      setBlogs((prev) => prev.filter((b) => b.id !== id));
    }
  };

  if (!user) {
    return (
      <div className="py-24 text-center max-w-md mx-auto px-4">
        <h2 className="text-2xl font-bold font-serif-display text-[#1c1917] mb-3">
          Sign In Required
        </h2>
        <p className="text-sm text-[#78716c] mb-6">
          Please sign in to view your profile and managed stories.
        </p>
        <Link
          href="/auth/signin"
          className="px-6 py-2.5 rounded-full bg-[#1c1917] text-white text-sm font-semibold hover:bg-[#333]"
        >
          Sign In
        </Link>
      </div>
    );
  }

  // Articles written by this user (or if admin, show all or admin's)
  const myBlogs = blogs.filter((b) => b.author.id === user.id || b.author.name === user.name);
  const bookmarkedBlogs = blogs.filter((b) => b.bookmarkedBy?.includes(user.id));

  return (
    <div className="py-10 sm:py-16 bg-[#faf9f5] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#f0eee9] shadow-xs mb-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-24 h-24 rounded-full overflow-hidden relative border-4 border-white shadow-md shrink-0">
            <Image
              src={user.avatar}
              alt={user.name}
              width={96}
              height={96}
              className="object-cover"
            />
          </div>

          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1c1917] font-serif-display">
                {user.name}
              </h1>
              <span className="inline-block mx-auto sm:mx-0 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#faefe8] text-[#c25e36]">
                {user.role === 'admin' ? 'Administrator' : 'Writer & Reader'}
              </span>
            </div>
            <p className="text-xs text-[#78716c]">{user.email}</p>
            <p className="text-sm text-[#57534e] max-w-xl leading-relaxed">
              {user.bio}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-[#78716c]">
              <span>Joined {formatDate(user.createdAt)}</span>
              <span>•</span>
              <span>{myBlogs.length} Stories Published</span>
              <span>•</span>
              <span>{bookmarkedBlogs.length} Bookmarked</span>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <Link
              href="/write"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1c1917] hover:bg-[#333] text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <Pen className="w-3.5 h-3.5 text-[#c25e36]" />
              <span>Write Story</span>
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 border-b border-[#f0eee9]">
          <button
            type="button"
            onClick={() => setActiveTab('my-blogs')}
            className={`pb-3 px-4 text-sm font-semibold transition-all border-b-2 ${
              activeTab === 'my-blogs'
                ? 'border-[#c25e36] text-[#c25e36]'
                : 'border-transparent text-[#78716c] hover:text-[#1c1917]'
            }`}
          >
            My Published Stories ({myBlogs.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('bookmarks')}
            className={`pb-3 px-4 text-sm font-semibold transition-all border-b-2 ${
              activeTab === 'bookmarks'
                ? 'border-[#c25e36] text-[#c25e36]'
                : 'border-transparent text-[#78716c] hover:text-[#1c1917]'
            }`}
          >
            Saved Bookmarks ({bookmarkedBlogs.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`pb-3 px-4 text-sm font-semibold transition-all border-b-2 ${
              activeTab === 'settings'
                ? 'border-[#c25e36] text-[#c25e36]'
                : 'border-transparent text-[#78716c] hover:text-[#1c1917]'
            }`}
          >
            Account Settings
          </button>
        </div>

        {/* Tab 1: My Published Blogs */}
        {activeTab === 'my-blogs' && (
          <div>
            {myBlogs.length > 0 ? (
              <div className="space-y-4">
                {myBlogs.map((blog) => (
                  <div
                    key={blog.id}
                    className="p-5 rounded-2xl bg-white border border-[#f0eee9] hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-16 h-14 rounded-xl overflow-hidden relative shrink-0 border border-[#e7e5e4] bg-[#f5f5f4]">
                        <Image
                          src={blog.coverImage}
                          alt={blog.title}
                          width={64}
                          height={56}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <Link
                          href={`/blog/${blog.slug}`}
                          className="text-base font-bold text-[#1c1917] hover:text-[#c25e36] line-clamp-1 font-serif-display"
                        >
                          {blog.title}
                        </Link>
                        <div className="flex items-center gap-2 text-xs text-[#78716c] mt-1">
                          <span className="capitalize text-[#c25e36] font-medium">{blog.category}</span>
                          <span>•</span>
                          <span>{formatDate(blog.publishedAt)}</span>
                          <span>•</span>
                          <span>{blog.likes || 0} likes</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                      <Link
                        href={`/blog/${blog.slug}/edit`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#d6d3d1] hover:border-[#c25e36] text-xs font-medium text-[#1c1917] hover:text-[#c25e36]"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(blog.id, blog.title)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#fecaca] hover:bg-[#fef2f2] text-xs font-medium text-[#dc2626]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-3xl border border-[#f0eee9] p-8">
                <BookOpen className="w-12 h-12 text-[#c25e36] mx-auto mb-3 opacity-60" />
                <h3 className="text-lg font-bold text-[#1c1917] font-serif-display">
                  No stories published yet
                </h3>
                <p className="text-xs text-[#78716c] mt-1 mb-6">
                  Share your knowledge and ideas with the community.
                </p>
                <Link
                  href="/write"
                  className="px-6 py-2.5 rounded-full bg-[#1c1917] hover:bg-[#333] text-white text-xs font-semibold"
                >
                  Write Your First Story
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Bookmarked Blogs */}
        {activeTab === 'bookmarks' && (
          <div>
            {bookmarkedBlogs.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {bookmarkedBlogs.map((blog) => (
                  <Link
                    key={blog.id}
                    href={`/blog/${blog.slug}`}
                    className="group block p-4 rounded-2xl bg-white border border-[#f0eee9] hover:shadow-md transition-all"
                  >
                    <div className="relative w-full h-44 rounded-xl overflow-hidden mb-3 bg-[#f5f5f4]">
                      <Image
                        src={blog.coverImage}
                        alt={blog.title}
                        width={400}
                        height={250}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <span className="text-xs font-semibold text-[#c25e36] uppercase tracking-wider block mb-1">
                      {blog.category}
                    </span>
                    <h3 className="text-base font-bold text-[#1c1917] group-hover:text-[#c25e36] line-clamp-2 font-serif-display">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-[#78716c] mt-1 line-clamp-1">{blog.excerpt}</p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-3xl border border-[#f0eee9] p-8">
                <Bookmark className="w-12 h-12 text-[#c25e36] mx-auto mb-3 opacity-60" />
                <h3 className="text-lg font-bold text-[#1c1917] font-serif-display">
                  No bookmarks saved
                </h3>
                <p className="text-xs text-[#78716c] mt-1 mb-6">
                  Explore articles and bookmark your favorite reads for later.
                </p>
                <Link
                  href="/explore"
                  className="px-6 py-2.5 rounded-full bg-[#1c1917] hover:bg-[#333] text-white text-xs font-semibold"
                >
                  Explore Articles
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Account Settings */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#f0eee9] space-y-8">
            <div>
              <h3 className="text-xl font-bold text-[#1c1917] font-serif-display mb-1">
                Account Settings & Profile
              </h3>
              <p className="text-xs text-[#78716c]">
                Manage your public author profile details and account preferences.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateProfile({
                  name: nameInput.trim() || user.name,
                  bio: bioInput.trim() || user.bio,
                });
                setIsSaved(true);
                setTimeout(() => setIsSaved(false), 2500);
              }}
              className="space-y-5 max-w-xl"
            >
              <div>
                <label className="block text-xs font-semibold text-[#1c1917] mb-1.5 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#e7e5e4] text-sm text-[#1c1917] focus:outline-none focus:border-[#c25e36]"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1c1917] mb-1.5 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="w-full px-4 py-2.5 rounded-xl border border-[#f5f5f4] bg-[#fafaf9] text-sm text-[#78716c] cursor-not-allowed"
                />
                <p className="text-[11px] text-[#a8a29e] mt-1">
                  Primary identifier for your InkSpace account.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1c1917] mb-1.5 uppercase tracking-wider">
                  Bio / Tagline
                </label>
                <textarea
                  rows={3}
                  value={bioInput}
                  onChange={(e) => setBioInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#e7e5e4] text-sm text-[#1c1917] focus:outline-none focus:border-[#c25e36]"
                  placeholder="Share a short bio with your readers..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1c1917] mb-1.5 uppercase tracking-wider">
                  Account Privilege
                </label>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      user.role === 'admin'
                        ? 'bg-[#faefe8] text-[#c25e36]'
                        : 'bg-[#f5f5f4] text-[#57534e]'
                    }`}
                  >
                    {user.role === 'admin' ? 'Administrator' : 'Standard Author'}
                  </span>
                  {user.role === 'admin' && (
                    <Link
                      href="/admin"
                      className="text-xs text-[#c25e36] font-semibold hover:underline"
                    >
                      Open Admin Console →
                    </Link>
                  )}
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#1c1917] hover:bg-[#333] text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  Save Profile Changes
                </button>
                {isSaved && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#16a34a] font-medium">
                    <CheckCircle className="w-4 h-4" />
                    Profile updated successfully!
                  </span>
                )}
              </div>
            </form>

            <div className="pt-6 border-t border-[#f0eee9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-[#1c1917]">Sign Out of InkSpace</div>
                <div className="text-xs text-[#78716c]">
                  End your current session on this device.
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  logout();
                  router.push('/');
                }}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full border border-[#fecaca] text-[#dc2626] hover:bg-[#fef2f2] text-xs font-semibold transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

