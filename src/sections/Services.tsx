import { SectionHeading } from '../components/SectionHeading';
import { services, niches } from '../data/services';

export function Services() {
  const [main, ...rest] = services;
  return (
    <section id="services" className="section section--paper services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          split
          title="What I do"
          intro="Writing is the core of the work. Strategy, research and on-page SEO are there when you need them, and they all feed the same pages."
        />

        <div className="svc-main">
          <h3>{main.title}</h3>
          <p>{main.body}</p>
          <ul>
            {main.includes?.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>

        <ol className="svc-list">
          {rest.map((s, i) => (
            <li key={s.title}>
              <span className="svc-list__n" aria-hidden="true">
                {i + 2}
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="niches">
          <h3>Niches I write for</h3>
          <ul>
            {niches.map((n) => (
              <li key={n.name}>
                <strong>{n.name}</strong>
                <span>{n.example}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
