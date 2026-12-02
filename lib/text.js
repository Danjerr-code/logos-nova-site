export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function stripControls(value) {
  return String(value).replace(/[\u0000-\u001F\u007F]/g, '');
}

export function cleanCopy(value) {
  return String(value)
    .replace(/\u2014/g, ', ')
    .replace(/\u2013/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

export function truncate(value, max) {
  const text = cleanCopy(value);
  if (text.length <= max) return text;
  return text.slice(0, max).trim();
}

export function isSafeEmail(value) {
  if (typeof value !== 'string') return false;
  const email = value.trim();
  if (email.length < 5 || email.length > 254) return false;
  if (/[\r\n<>"'`\\]/.test(email)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function cleanName(value) {
  if (typeof value !== 'string') return '';
  const name = stripControls(value).trim();
  if (name.length < 1 || name.length > 100) return '';
  if (/[<>]/.test(name)) return '';
  return name;
}

export function inspectCompany(value) {
  if (value == null || value === '') return { ok: true, company: '' };
  if (typeof value !== 'string') return { ok: false };
  const company = stripControls(value).trim();
  if (!company) return { ok: true, company: '' };
  if (company.length > 120 || /[<>]/.test(company)) return { ok: false };
  return { ok: true, company };
}

export function inspectMessage(value) {
  if (typeof value !== 'string') return { ok: false, reason: 'missing' };
  const message = value.replace(/\u0000/g, '').trim();
  if (message.length < 10) return { ok: false, reason: 'short' };
  if (message.length > 4000) return { ok: false, reason: 'long' };
  return { ok: true, message };
}

export function singleLine(value, max) {
  return truncate(stripControls(value), max);
}
