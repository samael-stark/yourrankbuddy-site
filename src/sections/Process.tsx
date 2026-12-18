import { useEffect, useRef } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { processSteps } from '../data/content';

export function Process() {
  const listRef = useRef<HTMLOListElement>(null);

  // Fill the timeline line as the reader scrolls through the steps.
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      el.style.setProperty('--progress', progress.toFixed(3));
      el.querySelectorAll<HTMLElement>('.step').forEach((s) => {
        const sr = s.getBoundingClientRect();
        s.classList.toggle('is-reached', sr.top < vh * 0.6);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="container process__grid">
        <div className="process__intro">
          <SectionHeading
            id="process-title"
            eyebrow="The process"
            title={
              <>
                Six steps from <span className="hl">guesswork</span> to growth.
              </>
            }
            intro="No mystery, no black box. You always know what I’m working on, why, and what comes next."
          />
        </div>

        <ol className="steps" ref={listRef}>
          {processSteps.map((s, i) => (
            <li className="step" key={s.title}>
              <span className="step__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="step__body">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <p className="step__output">
                  <span>Output</span> {s.output}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
