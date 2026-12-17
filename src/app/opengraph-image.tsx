import { ImageResponse } from 'next/og';
import { profile } from '@/data/profile';

export const alt = `${profile.name} — ${profile.seo.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#0a0a0a', color: '#f1eee8', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, fontFamily: 'sans-serif' }}>
        <div style={{ fontSize: 22, letterSpacing: 4, color: '#8d8b87', display: 'flex' }}>{profile.portfolioLabel} / {new Date().getFullYear()}</div>
        <div style={{ display: 'flex', fontSize: 150, fontWeight: 800, letterSpacing: -8, lineHeight: 0.9 }}>{profile.name}<span style={{ color: '#e53935' }}>.</span></div>
        <div style={{ display: 'flex', fontSize: 28, color: '#aaa' }}>{profile.title}</div>
      </div>
    ),
    size,
  );
}
