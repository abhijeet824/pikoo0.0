import { NextRequest, NextResponse } from 'next/server';
import { getAuth } from 'firebase-admin/auth';

export async function POST(request: NextRequest) {
  const { idToken } = await request.json();

  if (!idToken) {
    return NextResponse.json({ error: 'No token' }, { status: 400 });
  }

  try {
    // Verify the ID token first
    await getAuth().verifyIdToken(idToken);

    // Create session cookie (lasts 5 hours — max 2 weeks)
    const expiresIn = 60 * 60 * 5 * 1000; // 5 hours in ms
    const sessionCookie = await getAuth().createSessionCookie(idToken, { expiresIn });

    const response = NextResponse.json({ success: true });
    response.cookies.set('__session', sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: expiresIn / 1000, // in seconds for Next.js cookies
      path: '/',
      sameSite: 'lax',
    });

    return response;
  } catch (error: any) {
    console.error('Session cookie error:', error.message);
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }
}