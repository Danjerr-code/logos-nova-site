import { validateContact } from '../../../lib/contact';
import { enforceRateLimit, readJson, rejectCrossOrigin, responseJson } from '../../../lib/http';
import { deliverEmail } from '../../../lib/mail';
import { buildContactEmail } from '../../../lib/mail-template';

export async function POST(request) {
  const blocked = rejectCrossOrigin(request);
  if (blocked) return blocked;

  const limited = enforceRateLimit(request, 'contact', 5, 15 * 60 * 1000);
  if (limited) return limited;

  const payload = await readJson(request, 20_000);
  if (!payload.ok) return responseJson(payload.status, payload.error);

  const parsed = validateContact(payload.body);
  if (!parsed.ok) {
    return responseJson(400, parsed.error, { fields: parsed.fields });
  }
  if (parsed.spam) {
    return Response.json({ success: true });
  }

  const delivery = await deliverEmail(buildContactEmail(parsed.value));
  if (!delivery.ok) {
    return responseJson(
      delivery.reason === 'missing_key' ? 503 : 502,
      'The message did not send. Email danjerr@logosnova.com directly.'
    );
  }

  return Response.json({ success: true, delivery: delivery.reason });
}
