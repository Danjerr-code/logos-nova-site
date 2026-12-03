const buckets = new Map();

export function rateLimit({ key, limit, windowMs, now = Date.now() }) {
  if (buckets.size > 2000) buckets.clear();

  const fresh = (buckets.get(key) || []).filter((ts) => now - ts < windowMs);
  if (fresh.length >= limit) {
    buckets.set(key, fresh);
    const retryAfterMs = Math.max(0, windowMs - (now - fresh[0]));
    return { ok: false, retryAfterMs };
  }

  fresh.push(now);
  buckets.set(key, fresh);
  return { ok: true, retryAfterMs: 0 };
}

export function resetRateLimit() {
  buckets.clear();
}

export function clientIp(request) {
  const real = request.headers.get('x-real-ip');
  if (real && real.trim()) return real.trim();
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0].trim();
    if (first) return first;
  }
  return 'local';
}
