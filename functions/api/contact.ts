import { esc, json, send, type Env } from './_mail';

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const f = await request.formData();
  if (f.get('website')) return json({ ok: true }); // honeypot
  const g = (k: string) => String(f.get(k) ?? '').trim().slice(0, 5000);
  const email = g('email');
  if (!g('first_name') || !g('message') || !/^\S+@\S+\.\S+$/.test(email)) return json({ error: 'Please complete all required fields' }, 400);
  return send(env, {
    reply_to: email,
    subject: `[Website] ${g('subject') || 'New enquiry'}`.slice(0, 200),
    html: `<p><b>${esc(g('first_name'))} ${esc(g('last_name'))}</b><br>${esc(email)}<br>${esc(g('phone'))}</p><p>${esc(g('message')).replace(/\n/g, '<br>')}</p>`,
  });
};
