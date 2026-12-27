'use client';

import { useEffect, useRef } from 'react';
import { GLOBE_LAND_DOTS } from '@/lib/globeDots';

interface Hub {
  name: string;
  lon: number;
  lat: number;
  primary?: boolean;
}

const HUBS: Hub[] = [
  { name: 'JAKARTA HQ', lon: 106.8, lat: -6.2, primary: true },
  { name: 'SINGAPORE', lon: 103.8, lat: 1.3 },
  { name: 'SHANGHAI', lon: 121.5, lat: 31.2 },
  { name: 'TOKYO', lon: 139.7, lat: 35.7 },
  { name: 'MUMBAI', lon: 72.9, lat: 19.1 },
  { name: 'DUBAI', lon: 55.3, lat: 25.2 },
  { name: 'ROTTERDAM', lon: 4.5, lat: 51.9 },
  { name: 'SYDNEY', lon: 151.2, lat: -33.9 },
];

const HQ = HUBS[0];
const DEG = Math.PI / 180;

function toVec3(lon: number, lat: number): [number, number, number] {
  const phi = lat * DEG;
  const lam = lon * DEG;
  const cosP = Math.cos(phi);
  return [cosP * Math.sin(lam), Math.sin(phi), cosP * Math.cos(lam)];
}

function slerpVec3(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
  lift: number
): [number, number, number] {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  const sinO = Math.sin(omega);
  let x: number;
  let y: number;
  let z: number;
  if (sinO < 1e-4) {
    x = a[0] * (1 - t) + b[0] * t;
    y = a[1] * (1 - t) + b[1] * t;
    z = a[2] * (1 - t) + b[2] * t;
  } else {
    const s1 = Math.sin((1 - t) * omega) / sinO;
    const s2 = Math.sin(t * omega) / sinO;
    x = a[0] * s1 + b[0] * s2;
    y = a[1] * s1 + b[1] * s2;
    z = a[2] * s1 + b[2] * s2;
  }
  const r = 1 + Math.sin(Math.PI * t) * lift;
  return [x * r, y * r, z * r];
}

const PRECOMP_DOTS = GLOBE_LAND_DOTS.map(([lon, lat]) => toVec3(lon, lat));
const PRECOMP_HUBS = HUBS.map((h) => ({ ...h, v: toVec3(h.lon, h.lat) }));
const PRECOMP_ARCS = PRECOMP_HUBS.slice(1).map((target, idx) => {
  const d = Math.hypot(
    target.v[0] - HQ.lon * 0,
    0
  );
  void d;
  const hqV = PRECOMP_HUBS[0].v;
  const dot = Math.max(-1, Math.min(1, hqV[0] * target.v[0] + hqV[1] * target.v[1] + hqV[2] * target.v[2]));
  const ang = Math.acos(dot);
  const lift = 0.08 + Math.min(0.28, ang * 0.16);
  const pts: [number, number, number][] = [];
  const segs = 36;
  for (let i = 0; i <= segs; i++) {
    pts.push(slerpVec3(hqV, target.v, i / segs, lift));
  }
  return { pts, speed: 0.22 + (idx % 3) * 0.055, phase: (idx * 0.17) % 1 };
});

