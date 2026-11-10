'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Feather, Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import GoogleSignInButton from '@/components/auth/GoogleSignInButton';

function SignInContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const urlError = searchParams.get('error');
    if (urlError) {
      setError(decodeURIComponent(urlError));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    setError('');

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      const redirectUrl = searchParams.get('redirect') || '/';
      router.push(redirectUrl);
    } else {
      setError(res.error || 'Invalid email or password. Please verify your credentials.');
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] py-8 sm:py-14 bg-[#faf9f5] flex items-center justify-center px-4">
      <div 
        className="w-full bg-white rounded-3xl p-8 sm:p-10 border border-[#f0eee9] shadow-md"
        style={{ maxWidth: '480px' }}
      >
        
        {/* Brand */}
        <div className="text-center mb-7">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <div className="w-11 h-11 rounded-full bg-[#faefe8] flex items-center justify-center text-[#c25e36]">
              <Feather className="w-5 h-5 -rotate-45" />
            </div>
            <span className="text-2xl font-bold font-serif-display text-[#1c1917]">
              InkSpace
            </span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1c1917] font-serif-display mt-3">
            Welcome Back
          </h1>
          <p className="text-sm text-[#78716c] mt-1.5 leading-relaxed">
            Sign in to access your published stories, author drafts, and library.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-5 p-3 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-xs text-[#dc2626] flex items-center gap-2 animate-in fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-[#dc2626] shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Google Authentication */}
        <div className="mb-5">
          <GoogleSignInButton label="Continue with Google" />
          
          <div className="relative my-5 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#f0eee9]" />
            </div>
            <span className="relative bg-white px-3 text-[11px] font-semibold text-[#a8a29e] uppercase tracking-wider">
              or continue with email
            </span>
          </div>
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#a8a29e] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@inkspace.com"
                className="w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-xl border border-[#e7e5e4] focus:border-[#c25e36] text-sm text-[#1c1917] placeholder:text-[#a8a29e] outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#a8a29e] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 sm:py-3.5 rounded-xl border border-[#e7e5e4] focus:border-[#c25e36] text-sm text-[#1c1917] placeholder:text-[#a8a29e] outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#a8a29e] hover:text-[#1c1917]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-[#57534e]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-[#d6d3d1] text-[#c25e36] focus:ring-[#c25e36]"
              />
              <span>Remember me</span>
            </label>
            <a
              href="#forgot"
              onClick={(e) => {
                e.preventDefault();
                alert('For direct access, sign in with Google or use: admin@inkspace.com / admin123');
              }}
              className="text-[#c25e36] hover:underline font-medium"
            >
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full bg-[#1c1917] hover:bg-[#333] text-white font-medium text-sm sm:text-base transition-all shadow-md mt-4 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In with Email'}</span>
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        {/* Discreet Credentials Reference */}
        <div className="mt-6 p-3.5 rounded-2xl bg-[#faf9f5] border border-[#f0eee9] text-center text-xs text-[#78716c]">
          <span className="font-semibold text-[#1c1917]">Admin credentials:</span>{' '}
          <code className="bg-white px-1.5 py-0.5 rounded border border-[#e7e5e4] text-[#c25e36]">
            admin@inkspace.com
          </code>{' '}
          • pass: <code className="bg-white px-1.5 py-0.5 rounded border border-[#e7e5e4]">admin123</code>
        </div>

        <p className="text-center text-xs sm:text-sm text-[#78716c] mt-5">
          Don&apos;t have an account yet?{' '}
          <Link
            href={
              searchParams.get('redirect')
                ? `/auth/signup?redirect=${encodeURIComponent(searchParams.get('redirect')!)}`
                : '/auth/signup'
            }
            className="text-[#c25e36] font-semibold hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[75vh] bg-[#faf9f5] flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#c25e36]" />
        </div>
      }
    >
      <SignInContent />
    </Suspense>
  );
}
