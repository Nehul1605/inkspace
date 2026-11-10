'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Feather, User, Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import GoogleSignInButton from '@/components/auth/GoogleSignInButton';

function SignUpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signup } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please provide your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-enter.');
      return;
    }
    if (!agreeTerms) {
      setError('Please accept the Terms of Service and Privacy Policy.');
      return;
    }

    setLoading(true);
    setError('');

    const res = await signup(name, email, password);
    setLoading(false);

    if (res.success) {
      const redirectUrl = searchParams.get('redirect') || '/';
      router.push(redirectUrl);
    } else {
      setError(res.error || 'Unable to register account. Please try again.');
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] py-8 sm:py-14 bg-[#faf9f5] flex items-center justify-center px-4">
      <div 
        className="w-full bg-white rounded-3xl p-8 sm:p-10 border border-[#f0eee9] shadow-md"
        style={{ maxWidth: '520px' }}
      >
        
        {/* Brand */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <div className="w-11 h-11 rounded-full bg-[#faefe8] flex items-center justify-center text-[#c25e36]">
              <Feather className="w-5 h-5 -rotate-45" />
            </div>
            <span className="text-2xl font-bold font-serif-display text-[#1c1917]">
              InkSpace
            </span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1c1917] font-serif-display mt-3">
            Join the Community
          </h1>
          <p className="text-sm text-[#78716c] mt-1.5 leading-relaxed">
            Create an account to write stories, bookmark articles, and join the conversation.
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
          <GoogleSignInButton label="Sign up with Google" />
          
          <div className="relative my-5 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#f0eee9]" />
            </div>
            <span className="relative bg-white px-3 text-[11px] font-semibold text-[#a8a29e] uppercase tracking-wider">
              or sign up with email
            </span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#a8a29e] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Maya Angelou"
                className="w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-xl border border-[#e7e5e4] focus:border-[#c25e36] text-sm text-[#1c1917] placeholder:text-[#a8a29e] outline-none transition-colors"
              />
            </div>
          </div>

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
                placeholder="name@example.com"
                className="w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-xl border border-[#e7e5e4] focus:border-[#c25e36] text-sm text-[#1c1917] placeholder:text-[#a8a29e] outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                  className="w-full pl-10 pr-9 py-3 sm:py-3.5 rounded-xl border border-[#e7e5e4] focus:border-[#c25e36] text-sm text-[#1c1917] placeholder:text-[#a8a29e] outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a8a29e] hover:text-[#1c1917]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#a8a29e] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-xl border border-[#e7e5e4] focus:border-[#c25e36] text-sm text-[#1c1917] placeholder:text-[#a8a29e] outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="pt-1">
            <label className="flex items-start gap-2 cursor-pointer text-xs text-[#57534e] leading-snug">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-0.5 rounded border-[#d6d3d1] text-[#c25e36] focus:ring-[#c25e36]"
              />
              <span>
                I agree to the{' '}
                <Link href="/terms" className="text-[#c25e36] hover:underline font-medium">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-[#c25e36] hover:underline font-medium">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full bg-[#1c1917] hover:bg-[#333] text-white font-medium text-sm sm:text-base transition-all shadow-md mt-4 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <span>{loading ? 'Creating Account...' : 'Create Account with Email'}</span>
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <p className="text-center text-xs sm:text-sm text-[#78716c] mt-5">
          Already have an account?{' '}
          <Link
            href={
              searchParams.get('redirect')
                ? `/auth/signin?redirect=${encodeURIComponent(searchParams.get('redirect')!)}`
                : '/auth/signin'
            }
            className="text-[#c25e36] font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function SignUpPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[75vh] bg-[#faf9f5] flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#c25e36]" />
        </div>
      }
    >
      <SignUpContent />
    </Suspense>
  );
}
