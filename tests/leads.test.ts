import { randomUUID } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '@/app/api/quote/route';
import { LEAD_RECIPIENT } from '@/lib/email';
import { runSubmitLead } from '@/lib/sarah';

const originalCwd = process.cwd();
let dir: string;
let fetchMock: ReturnType<typeof vi.fn>;

const emails = () => fetchMock.mock.calls.map(([, init]) => JSON.parse((init as RequestInit).body as string));

beforeEach(() => {
  dir = mkdtempSync(path.join(tmpdir(), 'cornerstone-'));
  process.chdir(dir);
  vi.stubEnv('RESEND_API_KEY', 'test');
  vi.stubEnv('EMAIL_FROM', 'Website <test@example.com>');
  fetchMock = vi.fn(async () => Response.json({ id: '1' }));
  vi.stubGlobal('fetch', fetchMock);
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  process.chdir(originalCwd);
  rmSync(dir, { recursive: true });
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const quote = (changes: object = {}) => ({
  requestId: randomUUID(),
  firstName: 'Pat',
  lastName: 'Example',
  email: 'pat@example.com',
  phone: '(314) 555-0100',
  projectType: 'Residential Roofing',
  propertyType: 'Residential',
  timeline: 'Within 1 Month',
  preferredContact: 'Either',
  projectDescription: 'Shingles are missing.',
  ...changes,
});

const post = (body: unknown, headers: Record<string, string> = {}) =>
  POST(new Request('http://localhost/api/quote', { method: 'POST', body: JSON.stringify(body), headers: { host: 'localhost', ...headers } }));

describe('quote form', () => {
  it('saves the lead and alerts only the approved recipient', async () => {
    const body = quote({ to: 'attacker@example.com', recipient: 'attacker@example.com', cc: 'attacker@example.com' });
    expect((await post(body)).status).toBe(200);
    const [email] = emails();
    expect(email.to).toEqual([LEAD_RECIPIENT]);
    expect(LEAD_RECIPIENT).toBe('info@architecturaldesign.construction');
    expect(email).not.toHaveProperty('cc');
    expect(email).not.toHaveProperty('bcc');
    expect(email.reply_to).toBe('pat@example.com');
    expect(JSON.stringify(email)).not.toContain('attacker');
    const saved = JSON.parse(readFileSync(`.data/leads/quote-${body.requestId}.json`, 'utf8'));
    expect(saved.alertSentAt).toBeTruthy();
  });

  it('ignores a different recipient in the environment', async () => {
    vi.stubEnv('LEAD_RECIPIENT', 'someone@example.com');
    await post(quote());
    expect(emails()[0].to).toEqual([LEAD_RECIPIENT]);
  });

  it.each([{ isEmergency: true }, { timeline: 'Emergency, immediate' }])('marks emergencies in the subject: %o', async (change) => {
    await post(quote(change));
    expect(emails()[0].subject).toMatch(/^EMERGENCY: /);
  });

  it('keeps line breaks out of the subject', async () => {
    await post(quote({ firstName: 'Pat\r\nBcc: x@example.com' }));
    expect(emails()[0].subject).not.toMatch(/[\r\n]/);
  });

  it('names the fields that need fixing', async () => {
    const response = await post(quote({ email: 'nope', phone: '12', projectType: 'Castle', projectDescription: 'x'.repeat(5000) }));
    expect(response.status).toBe(400);
    expect(Object.keys((await response.json()).fields).sort()).toEqual(['email', 'phone', 'projectDescription', 'projectType']);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('quietly drops bots that fill in the hidden field', async () => {
    expect((await post(quote({ website: 'spam.example' }))).status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('reports a failed alert, keeps the lead, and sends once on retry', async () => {
    const body = quote();
    fetchMock.mockResolvedValueOnce(new Response('', { status: 500 }));
    expect((await post(body)).status).toBe(502);
    expect(JSON.parse(readFileSync(`.data/leads/quote-${body.requestId}.json`, 'utf8')).alertSentAt).toBeUndefined();
    expect((await post(body)).status).toBe(200);
    expect((await post(body)).status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('limits repeat requests, per visitor', async () => {
    const from = (ip: string) => ({ 'x-nf-client-connection-ip': ip });
    for (let i = 0; i < 6; i++) expect((await post(quote(), from('1.1.1.1'))).status).toBe(200);
    expect((await post(quote(), from('1.1.1.1'))).status).toBe(429);
    expect((await post(quote(), from('2.2.2.2'))).status).toBe(200);
  });

  it('refuses other sites, oversized bodies and bad JSON', async () => {
    expect((await post(quote(), { origin: 'https://evil.example' })).status).toBe(403);
    expect((await post(quote({ extra: 'x'.repeat(40_000) }))).status).toBe(413);
    const bad = new Request('http://localhost/api/quote', { method: 'POST', body: '{', headers: { host: 'localhost' } });
    expect((await POST(bad)).status).toBe(400);
  });

  it('is unavailable without email settings', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    expect((await post(quote())).status).toBe(503);
  });

  it('sends nothing before launch unless testing is switched on', async () => {
    vi.stubEnv('DEPLOY_CONTEXT', 'prelaunch');
    expect((await post(quote())).status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
    vi.stubEnv('EMAIL_TEST', 'true');
    expect((await post(quote())).status).toBe(200);
  });
});

describe("Sarah's leads", () => {
  const lead = { full_name: 'Pat Example', phone: '314-555-0100', property_address: '1 Main St', description: 'New deck', urgency: 'standard', visitor_confirmed: true };
  const photo = { type: 'image/jpeg' as const, data: '/9j/AAAA' };

  it('sends one alert per conversation, to the same recipient, with photos', async () => {
    const id = randomUUID();
    expect((await runSubmitLead(lead, id, [photo])).ok).toBe(true);
    expect((await runSubmitLead({ ...lead, description: 'New deck and stairs' }, id, [photo])).ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [email] = emails();
    expect(email.to).toEqual([LEAD_RECIPIENT]);
    expect(email.attachments).toHaveLength(1);
    expect(readFileSync(`.data/leads/sarah-${id}.json`, 'utf8')).toContain('New deck and stairs');
  });

  it.each([
    ['no address', { property_address: '' }],
    ['not confirmed', { visitor_confirmed: false }],
    ['no phone', { phone: '' }],
    ['no name', { full_name: '' }],
  ])('holds a standard lead with %s', async (_, change) => {
    expect((await runSubmitLead({ ...lead, ...change }, randomUUID(), [])).ok).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('sends an emergency without waiting for an address or confirmation', async () => {
    const result = await runSubmitLead({ ...lead, urgency: 'emergency', property_address: '', visitor_confirmed: false }, randomUUID(), []);
    expect(result.ok).toBe(true);
    expect(emails()[0].subject).toMatch(/^EMERGENCY: /);
  });

  it('tells Sarah to send the visitor to the phone when the alert fails', async () => {
    fetchMock.mockResolvedValue(new Response('', { status: 500 }));
    expect((await runSubmitLead(lead, randomUUID(), [])).text).toContain('314-916-6337');
  });
});
