import { Award } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { experience, alsoWorkedWith, certifications } from '../data/content';

export function Experience() {
  return (
    <section id="experience" className="section section--dark experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          split
          title={
            <>
              Seven years inside agencies, law firms and <span className="hl">client accounts.</span>
            </>
          }
          intro="Full-time strategy work, long-running freelance engagements and a Top Rated Plus Upwork practice — often at the same time."
        />

        <ol className="timeline">
          {experience.map((r, i) => (
            <li className="role reveal" key={r.company} style={{ ['--delay' as string]: `${(i % 2) * 80}ms` }}>
              <div className="role__when">
                <span>{r.period}</span>
                {r.current && (
                  <span className="role__now">
                    <i className="dot dot--live" /> Current
                  </span>
                )}
              </div>
              <div className="role__main">
                <h3>
                  {r.title} <span className="role__at">at</span> <span className="role__co">{r.company}</span>
                </h3>
                <p className="role__type">{r.type}</p>
                <ul className="role__points">
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {r.tags && (
                  <ul className="role__tags">
                    {r.tags.map((t) => (
                      <li className="chip" key={t}>
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="experience__extra">
          <div className="reveal">
            <h3>Also worked with</h3>
            <p>{alsoWorkedWith.join(' · ')}</p>
          </div>
          <div className="reveal" style={{ ['--delay' as string]: '100ms' }}>
            <h3>Certifications</h3>
            <ul className="experience__certs">
              {certifications.map((c) => (
                <li key={c}>
                  <Award aria-hidden="true" /> {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
