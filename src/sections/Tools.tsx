import { tools } from '../data/content';

export function Tools() {
  return (
    <section className="tools" aria-labelledby="tools-title">
      <div className="container tools__inner">
        <h2 id="tools-title" className="tools__title reveal">
          The toolkit
          <span>What I use every week</span>
        </h2>
        <ul className="tools__list">
          {tools.map((t, i) => (
            <li key={t.name} className="tool reveal" style={{ ['--delay' as string]: `${i * 50}ms` }}>
              <span className="tool__glyph" aria-hidden="true">
                {t.name.charAt(0)}
              </span>
              {t.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
