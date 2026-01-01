// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Firebase Admin initialization (keep as-is)
import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    }),
  });
}

const adminAuth = getAuth();

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("__session")?.value;

  // Protected paths (keep your existing logic, including /ai-game-creator)
  if (
    request.nextUrl.pathname.startsWith("/dashboard") ||
    request.nextUrl.pathname.startsWith("/protected") 
    // request.nextUrl.pathname === "/ai-game-creator"
  ) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // middleware.ts (only change the verification line)
    try {
      // This now verifies the session cookie correctly
      const decoded = await adminAuth.verifySessionCookie(token); // ← Change to verifySessionCookie
      console.log("Middleware: Session valid for user:", decoded.uid);
    } catch (error: any) {
      console.error("Middleware: Session invalid:", error.message);
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/protected/:path*"],
  runtime: "nodejs", // Add this line to force Node.js runtime
};
