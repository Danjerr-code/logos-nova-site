import { enforceRateLimit, readJson, rejectCrossOrigin, responseJson } from '../../../lib/http';
import { validateLead } from '../../../lib/lead';
import { deliverEmail } from '../../../lib/mail';
import { buildAssessmentConfirmation, buildLeadEmail } from '../../../lib/mail-template';

export async function POST(request) {
  const blocked = rejectCrossOrigin(request);
  if (blocked) return blocked;

  const limited = enforceRateLimit(request, 'lead', 5, 15 * 60 * 1000);
  if (limited) return limited;

  const payload = await readJson(request, 20_000);
  if (!payload.ok) return responseJson(payload.status, payload.error);

  const parsed = validateLead(payload.body);
  if (!parsed.ok) {
    return responseJson(400, parsed.error, { fields: parsed.fields });
  }

  const owner = await deliverEmail(buildLeadEmail(parsed.value));
  if (!owner.ok) {
    return responseJson(
      owner.reason === 'missing_key' ? 503 : 502,
      'The assessment is ready, but I could not email it. Write to danjerr@logosnova.com.'
    );
  }

  const confirmation = await deliverEmail(buildAssessmentConfirmation(parsed.value.email));
  if (!confirmation.ok) {
    console.error('Assessment confirmation failed:', confirmation.reason);
  }

  return Response.json({
    success: true,
    owner: owner.reason,
    confirmation: confirmation.ok ? confirmation.reason : 'failed',
  });
}
