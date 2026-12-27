import 'server-only';
import type { Photo } from './images';

/** The only address lead alerts may go to. No CC, no BCC, never read from a request. */
export const LEAD_RECIPIENT = 'info@architecturaldesign.construction';

/** Before launch, email stays off even if keys are present, unless EMAIL_TEST is "true". */
export const emailConfigured = () =>
  Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM) &&
  (process.env.DEPLOY_CONTEXT !== 'prelaunch' || process.env.EMAIL_TEST === 'true');

type Alert = {
  /** Repeating an id within a day does not send a second email. */
  id: string;
  subject: string;
  text: string;
  replyTo?: string;
  photos?: Photo[];
};

export async function sendLeadAlert({ id, subject, text, replyTo, photos = [] }: Alert): Promise<void> {
  if (!emailConfigured()) throw new Error('Email is not configured');
  const configured = process.env.LEAD_RECIPIENT;
  if (configured && configured !== LEAD_RECIPIENT) {
    console.error('LEAD_RECIPIENT does not match the approved address and was ignored');
  }

  const response = await fetch(process.env.EMAIL_API_URL || 'https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': id,
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM,
      to: [LEAD_RECIPIENT],
      subject: subject.replace(/\s+/g, ' ').slice(0, 200),
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
      ...(photos.length
        ? { attachments: photos.map((p, i) => ({ filename: `photo-${i + 1}.${p.type.split('/')[1]}`, content: p.data })) }
        : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Email provider returned ${response.status}`);
}
