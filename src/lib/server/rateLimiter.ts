export interface RateLimiter {
  consume(key: string): boolean;
}

interface Window {
  count: number;
  resetAt: number;
}

const DEFAULT_MAX_KEYS = 10_000;

export function createRateLimiter(limit: number, windowMs: number, maxKeys = DEFAULT_MAX_KEYS): RateLimiter {
  const windows = new Map<string, Window>();

  return {
    consume(key) {
      const now = Date.now();
      for (const [k, w] of windows) {
        if (w.resetAt <= now) windows.delete(k);
      }
      const current = windows.get(key);
      if (!current) {
        if (windows.size >= maxKeys) {
          const oldest = windows.keys().next().value;
          if (oldest !== undefined) windows.delete(oldest);
        }
        windows.set(key, { count: 1, resetAt: now + windowMs });
        return true;
      }
      if (current.count >= limit) return false;
      current.count += 1;
      return true;
    },
  };
}
