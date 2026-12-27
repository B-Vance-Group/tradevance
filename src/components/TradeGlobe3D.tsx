'use client';

import { useEffect, useRef } from 'react';
import { geoGraticule10, geoOrthographic, geoPath, geoInterpolate } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';

interface Hub {
  name: string;
  lon: number;
  lat: number;
  primary?: boolean;
}

const HUBS: Hub[] = [
  { name: 'JAKARTA HQ', lon: 106.84, lat: -6.2, primary: true },
  { name: 'SINGAPORE', lon: 103.82, lat: 1.35 },
  { name: 'SHANGHAI', lon: 121.47, lat: 31.23 },
  { name: 'TOKYO', lon: 139.69, lat: 35.68 },
  { name: 'MUMBAI', lon: 72.88, lat: 19.08 },
  { name: 'DUBAI', lon: 55.27, lat: 25.2 },
  { name: 'ROTTERDAM', lon: 4.48, lat: 51.92 },
  { name: 'SYDNEY', lon: 151.21, lat: -33.87 },
];

const HQ = HUBS[0];

// Precompute accurate real-world landmass, borders & graticule once at module load
const topology = worldAtlas as unknown as Topology<{
  countries: GeometryCollection;
  land: GeometryCollection;
}>;
const landGeo = feature(topology, topology.objects.land);
const bordersGeo = mesh(topology, topology.objects.countries, (a, b) => a !== b);
const graticuleGeo = geoGraticule10();

