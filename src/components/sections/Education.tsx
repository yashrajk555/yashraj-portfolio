import { education, certifications } from '@/data/profile';

export default function Education() {
  return (
    <section className="education-section section-shell" id="education">
      <div className="section-kicker"><span>05 / EDUCATION &amp; CREDENTIALS</span><span>FOUNDATIONS</span></div>
      <div className="education-grid">
        <div className="education-left">
          <h2 data-reveal>Built on<br /><em>curiosity.</em></h2>
          {education.map((e) => <div className="education-item" key={e.qualification}><span>EDUCATION</span><h3>{e.qualification}</h3><p>{e.institution}</p><small>{e.detail}</small></div>)}
        </div>
        <div className="certifications">
          <span className="mini-label">CERTIFICATIONS &amp; SIMULATIONS</span>
          <div className="cert-stack">{certifications.map((c, i) => <div className="cert-card" key={c} style={{ ['--i' as string]: i }}><span>0{i + 1}</span><p>{c}</p></div>)}</div>
        </div>
      </div>
    </section>
  );
}
