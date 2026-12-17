import { Star } from 'lucide-react';
import { Button } from '../components/Button';
import { SerpVisual } from '../components/SerpVisual';
import { site } from '../data/site';

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__grid-bg texture-grid" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__hello hero__in" style={{ ['--i' as string]: 0 }}>
            <img className="hero__avatar" src="/images/abdul-wahab-160.webp" alt="" width={30} height={30} fetchPriority="low" />
            Hi, I'm Abdul Wahab — SEO content writer
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__line hero__in" style={{ ['--i' as string]: 1 }}>
              SEO content
            </span>{' '}
            <span className="hero__line hero__in" style={{ ['--i' as string]: 2 }}>
              that <span className="hero__mark">ranks first</span>
            </span>{' '}
            <span className="hero__line hero__in hero__line--soft" style={{ ['--i' as string]: 3 }}>
              on Google and in AI answers.
            </span>
          </h1>

          <p className="hero__lede hero__in" style={{ ['--i' as string]: 4 }}>
            I research, write and optimize content that earns first-page positions and AI Overview citations — for SaaS, ecommerce, B2B,
            local and legal brands. Research-led, intent-first, and built to bring in the right readers.
          </p>

          <div className="hero__ctas hero__in" style={{ ['--i' as string]: 5 }}>
            <Button to="/#contact">Let's Work Together</Button>
            <Button to="/#work" variant="ghost" icon={false}>
              Explore My Work
            </Button>
          </div>

          <ul className="hero__proof hero__in" style={{ ['--i' as string]: 6 }} aria-label="Credentials">
            <li>
              <strong>Top Rated Plus</strong>
              <span>on Upwork</span>
            </li>
            <li>
              <strong>
                4.9<Star aria-hidden="true" />
              </strong>
              <span>52 client reviews</span>
            </li>
            <li>
              <strong>7 years</strong>
              <span>SEO & content</span>
            </li>
          </ul>
        </div>

        <div className="hero__visual hero__in" style={{ ['--i' as string]: 3 }}>
          <SerpVisual />
          <p className="hero__visual-note">Illustration · the outcome every page is built for</p>
        </div>
      </div>

      <div className="marquee" aria-label={site.supporting}>
        <div className="marquee__track" aria-hidden="true">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="marquee__group">
              <span>Better Rankings.</span>
              <i className="marquee__star">✦</i>
              <span>More Visibility.</span>
              <i className="marquee__star">✦</i>
              <span>Real Growth.</span>
              <i className="marquee__star">✦</i>
              <span>Your SEO Partner.</span>
              <i className="marquee__star">✦</i>
              <span>Your Growth Buddy.</span>
              <i className="marquee__star">✦</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
