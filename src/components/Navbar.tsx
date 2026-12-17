'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';
import ArrowLink from './ArrowLink';
import Wordmark from './Wordmark';
import { scrollToHash } from '@/lib/scroll';

const links = [['About', '#about'], ['Expertise', '#expertise'], ['Work', '#work'], ['Experience', '#experience'], ['Contact', '#contact']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(`#${e.target.id}`); }), { rootMargin: '-35% 0px -55% 0px' });
    links.forEach(([, href]) => { const el = document.querySelector(href); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape or when the viewport grows to desktop width.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onResize = () => { if (window.innerWidth > 960) setOpen(false); };
    window.addEventListener('keydown', onKey); window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); };
  }, [open]);

  const go = (e: React.MouseEvent, href: string) => { e.preventDefault(); setOpen(false); scrollToHash(href); };
  return (
    <header className="site-header">
      <Wordmark />
      <nav id="primary-nav" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Primary">
        {links.map(([label, href], i) => (
          <a key={href} className={active === href ? 'active' : ''} href={href} aria-current={active === href ? 'location' : undefined} onClick={(e) => go(e, href)}>
            <small aria-hidden="true">0{i + 1}</small>{label}
            {active === href && <motion.i layoutId="nav-underline" className="nav-underline" aria-hidden="true" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
          </a>
        ))}
        <ArrowLink className="nav-github" href={profile.github} external>GitHub<span className="sr-only"> (opens in a new tab)</span></ArrowLink>
      </nav>
      <motion.button whileTap={{ scale: 0.88 }} className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="primary-nav">{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</motion.button>
    </header>
  );
}
