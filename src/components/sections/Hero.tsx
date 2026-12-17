import Image from 'next/image';
import { ArrowDownRight } from 'lucide-react';
import { profile } from '@/data/profile';
import ArrowLink from '../ArrowLink';

export default function Hero() {
  return (
    <section className="hero section-shell">
      <div className="hero-topline hero-fade"><span>{profile.portfolioLabel} / {new Date().getFullYear()}</span><span className="availability"><i aria-hidden="true" /> {profile.locationLabel}</span></div>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-fade">{profile.roles.join(' · ').toUpperCase()}</p>
          <h1 aria-label={profile.name}>
            <span className="mask" aria-hidden="true"><span className="mask-inner">{profile.firstName}</span></span>
            <span className="mask surname" aria-hidden="true"><span className="mask-inner">{profile.lastName}<span className="red-dot">.</span></span></span>
          </h1>
          <p className="hero-description hero-fade">{profile.headline}</p>
          <div className="hero-actions hero-fade">
            <ArrowLink className="text-link" href="#work" icon="none">Explore selected work <ArrowDownRight size={16} /></ArrowLink>
            <ArrowLink className="quiet-link" href={profile.github} external>GitHub<span className="sr-only"> (opens in a new tab)</span></ArrowLink>
            <ArrowLink className="quiet-link resume-link" href={profile.resume} download={profile.resumeFileName} icon="down" size={14}>Download résumé</ArrowLink>
          </div>
        </div>
        <div className="hero-photo-column">
          <div className="hero-photo-wrap"><div className="hero-photo-inner"><Image src={profile.photo.src} alt={profile.photo.alt} fill priority sizes="(max-width: 800px) 80vw, 38vw" className="hero-photo" /></div></div>
          <span className="photo-caption hero-fade">{profile.photo.caption}</span>
        </div>
      </div>
      <div className="hero-bottom hero-fade"><span>SCROLL TO EXPLORE</span><span className="scroll-mark" aria-hidden="true">↓</span><span>01 — 06</span></div>
    </section>
  );
}
