export interface RateLimitConfig {
  /** Time window in milliseconds */
  windowMs: number;
  /** Maximum number of allowed requests within the window */
  maxRequests: number;
  /** Maximum tracked entries in memory to prevent memory exhaustion (DoS protection) */
  maxEntries?: number;
}

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number; // Unix timestamp in seconds
  retryAfter?: number; // Seconds until next attempt is allowed
}

/**
 * Production-grade in-memory sliding window rate limiter.
 * Automatically evicts expired timestamps and bounds memory usage.
 */
export class SlidingWindowRateLimiter {
  private windowMs: number;
  private maxRequests: number;
  private maxEntries: number;
  private store: Map<string, number[]>;
  private lastCleanup: number;

  constructor(config: RateLimitConfig) {
    this.windowMs = config.windowMs;
    this.maxRequests = config.maxRequests;
    this.maxEntries = config.maxEntries ?? 5000;
    this.store = new Map<string, number[]>();
    this.lastCleanup = Date.now();
  }

  /**
   * Check whether a client identifier is allowed or rate limited.
   */
  public check(identifier: string): RateLimitResult {
    const now = Date.now();
    this.lazyCleanup(now);

    const windowStart = now - this.windowMs;
    const existing = this.store.get(identifier) ?? [];

    // Filter out timestamps outside the active sliding window
    const timestamps = existing.filter((timestamp) => timestamp > windowStart);

    // If request limit reached
    if (timestamps.length >= this.maxRequests) {
      const oldestInWindow = timestamps[0];
      const retryAfter = Math.max(1, Math.ceil((oldestInWindow + this.windowMs - now) / 1000));
      const reset = Math.ceil((oldestInWindow + this.windowMs) / 1000);

      this.store.set(identifier, timestamps);

      return {
        success: false,
        limit: this.maxRequests,
        remaining: 0,
        reset,
        retryAfter,
      };
    }

    // If map is at capacity and this is a new client, evict oldest entry to prevent OOM
    if (this.store.size >= this.maxEntries && !this.store.has(identifier)) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey) {
        this.store.delete(oldestKey);
      }
    }

    // Record this request
    timestamps.push(now);
    this.store.set(identifier, timestamps);

    const reset = Math.ceil((now + this.windowMs) / 1000);

    return {
      success: true,
      limit: this.maxRequests,
      remaining: Math.max(0, this.maxRequests - timestamps.length),
      reset,
    };
  }

  /**
   * Perform lazy cleanup of expired entries periodically without unref/interval timer leaks.
   */
  private lazyCleanup(now: number): void {
    // Only cleanup once every 60s or if map capacity is approached
    if (now - this.lastCleanup < 60_000 && this.store.size < this.maxEntries) {
      return;
    }

    this.lastCleanup = now;
    const windowStart = now - this.windowMs;

    for (const [key, timestamps] of this.store.entries()) {
      const valid = timestamps.filter((t) => t > windowStart);
      if (valid.length === 0) {
        this.store.delete(key);
      } else {
        this.store.set(key, valid);
      }
    }
  }

  /**
   * Format standard RateLimit and Retry-After HTTP response headers.
   */
  public getHeaders(result: RateLimitResult): Record<string, string> {
    const headers: Record<string, string> = {
      'RateLimit-Limit': result.limit.toString(),
      'RateLimit-Remaining': result.remaining.toString(),
      'RateLimit-Reset': result.reset.toString(),
    };

    if (!result.success && result.retryAfter !== undefined) {
      headers['Retry-After'] = result.retryAfter.toString();
    }

    return headers;
  }
}

/**
 * Safely extracts client IP address across various reverse proxies
 * (Cloudflare, Nginx, Traefik, Caddy, AWS ALB).
 */
export function getClientIp(headersList: { get(name: string): string | null }): string {
  // 1. Cloudflare header
  const cfConnectingIp = headersList.get('cf-connecting-ip');
  if (cfConnectingIp && isValidIp(cfConnectingIp.trim())) {
    return cfConnectingIp.trim();
  }

  // 2. Nginx / reverse proxy standard
  const xRealIp = headersList.get('x-real-ip');
  if (xRealIp && isValidIp(xRealIp.trim())) {
    return xRealIp.trim();
  }

  // 3. Akamai / True Client IP
  const trueClientIp = headersList.get('true-client-ip');
  if (trueClientIp && isValidIp(trueClientIp.trim())) {
    return trueClientIp.trim();
  }

  // 4. Standard X-Forwarded-For chain: take the client IP (first entry)
  const xForwardedFor = headersList.get('x-forwarded-for');
  if (xForwardedFor) {
    const firstIp = xForwardedFor.split(',')[0]?.trim();
    if (firstIp && isValidIp(firstIp)) {
      return firstIp;
    }
  }

  return '127.0.0.1';
}

function isValidIp(ip: string): boolean {
  // Basic IPv4 & IPv6 format sanity check
  const ipv4Regex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
  const ipv6Regex = /^[0-9a-fA-F:]+$/;
  return ipv4Regex.test(ip) || (ipv6Regex.test(ip) && ip.includes(':'));
}
