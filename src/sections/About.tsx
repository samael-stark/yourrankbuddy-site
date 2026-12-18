import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <figure className="about__portrait">
          <img src="/images/abdul-wahab.webp" alt="Abdul Wahab" width={480} height={480} loading="lazy" decoding="async" />
          <figcaption>
            <strong>Abdul Wahab</strong>
            <span>SEO Strategist at Cirqley, and freelance on Upwork since 2019</span>
          </figcaption>
        </figure>

        <div className="about__body">
          <span className="eyebrow">About</span>
          <h2 id="about-title" className="about__title">
            I’m Abdul Wahab, your rank buddy.
          </h2>
          <p className="about__lead">
            You work with me directly. There’s no account manager in between and no junior writer you never meet.
          </p>
          <p>
            I’ve been planning, writing and optimizing SEO content for seven years, in agencies and on my own, with 142 projects on
            Upwork. Some of those pages now rank first: a battery guide for a marine service company, a paddle board guide for an
            ecommerce brand, an SEO article for a B2B agency. A guide I wrote for Rephrasy is cited by name in Google’s AI Overview.
          </p>
          <p>
            Today I lead content strategy at Cirqley, a digital marketing agency, and I’ve written family law content for one of the
            largest family law firms in Texas since January 2025. Legal writing taught me to check every claim before it goes out,
            and I write everything that way now.
          </p>

          <h3 className="about__sub">How I work on a page</h3>
          <ol className="about__steps">
            <li>Work out what the person searching actually wants, then choose the keywords.</li>
            <li>Give each keyword one page that can realistically win it.</li>
            <li>Write it so someone who knows the subject would sign off on it.</li>
            <li>Get the titles, links and schema right, then watch Search Console and refresh.</li>
          </ol>

          <Link to="/#experience" className="link about__link">
            Where I’ve worked <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
