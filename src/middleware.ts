import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

// ─── Constants ──────────────────────────────────────────────────────────────

const COOKIE_NAME = 'admin-token';

// Security headers applied to ALL responses
const securityHeaders = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-XSS-Protection': '1; mode=block',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

// ─── Helpers ────────────────────────────────────────────────────────────────

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is not set');
  }
  return new TextEncoder().encode(secret);
}

/**
 * Paths under /admin that do NOT require authentication.
 */
function isPublicAdminPath(pathname: string): boolean {
  return pathname === '/admin/login';
}

// ─── Middleware ──────────────────────────────────────────────────────────────

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Apply security headers to ALL responses
  const response = NextResponse.next();
  for (const [key, value] of Object.entries(securityHeaders)) {
    response.headers.set(key, value);
  }

  // Only enforce auth on /admin/* paths (excluding /admin/login)
  if (pathname.startsWith('/admin') && !isPublicAdminPath(pathname)) {
    const token = request.cookies.get(COOKIE_NAME)?.value;

    if (!token) {
      // No token — redirect to login
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }

    try {
      // Verify the JWT token
      await jwtVerify(token, getJwtSecret());
      // Token is valid — continue with security headers
      return response;
    } catch {
      // Invalid or expired token — redirect to login
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('from', pathname);

      const redirectResponse = NextResponse.redirect(loginUrl);

      // Clear the invalid cookie
      redirectResponse.cookies.set(COOKIE_NAME, '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 0,
      });

      return redirectResponse;
    }
  }

  return response;
}

// ─── Matcher Config ─────────────────────────────────────────────────────────
// Apply middleware to admin routes and also to all routes for security headers.

export const config = {
  matcher: [
    // Admin paths — auth enforcement
    '/admin/:path*',
    // All other paths — security headers only
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
