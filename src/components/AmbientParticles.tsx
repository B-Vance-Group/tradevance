'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  gold: boolean;
  phase: number;
}

/**
 * Ambient interactive golden constellation starfield behind the Hero 3D Globe.
 * Pure Canvas 2D with zero React re-renders, DPR capped, respects reduced motion.
 */
export function AmbientParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let particles: Particle[] = [];

    const seed = (w: number, h: number) => {
      const count = w < 768 ? 28 : 56;
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.18 - 0.04,
        r: Math.random() * 1.55 + 0.55,
        alpha: Math.random() * 0.45 + 0.22,
        gold: i % 3 !== 0,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent?.getBoundingClientRect();
      width = Math.max(320, rect?.width || window.innerWidth);
      height = Math.max(400, rect?.height || 760);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed(width, height);
    };

    resize();

    const onResize = () => {
      cancelAnimationFrame(rafId);
      resize();
      draw(performance.now());
    };
    window.addEventListener('resize', onResize, { passive: true });

    const parent = canvas.parentElement;
    const onMove = (e: MouseEvent) => {
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };
    parent?.addEventListener('mousemove', onMove, { passive: true });
    parent?.addEventListener('mouseleave', onLeave);

    const draw = (now: number) => {
      const t = now * 0.001;
      const isLight =
        typeof document !== 'undefined' &&
        document.documentElement.getAttribute('data-theme') === 'light';
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          // Gentle magnetic drift near pointer
          const dx = pointerX - p.x;
          const dy = pointerY - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170 && dist > 1) {
            const force = ((170 - dist) / 170) * 0.018;
            p.x -= (dx / dist) * force * 18;
            p.y -= (dy / dist) * force * 18;
          }

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        const twinkle = 0.65 + Math.sin(t * 1.4 + p.phase) * 0.35;
        const a = p.alpha * twinkle * (isLight ? 0.62 : 1);
        ctx.fillStyle = isLight
          ? p.gold
            ? `rgba(155, 108, 17, ${a.toFixed(3)})`
            : `rgba(80, 92, 114, ${(a * 0.65).toFixed(3)})`
          : p.gold
          ? `rgba(242, 207, 111, ${a.toFixed(3)})`
          : `rgba(220, 226, 238, ${(a * 0.72).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        // Subtle geodesic links between nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const lx = p.x - q.x;
          const ly = p.y - q.y;
          const ld = Math.hypot(lx, ly);
          if (ld < 120) {
            const la = (1 - ld / 120) * (isLight ? 0.11 : 0.14);
            ctx.strokeStyle = isLight
              ? `rgba(155, 108, 17, ${la.toFixed(3)})`
              : `rgba(242, 207, 111, ${la.toFixed(3)})`;
            ctx.lineWidth = 0.65;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      parent?.removeEventListener('mousemove', onMove);
      parent?.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
        opacity: 0.78,
      }}
    />
  );
}
