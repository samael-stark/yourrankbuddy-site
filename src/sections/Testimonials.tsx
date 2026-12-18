import { Star } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { testimonials } from '../data/content';
import { site } from '../data/site';

export function Testimonials() {
  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading
          id="testimonials-title"
          eyebrow="Client words"
          title="4.9 out of 5 from 52 Upwork reviews"
          intro={
            <>
              Three excerpts from finished contracts, quoted as written. The rest are on{' '}
              <a className="link" href={site.links.upwork} target="_blank" rel="noopener noreferrer">
                my Upwork profile
              </a>
              .
            </>
          }
        />
        <div className="tst">
          {testimonials.map((t, i) => (
            <figure className={`tst__card ${i === 0 ? 'tst__card--lead' : ''}`} key={t.author}>
              <div className="tst__stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} aria-hidden="true" />
                ))}
              </div>
              <blockquote>
                <p>“{t.quote}”</p>
              </blockquote>
              {t.context && <p className="tst__context">{t.context}</p>}
              <figcaption>
                <span className="tst__avatar" aria-hidden="true">
                  {t.author.charAt(0)}
                </span>
                <span>
                  <strong>{t.author}</strong>
                  <span>{t.title}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
