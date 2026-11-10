import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code');
  const error = request.nextUrl.searchParams.get('error');

  const host = request.headers.get('x-forwarded-host') || request.nextUrl.host;
  const proto = request.headers.get('x-forwarded-proto') || (host.includes('localhost') ? 'http' : 'https');
  const origin = (process.env.NEXTAUTH_URL && !process.env.NEXTAUTH_URL.includes('localhost') && !host.includes('localhost'))
    ? process.env.NEXTAUTH_URL.replace(/\/$/, '')
    : `${proto}://${host}`;

  if (error || !code) {
    const errorMsg = error || 'Authorization was cancelled or failed';
    return NextResponse.redirect(`${origin}/auth/signin?error=${encodeURIComponent(errorMsg)}`);
  }

  const clientId = process.env.GOOGLE_CLIENT_ID || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(
      `${origin}/auth/signin?error=${encodeURIComponent('Google credentials are not configured on server.')}`
    );
  }

  // Use the exact pathname this request arrived on (/api/auth/google/callback or /api/auth/callback/google)
  const redirectUri = `${origin}${request.nextUrl.pathname}`;

  try {
    // 1. Exchange authorization code for access token
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    const tokenData = await tokenRes.json();

    if (!tokenRes.ok || !tokenData.access_token) {
      console.error('Google token exchange error:', tokenData);
      return NextResponse.redirect(
        `${origin}/auth/signin?error=${encodeURIComponent(
          tokenData.error_description || 'Failed to exchange Google authorization token.'
        )}`
      );
    }

    // 2. Fetch authenticated user profile
    const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
      },
    });

    const userData = await userRes.json();

    if (!userRes.ok || !userData.email) {
      return NextResponse.redirect(
        `${origin}/auth/signin?error=${encodeURIComponent('Failed to retrieve user profile from Google.')}`
      );
    }

    const payload = {
      id: userData.sub ? `google-${userData.sub}` : `google-${Date.now()}`,
      name: userData.name || userData.email.split('@')[0],
      email: userData.email,
      avatar: userData.picture || '',
    };

    const encodedUser = encodeURIComponent(JSON.stringify(payload));
    return NextResponse.redirect(`${origin}/auth/callback?google_user=${encodedUser}`);
  } catch (err: unknown) {
    console.error('OAuth Callback Exception:', err);
    const message = err instanceof Error ? err.message : 'Unexpected authentication error';
    return NextResponse.redirect(`${origin}/auth/signin?error=${encodeURIComponent(message)}`);
  }
}

