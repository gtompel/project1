type Bucket = {
  failures: number;
  firstFailureAt: number;
  lockedUntil: number;
};

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 5;
const LOCK_MS = 15 * 60 * 1000;

const buckets = new Map<string, Bucket>();

function now() {
  return Date.now();
}

export type RateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
  remaining: number;
};

export function checkRateLimit(key: string): RateLimitResult {
  const bucket = buckets.get(key);
  if (!bucket) {
    return { allowed: true, retryAfterSeconds: 0, remaining: MAX_FAILURES };
  }

  const timestamp = now();
  if (bucket.lockedUntil > timestamp) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((bucket.lockedUntil - timestamp) / 1000),
      remaining: 0,
    };
  }

  if (timestamp - bucket.firstFailureAt > WINDOW_MS) {
    buckets.delete(key);
    return { allowed: true, retryAfterSeconds: 0, remaining: MAX_FAILURES };
  }

  return {
    allowed: bucket.failures < MAX_FAILURES,
    retryAfterSeconds: 0,
    remaining: Math.max(0, MAX_FAILURES - bucket.failures),
  };
}

export function recordFailure(key: string): void {
  const timestamp = now();
  const bucket = buckets.get(key);
  if (!bucket || timestamp - bucket.firstFailureAt > WINDOW_MS) {
    buckets.set(key, { failures: 1, firstFailureAt: timestamp, lockedUntil: 0 });
    return;
  }

  bucket.failures += 1;
  if (bucket.failures >= MAX_FAILURES) {
    bucket.lockedUntil = timestamp + LOCK_MS;
  }
}

export function resetRateLimit(key: string): void {
  buckets.delete(key);
}


export function loginDelay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 400));
}
