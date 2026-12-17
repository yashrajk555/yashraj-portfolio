'use client';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const spring = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <div className="progress-track" aria-hidden="true"><motion.span className="progress-bar" style={{ scaleX: reduce ? scrollYProgress : spring }} /></div>;
}