// Precompute elevated great-circle trade corridors from Jakarta HQ
const TRADE_ARCS = HUBS.slice(1).map((target, idx) => {
  const interp = geoInterpolate([HQ.lon, HQ.lat], [target.lon, target.lat]);
  const coords: [number, number][] = [];
  const segs = 36;
  for (let i = 0; i <= segs; i++) {
    coords.push(interp(i / segs) as [number, number]);
  }
  return {
    target,
    coords,
    geo: { type: 'LineString' as const, coordinates: coords },
    speed: 0.22 + (idx % 3) * 0.055,
    phase: (idx * 0.17) % 1,
  };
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

    // d3-geo rotation [-lon, -lat, roll]: centers Indonesia / SE Asia front and center
    let rotLon = -104;
    let rotLat = 6;
    let velLon = 0;
    let velLat = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;
    const startTime = performance.now();

    const projection = geoOrthographic().clipAngle(90).precision(0.6);
    const path = geoPath(projection, ctx);

    const resize = () => {
      const parent = canvas.parentElement;
      const size = Math.min(parent?.clientWidth || 480, 550);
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

    // Helper: check if a [lon, lat] point faces the camera (front hemisphere)
    const isFront = (lon: number, lat: number) => {
      const rad = Math.PI / 180;
      const lam = lon * rad;
      const phi = lat * rad;
      const lam0 = -rotLon * rad;
      const phi0 = -rotLat * rad;
      const cosc =
        Math.sin(phi0) * Math.sin(phi) +
        Math.cos(phi0) * Math.cos(phi) * Math.cos(lam - lam0);
      return cosc > 0.04;
    };

    const drawFrame = (now: number) => {
      const elapsed = Math.max(0, (now - startTime) * 0.001);
      const isLight =
        typeof document !== 'undefined' &&
        document.documentElement.getAttribute('data-theme') === 'light';
      const size = logicalSize;
      const cx = size / 2;
      const cy = size / 2;
      const radius = size * 0.4;

      if (!dragging) {
        if (!reducedMotion) {
          rotLon -= 0.14;
        }
        rotLon += velLon;
        rotLat += velLat;
        velLon *= 0.93;
        velLat *= 0.93;
        if (rotLat > 50) rotLat *= 0.97;
        if (rotLat < -40) rotLat *= 0.97;
      }

      projection.scale(radius).translate([cx, cy]).rotate([rotLon, rotLat, 0]);
      ctx.clearRect(0, 0, size, size);

      // 1. Ambient atmospheric outer glow (gold aura; grounded soft drop-halo in Light Mode)
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius * 1.38);
      if (isLight) {
        halo.addColorStop(0, 'rgba(12, 24, 52, 0.24)');
        halo.addColorStop(0.45, 'rgba(196, 148, 42, 0.2)');
        halo.addColorStop(1, 'rgba(196, 148, 42, 0)');
      } else {
        halo.addColorStop(0, 'rgba(218, 170, 62, 0.26)');
        halo.addColorStop(0.48, 'rgba(28, 56, 112, 0.22)');
        halo.addColorStop(1, 'rgba(10, 20, 44, 0)');
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.38, 0, Math.PI * 2);
      ctx.fill();

      // 2. Subtle outer dotted compass ring
      ctx.save();
      ctx.strokeStyle = isLight ? 'rgba(138, 95, 12, 0.28)' : 'rgba(242, 207, 111, 0.24)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 3. Rich Deep Dark Navy 3D Ocean Sphere
      const oceanGrad = ctx.createRadialGradient(
        cx - radius * 0.32,
        cy - radius * 0.32,
        radius * 0.08,
        cx,
        cy,
        radius
      );
      oceanGrad.addColorStop(0, '#16294b');
      oceanGrad.addColorStop(0.52, '#0b162c');
      oceanGrad.addColorStop(1, '#050a14');
      ctx.fillStyle = oceanGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Clip interior features strictly to sphere disc
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // 4. Crisp Navy-Gold Latitude & Longitude Graticule
      ctx.beginPath();
      path(graticuleGeo);
      ctx.strokeStyle = 'rgba(160, 190, 235, 0.095)';
      ctx.lineWidth = 0.6;
      ctx.stroke();

      // 5. Real-World Landmass Fill (Brushed Gold on Deep Navy)
      const landGrad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
      landGrad.addColorStop(0, 'rgba(244, 212, 124, 0.42)');
      landGrad.addColorStop(0.5, 'rgba(216, 165, 55, 0.34)');
      landGrad.addColorStop(1, 'rgba(166, 118, 28, 0.28)');
      ctx.beginPath();
      path(landGeo);
      ctx.fillStyle = landGrad;
      ctx.fill();

      // 6. Subtle Country Borders for Atlas Clarity
      ctx.beginPath();
      path(bordersGeo);
      ctx.strokeStyle = 'rgba(248, 224, 150, 0.24)';
      ctx.lineWidth = 0.55;
      ctx.stroke();

      // 7. Crisp Luminous Gold Coastline Outlines
      ctx.beginPath();
      path(landGeo);
      ctx.strokeStyle = 'rgba(246, 216, 128, 0.92)';
      ctx.lineWidth = 0.95;
      ctx.lineJoin = 'round';
      ctx.stroke();

      // 8. Soft Specular Rim Light over Upper-Left Ocean for True 3D Depth
      const specGrad = ctx.createRadialGradient(
        cx - radius * 0.38,
        cy - radius * 0.38,
        0,
        cx - radius * 0.2,
        cy - radius * 0.2,
        radius * 0.95
      );
      specGrad.addColorStop(0, 'rgba(255, 244, 212, 0.11)');
      specGrad.addColorStop(0.45, 'rgba(105, 148, 220, 0.04)');
      specGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = specGrad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // 9. Great-Circle Golden Trade Arcs from Jakarta HQ
      for (const arc of TRADE_ARCS) {
        ctx.beginPath();
        path(arc.geo);
        ctx.strokeStyle = 'rgba(255, 226, 138, 0.72)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Traveling luminous cargo pulse dot
        if (!reducedMotion) {
          const rawT = elapsed * arc.speed + arc.phase;
          const t = ((rawT % 1) + 1) % 1;
          const idx = Math.max(0, Math.min(arc.coords.length - 1, Math.floor(t * (arc.coords.length - 1))));
          const pt = arc.coords[idx];
          if (pt && isFront(pt[0], pt[1])) {
            const xy = projection(pt);
            if (xy) {
              const g = ctx.createRadialGradient(xy[0], xy[1], 0, xy[0], xy[1], 8.5);
              g.addColorStop(0, 'rgba(255, 250, 224, 1)');
              g.addColorStop(0.45, 'rgba(242, 207, 111, 0.85)');
              g.addColorStop(1, 'rgba(242, 207, 111, 0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(xy[0], xy[1], 8.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      ctx.restore();

      // 10. Outer Golden-Navy Fresnel Rim
      ctx.strokeStyle = 'rgba(242, 207, 111, 0.42)';
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // 11. Trade Hub Beacons & Crisp Labels (with subtle dark pill backing for instant legibility)
      for (const hub of HUBS) {
        if (!isFront(hub.lon, hub.lat)) continue;
        const xy = projection([hub.lon, hub.lat]);
        if (!xy) continue;
        const [x, y] = xy;

        if (hub.primary) {
          const pulse = reducedMotion ? 0.35 : (((elapsed * 0.85) % 1) + 1) % 1;
          const pulse2 = reducedMotion ? 0.7 : (((elapsed * 0.85 + 0.5) % 1) + 1) % 1;
          ctx.strokeStyle = `rgba(255, 224, 128, ${(1 - pulse) * 0.92})`;
          ctx.lineWidth = 1.7;
          ctx.beginPath();
          ctx.arc(x, y, 5.5 + pulse * 24, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255, 245, 204, ${(1 - pulse2) * 0.6})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(x, y, 5.5 + pulse2 * 24, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = '#fff9de';
          ctx.beginPath();
          ctx.arc(x, y, 4.8, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '700 10px ui-monospace, SFMono-Regular, monospace';
          const tw = ctx.measureText(hub.name).width;
          ctx.fillStyle = 'rgba(5, 10, 20, 0.78)';
          ctx.fillRect(x + 9, y - 8, tw + 8, 15);
          ctx.fillStyle = '#f5d477';
          ctx.fillText(hub.name, x + 13, y + 3);
        } else {
          ctx.fillStyle = '#f5d477';
          ctx.beginPath();
          ctx.arc(x, y, 2.8, 0, Math.PI * 2);
          ctx.fill();

          ctx.font = '600 9px ui-monospace, SFMono-Regular, monospace';
          const tw = ctx.measureText(hub.name).width;
          ctx.fillStyle = 'rgba(5, 10, 20, 0.66)';
          ctx.fillRect(x + 5, y - 7, tw + 6, 13);
          ctx.fillStyle = '#f1f4fa';
          ctx.fillText(hub.name, x + 8, y + 2.5);
        }
      }

      // 12. Tilted 3D Orbital Telemetry Rings & Orbiting Satellites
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
          sGlow.addColorStop(0.45, 'rgba(242, 207, 111, 0.8)');
          sGlow.addColorStop(1, 'rgba(242, 207, 111, 0)');
          ctx.fillStyle = sGlow;
          ctx.beginPath();
          ctx.arc(sx, sy, 7.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      };
      drawOrbitRing(
        radius * 1.24,
        radius * 0.34,
        -0.34,
        0.42,
        isLight ? 'rgba(138, 95, 12, 0.25)' : 'rgba(242, 207, 111, 0.2)'
      );
      drawOrbitRing(
        radius * 1.18,
        radius * 0.26,
        0.56,
        -0.31,
        isLight ? 'rgba(15, 32, 68, 0.2)' : 'rgba(160, 190, 235, 0.16)'
      );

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
      velLon = dx * 0.32;
      velLat = -dy * 0.32;
      rotLon += velLon;
      rotLat = Math.max(-60, Math.min(60, rotLat + velLat));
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
      aria-label="Interactive 3D real-world Earth trade corridor globe in gold and dark navy centered on Jakarta, Indonesia"
      style={{
        display: 'block',
        cursor: 'grab',
        touchAction: 'none',
        marginInline: 'auto',
      }}
    />
  );
}