export function TradeGlobe3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rotLon = -96 * DEG; // Center initially on Indonesia / Southeast Asia corridor
    let rotLat = 12 * DEG;
    let velLon = 0;
    let velLat = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;
    let startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      const size = Math.min(parent?.clientWidth || 480, 560);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return size;
    };

    let logicalSize = resize();
    let drawNowRef = (_now: number) => {};
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      logicalSize = resize();
      drawNowRef(performance.now());
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const project = (
      v: [number, number, number],
      radius: number,
      cx: number,
      cy: number,
      cosLon: number,
      sinLon: number,
      cosLat: number,
      sinLat: number
    ) => {
      // Rotate around Y (longitude)
      const x1 = v[0] * cosLon + v[2] * sinLon;
      const z1 = -v[0] * sinLon + v[2] * cosLon;
      const y1 = v[1];
      // Rotate around X (latitude)
      const y2 = y1 * cosLat - z1 * sinLat;
      const z2 = y1 * sinLat + z1 * cosLat;
      return {
        x: cx + x1 * radius,
        y: cy - y2 * radius,
        z: z2,
      };
    };

    const drawFrame = (now: number) => {
      const elapsed = Math.max(0, (now - startTime) * 0.001);
      const size = logicalSize;
      const cx = size / 2;
      const cy = size / 2;
      const radius = size * 0.39;

      if (!dragging) {
        if (!reducedMotion) {
          rotLon -= 0.0022;
        }
        rotLon += velLon;
        rotLat += velLat;
        velLon *= 0.94;
        velLat *= 0.94;
        // Softly return extreme latitudes
        if (rotLat > 0.85) rotLat *= 0.98;
        if (rotLat < -0.65) rotLat *= 0.98;
      }

      const cosLon = Math.cos(rotLon);
      const sinLon = Math.sin(rotLon);
      const cosLat = Math.cos(rotLat);
      const sinLat = Math.sin(rotLat);

      ctx.clearRect(0, 0, size, size);

      // 1. Outer ambient golden atmospheric halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.68, cx, cy, radius * 1.38);
      halo.addColorStop(0, 'rgba(226, 178, 68, 0.30)');
      halo.addColorStop(0.45, 'rgba(216, 165, 55, 0.12)');
      halo.addColorStop(1, 'rgba(216, 165, 55, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.38, 0, Math.PI * 2);
      ctx.fill();

      // 2. Subtle outer orbital ring
      ctx.save();
      ctx.strokeStyle = 'rgba(242, 207, 111, 0.24)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.14, radius * 1.14, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 3. Obsidian 3D sphere base shading
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.3,
        cy - radius * 0.32,
        radius * 0.08,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, 'rgba(28, 34, 48, 0.92)');
      sphereGrad.addColorStop(0.58, 'rgba(10, 13, 20, 0.94)');
      sphereGrad.addColorStop(1, 'rgba(4, 5, 8, 0.98)');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // 4. Fine golden-platinum Fresnel rim
      ctx.strokeStyle = 'rgba(242, 207, 111, 0.28)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // 5. Subtle graticule lines (latitude & longitude)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 0.75;
      for (const lat of [-30, 0, 30, 60]) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = project(toVec3(lon, lat), radius, cx, cy, cosLon, sinLon, cosLat, sinLat);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -75; lat <= 75; lat += 6) {
          const p = project(toVec3(lon, lat), radius, cx, cy, cosLon, sinLon, cosLat, sinLat);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // 6. Geographically accurate continent dot matrix
      for (let i = 0; i < PRECOMP_DOTS.length; i++) {
        const p = project(PRECOMP_DOTS[i], radius, cx, cy, cosLon, sinLon, cosLat, sinLat);
        if (p.z > -0.05) {
          const depth = Math.max(0, Math.min(1, (p.z + 0.05) / 1.05));
          const dotSize = 1.25 + depth * 1.3;
          const alpha = 0.22 + depth * 0.68;
          // Warm molten gold across front continents, platinum along limbs
          const isWarm = depth > 0.44;
          ctx.fillStyle = isWarm
            ? `rgba(242, 204, 108, ${alpha.toFixed(3)})`
            : `rgba(208, 214, 226, ${(alpha * 0.78).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, dotSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 7. Elevated golden great-circle trade arcs + animated cargo pulse packets
      for (const arc of PRECOMP_ARCS) {
        ctx.beginPath();
        let drawn = false;
        for (let i = 0; i < arc.pts.length; i++) {
          const p = project(arc.pts[i], radius, cx, cy, cosLon, sinLon, cosLat, sinLat);
          if (p.z > -0.08) {
            if (!drawn) {
              ctx.moveTo(p.x, p.y);
              drawn = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            drawn = false;
          }
        }
        ctx.strokeStyle = 'rgba(244, 211, 118, 0.58)';
        ctx.lineWidth = 1.45;
        ctx.stroke();

        // Animated pulse traveling along the arc (positive modulo safe against rAF timestamp skew)
        if (!reducedMotion && arc.pts.length > 1) {
          const rawT = elapsed * arc.speed + arc.phase;
          const t = ((rawT % 1) + 1) % 1;
          const idx = Math.max(0, Math.min(arc.pts.length - 1, Math.floor(t * (arc.pts.length - 1))));
          const pt = arc.pts[idx];
          if (pt) {
            const packet = project(pt, radius, cx, cy, cosLon, sinLon, cosLat, sinLat);
            if (packet.z > 0) {
              const glow = ctx.createRadialGradient(packet.x, packet.y, 0, packet.x, packet.y, 9);
              glow.addColorStop(0, 'rgba(255, 246, 208, 1)');
              glow.addColorStop(0.42, 'rgba(242, 207, 111, 0.85)');
              glow.addColorStop(1, 'rgba(242, 207, 111, 0)');
              ctx.fillStyle = glow;
              ctx.beginPath();
              ctx.arc(packet.x, packet.y, 9, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // 8. Global trade hub beacons & crisp typography labels
      for (const hub of PRECOMP_HUBS) {
        const p = project(hub.v, radius, cx, cy, cosLon, sinLon, cosLat, sinLat);
        if (p.z <= 0.08) continue;
        const alpha = Math.min(1, p.z * 1.45);

        if (hub.primary) {
          const pulse = reducedMotion ? 0.4 : (((elapsed * 0.85) % 1) + 1) % 1;
          const pulse2 = reducedMotion ? 0.7 : (((elapsed * 0.85 + 0.5) % 1) + 1) % 1;
          ctx.strokeStyle = `rgba(242, 207, 111, ${(1 - pulse) * 0.92})`;
          ctx.lineWidth = 1.65;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6 + pulse * 24, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255, 240, 190, ${(1 - pulse2) * 0.65})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6 + pulse2 * 24, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = '#fff7d6';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '700 10.5px ui-monospace, SFMono-Regular, monospace';
          ctx.fillStyle = `rgba(244, 214, 128, ${alpha.toFixed(2)})`;
          ctx.fillText(hub.name, p.x + 12, p.y + 4);
        } else {
          ctx.fillStyle = `rgba(242, 207, 111, ${(alpha * 0.96).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.1, 0, Math.PI * 2);
          ctx.fill();

          if (p.z > 0.35) {
            ctx.font = '600 9.5px ui-monospace, SFMono-Regular, monospace';
            ctx.fillStyle = `rgba(235, 239, 246, ${(alpha * 0.86).toFixed(2)})`;
            ctx.fillText(hub.name, p.x + 7, p.y + 3);
          }
        }
      }

      // 9. Tilted 3D orbital telemetry rings & orbiting golden satellite beacons
      const drawOrbitRing = (rx: number, ry: number, tilt: number, speed: number, color: string) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        if (!reducedMotion) {
          const ang = elapsed * speed;
          const sx = Math.cos(ang) * rx;
          const sy = Math.sin(ang) * ry;
          const sGlow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 7.5);
          sGlow.addColorStop(0, 'rgba(255, 249, 214, 1)');
          sGlow.addColorStop(0.45, 'rgba(242, 207, 111, 0.78)');
          sGlow.addColorStop(1, 'rgba(242, 207, 111, 0)');
          ctx.fillStyle = sGlow;
          ctx.beginPath();
          ctx.arc(sx, sy, 7.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      };
      drawOrbitRing(radius * 1.24, radius * 0.36, -0.34, 0.42, 'rgba(242, 207, 111, 0.18)');
      drawOrbitRing(radius * 1.18, radius * 0.28, 0.56, -0.31, 'rgba(220, 226, 238, 0.13)');

      rafId = requestAnimationFrame(drawFrame);
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velLon = 0;
      velLat = 0;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velLon = dx * 0.0065;
      velLat = dy * 0.0065;
      rotLon += velLon;
      rotLat = Math.max(-0.9, Math.min(0.9, rotLat + velLat));
    };

    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    drawNowRef = drawFrame;
    // Render frame 1 synchronously so the globe is visible immediately on load
    drawFrame(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D global commodity trade corridor globe centered on Jakarta, Indonesia"
      style={{
        display: 'block',
        cursor: 'grab',
        touchAction: 'none',
        marginInline: 'auto',
      }}
    />
  );
}
