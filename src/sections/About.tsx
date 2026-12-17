import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { LogoMark } from '../components/Logo';

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__side">
          <span className="eyebrow reveal">About</span>
          <h2 id="about-title" className="about__title reveal" style={{ ['--delay' as string]: '80ms' }}>
            SEO isn’t a word count. It’s knowing what the searcher needs — and building the page that answers it best.
          </h2>

          <aside className="about__card reveal" style={{ ['--delay' as string]: '160ms' }} aria-label="Quick facts">
            <LogoMark className="about__card-mark" />
            <div className="about__person">
              <img src="/images/abdul-wahab-160.webp" alt="Abdul Wahab, founder of YourRankBuddy" width={96} height={96} loading="lazy" decoding="async" />
              <p>
                <strong>Abdul Wahab</strong>
                <span>SEO content writer & strategist</span>
              </p>
            </div>
            <dl>
              <div>
                <dt>Now</dt>
                <dd>SEO Strategist at Cirqley</dd>
              </div>
              <div>
                <dt>Core specialty</dt>
                <dd>SEO content writing & strategy</dd>
              </div>
              <div>
                <dt>Also</dt>
                <dd>On-page SEO & AI search</dd>
              </div>
              <div>
                <dt>Works</dt>
                <dd>Remote, with US clients</dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="about__body">
          <p className="about__lead reveal">
            I’m Abdul Wahab, and YourRankBuddy is how I work with clients directly — no account managers, no handoffs, no junior writer
            you never meet.
          </p>
          <p className="reveal">
            For seven years I’ve planned, written and optimized SEO content in agency and freelance roles — 142 projects on Upwork alone.
            I’ve written the pages that rank first for a marine service company, an ecommerce brand and a B2B agency, and a guide that Google’s
            AI Overview cites by name for a SaaS tool. Today I lead content strategy at Cirqley, a multi-industry digital marketing agency.
          </p>
          <p className="reveal">
            The niche changes; the problem doesn’t. SaaS, ecommerce, B2B, local services, legal — every brand needs to work out what people
            actually search for, then publish pages that deserve to rank for it. Regulated topics like law and finance taught me to be
            accurate first.
          </p>
          <div className="about__approach reveal">
            <h3>How I approach it</h3>
            <ol>
              <li>
                <span>01</span>Start from search intent, not a keyword list.
              </li>
              <li>
                <span>02</span>Map each keyword to a page that can realistically win.
              </li>
              <li>
                <span>03</span>Write content a subject expert would sign off on.
              </li>
              <li>
                <span>04</span>Get the on-page details right — then measure and refine.
              </li>
            </ol>
          </div>
          <p className="reveal">
            The goal is never traffic for its own sake. It’s visibility for the searches that turn into consultations, sign-ups and calls.
          </p>
          <Link to="/#experience" className="link about__link reveal">
            See my experience <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
