import { aiConfigured, eventStream } from '@/lib/ai';
import { flags } from '@/lib/flags';
import { jsonError, readBody, RequestError } from '@/lib/http';
import { allowAi } from '@/lib/rate-limit';
import { chat, chatSchema } from '@/lib/sarah';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const available = () => flags.sarah && aiConfigured();

export const GET = () => Response.json({ available: available() }, { headers: { 'Cache-Control': 'no-store' } });

export async function POST(request: Request) {
  if (!available()) return jsonError(503, 'Chat is not available right now.');
  try {
    const parsed = chatSchema.safeParse(await readBody(request, 4.5 * 1024 * 1024));
    if (!parsed.success) return jsonError(400, parsed.error.issues[0]?.message ?? 'That message could not be sent.');
    if (!(await allowAi(request, 'chat', 60))) return jsonError(429, 'You have reached the chat limit for now.');
    return eventStream((send) => chat(parsed.data, send, request.signal));
  } catch (error) {
    if (error instanceof RequestError) return jsonError(error.status, error.message);
    throw error;
  }
}
