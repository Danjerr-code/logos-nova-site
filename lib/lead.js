import { companySizes, readinessFromScore } from './assessment-questions.js';
import { cleanName, inspectCompany, isSafeEmail, truncate } from './text.js';

const sizes = new Set(companySizes);

function stringList(value, maxItems) {
  if (value == null) return [];
  if (!Array.isArray(value)) return null;
  return value
    .filter((item) => typeof item === 'string')
    .map((item) => truncate(item, 300))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function validateLead(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'Check the form and try again.', fields: {} };
  }

  const fields = {};
  const name = cleanName(body.firstName);
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const companyCheck = inspectCompany(body.company);
  const score = body.score;
  const gaps = stringList(body.criticalGaps, 5);
  const strengths = stringList(body.topStrengths, 5);

  if (!name) fields.firstName = 'Enter your name.';
  if (!isSafeEmail(email)) fields.email = 'Enter a valid email.';
  if (!companyCheck.ok) fields.company = 'Use a company name under 120 characters.';
  if (!Number.isInteger(score) || score < 10 || score > 40) fields.score = 'Score is out of range.';
  if (!sizes.has(body.companySize)) fields.companySize = 'Choose a company size.';
  if (gaps === null) fields.criticalGaps = 'Gaps must be a list of text.';
  if (strengths === null) fields.topStrengths = 'Strengths must be a list of text.';

  if (Object.keys(fields).length) {
    return { ok: false, error: 'Check the form and try again.', fields };
  }

  return {
    ok: true,
    value: {
      name,
      email,
      company: companyCheck.company,
      companySize: body.companySize,
      score,
      readiness: readinessFromScore(score).label,
      gaps,
      strengths,
    },
  };
}
