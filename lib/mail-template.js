import { escapeHtml, singleLine } from './text.js';
import { confirmFrom, inbox, notifyFrom } from './site.js';

export const ASSESSMENT_CONFIRMATION_SUBJECT = 'Your Logos Nova AI readiness assessment';

export const ASSESSMENT_CONFIRMATION_TEXT = `Hello,

Thank you for completing the AI readiness assessment on logosnova.com. I received it and will reply by email.

Danjerr Presson
Managing Member, Logos Nova LLC
Austin, Texas

Logos Nova LLC, Austin, Texas
(c) 2026 Logos Nova LLC
`;

export const ASSESSMENT_CONFIRMATION_HTML = `<!DOCTYPE html>
<html lang="en">
<body style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1a1a1a">
  <div style="background:#080e1a;padding:24px">
    <p style="color:#c9a84c;margin:0;font-size:18px">Logos Nova LLC</p>
  </div>
  <div style="padding:32px 24px">
    <p>Hello,</p>
    <p>Thank you for completing the AI readiness assessment on logosnova.com. I received it and will reply by email.</p>
    <p>Danjerr Presson<br>Managing Member, Logos Nova LLC<br>Austin, Texas</p>
  </div>
  <div style="padding:16px 24px;font-size:12px;color:#666666">
    <p style="margin:0">Logos Nova LLC, Austin, Texas</p>
    <p style="margin:4px 0 0">&copy; 2026 Logos Nova LLC</p>
  </div>
</body>
</html>`;

function row(label, value) {
  return `<tr>
    <td style="padding:8px;border:1px solid #ddd;vertical-align:top"><strong>${escapeHtml(label)}</strong></td>
    <td style="padding:8px;border:1px solid #ddd;vertical-align:top">${escapeHtml(value)}</td>
  </tr>`;
}

function listText(items) {
  if (!items.length) return 'None provided';
  return items.map((item) => `- ${item}`).join('\n');
}

export function buildContactEmail({ name, email, company, message }) {
  const subject = singleLine(`Message from ${name}`, 140);
  const text = [
    'New message from the Logos Nova contact form.',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || 'Not provided'}`,
    '',
    message,
  ].join('\n');

  const html = `<h2>New message from the contact form</h2>
<table style="border-collapse:collapse;width:100%">
  ${row('Name', name)}
  ${row('Email', email)}
  ${row('Company', company || 'Not provided')}
</table>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`;

  return {
    from: notifyFrom,
    to: inbox,
    replyTo: email,
    subject,
    text,
    html,
  };
}

export function buildLeadEmail({ name, email, company, companySize, score, readiness, gaps, strengths }) {
  const subjectCompany = singleLine(company || 'No company', 80);
  const subject = singleLine(`Assessment lead: ${subjectCompany} | ${score}/40 | ${readiness}`, 180);
  const gapLines = gaps.length ? gaps : ['None provided'];
  const strengthLines = strengths.length ? strengths : ['None provided'];

  const text = [
    'New AI readiness assessment lead.',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || 'Not provided'}`,
    `Company size: ${companySize}`,
    `Score: ${score}/40`,
    `Readiness: ${readiness}`,
    '',
    'Strengths:',
    listText(strengthLines),
    '',
    'Critical gaps:',
    listText(gapLines),
  ].join('\n');

  const html = `<h2>New AI readiness assessment lead</h2>
<table style="border-collapse:collapse;width:100%">
  ${row('Name', name)}
  ${row('Email', email)}
  ${row('Company', company || 'Not provided')}
  ${row('Company size', companySize)}
  ${row('Score', `${score}/40`)}
  ${row('Readiness', readiness)}
  ${row('Strengths', strengthLines.join(', '))}
  ${row('Critical gaps', gapLines.join(', '))}
</table>
<p>Reply to the address above. The visitor confirmation, if sent, is a fixed note and does not include these fields.</p>`;

  return {
    from: notifyFrom,
    to: inbox,
    replyTo: email,
    subject,
    text,
    html,
  };
}

export function buildAssessmentConfirmation(to) {
  return {
    from: confirmFrom,
    to,
    subject: ASSESSMENT_CONFIRMATION_SUBJECT,
    text: ASSESSMENT_CONFIRMATION_TEXT,
    html: ASSESSMENT_CONFIRMATION_HTML,
  };
}
