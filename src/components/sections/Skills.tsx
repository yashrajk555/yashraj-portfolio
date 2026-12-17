import { skills } from '@/data/profile';

export default function Skills() {
  return (
    <section className="expertise-section section-shell" id="expertise">
      <div className="section-kicker"><span>02 / EXPERTISE</span><span>TOOLS I WORK WITH</span></div>
      <div className="expertise-heading"><h2 data-reveal>Technical<br /><em>toolkit.</em></h2><p data-reveal>A practical set of technologies I&apos;ve explored through projects, coursework and internships.</p></div>
      <div className="skills-list">{skills.map((s, i) => <div className="skill-row" key={s.title}><span className="skill-index">0{i + 1}</span><h3>{s.title}</h3><p>{s.items}</p><span className="skill-arrow" aria-hidden="true">↗</span></div>)}</div>
    </section>
  );
}
