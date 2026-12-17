import { profile } from '@/data/profile';
import SplitWords from '../SplitWords';

export default function About() {
  return (
    <section className="about-section section-shell" id="about">
      <div className="section-kicker"><span>01 / ABOUT</span><span>A LITTLE CONTEXT</span></div>
      <div className="about-layout">
        <div className="about-left">
          <p className="intro-label">THE PERSON BEHIND THE WORK</p>
          <ul className="about-roles">{profile.roles.map((r, i) => <li key={r}><small>0{i + 1}</small>{r}</li>)}</ul>
        </div>
        <div className="about-right">
          <h2 data-words><SplitWords text={profile.about.headingLead} /><em><SplitWords text={profile.about.headingEmphasis} /></em></h2>
          <p className="body-large" data-words><SplitWords text={profile.intro} /></p>
          <p className="body-large" data-words><SplitWords text={profile.about.body} /></p>
        </div>
      </div>
    </section>
  );
}
