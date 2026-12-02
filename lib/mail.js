export async function deliverEmail(payload) {
  if (!process.env.RESEND_API_KEY) {
    if (process.env.NODE_ENV === 'production') {
      return { ok: false, reason: 'missing_key' };
    }
    console.info('[email:dev]', {
      to: payload.to,
      from: payload.from,
      subject: payload.subject,
      replyTo: payload.replyTo || null,
      text: payload.text,
    });
    return { ok: true, reason: 'dev' };
  }

  try {
    const { Resend } = await import('resend');
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send(payload);
    if (result?.error) {
      console.error('Resend error:', result.error);
      return { ok: false, reason: 'provider' };
    }
    return { ok: true, reason: 'sent' };
  } catch (error) {
    console.error('Resend exception:', error);
    return { ok: false, reason: 'provider' };
  }
}
