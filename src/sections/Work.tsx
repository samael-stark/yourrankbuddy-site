import { SectionHeading } from '../components/SectionHeading';
import { FeaturedCase, QuoteCase, SerpWinCard } from '../components/CaseCard';
import { caseStudies, serpWins } from '../data/caseStudies';

export function Work() {
  const [first, second] = caseStudies;
  return (
    <section id="work" className="section section--dark work" aria-labelledby="work-title">
      <div className="work__bg texture-grid texture-grid--dark" aria-hidden="true" />
      <div className="container work__inner">
        <SectionHeading
          id="work-title"
          eyebrow="Selected work"
          split
          title={
            <>
              Real pages. Real rankings. <span className="hl">No invented numbers.</span>
            </>
          }
          intro="Two legal engagements I’m closest to, plus four single pages I planned and wrote that hold the top result or a citation inside Google’s AI Overview."
        />

        <FeaturedCase c={first} />
        <QuoteCase c={second} />

        <div className="wins">
          <div className="wins__head reveal">
            <h3>Page-level wins</h3>
            <p>Each highlighted result is a page I planned and wrote. Real Google screenshots, captured in 2026 — click any to see it full size.</p>
          </div>
          <div className="wins__grid">
            {serpWins.map((w, i) => (
              <SerpWinCard key={w.title} w={w} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
