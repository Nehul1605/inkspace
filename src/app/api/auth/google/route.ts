import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  if (!clientId) {
    return NextResponse.json(
      { error: 'Google Client ID is not configured.' },
      { status: 500 }
    );
  }

  // Detect origin dynamically so localhost:3000, localhost:3001, Vercel, etc. all work seamlessly
  const host = request.headers.get('x-forwarded-host') || request.nextUrl.host;
  const proto = request.headers.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https');
  const origin = (process.env.NEXTAUTH_URL && !process.env.NEXTAUTH_URL.includes('localhost') && !host.includes('localhost'))
    ? process.env.NEXTAUTH_URL.replace(/\/$/, '')
    : `${proto}://${host}`;

  // Use /api/auth/google/callback which is registered in Google Cloud Console for both localhost and Vercel
  const redirectUri = `${origin}/api/auth/google/callback`;

  const googleAuthUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  googleAuthUrl.searchParams.set('client_id', clientId);
  googleAuthUrl.searchParams.set('redirect_uri', redirectUri);
  googleAuthUrl.searchParams.set('response_type', 'code');
  googleAuthUrl.searchParams.set('scope', 'openid email profile');
  googleAuthUrl.searchParams.set('access_type', 'offline');
  googleAuthUrl.searchParams.set('prompt', 'select_account');

  return NextResponse.redirect(googleAuthUrl.toString());
}

