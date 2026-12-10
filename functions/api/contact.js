const hosts = new Set(['railfortis.eu', 'www.railfortis.eu']);
const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function onRequest({ request, env }) {
  if (request.method !== 'POST') return reply(405, { error: 'method_not_allowed' });
  const origin = request.headers.get('Origin');
  if (!origin || ![...hosts].some(host => origin === `https://${host}`)) return reply(403, { error: 'origin' });
  if (!env.RESEND_API_KEY || !env.TURNSTILE_SECRET_KEY) return reply(503, { error: 'configuration' });
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return reply(415, { error: 'content_type' });
  const key = request.headers.get('Idempotency-Key');
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(key || '')) return reply(400, { error: 'request_id' });
  try {
    // Bound the actual stream, not just the untrusted Content-Length header.
    const reader = request.body?.getReader();
    if (!reader) return reply(400, { error: 'body' });
    const chunks = []; let size = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 32768) { await reader.cancel(); return reply(413, { error: 'too_large' }); }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size); let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    let data;
    try { data = JSON.parse(new TextDecoder().decode(bytes)); } catch { return reply(400, { error: 'json' }); }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return reply(400, { error: 'fields' });
    const limits = { name: 140, email: 254, company: 140, topic: 120, message: 2500, locale: 2, enquiry: 16000, token: 2048 };
    for (const [field, max] of Object.entries(limits)) {
      if (typeof data[field] !== 'string' || data[field].length > max) return reply(400, { error: 'fields' });
    }
    if (!data.name.trim() || !data.message.trim() || !data.enquiry.trim() || !data.token ||
        !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email) ||
        /[\r\n]/.test(data.name + data.email) || !['en', 'tr', 'cs', 'de'].includes(data.locale)) return reply(400, { error: 'fields' });
    const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: data.token, remoteip: request.headers.get('CF-Connecting-IP') }),
      signal: AbortSignal.timeout(6000)
    });
    const check = await verification.json();
    if (!verification.ok || !check.success || !hosts.has(check.hostname) || check.action !== 'contact') return reply(403, { error: 'verification' });
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': `contact/${key}` },
      body: JSON.stringify({
        from: 'RailFortis website <website@forms.railfortis.eu>', to: ['contact@railfortis.eu'],
        reply_to: data.email, subject: 'RailFortis website enquiry',
        text: `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company}\nTopic: ${data.topic}\nLanguage: ${data.locale}\n\n${data.enquiry}`
      }), signal: AbortSignal.timeout(8000)
    });
    const result = await sent.json();
    if (!sent.ok || typeof result.id !== 'string' || !result.id) return reply(502, { error: 'send_failed' });
    // Acceptance is not proof of mailbox delivery. Keep the response and UI honest.
    return reply(202, { status: 'accepted', requestId: key });
  } catch { return reply(503, { error: 'unavailable' }); }
}
