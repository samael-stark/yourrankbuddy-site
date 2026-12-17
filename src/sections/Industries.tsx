import { Scale, Layers, MapPin, Check } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { industries } from '../data/content';

export function Industries() {
  const { law, saas, local } = industries;
  return (
    <section id="industries" className="section industries" aria-labelledby="industries-title">
      <div className="container">
        <SectionHeading
          id="industries-title"
          eyebrow="Industries"
          title={
            <>
              Built for law firms. <span className="ital">Trusted by</span> SaaS and local brands.
            </>
          }
        />

        <div className="ind">
          <article className="ind__law reveal" aria-labelledby="ind-law">
            <div className="ind__law-head">
              <span className="ind__icon">
                <Scale aria-hidden="true" />
              </span>
              <span className="ind__kicker">Primary focus</span>
            </div>
            <h3 id="ind-law">{law.title}</h3>
            <p className="ind__lede">{law.lede}</p>
            <ul className="ind__caps">
              {law.capabilities.map((c) => (
                <li key={c}>
                  <Check aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="ind__areas">
              <p>Practice areas I’ve written for</p>
              <ul>
                {law.areas.map((a) => (
                  <li key={a} className="chip">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <span className="ind__watermark" aria-hidden="true">
              §
            </span>
          </article>

          <article className="ind__saas reveal" style={{ ['--delay' as string]: '120ms' }} aria-labelledby="ind-saas">
            <span className="ind__icon">
              <Layers aria-hidden="true" />
            </span>
            <h3 id="ind-saas">{saas.title}</h3>
            <p>{saas.lede}</p>
            <ul className="ind__tags">
              {saas.capabilities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </article>

          <article className="ind__local reveal" style={{ ['--delay' as string]: '200ms' }} aria-labelledby="ind-local">
            <span className="ind__icon">
              <MapPin aria-hidden="true" />
            </span>
            <h3 id="ind-local">{local.title}</h3>
            <p>{local.lede}</p>
            <ul className="ind__tags">
              {local.capabilities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <svg className="ind__map" viewBox="0 0 200 120" aria-hidden="true">
              <path d="M10 90 C 50 40, 80 110, 120 60 S 180 30, 195 20" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 5" />
              <circle cx="120" cy="60" r="5" fill="#D6A943" />
              <circle cx="120" cy="60" r="14" fill="none" stroke="#D6A943" strokeOpacity=".5" />
            </svg>
          </article>
        </div>
      </div>
    </section>
  );
}
