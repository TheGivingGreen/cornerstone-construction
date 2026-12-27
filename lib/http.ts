import 'server-only';

export class RequestError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export const jsonError = (status: number, error: string, extra?: object) =>
  Response.json({ error, ...extra }, { status, headers: { 'Cache-Control': 'no-store' } });

/** Rejects cross site posts and bodies over the limit, then parses JSON. */
export async function readBody(request: Request, maxBytes: number): Promise<unknown> {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (origin && host && URL.parse(origin)?.host !== host) throw new RequestError(403, 'Request not allowed.');
  if (Number(request.headers.get('content-length')) > maxBytes) throw new RequestError(413, 'That is too large to send.');

  const chunks: Uint8Array[] = [];
  let size = 0;
  if (request.body) {
    const reader = request.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        throw new RequestError(413, 'That is too large to send.');
      }
      chunks.push(value);
    }
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new RequestError(400, 'The request could not be read.');
  }
}
