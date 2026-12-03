import { clientIp, rateLimit } from './rate-limit.js';

export async function readJson(request, maxBytes) {
  let raw;
  try {
    raw = await request.text();
  } catch {
    return { ok: false, status: 400, error: 'Send a JSON body.' };
  }

  if (raw.length > maxBytes) {
    return { ok: false, status: 413, error: 'That submission is too large.' };
  }

  try {
    return { ok: true, body: raw ? JSON.parse(raw) : {} };
  } catch {
    return { ok: false, status: 400, error: 'Send a JSON body.' };
  }
}

export function rejectCrossOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return null;

  let originHost;
  try {
    originHost = new URL(origin).host;
  } catch {
    return responseJson(403, 'This form only accepts submissions from the site.');
  }

  const host = request.headers.get('host');
  if (!host || originHost !== host) {
    return responseJson(403, 'This form only accepts submissions from the site.');
  }
  return null;
}

export function enforceRateLimit(request, bucket, limit, windowMs) {
  const result = rateLimit({
    key: `${bucket}:${clientIp(request)}`,
    limit,
    windowMs,
  });
  if (result.ok) return null;
  const retryAfter = String(Math.max(1, Math.ceil(result.retryAfterMs / 1000)));
  return Response.json(
    {
      success: false,
      error: 'Too many submissions from this network. Email danjerr@logosnova.com directly.',
    },
    {
      status: 429,
      headers: { 'Retry-After': retryAfter },
    }
  );
}

export function responseJson(status, error, extra = {}) {
  return Response.json({ success: false, error, ...extra }, { status });
}
