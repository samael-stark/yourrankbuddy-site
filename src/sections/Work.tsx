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
              Pages I wrote that rank first.
            </>
          }
          intro="Four single pages from different niches, then the two clients I’ve written for longest. Every number on this site comes from a screenshot or a client review."
        />

        <div className="wins">
          <div className="wins__head">
            <h3>Page-one wins</h3>
            <p>Google screenshots captured in 2026. The highlighted result is my page. Click one to see it full size.</p>
          </div>
          <div className="wins__grid">
            {serpWins.map((w) => (
              <SerpWinCard key={w.title} w={w} />
            ))}
          </div>
        </div>

        <div className="engagements">
          <div className="wins__head">
            <h3>Long-term engagements</h3>
            <p>Clients I’ve written for month after month.</p>
          </div>
          <FeaturedCase c={first} />
          <QuoteCase c={second} />
        </div>
      </div>
    </section>
  );
}
