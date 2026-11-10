'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  BookOpen,
  Users,
  Eye,
  Heart,
  Plus,
  Trash2,
  Edit3,
  Star,
  Search,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { Blog, User } from '@/lib/types';
import { getBlogs, deleteBlog, updateBlog, initialUsers, formatDate } from '@/lib/data';
import { useAuth } from '@/lib/auth';

export default function AdminDashboardPage() {
  const { user, isAdmin } = useAuth();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState<'blogs' | 'users'>('blogs');
  const [usersList, setUsersList] = useState<User[]>(initialUsers);

  useEffect(() => {
    const loadData = () => {
      setBlogs(getBlogs());
    };
    loadData();
    window.addEventListener('inkspace_blogs_updated', loadData);
    return () => window.removeEventListener('inkspace_blogs_updated', loadData);
  }, []);

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Delete "${title}"? This cannot be undone.`)) {
      deleteBlog(id);
      setBlogs((prev) => prev.filter((b) => b.id !== id));
    }
  };

  const handleToggleFeatured = (id: string, currentFeatured?: boolean) => {
    updateBlog(id, { isFeatured: !currentFeatured });
    setBlogs((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isFeatured: !currentFeatured } : b))
    );
  };

  const handleToggleUserRole = (userId: string) => {
    setUsersList((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const newRole = u.role === 'admin' ? 'user' : 'admin';
          return { ...u, role: newRole };
        }
        return u;
      })
    );
  };

  const totalViews = blogs.reduce((acc, b) => acc + (b.views || 0), 0);
  const totalLikes = blogs.reduce((acc, b) => acc + (b.likes || 0), 0);

  const filteredBlogs = blogs.filter((b) => {
    const matchesCat = selectedCategory === 'all' || b.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      searchQuery === '' ||
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (!isAdmin) {
    return (
      <div className="py-20 sm:py-28 bg-[#faf9f5] min-h-[75vh] flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-6 py-10 bg-white rounded-3xl border border-[#f0eee9] text-center shadow-xs">
          <div className="w-14 h-14 rounded-full bg-[#faefe8] text-[#c25e36] flex items-center justify-center mx-auto mb-5">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-bold font-serif-display text-[#1c1917] mb-2">
            Administrator Access Only
          </h2>
          <p className="text-sm text-[#78716c] mb-6 leading-relaxed">
            {user
              ? `You are currently signed in as ${user.name} (${user.email}). This console requires administrator privileges.`
              : 'This moderation console is restricted to authorized platform administrators.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/auth/signin"
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#1c1917] hover:bg-[#333] text-white text-xs font-semibold shadow-xs"
            >
              Sign In as Admin
            </Link>
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-2.5 rounded-full border border-[#e7e5e4] text-[#1c1917] hover:bg-[#f5f5f4] text-xs font-semibold"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-16 bg-[#faf9f5] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Admin Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#f0eee9]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-[2px] bg-[#c25e36]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#c25e36]">
                Administration Console
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1c1917] tracking-tight font-serif-display">
              InkSpace Admin Dashboard
            </h1>
            <p className="text-sm text-[#78716c] mt-1">
              Manage stories, curate homepage features, and oversee community writers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Write as Admin */}
            <Link
              href="/write"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1c1917] hover:bg-[#333] text-white text-xs sm:text-sm font-semibold transition-all shadow-sm"
            >
              <Plus className="w-4 h-4 text-[#c25e36]" />
              <span>Add Blog as Admin</span>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-[#f0eee9] shadow-xs">
            <div className="flex items-center justify-between text-[#78716c] mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Total Articles</span>
              <BookOpen className="w-4 h-4 text-[#c25e36]" />
            </div>
            <div className="text-3xl font-bold text-[#1c1917] font-serif-display">{blogs.length}</div>
            <span className="text-[11px] text-[#22c55e] font-medium">All published live</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#f0eee9] shadow-xs">
            <div className="flex items-center justify-between text-[#78716c] mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Community Writers</span>
              <Users className="w-4 h-4 text-[#c25e36]" />
            </div>
            <div className="text-3xl font-bold text-[#1c1917] font-serif-display">{usersList.length}</div>
            <span className="text-[11px] text-[#78716c]">Registered authors</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#f0eee9] shadow-xs">
            <div className="flex items-center justify-between text-[#78716c] mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Reader Views</span>
              <Eye className="w-4 h-4 text-[#c25e36]" />
            </div>
            <div className="text-3xl font-bold text-[#1c1917] font-serif-display">{totalViews.toLocaleString()}</div>
            <span className="text-[11px] text-[#22c55e] font-medium">+14% this week</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#f0eee9] shadow-xs">
            <div className="flex items-center justify-between text-[#78716c] mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Article Likes</span>
              <Heart className="w-4 h-4 text-[#c25e36]" />
            </div>
            <div className="text-3xl font-bold text-[#1c1917] font-serif-display">{totalLikes.toLocaleString()}</div>
            <span className="text-[11px] text-[#22c55e] font-medium">High reader engagement</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 mb-6 border-b border-[#f0eee9]">
          <button
            type="button"
            onClick={() => setActiveTab('blogs')}
            className={`pb-3 px-4 text-sm font-semibold transition-all border-b-2 ${
              activeTab === 'blogs'
                ? 'border-[#c25e36] text-[#c25e36]'
                : 'border-transparent text-[#78716c] hover:text-[#1c1917]'
            }`}
          >
            Manage All Blogs ({blogs.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('users')}
            className={`pb-3 px-4 text-sm font-semibold transition-all border-b-2 ${
              activeTab === 'users'
                ? 'border-[#c25e36] text-[#c25e36]'
                : 'border-transparent text-[#78716c] hover:text-[#1c1917]'
            }`}
          >
            Manage Users & Roles ({usersList.length})
          </button>
        </div>

        {activeTab === 'blogs' ? (
          /* Blogs Management Table View */
          <div className="bg-white rounded-3xl border border-[#f0eee9] shadow-xs overflow-hidden">
            {/* Filter and search row */}
            <div className="p-4 sm:p-6 border-b border-[#f0eee9] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-[#78716c] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by title or author..."
                  className="w-full pl-9.5 pr-4 py-2 bg-[#f5f5f4] text-xs sm:text-sm rounded-full outline-none focus:border-[#c25e36] border border-transparent"
                />
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="text-xs sm:text-sm bg-[#f5f5f4] text-[#1c1917] border border-[#e7e5e4] rounded-full px-3.5 py-2 outline-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                <option value="travel">Travel</option>
                <option value="productivity">Productivity</option>
                <option value="design">Design</option>
                <option value="technology">Technology</option>
                <option value="business">Business</option>
                <option value="lifestyle">Lifestyle</option>
                <option value="education">Education</option>
                <option value="health">Health</option>
              </select>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-[#44403c]">
                <thead className="bg-[#faf9f5] border-b border-[#f0eee9] text-xs font-semibold uppercase text-[#78716c]">
                  <tr>
                    <th className="py-3.5 px-6">Article</th>
                    <th className="py-3.5 px-6">Category</th>
                    <th className="py-3.5 px-6">Author</th>
                    <th className="py-3.5 px-6">Stats</th>
                    <th className="py-3.5 px-6">Homepage Featured</th>
                    <th className="py-3.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f5f5f4]">
                  {filteredBlogs.map((blog) => (
                    <tr key={blog.id} className="hover:bg-[#fafaf9] transition-colors">
                      <td className="py-4 px-6 max-w-xs">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-10 rounded-lg overflow-hidden relative shrink-0 border border-[#e7e5e4] bg-[#f5f5f4]">
                            <Image
                              src={blog.coverImage}
                              alt={blog.title}
                              width={48}
                              height={40}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/blog/${blog.slug}`}
                              className="font-semibold text-sm text-[#1c1917] hover:text-[#c25e36] line-clamp-1 font-serif-display"
                            >
                              {blog.title}
                            </Link>
                            <span className="text-xs text-[#a8a29e] block mt-0.5">
                              {formatDate(blog.publishedAt)}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-[#faefe8] text-[#c25e36] capitalize">
                          {blog.category}
                        </span>
                      </td>

                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full overflow-hidden relative border border-[#e7e5e4]">
                            <Image
                              src={blog.author.avatar}
                              alt={blog.author.name}
                              width={24}
                              height={24}
                              className="object-cover"
                            />
                          </div>
                          <span className="text-xs font-medium text-[#1c1917]">
                            {blog.author.name}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-6 text-xs text-[#78716c]">
                        <div>{blog.likes || 0} likes</div>
                        <div className="text-[11px] text-[#a8a29e]">{blog.views || 0} views</div>
                      </td>

                      <td className="py-4 px-6">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(blog.id, blog.isFeatured)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                            blog.isFeatured
                              ? 'bg-[#fef3c7] text-[#b45309]'
                              : 'bg-[#f5f5f4] text-[#a8a29e] hover:text-[#1c1917]'
                          }`}
                        >
                          <Star className={`w-3.5 h-3.5 ${blog.isFeatured ? 'fill-current' : ''}`} />
                          <span>{blog.isFeatured ? 'Featured' : 'Not Featured'}</span>
                        </button>
                      </td>

                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/blog/${blog.slug}`}
                            title="View article"
                            className="p-1.5 rounded-lg text-[#78716c] hover:text-[#1c1917] hover:bg-[#f5f5f4]"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                          <Link
                            href={`/blog/${blog.slug}/edit`}
                            title="Edit article"
                            className="p-1.5 rounded-lg text-[#78716c] hover:text-[#c25e36] hover:bg-[#faefe8]"
                          >
                            <Edit3 className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(blog.id, blog.title)}
                            title="Delete article"
                            className="p-1.5 rounded-lg text-[#78716c] hover:text-[#dc2626] hover:bg-[#fee2e2]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Users & Writers Management View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {usersList.map((u) => (
              <div
                key={u.id}
                className="bg-white p-6 rounded-3xl border border-[#f0eee9] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden relative border-2 border-white shadow-sm">
                      <Image
                        src={u.avatar}
                        alt={u.name}
                        width={56}
                        height={56}
                        className="object-cover"
                      />
                    </div>
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        u.role === 'admin'
                          ? 'bg-[#faefe8] text-[#c25e36]'
                          : 'bg-[#f5f5f4] text-[#57534e]'
                      }`}
                    >
                      {u.role}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#1c1917] font-serif-display">
                    {u.name}
                  </h3>
                  <p className="text-xs text-[#78716c] mb-3">{u.email}</p>
                  <p className="text-xs text-[#57534e] leading-relaxed line-clamp-3">
                    {u.bio}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#f5f5f4] flex items-center justify-between">
                  <span className="text-[11px] text-[#a8a29e]">
                    Joined {formatDate(u.createdAt)}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleToggleUserRole(u.id)}
                    className="text-xs text-[#c25e36] font-semibold hover:underline"
                  >
                    Change to {u.role === 'admin' ? 'User' : 'Admin'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

