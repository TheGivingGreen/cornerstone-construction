import 'server-only';
import Anthropic from '@anthropic-ai/sdk';

/**
 * Needs Cornerstone's own key. Without one, Netlify's AI Gateway fills in its key and address,
 * which bills the Netlify team and does not support the request options used here.
 */
export const aiConfigured = () =>
  Boolean(process.env.ANTHROPIC_API_KEY) && !(process.env.NETLIFY_AI_GATEWAY_KEY && process.env.ANTHROPIC_BASE_URL);

let client: Anthropic | undefined;
export const anthropic = () => (client ??= new Anthropic({ timeout: 50_000, maxRetries: 1 }));

export const aiModel = () => process.env.AI_MODEL || 'claude-opus-5-6';

/** If the model declines a request, the API retries it on a suitable fallback model. */
export const fallback = {
  betas: ['server-side-fallback-2026-07-01'],
  fallbacks: 'default',
} satisfies Partial<Anthropic.Beta.Messages.MessageCreateParams>;

/** One line of the streams sent to the browser. */
export type StreamEvent =
  | { type: 'text'; text: string }
  | { type: 'lead' }
  | { type: 'error'; message: string }
  | { type: 'done' };

/** Streams newline separated JSON, and always ends with "done" or "error". */
export function eventStream(run: (send: (event: StreamEvent) => void) => Promise<void>): Response {
  const encoder = new TextEncoder();
  let open = true;
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: StreamEvent) => {
        if (open) controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      };
      try {
        await run(send);
        send({ type: 'done' });
      } catch (error) {
        if (error instanceof Anthropic.APIUserAbortError) return;
        console.error('AI request failed', error instanceof Anthropic.APIError ? `${error.status} ${error.name}` : error);
        send({ type: 'error', message: 'Something went wrong on our side.' });
      } finally {
        if (open) {
          open = false;
          controller.close();
        }
      }
    },
    cancel() {
      open = false;
    },
  });
  return new Response(body, {
    headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store, no-transform' },
  });
}
