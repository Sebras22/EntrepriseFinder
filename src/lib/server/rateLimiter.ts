export interface RateLimiter {
  consume(key: string): boolean;
}

interface Window {
  count: number;
  resetAt: number;
}

export function createRateLimiter(limit: number, windowMs: number): RateLimiter {
  const windows = new Map<string, Window>();

  return {
    consume(key) {
      const now = Date.now();
      for (const [k, w] of windows) {
        if (w.resetAt <= now) windows.delete(k);
      }
      const current = windows.get(key);
      if (!current) {
        windows.set(key, { count: 1, resetAt: now + windowMs });
        return true;
      }
      if (current.count >= limit) return false;
      current.count += 1;
      return true;
    },
  };
}
