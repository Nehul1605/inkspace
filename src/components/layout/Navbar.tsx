'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  Feather,
  Search,
  Pen,
  ChevronDown,
  User as UserIcon,
  LogOut,
  ShieldCheck,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { getCategories, getInitialCategories } from '@/lib/data';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAdmin, logout } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categoriesRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const [categories, setCategories] = useState(getInitialCategories);

  useEffect(() => {
    const refresh = () => setCategories(getCategories());
    refresh();
    window.addEventListener('inkspace_blogs_updated', refresh);
    return () => window.removeEventListener('inkspace_blogs_updated', refresh);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (categoriesRef.current && !categoriesRef.current.contains(event.target as Node)) {
        setCategoriesOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoriesOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Explore', href: '/explore' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#f0eee9] transition-all w-full">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#faefe8] flex items-center justify-center text-[#c25e36]">
            <Feather className="w-4 h-4 sm:w-5 sm:h-5 -rotate-45" />
          </div>
          <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#1c1917] font-serif-display">
            InkSpace
          </span>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#44403c]">
          {navLinks.slice(0, 2).map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative py-2 transition-colors hover:text-[#c25e36] ${
                  isActive ? 'text-[#1c1917] font-semibold' : ''
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#c25e36] rounded-full" />
                )}
              </Link>
            );
          })}

          {/* Categories Dropdown */}
          <div className="relative" ref={categoriesRef}>
            <button
              type="button"
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              className="flex items-center gap-1 py-2 text-[#44403c] hover:text-[#c25e36] transition-colors"
            >
              <span>Categories</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  categoriesOpen ? 'rotate-180 text-[#c25e36]' : ''
                }`}
              />
            </button>

            {categoriesOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#e7e5e4] py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#a8a29e]">
                  Explore Topics
                </div>
                <div className="mt-1 divide-y divide-[#f5f5f4]">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/explore?category=${cat.slug}`}
                      onClick={() => setCategoriesOpen(false)}
                      className="flex items-center justify-between px-4 py-2.5 text-sm text-[#292524] hover:bg-[#faefe8] hover:text-[#c25e36] transition-colors"
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs text-[#a8a29e] bg-[#f5f5f4] px-2 py-0.5 rounded-full">
                        {cat.count}
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="p-2 border-t border-[#f5f5f4] mt-2">
                  <Link
                    href="/explore"
                    onClick={() => setCategoriesOpen(false)}
                    className="flex items-center justify-center gap-1.5 w-full py-2 text-xs font-medium text-[#c25e36] hover:bg-[#faefe8] rounded-lg transition-colors"
                  >
                    <span>View all categories</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {navLinks.slice(2).map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative py-2 transition-colors hover:text-[#c25e36] ${
                  isActive ? 'text-[#1c1917] font-semibold' : ''
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#c25e36] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Search + Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Search Pill Input */}
          <form
            onSubmit={handleSearchSubmit}
            className="relative hidden lg:flex items-center"
          >
            <Search className="w-4 h-4 text-[#78716c] absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search blogs..."
              className="w-48 xl:w-56 pl-9.5 pr-4 py-2 bg-[#f5f5f4] hover:bg-[#eeecea] focus:bg-white text-sm rounded-full border border-transparent focus:border-[#c25e36] outline-none transition-all placeholder:text-[#a8a29e]"
            />
          </form>

          {/* User / Sign In Action */}
          {user ? (
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-full border border-[#e7e5e4] hover:border-[#d6d3d1] hover:bg-[#fafaf9] transition-all"
              >
                <div className="w-7 h-7 rounded-full overflow-hidden relative border border-[#e7e5e4]">
                  <Image
                    src={user.avatar}
                    alt={user.name}
                    width={28}
                    height={28}
                    className="object-cover"
                  />
                </div>
                <span className="text-sm font-medium text-[#1c1917] max-w-[100px] truncate">
                  {user.name}
                </span>
                {user.role === 'admin' && (
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#faefe8] text-[#c25e36] px-1.5 py-0.5 rounded-full">
                    Admin
                  </span>
                )}
                <ChevronDown className="w-3.5 h-3.5 text-[#78716c]" />
              </button>

              {/* User dropdown */}
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#e7e5e4] py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 py-3 border-b border-[#f5f5f4]">
                    <p className="text-sm font-semibold text-[#1c1917]">{user.name}</p>
                    <p className="text-xs text-[#78716c] truncate">{user.email}</p>
                    <span className="inline-block mt-1 text-[11px] font-medium text-[#c25e36] bg-[#faefe8] px-2 py-0.5 rounded-md">
                      Role: {user.role === 'admin' ? 'Administrator' : 'Writer / Reader'}
                    </span>
                  </div>

                  <div className="py-1 text-sm text-[#44403c]">
                    <Link
                      href="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 hover:bg-[#fafaf9] hover:text-[#c25e36]"
                    >
                      <UserIcon className="w-4 h-4 text-[#78716c]" />
                      <span>My Profile & Saved</span>
                    </Link>
                    <Link
                      href="/write"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 hover:bg-[#fafaf9] hover:text-[#c25e36]"
                    >
                      <Pen className="w-4 h-4 text-[#78716c]" />
                      <span>Write New Blog</span>
                    </Link>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 hover:bg-[#faefe8] text-[#c25e36] font-medium"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#c25e36]" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}
                  </div>

                  <div className="border-t border-[#f5f5f4] pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-[#dc2626] hover:bg-[#fef2f2] transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/auth/signin"
              className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#1c1917] text-white text-xs sm:text-sm font-medium hover:bg-[#333] transition-colors shadow-sm shrink-0"
            >
              <UserIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Sign In</span>
            </Link>
          )}

          {/* Write Blog Button */}
          <Link
            href="/write"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#d6d3d1] hover:border-[#c25e36] hover:text-[#c25e36] bg-white text-xs sm:text-sm font-medium text-[#1c1917] transition-all shadow-sm shrink-0"
          >
            <Pen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#c25e36]" />
            <span>Write Blog</span>
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#44403c] hover:bg-[#f5f5f4] transition-colors shrink-0"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#e7e5e4] bg-white px-4 pt-3 pb-6 animate-in slide-in-from-top duration-200">
          {/* Mobile Write Story Button */}
          <Link
            href="/write"
            onClick={() => setMobileMenuOpen(false)}
            className="mb-3 flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#1c1917] text-white text-xs font-semibold shadow-xs"
          >
            <Pen className="w-3.5 h-3.5 text-[#c25e36]" />
            <span>Write a New Story</span>
          </Link>

          <form onSubmit={handleSearchSubmit} className="mb-4">
            <div className="relative">
              <Search className="w-4 h-4 text-[#78716c] absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blogs..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#f5f5f4] text-sm rounded-full outline-none focus:ring-1 focus:ring-[#c25e36]"
              />
            </div>
          </form>

          <nav className="flex flex-col gap-2 font-medium text-base text-[#292524]">
            <Link
              href="/"
              className="px-3 py-2 rounded-lg hover:bg-[#faefe8] hover:text-[#c25e36]"
            >
              Home
            </Link>
            <Link
              href="/explore"
              className="px-3 py-2 rounded-lg hover:bg-[#faefe8] hover:text-[#c25e36]"
            >
              Explore Articles
            </Link>
            <Link
              href="/about"
              className="px-3 py-2 rounded-lg hover:bg-[#faefe8] hover:text-[#c25e36]"
            >
              About InkSpace
            </Link>
            <Link
              href="/contact"
              className="px-3 py-2 rounded-lg hover:bg-[#faefe8] hover:text-[#c25e36]"
            >
              Contact
            </Link>

            {isAdmin && (
              <Link
                href="/admin"
                className="px-3 py-2 rounded-lg bg-[#faefe8] text-[#c25e36] font-semibold flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </Link>
            )}

            <div className="pt-3 border-t border-[#f5f5f4]">
              <p className="px-3 text-xs uppercase font-semibold text-[#a8a29e] mb-2">
                Popular Categories
              </p>
              <div className="flex flex-wrap gap-1.5 px-3">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/explore?category=${c.slug}`}
                    className="text-xs px-2.5 py-1 rounded-full bg-[#f5f5f4] hover:bg-[#faefe8] hover:text-[#c25e36] text-[#57534e]"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

