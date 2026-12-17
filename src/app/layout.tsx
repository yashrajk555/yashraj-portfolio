import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import ScrollEffects from '@/components/ScrollEffects';
import Navbar from '@/components/Navbar';
import MotionProvider from '@/components/MotionProvider';
import { profile } from '@/data/profile';
import { education } from '@/data/profile';
import { siteUrl } from '@/lib/site';

const space = localFont({ src: '../fonts/SpaceGrotesk.woff2', variable: '--font-space', weight: '300 700', display: 'swap' });
const inter = localFont({ src: '../fonts/Inter.woff2', variable: '--font-inter', weight: '100 900', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} — Software Developer & AI Engineer`, template: `%s — ${profile.name}` },
  description: profile.seo.description,
  authors: [{ name: profile.name, url: profile.github }],
  keywords: profile.seo.keywords,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', title: `${profile.name} — Developer Portfolio`, description: profile.seo.description, siteName: profile.name },
  twitter: { card: 'summary_large_image', title: `${profile.name} — Developer Portfolio`, description: profile.seo.description },
};
export const viewport: Viewport = { themeColor: '#0a0a0a', colorScheme: 'dark' };

// Hidden "before" states for scroll animations apply only when JS runs and motion is allowed.
const motionFlag = `try{var m=matchMedia('(prefers-reduced-motion: reduce)'),d=document.documentElement,f=function(){d.classList.toggle('motion-ok',!m.matches)};f();m.addEventListener('change',f)}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.seo.jobTitle, url: siteUrl, sameAs: [profile.github, profile.linkedin], alumniOf: education[0]?.institution };
  return (
    <html lang="en" className={`${space.variable} ${inter.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: motionFlag }} /></head>
      <body>
        <a className="skip-link" href="#top">Skip to content</a>
        <SmoothScroll /><ScrollEffects /><MotionProvider><Navbar />{children}</MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
