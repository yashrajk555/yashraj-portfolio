import type Lenis from '@studio-freight/lenis';

let instance: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { instance = l; };

export function scrollToHash(hash: string) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const target = hash === '#top' ? 0 : document.querySelector<HTMLElement>(hash);
  if (target === null) return;
  if (instance) instance.scrollTo(target as number | HTMLElement, { duration: 1.4 });
  else if (target === 0) window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  else (target as HTMLElement).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
}

export function scrollToY(y: number) {
  if (instance) instance.scrollTo(y, { immediate: true });
  else window.scrollTo(0, y);
}
