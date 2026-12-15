import type { IncomingMessage, ServerResponse } from 'node:http';
import { Resend } from 'resend';
import { PROFILE } from '../src/data/content.js';

type Request = IncomingMessage & { body?: unknown };

async function readJson(req: Request) {
  // Vercel can supply a parsed body. Vite supplies a Node stream.
  const body = req.body;
  if (body !== undefined) {
    return typeof body === 'string' || Buffer.isBuffer(body) ? JSON.parse(body.toString()) : body;
  }
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 65536) throw new RangeError();
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export async function sendContact(req: Request, res: ServerResponse, env: NodeJS.ProcessEnv) {
  function respond(status: number, body: object) {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return respond(405, { error: 'Use POST.' });
  }
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return respond(415, { error: 'Expected application/json.' });
  }
  let input;
  try {
    input = await readJson(req);
  } catch (error) {
    if (error instanceof RangeError) return respond(413, { error: 'Request too large.' });
    return respond(400, { error: 'Invalid JSON.' });
  }
  const { name, email, message } = input ?? {};
  if (typeof name !== 'string' || !name.trim() || /[\r\n]/.test(name) || name.length > 120) {
    return respond(400, { error: 'Enter a name up to 120 characters.' });
  }
  if (typeof email !== 'string' || email.length > 254 ||
      !/^[^\s@<>,;]+@[^\s@<>,;.]+(?:\.[^\s@<>,;.]+)+$/.test(email)) {
    return respond(400, { error: 'Enter a valid email address.' });
  }
  if (typeof message !== 'string' || !message.trim()) {
    return respond(400, { error: 'Enter a message.' });
  }

  const key = env.RESEND_API_KEY?.trim();
  const from = env.RESEND_FROM_EMAIL?.trim();
  if (!key || !from) return respond(503, { error: 'Email is not configured.' });

  try {
    const { data, error } = await new Resend(key).emails.send({
      from,
      to: PROFILE.email,
      replyTo: email,
      subject: `New portfolio message from ${name.trim()}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    if (!error && data?.id) return respond(200, { success: true, id: data.id });
  } catch {
    return respond(502, { error: 'Unable to reach the email provider.' });
  }
  return respond(502, { error: 'Email provider rejected the message.' });
}

export default function handler(req: Request, res: ServerResponse) {
  return sendContact(req, res, process.env);
}
