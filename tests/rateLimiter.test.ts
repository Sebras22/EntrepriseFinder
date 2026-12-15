import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createRateLimiter } from "@/lib/server/rateLimiter";

describe("createRateLimiter", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("bloque au-delà de la limite puis réautorise après la fenêtre", () => {
    const limiter = createRateLimiter(2, 1000);
    expect(limiter.consume("a")).toBe(true);
    expect(limiter.consume("a")).toBe(true);
    expect(limiter.consume("a")).toBe(false);
    vi.advanceTimersByTime(1001);
    expect(limiter.consume("a")).toBe(true);
  });

  it("compte chaque clé séparément", () => {
    const limiter = createRateLimiter(1, 1000);
    expect(limiter.consume("a")).toBe(true);
    expect(limiter.consume("b")).toBe(true);
    expect(limiter.consume("a")).toBe(false);
  });
});

describe("createRateLimiter avec plafond de clés", () => {
  it("évince la plus ancienne clé au lieu de grossir sans limite", () => {
    const limiter = createRateLimiter(1, 60_000, 2);
    limiter.consume("a");
    limiter.consume("b");
    limiter.consume("c");
    expect(limiter.consume("a")).toBe(true);
  });
});
