'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: { credential: string }) => void;
            auto_select?: boolean;
            cancel_on_tap_outside?: boolean;
          }) => void;
          prompt: () => void;
          renderButton: (
            parent: HTMLElement,
            options: {
              type?: 'standard' | 'icon';
              theme?: 'outline' | 'filled_blue' | 'filled_black';
              size?: 'large' | 'medium' | 'small';
              text?: 'signin_with' | 'signup_with' | 'continue_with';
              shape?: 'rectangular' | 'pill' | 'circle';
              width?: number | string;
            }
          ) => void;
        };
      };
    };
  }
}

// Decode base64 Google JWT payload without external dependencies
function decodeJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error('Error decoding Google JWT:', e);
    return null;
  }
}

interface GoogleSignInButtonProps {
  label?: string;
}

export default function GoogleSignInButton({
  label = 'Continue with Google',
}: GoogleSignInButtonProps) {
  const router = useRouter();
  const { loginWithGoogle } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const clientId =
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
    '689671627725-inrs2j8g859rtfrjkp5j1gqto7djh3on.apps.googleusercontent.com';

  useEffect(() => {
    // Dynamically load Google Identity Services script
    if (typeof window === 'undefined') return;

    if (!document.getElementById('google-gsi-script')) {
      const script = document.createElement('script');
      script.id = 'google-gsi-script';
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = () => {
        initializeGsi();
      };
      document.head.appendChild(script);
    } else if (window.google?.accounts?.id) {
      initializeGsi();
    }

    function initializeGsi() {
      try {
        if (!window.google?.accounts?.id) return;
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (response) => {
            if (response?.credential) {
              const payload = decodeJwt(response.credential);
              if (payload?.email) {
                setIsLoading(true);
                loginWithGoogle({
                  name: payload.name || payload.email.split('@')[0],
                  email: payload.email,
                  avatar: payload.picture,
                  id: payload.sub ? `google-${payload.sub}` : undefined,
                });
                const target =
                  typeof window !== 'undefined' && localStorage.getItem('inkspace_auth_redirect')
                    ? localStorage.getItem('inkspace_auth_redirect')!
                    : window.location.pathname.startsWith('/auth')
                    ? '/'
                    : window.location.pathname;
                if (typeof window !== 'undefined') localStorage.removeItem('inkspace_auth_redirect');
                router.push(target);
              }
            }
          },
        });
      } catch (err) {
        console.warn('Google Identity Services init notice:', err);
      }
    }
  }, [clientId, loginWithGoogle, router]);

  const handleClick = () => {
    setIsLoading(true);
    // If GSI popup prompt is supported, try prompt; else initiate OAuth redirect
    if (window.google?.accounts?.id) {
      try {
        window.google.accounts.id.prompt();
      } catch {
        router.push('/api/auth/google');
        return;
      }
    }

    // Direct redirect to our server-side OAuth flow
    router.push('/api/auth/google');
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isLoading}
      className="w-full py-3 px-4 rounded-xl border border-[#e7e5e4] hover:border-[#d6d3d1] hover:bg-[#faf9f5] bg-white text-[#1c1917] font-medium text-xs sm:text-sm flex items-center justify-center gap-3 transition-all shadow-2xs hover:shadow-xs disabled:opacity-60 cursor-pointer"
    >
      {/* Official Multicolor Google 'G' Logo */}
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        />
      </svg>
      <span>{isLoading ? 'Connecting to Google...' : label}</span>
    </button>
  );
}
