'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Refined desktop-only ambient brushed-gold cursor spotlight.
 * Runs completely outside React state via direct transform updates for 60fps.
 */
export function CursorSpotlight() {
  const pathname = usePathname() || '/';
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reduced) return;

    const el = glowRef.current;
    if (!el) return;

    let targetX = -500;
    let targetY = -500;
    let curX = -500;
    let curY = -500;
    let active = false;
    let rafId = 0;

    const loop = () => {
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      el.style.transform = `translate3d(${curX - 240}px, ${curY - 240}px, 0)`;
      if (active) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        el.style.opacity = '1';
        if (!rafId) rafId = requestAnimationFrame(loop);
      }
    };

    const onLeave = () => {
      active = false;
      el.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [pathname]);

  if (pathname.startsWith('/admin')) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="cursor-spotlight"
    />
  );
}
