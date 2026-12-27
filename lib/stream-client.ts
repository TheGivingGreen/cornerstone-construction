import type { StreamEvent } from './ai';

export class SendError extends Error {}

/** Posts JSON and calls back for each streamed line. Throws unless the reply finishes cleanly. */
export async function postStream(url: string, body: unknown, onEvent: (event: StreamEvent) => void, signal?: AbortSignal) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });
  if (!response.ok || !response.body) {
    const { error } = (await response.json().catch(() => ({}))) as { error?: string };
    throw new SendError(error ?? 'Something went wrong on our side.');
  }
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { done, value } = await reader.read();
    buffer += value ?? '';
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      const event = JSON.parse(line) as StreamEvent;
      if (event.type === 'done') return;
      if (event.type === 'error') throw new SendError(event.message);
      onEvent(event);
    }
    if (done) throw new SendError('The reply was cut off.');
  }
}
