// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // Protected paths - add routes that require authentication
  const protectedPaths = [
    "/dashboard",
    "/protected",
    // "/ai-game-creator", // Uncomment if you want to protect this route
  ];

  const isProtectedPath = protectedPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  );

  if (isProtectedPath) {
    // Check if Firebase auth cookie exists (set by Firebase client SDK)
    // Firebase stores auth in localStorage, but we can check for session cookie if set
    const sessionCookie = request.cookies.get("__session")?.value;

    // If no session cookie, redirect to login/home
    // Note: Client-side Firebase auth will handle most auth checks
    // This middleware is mainly for SSR/initial page load protection
    if (!sessionCookie) {
      console.log("Middleware: No session cookie, redirecting to home");
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/protected/:path*"],
};