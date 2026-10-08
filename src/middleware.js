import { NextResponse } from "next/server";

// In-memory sliding window rate limiter for edge/serverless runtime
const ipRequestHistory = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_AI_REQUESTS_PER_WINDOW = 20;  // Max 20 requests per minute per IP

// Periodically clean up old IPs from the map every 5 minutes to prevent memory leak
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000;
let lastCleanup = Date.now();

function purgeStaleRateLimitEntries() {
  const now = Date.now();
  if (now - lastCleanup > CLEANUP_INTERVAL_MS) {
    lastCleanup = now;
    for (const [ip, timestamps] of ipRequestHistory.entries()) {
      const activeTimestamps = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (activeTimestamps.length === 0) {
        ipRequestHistory.delete(ip);
      } else {
        ipRequestHistory.set(ip, activeTimestamps);
      }
    }
  }
}

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // 1. Rate Limiting for Public AI & Computational Endpoints
  const isProtectedAiRoute =
    pathname.startsWith("/api/chat") ||
    pathname.startsWith("/api/analyze-resume") ||
    pathname.startsWith("/api/fit-score") ||
    pathname.startsWith("/api/interview") ||
    pathname.startsWith("/api/skill-gap") ||
    pathname.startsWith("/api/gtm-strategy");

  if (isProtectedAiRoute) {
    purgeStaleRateLimitEntries();

    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";
    const now = Date.now();

    const timestamps = ipRequestHistory.get(ip) || [];
    const validTimestamps = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

    if (validTimestamps.length >= MAX_AI_REQUESTS_PER_WINDOW) {
      return new NextResponse(
        JSON.stringify({
          success: false,
          error: "Too many requests. Please wait a moment before trying again.",
          retryAfterSeconds: 60,
        }),
        {
          status: 429,
          headers: {
            "Content-Type": "application/json",
            "Retry-After": "60",
          },
        }
      );
    }

    validTimestamps.push(now);
    ipRequestHistory.set(ip, validTimestamps);
  }

  // 2. Attach Enterprise HTTP Security Headers to all responses
  const response = NextResponse.next();

  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  response.headers.set(
    "Content-Security-Policy-Report-Only",
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://va.vercel-scripts.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; connect-src 'self' https:; frame-src 'self' https:;"
  );

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files with common extensions (.png, .jpg, .jpeg, .svg, .webp, .mp4, .pdf)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|pdf|ico)$).*)",
  ],
};
