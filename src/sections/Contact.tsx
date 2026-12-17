import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, Send } from 'lucide-react';
import { site } from '../data/site';

const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
const types = ['SaaS / B2B', 'Ecommerce', 'Local business', 'Law firm', 'Agency / other'];

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.company_url_confirm) return; // honeypot

    // No form service configured: open the visitor's email app with everything filled in.
    if (!endpoint) {
      const subject = `SEO project enquiry: ${data.type || 'New project'}`;
      const body = [`Name: ${data.name}`, `Email: ${data.email}`, `Website: ${data.website || 'Not provided'}`, `Business type: ${data.type}`, '', data.message].join('\n');
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('sent');
      return;
    }

    try {
      setStatus('sending');
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__panel">
          <div className="contact__bg texture-grid texture-grid--dark" aria-hidden="true" />
          <div className="contact__copy">
            <span className="eyebrow reveal">Let’s talk</span>
            <h2 id="contact-title" className="contact__title reveal">
              Let’s make your next <span className="contact__win">SEO win</span> happen.
            </h2>
            <p className="reveal">
              Tell me about your business, the searches you want to show up for and what’s getting in the way. I’ll reply within 24
              hours with honest next steps, even if that means I’m not the right fit.
            </p>
            <ul className="contact__links reveal">
              <li>
                <a href={`mailto:${site.email}`}>
                  <Mail aria-hidden="true" />
                  <span>
                    <small>Email</small>
                    {site.email}
                  </span>
                </a>
              </li>
              <li>
                <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
                  <span className="contact__glyph" aria-hidden="true">in</span>
                  <span>
                    <small>LinkedIn</small>Abdul Wahab
                  </span>
                  <ArrowUpRight aria-hidden="true" className="contact__arrow" />
                </a>
              </li>
              <li>
                <a href={site.links.upwork} target="_blank" rel="noopener noreferrer">
                  <span className="contact__glyph" aria-hidden="true">up</span>
                  <span>
                    <small>Upwork</small>Top Rated Plus profile
                  </span>
                  <ArrowUpRight aria-hidden="true" className="contact__arrow" />
                </a>
              </li>
            </ul>
          </div>

          <form className="form reveal" onSubmit={onSubmit} noValidate={false} aria-describedby="form-note">
            <div className="form__row">
              <label>
                <span>Your name</span>
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
            </div>
            <label>
              <span>Website <em>(optional)</em></span>
              <input name="website" type="url" inputMode="url" placeholder="https://" autoComplete="url" />
            </label>
            <fieldset className="form__types">
              <legend>I run a…</legend>
              <div>
                {types.map((t, i) => (
                  <label key={t} className="form__pill">
                    <input type="radio" name="type" value={t} defaultChecked={i === 0} />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label>
              <span>What do you need help with?</span>
              <textarea name="message" rows={4} required placeholder="e.g. We publish every week but our blog isn’t ranking…" />
            </label>
            <label className="form__hp" aria-hidden="true">
              Leave this empty
              <input name="company_url_confirm" tabIndex={-1} autoComplete="off" />
            </label>
            <button className="btn btn--primary form__submit" type="submit" disabled={status === 'sending'}>
              <span>{status === 'sending' ? 'Sending…' : 'Send message'}</span>
              <Send aria-hidden="true" />
            </button>
            <p id="form-note" className="form__note" role="status" aria-live="polite">
              {status === 'sent' && (endpoint ? 'Thanks! Your message is on its way. I’ll reply within 24 hours.' : 'Your email app should open with your message ready to send.')}
              {status === 'error' && (
                <>
                  Something went wrong. Please email me directly at <a href={`mailto:${site.email}`}>{site.email}</a>.
                </>
              )}
              {status === 'idle' && !endpoint && 'Sends via your email app. No tracking, no mailing lists.'}
              {status === 'idle' && endpoint && 'No tracking, no mailing lists.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
