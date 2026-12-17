'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToY } from '@/lib/scroll';

export default function ScrollEffects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ok = '(prefers-reduced-motion: no-preference)';
    const mm = gsap.matchMedia();

    mm.add({ motion: ok, desktop: `(min-width: 900px) and ${ok}` }, (ctx) => {
      const { desktop } = ctx.conditions as { desktop: boolean };
      const q = gsap.utils.toArray<HTMLElement>;

      // 1. Hero: cinematic masked line reveal + clip-path photo reveal
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .fromTo('.hero .mask-inner', { yPercent: 115, autoAlpha: 1 }, { yPercent: 0, autoAlpha: 1, duration: 1.25, stagger: 0.14 })
        .fromTo('.hero-photo-wrap', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power3.inOut' }, 0.15)
        .fromTo('.hero-fade', { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.09 }, 0.7);

      // 2. Subtle image parallax (inner layer moves; the clip frame stays put)
      gsap.fromTo('.hero-photo-inner', { yPercent: -4, scale: 1.04 }, { yPercent: 6, scale: 1.1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

      // Generic fade-up reveals
      q('[data-reveal]').forEach((el) => gsap.fromTo(el, { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));

      // 3. About: roles in the sticky column follow scroll progress
      const roles = q('.about-roles li');
      if (roles.length) {
        ScrollTrigger.create({
          trigger: '.about-right', start: 'top 60%', end: 'bottom 60%',
          onUpdate: (self) => { const idx = Math.min(roles.length - 1, Math.floor(self.progress * roles.length)); roles.forEach((r, i) => r.classList.toggle('is-active', i === idx)); },
        });
        roles[0].classList.add('is-active');
      }

      // 6. Word-by-word text reveal, scrubbed to scroll
      q('[data-words]').forEach((el) => {
        gsap.to(el.querySelectorAll('.word'), { opacity: 1, ease: 'none', stagger: 0.12, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: true } });
      });

      // 8. Staggered skills
      gsap.fromTo('.skill-row', { y: 42, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out', stagger: 0.09, scrollTrigger: { trigger: '.skills-list', start: 'top 82%', once: true } });

      // 4. Pinned horizontal project gallery (desktop only; <900px uses stacking cards)
      const track = document.querySelector<HTMLElement>('.project-track');
      if (desktop && track) {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { id: 'gallery', trigger: '.projects-pin', start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });

        // Keyboard users: focusing a link in an off-screen panel scrolls the page to that panel
        // instead of letting the browser shift the clipped track sideways.
        const pin = document.querySelector<HTMLElement>('.projects-pin');
        const panels = q('.project-panel');
        const onFocus = (e: FocusEvent) => {
          const st = ScrollTrigger.getById('gallery');
          const idx = panels.findIndex((p) => p.contains(e.target as Node));
          if (!st || idx < 0 || panels.length < 2) return;
          if (pin) pin.scrollLeft = 0;
          scrollToY(st.start + (idx / (panels.length - 1)) * (st.end - st.start));
        };
        panels.forEach((p) => p.addEventListener('focusin', onFocus));
        return () => panels.forEach((p) => p.removeEventListener('focusin', onFocus));
      }

      // 7. Animated vertical experience timeline
      gsap.fromTo('.timeline-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 65%', end: 'bottom 60%', scrub: true } });
      q('.timeline-item').forEach((el) => {
        gsap.fromTo(el, { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
        ScrollTrigger.create({ trigger: el, start: 'top 65%', toggleClass: { targets: el, className: 'is-on' } });
      });

      // 9. Cinematic contact transition: crimson panel opens up, then masked headline
      gsap.fromTo('.contact-section', { clipPath: 'inset(16% 7% 0% 7%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.contact-wrap', start: 'top 90%', end: 'top 10%', scrub: true } });
      gsap.fromTo('.contact-section .mask-inner', { yPercent: 115, autoAlpha: 1 }, { yPercent: 0, autoAlpha: 1, duration: 1.1, ease: 'power4.out', stagger: 0.14, scrollTrigger: { trigger: '.contact-section h2', start: 'top 85%', once: true } });
      gsap.fromTo('.contact-links a', { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.contact-links', start: 'top 92%', once: true } });
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);
  return null;
}
