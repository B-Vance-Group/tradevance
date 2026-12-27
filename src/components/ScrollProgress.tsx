'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        background: 'linear-gradient(90deg, #b6801c 0%, #f3d277 50%, #d8a537 100%)',
        transformOrigin: '0% 50%',
        scaleX,
        zIndex: 140,
        pointerEvents: 'none',
      }}
    />
  );
}
