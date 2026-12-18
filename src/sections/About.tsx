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
            Good SEO content starts with what the searcher needs, then answers it better than the pages already ranking.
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
            I’m Abdul Wahab, your rank buddy. You work with me directly: no account managers, no handoffs, no junior writer you never
            meet.
          </p>
          <p className="reveal">
            For seven years I’ve planned, written and optimized SEO content in agency and freelance roles, with 142 projects on Upwork alone.
            I’ve written the pages that rank first for a marine service company, an ecommerce brand and a B2B agency, and a guide that Google’s
            AI Overview cites by name for a SaaS tool. Today I lead content strategy at Cirqley, a multi-industry digital marketing agency.
          </p>
          <p className="reveal">
            I write for SaaS, ecommerce, B2B, local and legal brands. In each case the job is to work out what people actually search
            for, then publish pages that deserve to rank for it. Writing about law and finance taught me to check every claim.
          </p>
          <div className="about__approach reveal">
            <h3>How I approach it</h3>
            <ol>
              <li>
                <span>01</span>Work out what the searcher is trying to do, then pick keywords.
              </li>
              <li>
                <span>02</span>Map each keyword to a page that can realistically win.
              </li>
              <li>
                <span>03</span>Write content a subject expert would sign off on.
              </li>
              <li>
                <span>04</span>Get the on-page details right, then measure and refine.
              </li>
            </ol>
          </div>
          <p className="reveal">
            What I track is visibility for the searches that turn into consultations, sign-ups and calls.
          </p>
          <Link to="/#experience" className="link about__link reveal">
            See my experience <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
