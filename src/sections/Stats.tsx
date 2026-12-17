import { Counter } from '../components/Counter';
import { stats } from '../data/site';

export function Stats() {
  return (
    <section className="stats section--dark" aria-label="Track record">
      <div className="container stats__inner">
        <p className="stats__badge reveal">
          <span className="chip chip--mustard">Top Rated Plus</span>
          <span>Upwork’s highest freelancer tier — earned, not bought.</span>
        </p>
        <dl className="stats__grid">
          {stats.map((s, i) => (
            <div className="stats__item reveal" key={s.label} style={{ ['--delay' as string]: `${i * 90}ms` }}>
              <dt>{s.label}</dt>
              <dd>
                <span className="stats__num">
                  <Counter value={s.value} decimals={'decimals' in s ? s.decimals : 0} suffix={s.suffix} />
                </span>
                <span className="stats__note">{s.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
