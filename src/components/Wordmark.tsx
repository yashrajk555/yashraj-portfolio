'use client';
import { profile } from '@/data/profile';
import { scrollToHash } from '@/lib/scroll';

export default function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label={`${profile.name}, back to top`} onClick={(e) => { e.preventDefault(); scrollToHash('#top'); }}>
      {profile.brand.name}<span className="wordmark-tld">{profile.brand.suffix}</span>
    </a>
  );
}
