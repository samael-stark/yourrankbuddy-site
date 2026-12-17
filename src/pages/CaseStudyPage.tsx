import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, Info, Quote } from 'lucide-react';
import { caseStudies } from '../data/caseStudies';
import { Button } from '../components/Button';
import NotFound from './NotFound';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const idx = caseStudies.findIndex((c) => c.slug === slug);
  if (idx === -1) return <NotFound />;
  const c = caseStudies[idx];
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <article className="cs">
      <header className="cs__hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="cs__crumbs">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/#work">Case studies</Link>
              </li>
              <li aria-current="page">{c.client}</li>
            </ol>
          </nav>
          <p className="case-feature__meta cs__in">
            <span className="chip chip--mustard">{c.category} SEO</span>
            <span>{c.industry}</span>
          </p>
          <h1 className="cs__title cs__in">{c.client}</h1>
          <p className="cs__summary cs__in">{c.summary}</p>
          <dl className="cs__facts cs__in">
            <div>
              <dt>Industry</dt>
              <dd>{c.industry}</dd>
            </div>
            <div>
              <dt>My role</dt>
              <dd>{c.role}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{c.period}</dd>
            </div>
            {c.website && (
              <div>
                <dt>Website</dt>
                <dd>
                  <a className="link" href={c.website} target="_blank" rel="noopener noreferrer">
                    {c.website.replace(/^https?:\/\/(www\.)?/, '')} <ArrowUpRight aria-hidden="true" />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </header>

      <div className="container cs__body">
        <aside className="cs__toc" aria-label="On this page">
          <p>On this page</p>
          <ol>
            <li><a href="#overview">Overview</a></li>
            <li><a href="#challenge">The challenge</a></li>
            <li><a href="#approach">What I did</a></li>
            <li><a href="#results">{c.metrics ? 'Results & context' : 'Outcome'}</a></li>
          </ol>
        </aside>

        <div className="cs__content">
          <section id="overview" className="cs__block reveal">
            <h2><span>01</span> Overview</h2>
            {c.overview.map((p) => <p key={p}>{p}</p>)}
            {c.practiceAreas && (
              <ul className="cs__areas" aria-label="Practice areas">
                {c.practiceAreas.map((a) => <li className="chip" key={a}>{a}</li>)}
              </ul>
            )}
          </section>

          <section id="challenge" className="cs__block reveal">
            <h2><span>02</span> The challenge</h2>
            {c.challenge.map((p) => <p key={p}>{p}</p>)}
          </section>

          <section id="approach" className="cs__block reveal">
            <h2><span>03</span> What I did</h2>
            <ol className="cs__actions">
              {c.actions.map((a, i) => (
                <li key={a}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {a}
                </li>
              ))}
            </ol>
          </section>

          <section id="results" className="cs__block reveal">
            <h2><span>04</span> {c.metrics ? 'Results & context' : 'Outcome'}</h2>
            {c.metrics && (
              <>
                <ul className="cs__metrics">
                  {c.metrics.map((m) => (
                    <li key={m.label}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                      {m.detail && <em>{m.detail}</em>}
                    </li>
                  ))}
                </ul>
                {c.metricsSource && <p className="cs__source">Source: {c.metricsSource}</p>}
              </>
            )}
            {c.quote && (
              <blockquote className="cs__quote">
                <Quote aria-hidden="true" />
                <p>“{c.quote.text}”</p>
                <footer>— {c.quote.author}, {c.quote.title} · Upwork review</footer>
              </blockquote>
            )}
            <p className="cs__note">
              <Info aria-hidden="true" />
              <span><strong>About my contribution.</strong> {c.contributionNote}</span>
            </p>
            {c.images && (
              <div className="cs__figures">
                {c.images.map((img) => (
                  <figure key={img.src} className="cs__figure">
                    <a href={img.src} target="_blank" rel="noopener" aria-label={`Open full-size screenshot: ${img.caption}`}>
                      <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
                    </a>
                    <figcaption>{img.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      <section className="cs__next section--dark">
        <div className="container cs__next-inner">
          <div>
            <p className="eyebrow">Next case study</p>
            <Link to={`/work/${next.slug}`} className="cs__next-link">
              {next.client} <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="cs__next-ctas on-dark">
            <Button to="/#contact">Let's Work Together</Button>
            <Link to="/#work" className="btn btn--ghost">
              <ArrowLeft aria-hidden="true" />
              <span>All work</span>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
