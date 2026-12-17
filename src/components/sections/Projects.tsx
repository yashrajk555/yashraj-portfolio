import Image from 'next/image';
import { projects, type Project } from '@/data/profile';
import ArrowLink from '../ArrowLink';

function Art({ p }: { p: Project }) {
  if (p.image) {
    return (
      <div className="project-art has-shot">
        <span className="art-index" aria-hidden="true">{p.number}</span>
        <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 900px) 45vw, 90vw" className="project-shot" />
      </div>
    );
  }
  const { visual, number } = p;
  return (
    <div className="project-art" aria-hidden="true">
      <span className="art-index">{number}</span>
      {visual === 'medi' && <div className="art-medical"><span>MEDI</span><span>LEARN<span className="red-dot">.</span></span><i>AI / LEARNING SYSTEM</i></div>}
      {visual === 'health' && <div className="art-monitor"><span>REMOTE MONITORING</span><svg viewBox="0 0 520 150"><path d="M0 82 H80 L105 82 L126 34 L151 124 L177 62 L194 82 H270 L294 82 L315 50 L337 104 L357 82 H520" /></svg><i>CONNECTED HEALTH DATA</i></div>}
      {visual === 'psycho' && <div className="art-chat"><span>ASSESSMENT / 03</span><div className="chat-line">Tell me about a time you solved a difficult problem.</div><div className="chat-line answer">I started by breaking it into smaller parts...</div><i>CONVERSATIONAL EVALUATION</i></div>}
      {visual === 'waste' && <div className="art-waste"><span>WASTE</span><span>MGMT<span className="red-dot">.</span></span><div className="waste-bars"><b /><b /><b /><b /><b /></div><i>PLATFORM</i></div>}
    </div>
  );
}

const Tags = ({ p }: { p: Project }) => p.stack.length ? <ul className="tag-list" aria-label="Technologies">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul> : null;

const Links = ({ p }: { p: Project }) => (
  <>
    {p.repo && <ArrowLink href={p.repo} external size={16}>View source<span className="sr-only"> for {p.title} (opens in a new tab)</span></ArrowLink>}
    {p.demo && <ArrowLink href={p.demo} external size={16}>View live<span className="sr-only"> {p.title} (opens in a new tab)</span></ArrowLink>}
    {!p.repo && !p.demo && <span className="source-pending">Repository link available on request</span>}
  </>
);

export default function Projects() {
  return (
    <>
      <section className="projects-intro section-shell" id="work">
        <div className="section-kicker"><span>03 / SELECTED WORK</span><span>THINGS I&apos;VE BUILT</span></div>
        <div className="projects-heading"><h2 data-reveal>Selected<br /><em>work.</em></h2><p data-reveal>A few projects that reflect my interest in building across software, AI and connected systems.</p></div>
      </section>

      <section className="projects-pin" aria-label="Selected projects">
        <div className="project-track">{projects.map((p) => (
          <article className={`project-panel ${p.visual}`} key={p.number}>
            <Art p={p} />
            <div className="project-info">
              <div><span className="project-category">{p.category}</span><h3>{p.title}</h3><p>{p.description}</p><Tags p={p} /></div>
              <div className="project-links"><Links p={p} /></div>
            </div>
          </article>
        ))}</div>
      </section>

      <div className="projects-mobile section-shell">{projects.map((p, i) => (
        <article className="mobile-project" key={p.number} style={{ ['--i' as string]: i }}>
          {p.image && <div className="mobile-shot"><Image src={p.image.src} alt={p.image.alt} fill sizes="90vw" /></div>}
          <span>{p.number} / {p.category}</span><h3>{p.title}</h3><p>{p.description}</p><Tags p={p} />
          {(p.repo || p.demo) && <div className="project-links"><Links p={p} /></div>}
        </article>
      ))}</div>
    </>
  );
}
