// ─── In-Memory Rate Limiter ─────────────────────────────────────────────────
// Tracks request timestamps per IP address using an in-memory Map.
// Periodically cleans up expired entries to prevent memory leaks.

interface RateLimitEntry {
  timestamps: number[];
}

const rateLimitStore = new Map<string, RateLimitEntry>();

// Clean up expired entries every 10 minutes
const CLEANUP_INTERVAL_MS = 10 * 60 * 1000;

let lastCleanup = Date.now();

function cleanupExpiredEntries(windowMs: number): void {
  const now = Date.now();

  // Only run cleanup periodically, not on every request
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) {
    return;
  }

  lastCleanup = now;

  for (const [key, entry] of rateLimitStore.entries()) {
    // Remove timestamps outside the window
    entry.timestamps = entry.timestamps.filter((ts) => now - ts < windowMs);

    // Remove the entry entirely if no timestamps remain
    if (entry.timestamps.length === 0) {
      rateLimitStore.delete(key);
    }
  }
}

/**
 * Check and enforce rate limiting for a given IP address.
 *
 * @param ip - The client's IP address
 * @param limit - Maximum number of requests allowed within the window
 * @param windowMs - Time window in milliseconds
 * @returns { success: boolean, remaining: number }
 */
export function rateLimit(
  ip: string,
  limit: number,
  windowMs: number
): { success: boolean; remaining: number } {
  const now = Date.now();

  // Run periodic cleanup
  cleanupExpiredEntries(windowMs);

  // Get or create entry for this IP
  let entry = rateLimitStore.get(ip);

  if (!entry) {
    entry = { timestamps: [] };
    rateLimitStore.set(ip, entry);
  }

  // Filter out timestamps outside the current window
  entry.timestamps = entry.timestamps.filter((ts) => now - ts < windowMs);

  // Check if limit is exceeded
  if (entry.timestamps.length >= limit) {
    return {
      success: false,
      remaining: 0,
    };
  }

  // Record this request
  entry.timestamps.push(now);

  return {
    success: true,
    remaining: limit - entry.timestamps.length,
  };
}

/**
 * Extract the client IP from request headers.
 * Checks x-forwarded-for first (for proxies/load balancers),
 * then falls back to a default.
 */
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');

  if (forwarded) {
    // x-forwarded-for can contain multiple IPs; the first is the client
    return forwarded.split(',')[0].trim();
  }

  // Fallback — in Next.js serverless, there's no direct socket IP
  return '127.0.0.1';
}
