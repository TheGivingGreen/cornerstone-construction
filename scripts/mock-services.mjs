// Stand in for the AI and email providers, for local testing without keys.
// See "Testing without real keys" in README.md. Every request is kept in
// memory and listed at http://localhost:4010/log.
import { createServer } from 'node:http';

const log = [];
let failEmail = false;

const text = (block) => (typeof block === 'string' ? block : (block.text ?? ''));
const allText = (message) => (typeof message.content === 'string' ? message.content : message.content.map(text).join(' '));

function reply(request) {
  const last = request.messages.at(-1);
  if (!request.tools) return { say: '### What I can see\nLifted shingles near the ridge.\n\n### Severity or project scope\nModerate.\n\n### Next steps\nCall 314-916-6337 to set up an inspection.' };
  const result = Array.isArray(last.content) && last.content.find((b) => b.type === 'tool_result');
  if (result) return { say: result.is_error ? 'Your details did not go through. Please call 314-916-6337.' : 'A member of the Cornerstone team will contact you within 24 hours to set up your walk through.' };
  const words = allText(last);
  const lead = { full_name: 'Test Visitor', phone: '314-555-0100', property_address: '1 Test St', description: words, urgency: 'standard', visitor_confirmed: true };
  if (/FLOOD/.test(words)) return { say: 'Please call 314-916-6337 right away.', lead: { ...lead, property_address: '', urgency: 'emergency', visitor_confirmed: false } };
  if (/CONFIRMED/.test(words)) return { say: 'Sending that now.', lead };
  if (Array.isArray(last.content) && last.content.some((b) => b.type === 'image')) return { say: 'Thank you for sharing that photo! Let me take a close look. **Moderate** wear is visible.' };
  if (/UNSAFE/.test(words)) return { say: '<img src=x onerror="window.pwned=1"> [bad](javascript:alert(1)) ![x](https://example.com/x.png)' };
  return { say: 'Thanks. What is the property address?' };
}

function streamReply(response, { say, lead }) {
  const send = (event) => response.write(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`);
  response.writeHead(200, { 'content-type': 'text/event-stream' });
  send({ type: 'message_start', message: { id: 'msg_mock', type: 'message', role: 'assistant', model: 'mock', content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 1, output_tokens: 1 } } });
  send({ type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } });
  for (const part of say.match(/[\s\S]{1,12}/g)) send({ type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: part } });
  send({ type: 'content_block_stop', index: 0 });
  if (lead) {
    send({ type: 'content_block_start', index: 1, content_block: { type: 'tool_use', id: 'toolu_mock', name: 'submit_lead', input: {} } });
    send({ type: 'content_block_delta', index: 1, delta: { type: 'input_json_delta', partial_json: JSON.stringify(lead) } });
    send({ type: 'content_block_stop', index: 1 });
  }
  send({ type: 'message_delta', delta: { stop_reason: lead ? 'tool_use' : 'end_turn', stop_sequence: null }, usage: { output_tokens: 10 } });
  send({ type: 'message_stop' });
  response.end();
}

createServer(async (request, response) => {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  const body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : undefined;
  const json = (status, value) => response.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(value));
  const url = request.url.split('?')[0];

  if (url === '/log') return json(200, log);
  if (url === '/fail-email') {
    failEmail = body.fail;
    return json(200, { failEmail });
  }
  log.push({ url, headers: { 'idempotency-key': request.headers['idempotency-key'], 'anthropic-beta': request.headers['anthropic-beta'] }, body });
  if (url === '/emails') return failEmail ? json(500, { message: 'mock failure' }) : json(200, { id: 'mock' });
  if (url === '/v1/messages') return streamReply(response, reply(body));
  return json(404, { error: 'not found' });
}).listen(4010, () => console.log('Mock AI and email on http://localhost:4010'));
