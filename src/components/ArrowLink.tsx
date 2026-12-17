'use client';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { scrollToHash } from '@/lib/scroll';

type Props = {
  href: string; children: React.ReactNode; className?: string;
  download?: string; external?: boolean; icon?: 'up' | 'down' | 'none'; size?: number;
};

export default function ArrowLink({ href, children, className = '', download, external, icon = 'up', size = 15 }: Props) {
  const internal = href.startsWith('#');
  const Icon = icon === 'down' ? ArrowDown : ArrowUpRight;
  const dir = icon === 'down' ? { y: 3 } : { x: 3, y: -3 };
  return (
    <motion.a
      href={href} className={className} download={download}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      onClick={internal ? (e) => { e.preventDefault(); scrollToHash(href); } : undefined}
      initial="rest" whileHover="hover" whileTap={{ scale: 0.97 }}
    >
      {children}
      {icon !== 'none' && <motion.span className="arrow-icon" variants={{ rest: { x: 0, y: 0 }, hover: dir }} transition={{ type: 'spring', stiffness: 400, damping: 22 }}><Icon size={size} /></motion.span>}
    </motion.a>
  );
}
