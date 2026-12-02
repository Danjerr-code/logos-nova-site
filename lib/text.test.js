import assert from 'node:assert/strict';
import test from 'node:test';
import { cleanCopy, escapeHtml, isSafeEmail } from './text.js';

test('escapeHtml encodes markup', () => {
  assert.equal(
    escapeHtml('<script>alert("x")</script>'),
    '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'
  );
  assert.equal(escapeHtml('a & b'), 'a &amp; b');
  assert.equal(escapeHtml("it's"), 'it&#39;s');
});

test('cleanCopy removes em dashes', () => {
  assert.equal(cleanCopy('One \u2014 two\u2013three'), 'One , two-three');
});

test('isSafeEmail rejects header and html tricks', () => {
  assert.equal(isSafeEmail('danjerr@logosnova.com'), true);
  assert.equal(isSafeEmail('a@b.c\nBcc: x@y.z'), false);
  assert.equal(isSafeEmail('<script>@x.com'), false);
  assert.equal(isSafeEmail('not-an-email'), false);
});
