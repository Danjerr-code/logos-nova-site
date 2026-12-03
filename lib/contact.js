import { cleanName, inspectCompany, inspectMessage, isSafeEmail } from './text.js';

export function validateContact(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'Check the form and try again.', fields: {} };
  }

  if (typeof body.hp_field === 'string' && body.hp_field.trim() !== '') {
    return { ok: true, spam: true };
  }

  const fields = {};
  const name = cleanName(body.name);
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const messageCheck = inspectMessage(body.message);
  const companyCheck = inspectCompany(body.company);

  if (!name) fields.name = 'Enter your name.';
  if (!isSafeEmail(email)) fields.email = 'Enter a valid email.';
  if (!messageCheck.ok) {
    fields.message =
      messageCheck.reason === 'long'
        ? 'Keep the message under 4000 characters.'
        : 'Enter a message of at least 10 characters.';
  }
  if (!companyCheck.ok) fields.company = 'Use a company name under 120 characters, without angle brackets.';

  if (Object.keys(fields).length) {
    return { ok: false, error: 'Check the form and try again.', fields };
  }

  return {
    ok: true,
    spam: false,
    value: {
      name,
      email,
      message: messageCheck.message,
      company: companyCheck.company,
    },
  };
}
