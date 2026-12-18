/**
 * POST /api/contact
 * Receives the quick question card and emails it to Abdul through Resend (free tier).
 * Runs on Vercel's servers, so RESEND_API_KEY never reaches the browser.
 *
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY     required. From resend.com → API Keys.
 *   CONTACT_TO_EMAIL   required. The inbox that receives enquiries (the email you signed up to Resend with,
 *                      unless you have verified your own domain in Resend).
 *   CONTACT_FROM_EMAIL optional. Defaults to Resend's shared sender, onboarding@resend.dev.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Trim, cap the length and, for single-line fields, remove line breaks. */
function clean(value, max, singleLine = true) {
  if (typeof value !== 'string') return '';
  let v = value.trim().slice(0, max);
  if (singleLine) v = v.replace(/[\r\n]+/g, ' ');
  return v;
}

export function validate(body) {
  const data = {
    industry: clean(body?.industry, 80),
    needs: clean(body?.needs, 300),
    timeline: clean(body?.timeline, 60),
    name: clean(body?.name, 100),
    email: clean(body?.email, 200),
    note: clean(body?.note, 2000, false),
  };
  const errors = [];
  if (!data.industry) errors.push('industry');
  if (!data.name) errors.push('name');
  if (!EMAIL_RE.test(data.email)) errors.push('email');
  return { data, errors };
}

export function buildEmail({ industry, needs, timeline, name, email, note }) {
  return {
    subject: `New enquiry: ${industry} content, from ${name}`,
    text: [
      'New quick question from yourrankbuddy.com',
      '',
      `Industry: ${industry}`,
      `Content needed: ${needs || '(not given)'}`,
      `Start: ${timeline || '(not given)'}`,
      `Name: ${name}`,
      `Email: ${email}`,
      '',
      'Note:',
      note || '(none)',
      '',
      'Reply to this email to answer them directly.',
    ].join('\n'),
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.error('contact: RESEND_API_KEY or CONTACT_TO_EMAIL is not set');
    return res.status(500).json({ ok: false, error: 'Email is not configured' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const { data, errors } = validate(body);
  if (errors.length) return res.status(400).json({ ok: false, error: 'Invalid fields', fields: errors });

  const { subject, text } = buildEmail(data);
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'YourRankBuddy <onboarding@resend.dev>',
        to: [to],
        reply_to: data.email,
        subject,
        text,
      }),
    });
    if (!r.ok) {
      console.error('contact: Resend responded', r.status, await r.text());
      return res.status(502).json({ ok: false, error: 'Could not send' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('contact: request to Resend failed', err);
    return res.status(502).json({ ok: false, error: 'Could not send' });
  }
}
