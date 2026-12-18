import { Check } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { services } from '../data/services';

export function Services() {
  const [featured, ...rest] = services;
  const FIcon = featured.icon;
  return (
    <section id="services" className="section section--paper services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          split
          title={
            <>
              Ten ways I help you <span className="hl">rank</span>, and one I’m known for.
            </>
          }
          intro="Every service connects back to the same thing: pages that match search intent, rank for the right queries and bring in the right people."
        />

        <div className="services__grid">
          <article className="svc svc--featured reveal">
            <div className="svc__top">
              <span className="svc__icon">
                <FIcon aria-hidden="true" />
              </span>
              <span className="chip chip--mustard">What I’m known for</span>
            </div>
            <h3>{featured.title}</h3>
            <p>{featured.body}</p>
            <ul className="svc__points">
              {featured.points?.map((p) => (
                <li key={p}>
                  <Check aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <span className="svc__num" aria-hidden="true">
              01
            </span>
          </article>

          {rest.map((s, i) => {
            const Icon = s.icon;
            return (
              <article className={`svc reveal ${s.wide ? 'svc--wide' : ''}`} key={s.title} style={{ ['--delay' as string]: `${(i % 3) * 70}ms` }}>
                <span className="svc__icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="svc__num" aria-hidden="true">
                  {String(i + 2).padStart(2, '0')}
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
