import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ASSESSMENT_CONFIRMATION_HTML,
  ASSESSMENT_CONFIRMATION_TEXT,
  buildAssessmentConfirmation,
  buildContactEmail,
  buildLeadEmail,
} from './mail-template.js';

test('contact email escapes user html', () => {
  const email = buildContactEmail({
    name: 'Ada',
    email: 'ada@example.com',
    company: 'A & B',
    message: '<script>alert(1)</script>',
  });
  assert.match(email.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(email.html, /<script>/);
  assert.match(email.html, /A &amp; B/);
  assert.equal(email.to, 'danjerr@logosnova.com');
  assert.equal(email.replyTo, 'ada@example.com');
});

test('lead email escapes gaps and ignores raw markup in the subject company', () => {
  const email = buildLeadEmail({
    name: 'Ada',
    email: 'ada@example.com',
    company: 'Acme <img>',
    companySize: '11-50',
    score: 22,
    readiness: 'Developing',
    gaps: ['<b>gap</b>'],
    strengths: ['Clean close'],
  });
  assert.match(email.html, /&lt;b&gt;gap&lt;\/b&gt;/);
  assert.match(email.html, /&lt;img&gt;/);
  assert.doesNotMatch(email.subject, /[\r\n]/);
  assert.equal(email.to, 'danjerr@logosnova.com');
});

test('assessment confirmation is a fixed template', () => {
  const first = buildAssessmentConfirmation('one@example.com');
  const second = buildAssessmentConfirmation('two@example.com');
  assert.equal(first.html, second.html);
  assert.equal(first.html, ASSESSMENT_CONFIRMATION_HTML);
  assert.equal(first.text, ASSESSMENT_CONFIRMATION_TEXT);
  assert.equal(first.subject, second.subject);
  assert.doesNotMatch(first.html, /\$\{/);
  assert.match(first.html, /2026/);
  assert.doesNotMatch(first.html, /2025/);
  assert.doesNotMatch(first.text, /2025/);
  assert.equal(first.to, 'one@example.com');
  assert.equal(first.from, 'Danjerr Presson <danjerr@logosnova.com>');
});
