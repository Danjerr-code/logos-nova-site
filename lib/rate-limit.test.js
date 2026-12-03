import assert from 'node:assert/strict';
import test from 'node:test';
import { rateLimit, resetRateLimit } from './rate-limit.js';

test('rateLimit blocks the request past the limit', () => {
  resetRateLimit();
  const key = 'contact:test';
  assert.equal(rateLimit({ key, limit: 2, windowMs: 1000, now: 0 }).ok, true);
  assert.equal(rateLimit({ key, limit: 2, windowMs: 1000, now: 10 }).ok, true);
  const blocked = rateLimit({ key, limit: 2, windowMs: 1000, now: 20 });
  assert.equal(blocked.ok, false);
  assert.ok(blocked.retryAfterMs > 0);
  assert.equal(rateLimit({ key, limit: 2, windowMs: 1000, now: 2000 }).ok, true);
});
