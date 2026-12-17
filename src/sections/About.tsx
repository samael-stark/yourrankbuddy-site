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
                <span>Legal SEO specialist & content strategist</span>
              </p>
            </div>
            <dl>
              <div>
                <dt>Now</dt>
                <dd>SEO Strategist at Cirqley</dd>
              </div>
              <div>
                <dt>Core specialty</dt>
                <dd>Legal SEO for US law firms</dd>
              </div>
              <div>
                <dt>Also</dt>
                <dd>SaaS & local service SEO</dd>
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
            For seven years I’ve planned, written and optimized SEO content in agency and freelance roles, and most of that time has been
            spent in legal search. I write family law content for one of the largest family law firms in Texas, I’ve written bankruptcy
            content for a Bay Area practice, and I currently lead content strategy at Cirqley, an agency whose clients include personal
            injury firms.
          </p>
          <p className="reveal">
            Outside legal, I work with SaaS companies and local service businesses on the same problem: working out what people actually
            search for, then building pages that deserve to rank for it.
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
                <span>03</span>Write content an attorney would sign off on.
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
