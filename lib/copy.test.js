import assert from 'node:assert/strict';
import test from 'node:test';
import { hero } from './copy.js';

test('home hero is variant A and does not use an em dash', () => {
  assert.equal(
    hero.headline,
    'AI that holds up in finance and operations, not just in a demo.'
  );
  assert.match(hero.subhead, /one-person Austin practice/);
  assert.doesNotMatch(`${hero.headline} ${hero.subhead}`, /\u2014|\bwe\b/i);
});
