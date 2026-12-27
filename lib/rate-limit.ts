import 'server-only';
import { createHash } from 'node:crypto';
import { readJson, writeJson } from './store';

type Window = { start: number; count: number };

/** Netlify sets x-nf-client-connection-ip itself, so visitors cannot forge it. */
export function clientId(request: Request): string {
  const ip =
    request.headers.get('x-nf-client-connection-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'local';
  return createHash('sha256').update(ip).digest('hex').slice(0, 24);
}

/**
 * Fixed window limit shared by all server instances. Two requests landing at the
 * same instant can both be counted once, which is fine for abuse control.
 */
export async function allow(bucket: string, id: string, limit: number, windowMs: number): Promise<boolean> {
  const key = `limits/${bucket}/${id}`;
  const now = Date.now();
  try {
    const current = await readJson<Window>(key);
    const fresh = !current || now - current.start >= windowMs;
    const next: Window = fresh ? { start: now, count: 1 } : { start: current.start, count: current.count + 1 };
    if (next.count > limit) return false;
    await writeJson(key, next);
    return true;
  } catch (error) {
    // A storage problem should not stop a customer from reaching the business.
    console.error('Rate limit storage failed', error);
    return true;
  }
}

const HOUR = 60 * 60 * 1000;

export async function allowAi(request: Request, bucket: string, perHour: number): Promise<boolean> {
  if (!(await allow(bucket, clientId(request), perHour, HOUR))) return false;
  const daily = Number(process.env.AI_DAILY_LIMIT) || 500;
  return allow('ai-total', 'all', daily, 24 * HOUR);
}
