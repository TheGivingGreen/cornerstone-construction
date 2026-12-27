import { emailConfigured } from '@/lib/email';
import { jsonError, readBody, RequestError } from '@/lib/http';
import { deliverLead, quoteLeadId, quoteSchema } from '@/lib/leads';
import { allow, clientId } from '@/lib/rate-limit';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

export const GET = () => Response.json({ available: emailConfigured() }, { headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await readBody(request, 32 * 1024);
  } catch (error) {
    if (error instanceof RequestError) return jsonError(error.status, error.message);
    throw error;
  }

  // Hidden field that people never see. Bots that fill it in get a normal looking answer.
  if (body && typeof body === 'object' && 'website' in body && body.website) return Response.json({ ok: true });

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(400, 'Please check the highlighted fields.', { fields: z.flattenError(parsed.error).fieldErrors });
  }
  if (!emailConfigured()) return jsonError(503, 'Online requests are not available right now.');
  if (!(await allow('quote', clientId(request), 6, 60 * 60 * 1000))) {
    return jsonError(429, 'We have received several requests from you already.');
  }

  const q = parsed.data;
  const emergency = q.isEmergency || q.timeline === 'Emergency, immediate';
  const result = await deliverLead({
    id: quoteLeadId(q.requestId),
    source: 'Quote form',
    emergency,
    subject: `New quote request: ${q.projectType}, ${q.firstName} ${q.lastName}`,
    replyTo: q.email,
    fields: [
      ['Name', `${q.firstName} ${q.lastName}`],
      ['Phone', q.phone],
      ['Email', q.email],
      ['Address', q.address],
      ['City', q.city],
      ['Project type', q.projectType],
      ['Property type', q.propertyType],
      ['Timeline', q.timeline],
      ['Preferred contact', q.preferredContact],
      ['Emergency', emergency ? 'Yes' : 'No'],
      ['Text message consent', q.smsConsent ? 'Yes' : 'No'],
      ['Description', q.projectDescription],
    ],
  });
  if (!result.alerted) return jsonError(502, 'We could not send your request to our team.');
  return Response.json({ ok: true });
}
