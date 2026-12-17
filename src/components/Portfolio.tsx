import ScrollProgress from './ScrollProgress';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Contact from './sections/Contact';
import ArrowLink from './ArrowLink';
import Wordmark from './Wordmark';
import { profile } from '@/data/profile';

export default function Portfolio() {
  return (
    <main id="top" tabIndex={-1}>
      <ScrollProgress />
      <Hero /><About /><Skills /><Projects /><Experience /><Education /><Contact />
      <footer className="site-footer section-shell">
        <Wordmark />
        <span>{profile.footerNote}</span>
        <ArrowLink href="#top" size={13}>BACK TO TOP</ArrowLink>
        <span>© {new Date().getFullYear()} {profile.name.toUpperCase()}</span>
      </footer>
    </main>
  );
}
