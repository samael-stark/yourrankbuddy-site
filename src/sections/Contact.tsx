import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Mail, Send } from 'lucide-react';
import { site } from '../data/site';

/** Step 1. "Something else" reveals a short text field. */
const industries = ['SaaS / B2B', 'Ecommerce', 'Local business', 'Legal', 'Healthcare', 'Real estate', 'Something else'];
const OTHER = 'Something else';

/** Step 2 (pick any). */
const contentTypes = [
  'Blog posts & guides',
  'Service or landing pages',
  'Product & category pages',
  'Content strategy or audit',
  'Not sure yet',
];

/** Step 3 (pick one). */
const timelines = ['As soon as possible', 'Within a month', 'In the next few months', 'Just exploring'];

const TOTAL = 4;
type Step = 1 | 2 | 3 | 4 | 'done';
type Status = 'idle' | 'sending' | 'error';

export function Contact() {
  const [step, setStep] = useState<Step>(1);
  const [status, setStatus] = useState<Status>('idle');
  const [industry, setIndustry] = useState('');
  const [otherIndustry, setOtherIndustry] = useState('');
  const [needs, setNeeds] = useState<string[]>([]);
  const [timeline, setTimeline] = useState('');
  const [sentTo, setSentTo] = useState({ name: '', email: '' });
  const stepRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Move focus to the new step so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = stepRef.current;
    if (!el) return;
    const target =
      el.querySelector<HTMLElement>('input[type="radio"]:checked, input[type="checkbox"]:checked') ??
      el.querySelector<HTMLElement>('input[type="text"], input[type="email"]') ??
      el.querySelector<HTMLElement>('[tabindex="-1"]') ??
      el.querySelector<HTMLElement>('input, button');
    target?.focus();
  }, [step]);

  const chosenIndustry = industry === OTHER ? otherIndustry.trim() || OTHER : industry;
  const canContinue =
    step === 1
      ? industry !== '' && (industry !== OTHER || otherIndustry.trim() !== '')
      : step === 2
        ? needs.length > 0
        : step === 3
          ? timeline !== ''
          : true;

  function toggleNeed(t: string) {
    setNeeds((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step === 1 || step === 2 || step === 3) {
      if (canContinue) setStep((step + 1) as Step);
      return;
    }
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.company_url_confirm) return; // honeypot: bots fill hidden fields

    try {
      setStatus('sending');
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          industry: chosenIndustry,
          needs: needs.join(', '),
          timeline,
          name: data.name,
          email: data.email,
          note: data.note,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSentTo({ name: data.name.trim().split(/\s+/)[0], email: data.email.trim() });
      setStatus('idle');
      setStep('done');
    } catch {
      setStatus('error');
    }
  }

  function reset() {
    setIndustry('');
    setOtherIndustry('');
    setNeeds([]);
    setTimeline('');
    setStatus('idle');
    setStep(1);
  }

  const back = () => setStep((s) => (typeof s === 'number' && s > 1 ? ((s - 1) as Step) : s));

  const nextButton = (
    <div className="qcard__actions">
      {step !== 1 && (
        <button type="button" className="btn btn--ghost qcard__back" onClick={back}>
          <ArrowLeft aria-hidden="true" />
          <span>Back</span>
        </button>
      )}
      <button className="btn btn--primary form__submit" type="submit" disabled={!canContinue}>
        <span>Next</span>
        <ArrowRight aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__panel">
          <div className="contact__bg texture-grid texture-grid--dark" aria-hidden="true" />
          <div className="contact__copy">
            <span className="eyebrow reveal">Let’s talk</span>
            <h2 id="contact-title" className="contact__title reveal">
              Tell me what you want to <span className="contact__win">rank</span> for.
            </h2>
            <p className="reveal">
              Answer a few quick questions and it comes straight to my inbox. I’ll reply within 24 hours with honest next steps, even if
              that means I’m not the right fit.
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

          <form className="form qcard reveal" onSubmit={onSubmit} aria-labelledby="qcard-title">
            <div className="qcard__top">
              <h3 id="qcard-title">Quick question</h3>
              {step !== 'done' && (
                <span className="qcard__count" aria-live="polite">
                  Step {step} of {TOTAL}
                </span>
              )}
            </div>
            <div className="qcard__bar" aria-hidden="true">
              <span style={{ width: `${((step === 'done' ? TOTAL : step) / TOTAL) * 100}%` }} />
            </div>

            {step === 1 && (
              <div className="qcard__step" ref={stepRef} key="s1">
                <fieldset className="form__types">
                  <legend>What industry do you need content for?</legend>
                  <div>
                    {industries.map((t) => (
                      <label key={t} className="form__pill">
                        <input type="radio" name="industry" value={t} checked={industry === t} onChange={() => setIndustry(t)} />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                {industry === OTHER && (
                  <label>
                    <span>Which industry?</span>
                    <input
                      name="other_industry"
                      type="text"
                      maxLength={80}
                      value={otherIndustry}
                      onChange={(e) => setOtherIndustry(e.target.value)}
                      placeholder="e.g. Marine services"
                      autoFocus
                    />
                  </label>
                )}
                {nextButton}
              </div>
            )}

            {step === 2 && (
              <div className="qcard__step" ref={stepRef} key="s2">
                <fieldset className="form__types">
                  <legend>What kind of content do you need?</legend>
                  <p className="qcard__hint">Pick as many as you like.</p>
                  <div>
                    {contentTypes.map((t) => (
                      <label key={t} className="form__pill">
                        <input type="checkbox" name="needs" value={t} checked={needs.includes(t)} onChange={() => toggleNeed(t)} />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                {nextButton}
              </div>
            )}

            {step === 3 && (
              <div className="qcard__step" ref={stepRef} key="s3">
                <fieldset className="form__types">
                  <legend>When would you like to start?</legend>
                  <div>
                    {timelines.map((t) => (
                      <label key={t} className="form__pill">
                        <input type="radio" name="timeline" value={t} checked={timeline === t} onChange={() => setTimeline(t)} />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                {nextButton}
              </div>
            )}

            {step === 4 && (
              <div className="qcard__step" ref={stepRef} key="s4">
                <div className="qcard__picked">
                  <ul>
                    <li>{chosenIndustry}</li>
                    <li>{needs.join(', ')}</li>
                    <li>{timeline}</li>
                  </ul>
                  <button type="button" className="qcard__change" onClick={() => setStep(1)}>
                    Change
                  </button>
                </div>
                <p className="qcard__ask">Where should I send my reply?</p>
                <div className="form__row">
                  <label>
                    <span>Your name</span>
                    <input name="name" type="text" autoComplete="name" maxLength={100} required />
                  </label>
                  <label>
                    <span>Email</span>
                    <input name="email" type="email" autoComplete="email" maxLength={200} required />
                  </label>
                </div>
                <label>
                  <span>
                    Anything I should know? <em>(optional)</em>
                  </span>
                  <textarea name="note" rows={3} maxLength={2000} placeholder="e.g. We publish every week but our blog isn’t ranking…" />
                </label>
                <label className="form__hp" aria-hidden="true">
                  Leave this empty
                  <input name="company_url_confirm" tabIndex={-1} autoComplete="off" />
                </label>
                <div className="qcard__actions">
                  <button type="button" className="btn btn--ghost qcard__back" onClick={back}>
                    <ArrowLeft aria-hidden="true" />
                    <span>Back</span>
                  </button>
                  <button className="btn btn--primary form__submit" type="submit" disabled={status === 'sending'}>
                    <span>{status === 'sending' ? 'Sending…' : 'Send'}</span>
                    <Send aria-hidden="true" />
                  </button>
                </div>
                <p className="form__note" role="status" aria-live="polite">
                  {status === 'error' && (
                    <>
                      That didn’t go through. Please try again, or email me at <a href={`mailto:${site.email}`}>{site.email}</a>.
                    </>
                  )}
                </p>
              </div>
            )}

            {step === 'done' && (
              <div className="qcard__step qcard__done" ref={stepRef} key="done">
                <span className="qcard__tick" aria-hidden="true">
                  <Check />
                </span>
                <p tabIndex={-1} role="status">
                  Thanks{sentTo.name ? `, ${sentTo.name}` : ''}. Your answers are in my inbox, and I’ll reply to <strong>{sentTo.email}</strong>{' '}
                  within 24 hours.
                </p>
                <button type="button" className="qcard__change" onClick={reset}>
                  Start again
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
