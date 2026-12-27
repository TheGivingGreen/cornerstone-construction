import { aiConfigured, eventStream } from '@/lib/ai';
import { analyzeDamage, analyzeSchema } from '@/lib/damage-analyzer';
import { flags } from '@/lib/flags';
import { jsonError, readBody, RequestError } from '@/lib/http';
import { allowAi } from '@/lib/rate-limit';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const available = () => flags.damageAnalyzer && aiConfigured();

export const GET = () => Response.json({ available: available() }, { headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request) {
  if (!available()) return jsonError(503, 'Photo assessment is not available right now.');
  try {
    const parsed = analyzeSchema.safeParse(await readBody(request, 2.5 * 1024 * 1024));
    if (!parsed.success) return jsonError(400, parsed.error.issues[0]?.message ?? 'That photo could not be read.');
    if (!(await allowAi(request, 'analyze', 10))) return jsonError(429, 'You have reached the photo limit for now.');
    return eventStream((send) => analyzeDamage(parsed.data.image, send, request.signal));
  } catch (error) {
    if (error instanceof RequestError) return jsonError(error.status, error.message);
    throw error;
  }
}
