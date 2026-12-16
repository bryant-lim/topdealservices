import { esc, json, send, type Env } from './_mail';

const MAX = 5 * 1024 * 1024;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const f = await request.formData();
  if (f.get('website')) return json({ ok: true }); // honeypot
  const g = (k: string) => String(f.get(k) ?? '').trim().slice(0, 500);
  const email = g('email');
  const file = f.get('resume');
  if (!g('first_name') || !/^\S+@\S+\.\S+$/.test(email) || !(file instanceof File) || !file.size) return json({ error: 'Please complete all required fields' }, 400);
  if (file.size > MAX) return json({ error: 'Resume must be 5 MB or smaller' }, 400);
  if (!/\.(pdf|docx?)$/i.test(file.name)) return json({ error: 'Resume must be PDF or Word' }, 400);
  const bytes = new Uint8Array(await file.arrayBuffer());
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return send(env, {
    reply_to: email,
    subject: `[Careers] CV from ${g('first_name')} ${g('last_name')}`,
    html: `<p><b>${esc(g('first_name'))} ${esc(g('last_name'))}</b><br>${esc(email)}<br>${esc(g('phone'))}</p>`,
    attachments: [{ filename: file.name.replace(/[^\w.\- ]/g, '_'), content: btoa(bin) }],
  });
};
