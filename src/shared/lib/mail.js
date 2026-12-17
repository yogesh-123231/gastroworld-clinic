import nodemailer from 'nodemailer';
const esc = (s) => String(s ?? '').replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
const okEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e || '');
export async function handle(req, { required, subject }) {
  let d; try { d = await req.json(); } catch { return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 }); }
  if (d.website) return Response.json({ ok: true }); // honeypot: silently drop bots
  for (const k of required) if (!String(d[k] || '').trim()) return Response.json({ ok: false, error: 'Please fill all required fields.' }, { status: 400 });
  if (d.email && !okEmail(d.email)) return Response.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO, MAIL_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) return Response.json({ ok: false, error: 'Email service is not configured. Please call us instead.' }, { status: 503 });
  try {
    const t = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT || 587), secure: Number(SMTP_PORT) === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
    const rows = Object.entries(d).filter(([k]) => k !== 'website').map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join('');
    await t.sendMail({ from: MAIL_FROM || SMTP_USER, to: MAIL_TO, replyTo: okEmail(d.email) ? d.email : undefined, subject, html: rows });
    return Response.json({ ok: true });
  } catch { return Response.json({ ok: false, error: 'Message could not be sent. Please try again later.' }, { status: 502 }); }
}
