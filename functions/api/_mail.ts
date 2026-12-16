// Shared helper: sends mail through Resend (https://resend.com).
// Set these in Cloudflare Pages → Settings → Variables and Secrets:
//   RESEND_API_KEY (secret), MAIL_TO (e.g. admin@topdealservices.com.my), MAIL_FROM (a verified sender)
export interface Env { RESEND_API_KEY: string; MAIL_TO: string; MAIL_FROM: string }

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

export async function send(env: Env, payload: Record<string, unknown>) {
  if (!env.RESEND_API_KEY || !env.MAIL_TO || !env.MAIL_FROM) return json({ error: 'Mail is not configured' }, 500);
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM, to: [env.MAIL_TO], ...payload }),
  });
  return r.ok ? json({ ok: true }) : json({ error: 'Could not send message' }, 502);
}

export const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
