import {
  analysisSchema,
  assessmentModel,
  buildFallback,
  buildPrompt,
  extractJson,
  normalizeAnalysis,
  textFromMessage,
  validateSubmission,
} from '../../../lib/assessment';
import { enforceRateLimit, readJson, rejectCrossOrigin, responseJson } from '../../../lib/http';

export async function POST(request) {
  const blocked = rejectCrossOrigin(request);
  if (blocked) return blocked;

  const limited = enforceRateLimit(request, 'assessment', 8, 60 * 60 * 1000);
  if (limited) return limited;

  const payload = await readJson(request, 30_000);
  if (!payload.ok) return responseJson(payload.status, payload.error);

  const parsed = validateSubmission(payload.body);
  if (!parsed.ok) {
    return responseJson(400, parsed.error, { fields: parsed.fields });
  }

  const fallback = buildFallback(parsed.value);
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ success: true, analysis: fallback, source: 'fallback' });
  }

  try {
    const analysis = await requestAnalysis(parsed.value);
    if (!analysis) {
      return Response.json({ success: true, analysis: fallback, source: 'fallback' });
    }
    return Response.json({ success: true, analysis, source: 'model' });
  } catch (error) {
    console.error('Assessment model error:', error?.message || error);
    return Response.json({ success: true, analysis: fallback, source: 'fallback' });
  }
}

async function requestAnalysis(submission) {
  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const model = assessmentModel();
  const prompt = buildPrompt(submission);
  const base = {
    model,
    max_tokens: 8000,
    messages: [{ role: 'user', content: prompt }],
  };

  let message;
  try {
    message = await client.messages.create({
      ...base,
      output_config: {
        format: {
          type: 'json_schema',
          schema: analysisSchema,
        },
      },
    });
  } catch (error) {
    console.error('Structured output request failed, retrying plain JSON:', error?.message || error);
    message = await client.messages.create(base);
  }

  const raw = extractJson(textFromMessage(message));
  return normalizeAnalysis(raw, submission);
}
