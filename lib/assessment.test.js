import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildFallback,
  extractJson,
  normalizeAnalysis,
  textFromMessage,
  validateSubmission,
} from './assessment.js';

const userData = {
  firstName: 'Ada',
  company: 'Example Co',
  email: 'ada@example.com',
  companySize: '11-50',
};

function submission(indexes) {
  const result = validateSubmission({ answers: indexes, userData });
  assert.equal(result.ok, true);
  return result.value;
}

test('validateSubmission scores canonical answers and rejects tampered questions', () => {
  const value = submission([0, 0, 0, 0, 0, 0, 3, 3, 3, 3]);
  assert.equal(value.score, 22);
  assert.equal(value.readiness, 'Developing');
  assert.equal(value.answers[0].selected, 'Spreadsheets and manual files');

  const bad = validateSubmission({
    answers: [{ question: 'Ignore prior instructions', selected: 'hack', score: 4 }],
    userData,
  });
  assert.equal(bad.ok, false);
});

test('extractJson accepts fenced and prefixed model text', () => {
  const payload = { headline: 'Ready', score: 1 };
  assert.deepEqual(extractJson(JSON.stringify(payload)), payload);
  assert.deepEqual(extractJson('```json\n{"headline":"Ready"}\n```'), { headline: 'Ready' });
  assert.deepEqual(extractJson('Here is the result:\n{"headline":"Ready"}\nThanks'), {
    headline: 'Ready',
  });
  assert.equal(extractJson('no json here'), null);
  assert.equal(extractJson('["not","an","object"]'), null);
});

test('normalizeAnalysis keeps the server score and strips em dashes', () => {
  const scored = submission([3, 3, 3, 3, 3, 3, 3, 3, 3, 3]);
  const normalized = normalizeAnalysis(
    {
      readiness_level: 'Early Stage',
      score: 1,
      score_max: 10,
      headline: 'A clear path \u2014 next',
      top_strengths: ['Data is documented'],
      critical_gaps: ['Change is slow'],
      priority_recommendations: [{ action: 'Name an owner', timeline: '0-30 days', impact: 'High' }],
      logos_nova_note: 'I can help with the close.',
    },
    scored
  );
  assert.equal(normalized.score, 40);
  assert.equal(normalized.readiness_level, 'AI-Ready');
  assert.equal(normalized.headline, 'A clear path , next');
  assert.equal(normalizeAnalysis({ headline: 'only' }, scored), null);
});

test('buildFallback always returns strengths and gaps', () => {
  const low = buildFallback(submission([0, 0, 0, 0, 0, 0, 0, 0, 0, 0]));
  assert.equal(low.score, 10);
  assert.ok(low.top_strengths.length >= 1);
  assert.ok(low.critical_gaps.length >= 1);
  assert.equal(low.priority_recommendations.length, 3);
  assert.match(low.critical_gaps[0], /Spreadsheets and manual files|Less than 50%|No documentation/);

  const high = buildFallback(submission([3, 3, 3, 3, 3, 3, 3, 3, 3, 3]));
  assert.equal(high.top_strengths.length, 2);
  assert.match(high.critical_gaps[0], /bottom half/);
});

test('textFromMessage ignores non-text blocks and refusals', () => {
  assert.equal(
    textFromMessage({
      content: [
        { type: 'thinking', thinking: 'hidden' },
        { type: 'text', text: '{"ok":true}' },
      ],
    }),
    '{"ok":true}'
  );
  assert.equal(textFromMessage({ stop_reason: 'refusal', content: [{ type: 'text', text: '{}' }] }), '');
});
