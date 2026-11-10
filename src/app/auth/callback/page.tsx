'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Feather, Loader2 } from 'lucide-react';
import { useAuth } from '@/lib/auth';

function CallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loginWithGoogle } = useAuth();

  useEffect(() => {
    const rawUser = searchParams.get('google_user');
    if (rawUser) {
      try {
        const parsed = JSON.parse(decodeURIComponent(rawUser));
        if (parsed?.email) {
          loginWithGoogle(parsed);
          const target =
            typeof window !== 'undefined' && localStorage.getItem('inkspace_auth_redirect')
              ? localStorage.getItem('inkspace_auth_redirect')!
              : '/';
          if (typeof window !== 'undefined') localStorage.removeItem('inkspace_auth_redirect');
          router.replace(target);
          return;
        }
      } catch (e) {
        console.error('Failed to parse google_user payload', e);
      }
    }
    // If no valid payload, return to signin
    router.replace('/auth/signin');
  }, [searchParams, loginWithGoogle, router]);

  return (
    <div className="py-24 bg-[#faf9f5] min-h-[75vh] flex items-center justify-center px-4">
      <div className="max-w-sm w-full bg-white rounded-3xl p-8 border border-[#f0eee9] text-center shadow-xs">
        <div className="w-12 h-12 rounded-full bg-[#faefe8] text-[#c25e36] flex items-center justify-center mx-auto mb-4 animate-bounce">
          <Feather className="w-6 h-6 -rotate-45" />
        </div>
        <h2 className="text-xl font-bold font-serif-display text-[#1c1917] mb-2">
          Completing Google Sign In
        </h2>
        <p className="text-xs text-[#78716c] mb-6">
          Synchronizing your author profile and reading library...
        </p>
        <div className="flex items-center justify-center gap-2 text-xs text-[#c25e36] font-medium">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Finalizing session...</span>
        </div>
      </div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 bg-[#faf9f5] min-h-[75vh] flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#c25e36]" />
        </div>
      }
    >
      <CallbackContent />
    </Suspense>
  );
}

