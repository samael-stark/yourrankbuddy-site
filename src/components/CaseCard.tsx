import { Link } from 'react-router';
import { ArrowUpRight, Maximize2, Quote, Search } from 'lucide-react';
import type { CaseStudy, SerpWin } from '../data/caseStudies';

export function FeaturedCase({ c }: { c: CaseStudy }) {
  return (
    <article className="case-feature reveal">
      <div className="case-feature__copy">
        <p className="case-feature__meta">
          <span className="chip chip--mustard">{c.category}</span>
          <span>{c.industry}</span>
        </p>
        <h3>
          <Link to={`/work/${c.slug}`} className="case-feature__link">
            {c.client}
          </Link>
        </h3>
        <p className="case-feature__summary">{c.summary}</p>
        <dl className="case-feature__facts">
          <div>
            <dt>My role</dt>
            <dd>{c.role}</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>{c.period}</dd>
          </div>
        </dl>
        {c.practiceAreas && (
          <ul className="case-feature__areas" aria-label="Practice areas">
            {c.practiceAreas.map((a) => (
              <li key={a} className="chip">
                {a}
              </li>
            ))}
          </ul>
        )}
        <span className="link case-feature__cta" aria-hidden="true">
          Read the case study <ArrowUpRight />
        </span>
      </div>

      {c.metrics && (
        <div className="case-feature__data" aria-label="Domain snapshot">
          <p className="case-feature__data-head">
            <span>Domain snapshot</span>
            <span>Semrush · Jul 2026</span>
          </p>
          <div className="case-feature__big">
            <span className="case-feature__big-num">{c.metrics[0].value}</span>
            <span className="case-feature__big-label">
              {c.metrics[0].label}
              <em>{c.metrics[0].detail}</em>
            </span>
          </div>
          <ul className="case-feature__minis">
            {c.metrics.slice(1, 4).map((m) => (
              <li key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </li>
            ))}
          </ul>
          <p className="case-feature__note">Site-wide figures for a firm website with many contributors — context, not a personal claim.</p>
        </div>
      )}
    </article>
  );
}

export function QuoteCase({ c }: { c: CaseStudy }) {
  return (
    <article className="case-quote reveal">
      <div className="case-quote__head">
        <p className="case-feature__meta">
          <span className="chip chip--mustard">{c.category}</span>
          <span>{c.industry}</span>
        </p>
        <h3>
          <Link to={`/work/${c.slug}`} className="case-feature__link">
            {c.client}
          </Link>
        </h3>
        <p>{c.summary}</p>
      </div>
      {c.quote && (
        <blockquote className="case-quote__q">
          <Quote aria-hidden="true" />
          <p>{c.quote.text}</p>
          <footer>
            — {c.quote.author}, {c.quote.title}
          </footer>
        </blockquote>
      )}
      <span className="link case-feature__cta" aria-hidden="true">
        Read the case study <ArrowUpRight />
      </span>
    </article>
  );
}

export function SerpWinCard({ w, index }: { w: SerpWin; index: number }) {
  return (
    <article className="win reveal" style={{ ['--delay' as string]: `${index * 80}ms` }}>
      <a className="win__shot" href={w.image} target="_blank" rel="noopener" aria-label={`Open full screenshot: ${w.title} for ${w.client}`}>
        <img src={w.thumb} alt={w.alt} width={760} height={475} loading="lazy" decoding="async" />
        <span className="win__zoom" aria-hidden="true">
          <Maximize2 />
        </span>
      </a>
      <div className="win__body">
        <p className="win__meta">
          <span className="win__badge">{w.badge}</span>
          <span>{w.category}</span>
        </p>
        <h3>{w.title}</h3>
        <p className="win__client">{w.client}</p>
        <p className="win__result">{w.result}</p>
        {w.query && (
          <p className="win__query">
            <Search aria-hidden="true" />
            <span>
              <span className="sr-only">Searched: </span>“{w.query}”
            </span>
          </p>
        )}
      </div>
    </article>
  );
}
