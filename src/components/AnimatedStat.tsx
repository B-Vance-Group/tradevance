'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedStatProps {
  value: string;
  className?: string;
}

/**
 * Smoothly counts up pure numeric stats (e.g., "05", "07", "2026") on viewport entry
 * while rendering non-numeric labels (e.g., "PMDN", "ID → Global") instantaneously.
 */
export function AnimatedStat({ value, className }: AnimatedStatProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const match = value.match(/^(\d+)(.*)$/);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || !match) {
      setDisplay(value);
      return;
    }

    const rawNum = match[1];
    const suffix = match[2] || '';
    const target = parseInt(rawNum, 10);
    const padLen = rawNum.startsWith('0') ? rawNum.length : 0;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || Number.isNaN(target) || target === 0) {
      setDisplay(value);
      return;
    }

    const start = performance.now();
    const duration = target > 100 ? 1100 : 850;
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = Math.round(eased * target);
      const formatted = padLen ? String(cur).padStart(padLen, '0') : String(cur);
      setDisplay(`${formatted}${suffix}`);
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <div ref={ref} className={className}>
      {display}
    </div>
  );
}
