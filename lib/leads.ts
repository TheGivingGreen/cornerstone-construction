import 'server-only';
import { z } from 'zod';
import { sendLeadAlert } from './email';
import type { Photo } from './images';
import { contactMethods, projectTypes, propertyTypes, timelines } from './quote-options';
import { readJson, writeJson } from './store';

const line = (max: number) => z.string().trim().min(1, 'Required').max(max, 'Too long');
const phone = z
  .string()
  .trim()
  .max(30, 'Too long')
  .refine((v) => /^[\d\s()+.\-x]+$/i.test(v) && v.replace(/\D/g, '').length >= 10, 'Enter a phone number with area code');


export const quoteSchema = z.object({
  requestId: z.uuid(),
  firstName: line(60),
  lastName: line(60),
  email: z.email('Enter a valid email address').max(200),
  phone,
  projectType: z.enum(projectTypes, 'Choose a project type'),
  propertyType: z.enum(propertyTypes, 'Choose a property type'),
  timeline: z.enum(timelines, 'Choose a timeline'),
  preferredContact: z.enum(contactMethods, 'Choose a contact method'),
  projectDescription: line(4000),
  address: z.string().trim().max(200, 'Too long').default(''),
  city: z.string().trim().max(100, 'Too long').default(''),
  isEmergency: z.boolean().default(false),
  smsConsent: z.boolean().default(false),
});

/** What Sarah may submit. Rules differ for emergencies, which must not wait. */
export const sarahLeadSchema = z
  .object({
    full_name: line(120),
    phone,
    property_address: z.string().trim().max(200).default(''),
    description: line(4000),
    urgency: z.enum(['emergency', 'standard']),
    email: z.union([z.email().max(200), z.literal('')]).default(''),
    visitor_confirmed: z.boolean(),
  })
  .superRefine((lead, ctx) => {
    if (lead.urgency === 'emergency') return;
    if (!lead.property_address) ctx.addIssue({ code: 'custom', path: ['property_address'], message: 'Ask for the property address first' });
    if (!lead.visitor_confirmed) ctx.addIssue({ code: 'custom', path: ['visitor_confirmed'], message: 'Read the details back and wait for the visitor to confirm them' });
  });

type LeadRecord = {
  id: string;
  source: 'Quote form' | 'Sarah';
  emergency: boolean;
  receivedAt: string;
  alertSentAt?: string;
  fields: [label: string, value: string][];
};

export type Delivery = { saved: boolean; alerted: boolean };

type Lead = Omit<LeadRecord, 'receivedAt' | 'alertSentAt'> & { subject: string; replyTo?: string; photos?: Photo[] };

/** Saves the lead first, then sends one alert. Safe to call again with the same id. */
export async function deliverLead({ subject, replyTo, photos = [], ...lead }: Lead): Promise<Delivery> {
  const key = `leads/${lead.id}`;
  let existing: LeadRecord | null = null;
  try {
    existing = await readJson<LeadRecord>(key);
  } catch (error) {
    console.error('Could not read lead storage', error);
  }

  const record: LeadRecord = { ...existing, ...lead, receivedAt: existing?.receivedAt ?? new Date().toISOString() };
  let saved = false;
  try {
    await writeJson(key, record);
    if (photos.length) await writeJson(`lead-photos/${lead.id}`, photos);
    saved = true;
  } catch (error) {
    console.error('Could not save lead', error);
  }
  if (record.alertSentAt) return { saved, alerted: true };

  try {
    await sendLeadAlert({
      id: lead.id,
      subject: `${lead.emergency ? 'EMERGENCY: ' : ''}${subject}`,
      text: [
        ...(lead.emergency ? ['EMERGENCY. Please call this customer right away.', ''] : []),
        ...lead.fields.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
        '',
        `Source: ${lead.source} on cornerstone.construction`,
        `Received: ${new Date(record.receivedAt).toLocaleString('en-US', { timeZone: 'America/Chicago' })} Central`,
      ].join('\n'),
      replyTo,
      photos,
    });
  } catch (error) {
    console.error('Lead alert failed', lead.id, error instanceof Error ? error.message : error);
    return { saved, alerted: false };
  }

  try {
    await writeJson(key, { ...record, alertSentAt: new Date().toISOString() });
  } catch (error) {
    console.error('Could not mark lead as alerted', error);
  }
  return { saved, alerted: true };
}

export const quoteLeadId = (requestId: string) => `quote-${requestId}`;
export const sarahLeadId = (conversationId: string) => `sarah-${conversationId}`;
export const wasDelivered = async (id: string) => Boolean((await readJson<LeadRecord>(`leads/${id}`))?.alertSentAt);
