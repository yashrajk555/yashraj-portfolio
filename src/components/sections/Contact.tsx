import { profile } from '@/data/profile';
import ArrowLink from '../ArrowLink';

export default function Contact() {
  const rows = [
    { label: 'GitHub', href: profile.github, external: true },
    { label: 'LinkedIn', href: profile.linkedin, external: true },
    { label: 'Download résumé', href: profile.resume, download: profile.resumeFileName, icon: 'down' as const },
    ...(profile.email ? [{ label: profile.email, href: `mailto:${profile.email}` }] : []),
  ];
  return (
    <div className="contact-wrap">
      <section className="contact-section section-shell" id="contact">
        <div className="section-kicker"><span>06 / CONTACT</span><span>OPEN TO GOOD CONVERSATIONS</span></div>
        <p className="contact-prelude" data-reveal>HAVE A PROJECT, AN IDEA OR AN OPPORTUNITY?</p>
        <h2><span className="mask"><span className="mask-inner">Let&apos;s make</span></span><span className="mask"><span className="mask-inner"><em>something matter.</em></span></span></h2>
        <div className="contact-links">{rows.map((r) => <ArrowLink key={r.label} href={r.href} external={r.external} download={r.download} icon={r.icon ?? 'up'} size={26}>{r.label}{r.external && <span className="sr-only"> (opens in a new tab)</span>}</ArrowLink>)}</div>
      </section>
    </div>
  );
}
