import { experience } from '@/data/profile';

export default function Experience() {
  return (
    <section className="experience-section section-shell" id="experience">
      <div className="section-kicker"><span>04 / EXPERIENCE</span><span>WHERE I&apos;VE CONTRIBUTED</span></div>
      <div className="experience-layout">
        <h2 data-reveal>Work &amp;<br /><em>learning.</em></h2>
        <div className="timeline">
          <span className="timeline-track" aria-hidden="true" /><span className="timeline-fill" aria-hidden="true" />
          {experience.map((it, i) => (
            <article className="timeline-item" key={it.organization}>
              <span className="timeline-dot" />
              <div className="timeline-meta"><span>0{i + 1}</span><span>{it.period}</span></div>
              <h3>{it.role}</h3><h4>{it.organization}</h4><p>{it.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
