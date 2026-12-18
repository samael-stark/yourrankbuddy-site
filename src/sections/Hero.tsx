import { Button } from '../components/Button';

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__byline">
            <img className="hero__avatar" src="/images/abdul-wahab-160.webp" alt="" width={44} height={44} />
            <span>
              <strong>Abdul Wahab</strong>
              SEO content writer & strategist
            </span>
          </p>

          <h1 id="hero-title" className="hero__title">
            I write SEO content that ranks first on Google and gets <em>cited in AI answers.</em>
          </h1>

          <p className="hero__lede">
            Blog posts, guides and pillar pages for SaaS, ecommerce, B2B, local and legal brands. You work with me directly, from the
            keyword research to the page going live in WordPress.
          </p>

          <div className="hero__ctas">
            <Button to="/#contact">Let's Work Together</Button>
            <Button to="/#work" variant="ghost" icon={false}>
              See pages I've ranked
            </Button>
          </div>
        </div>

        <div className="hero__proof-stack" aria-label="Two real Google results for pages I wrote">
          <figure className="pin pin--back">
            <img
              src="/images/work/zisser-marine-serp-thumb.webp"
              alt="Google results with Zisser Marine Service’s lithium vs AGM marine batteries guide as the first organic result, above Epoch Batteries and Boating Mag."
              width={740}
              height={462}
            />
            <figcaption>
              <b>#1</b> Zisser Marine, above Epoch Batteries and Boating Mag
            </figcaption>
          </figure>
          <figure className="pin pin--front">
            <img
              src="/images/work/rephrasy-ai-overview.webp"
              alt="Google AI Overview answering whether to use an AI humanizer or AI rewriter, citing Rephrasy as a source."
              width={1161}
              height={435}
              fetchPriority="high"
            />
            <figcaption>
              <b>Cited</b> Rephrasy, named inside Google’s AI Overview
            </figcaption>
          </figure>
          <p className="hero__proof-note">Real screenshots, captured in 2026. Both pages written by me.</p>
        </div>
      </div>

      <div className="container">
        <dl className="facts" aria-label="Track record">
          <div>
            <dt>Upwork status</dt>
            <dd>Top Rated Plus</dd>
          </div>
          <div>
            <dt>Projects completed</dt>
            <dd>142</dd>
          </div>
          <div>
            <dt>Client rating</dt>
            <dd>4.9 / 5 from 52 reviews</dd>
          </div>
          <div>
            <dt>Job Success Score</dt>
            <dd>94%</dd>
          </div>
          <div>
            <dt>In SEO and content</dt>
            <dd>7 years</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
