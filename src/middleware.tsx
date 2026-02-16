// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // For client-side protected routes, we don't check cookies in middleware
  // Instead, we let the page load and handle auth checking on the client
  // This is because Firebase auth state is stored in localStorage, not cookies
  
  // Only protect true server-side routes here if needed
  const serverProtectedPaths = [
    "/dashboard",
    "/protected",
  ];

  const isServerProtectedPath = serverProtectedPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  );

  if (isServerProtectedPath) {
    const sessionCookie = request.cookies.get("__session")?.value;

    if (!sessionCookie) {
      console.log("Middleware: No session cookie, redirecting to home");
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  // ✅ Allow /ai-explainer-maker to pass through
  // Client-side auth check will handle protection
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/protected/:path*"],
  // ✅ Remove /ai-explainer-maker from matcher
};