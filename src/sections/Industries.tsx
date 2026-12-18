import { Layers, ShoppingBag, MapPin, Scale, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { industries, type Industry } from '../data/content';

const icons: Record<Industry['key'], LucideIcon> = {
  saas: Layers,
  ecommerce: ShoppingBag,
  local: MapPin,
  legal: Scale,
};

export function Industries() {
  return (
    <section id="industries" className="section industries" aria-labelledby="industries-title">
      <div className="container">
        <SectionHeading
          id="industries-title"
          eyebrow="Industries"
          split
          title={
            <>
              The niches I <span className="ital">write</span> for most.
            </>
          }
          intro="Four kinds of businesses, each with a real client or ranking page behind it."
        />

        <div className="ind">
          {industries.map((ind, i) => {
            const Icon = icons[ind.key];
            return (
              <article
                key={ind.key}
                className={`ind__card ind__card--${ind.key} reveal`}
                style={{ ['--delay' as string]: `${i * 90}ms` }}
                aria-labelledby={`ind-${ind.key}`}
              >
                <div className="ind__head">
                  <span className="ind__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="ind__num" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3 id={`ind-${ind.key}`}>{ind.title}</h3>
                <p className="ind__lede">{ind.lede}</p>
                <p className="ind__proof">{ind.proof}</p>
                <ul className="ind__tags">
                  {ind.capabilities.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
