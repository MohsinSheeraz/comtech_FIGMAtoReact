type RateLimitEntry = { count: number; resetAt: number };

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED_KEYS = 10_000;
const requests = new Map<string, RateLimitEntry>();

export function checkFormRateLimit(key: string) {
  const now = Date.now();

  for (const [entryKey, entry] of requests) {
    if (entry.resetAt <= now) requests.delete(entryKey);
  }

  const current = requests.get(key);
  if (!current || current.resetAt <= now) {
    if (requests.size >= MAX_TRACKED_KEYS) {
      return {
        allowed: false,
        retryAfterSeconds: Math.ceil(WINDOW_MS / 1000),
      };
    }
    requests.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((current.resetAt - now) / 1000),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}
