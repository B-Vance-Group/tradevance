'use client';

import { useEffect, useRef } from 'react';
import { geoGraticule10, geoOrthographic, geoPath, geoInterpolate } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';

type PortKind = 'hq' | 'pol' | 'pod';

interface Port {
  id: string;
  name: string;
  lon: number;
  lat: number;
  kind: PortKind;
  priority: number; // higher wins label collision check
}

const PORTS: Port[] = [
  // HQ & Primary Indonesian Loading Ports (POL — Loading / Export Ports)
  { id: 'jakarta', name: 'JAKARTA (Tg. Priok)', lon: 106.88, lat: -6.11, kind: 'hq', priority: 100 },
  { id: 'surabaya', name: 'SURABAYA', lon: 112.73, lat: -7.2, kind: 'pol', priority: 70 },
  { id: 'semarang', name: 'SEMARANG', lon: 110.42, lat: -6.95, kind: 'pol', priority: 40 },
  { id: 'belawan', name: 'BELAWAN', lon: 98.69, lat: 3.79, kind: 'pol', priority: 60 },
  { id: 'dumai', name: 'DUMAI', lon: 101.45, lat: 1.68, kind: 'pol', priority: 55 },
  { id: 'palembang', name: 'PALEMBANG', lon: 104.76, lat: -2.99, kind: 'pol', priority: 35 },
  { id: 'banjarmasin', name: 'BANJARMASIN', lon: 114.59, lat: -3.32, kind: 'pol', priority: 45 },
  { id: 'balikpapan', name: 'BALIKPAPAN', lon: 116.83, lat: -1.27, kind: 'pol', priority: 65 },
  { id: 'morowali', name: 'MOROWALI', lon: 122.15, lat: -2.83, kind: 'pol', priority: 58 },
  { id: 'makassar', name: 'MAKASSAR', lon: 119.42, lat: -5.13, kind: 'pol', priority: 62 },
  { id: 'bitung', name: 'BITUNG', lon: 125.19, lat: 1.44, kind: 'pol', priority: 42 },

  // Southeast Asia Destination & Transshipment Hubs
  { id: 'singapore', name: 'SINGAPORE', lon: 103.82, lat: 1.26, kind: 'pod', priority: 95 },
  { id: 'portklang', name: 'PORT KLANG', lon: 101.39, lat: 3.0, kind: 'pod', priority: 48 },
  { id: 'hochiminh', name: 'HO CHI MINH', lon: 106.76, lat: 10.76, kind: 'pod', priority: 56 },
  { id: 'bangkok', name: 'LAEM CHABANG', lon: 100.88, lat: 13.08, kind: 'pod', priority: 46 },
  { id: 'manila', name: 'MANILA', lon: 120.96, lat: 14.59, kind: 'pod', priority: 60 },

  // East Asia Destination Ports
  { id: 'shanghai', name: 'SHANGHAI', lon: 121.47, lat: 31.23, kind: 'pod', priority: 92 },
  { id: 'ningbo', name: 'NINGBO', lon: 121.85, lat: 29.87, kind: 'pod', priority: 44 },
  { id: 'qingdao', name: 'QINGDAO', lon: 120.38, lat: 36.07, kind: 'pod', priority: 66 },
  { id: 'kaohsiung', name: 'KAOHSIUNG', lon: 120.28, lat: 22.62, kind: 'pod', priority: 50 },
  { id: 'busan', name: 'BUSAN', lon: 129.04, lat: 35.1, kind: 'pod', priority: 74 },
  { id: 'tokyo', name: 'TOKYO', lon: 139.77, lat: 35.62, kind: 'pod', priority: 90 },

  // South Asia Destination Ports
  { id: 'mumbai', name: 'MUMBAI', lon: 72.95, lat: 18.95, kind: 'pod', priority: 86 },
  { id: 'chennai', name: 'CHENNAI', lon: 80.29, lat: 13.08, kind: 'pod', priority: 64 },
  { id: 'colombo', name: 'COLOMBO', lon: 79.84, lat: 6.94, kind: 'pod', priority: 54 },
  { id: 'karachi', name: 'KARACHI', lon: 67.0, lat: 24.84, kind: 'pod', priority: 52 },

  // Middle East & Africa Destination Ports
  { id: 'dubai', name: 'DUBAI (Jebel Ali)', lon: 55.02, lat: 25.01, kind: 'pod', priority: 88 },
  { id: 'dammam', name: 'DAMMAM', lon: 50.2, lat: 26.44, kind: 'pod', priority: 49 },
  { id: 'jeddah', name: 'JEDDAH', lon: 39.17, lat: 21.48, kind: 'pod', priority: 68 },
  { id: 'portsaid', name: 'PORT SAID', lon: 32.3, lat: 31.26, kind: 'pod', priority: 63 },
  { id: 'mombasa', name: 'MOMBASA', lon: 39.66, lat: -4.05, kind: 'pod', priority: 66 },
  { id: 'durban', name: 'DURBAN', lon: 31.03, lat: -29.87, kind: 'pod', priority: 72 },

  // Europe Destination Ports
  { id: 'rotterdam', name: 'ROTTERDAM', lon: 4.48, lat: 51.92, kind: 'pod', priority: 90 },
  { id: 'hamburg', name: 'HAMBURG', lon: 9.99, lat: 53.55, kind: 'pod', priority: 68 },
  { id: 'antwerp', name: 'ANTWERP', lon: 4.4, lat: 51.22, kind: 'pod', priority: 45 },
  { id: 'marseille', name: 'MARSEILLE', lon: 5.36, lat: 43.3, kind: 'pod', priority: 58 },
  { id: 'istanbul', name: 'ISTANBUL', lon: 28.98, lat: 41.01, kind: 'pod', priority: 67 },

  // Oceania Destination Ports
  { id: 'sydney', name: 'SYDNEY', lon: 151.21, lat: -33.87, kind: 'pod', priority: 85 },
  { id: 'melbourne', name: 'MELBOURNE', lon: 144.96, lat: -37.82, kind: 'pod', priority: 55 },
  { id: 'fremantle', name: 'FREMANTLE', lon: 115.74, lat: -32.06, kind: 'pod', priority: 64 },

  // Americas Destination Ports
  { id: 'losangeles', name: 'LOS ANGELES', lon: -118.24, lat: 33.74, kind: 'pod', priority: 82 },
  { id: 'houston', name: 'HOUSTON', lon: -95.26, lat: 29.73, kind: 'pod', priority: 80 },
  { id: 'newyork', name: 'NEW YORK', lon: -74.01, lat: 40.68, kind: 'pod', priority: 84 },
  { id: 'santos', name: 'SANTOS', lon: -46.3, lat: -23.96, kind: 'pod', priority: 75 },
  { id: 'panama', name: 'PANAMA', lon: -79.55, lat: 8.95, kind: 'pod', priority: 62 },
];

const PORT_MAP = new Map(PORTS.map((p) => [p.id, p]));

// Rich real-world global maritime & commodity trade corridors (POL -> POD)
const ROUTE_PAIRS: [string, string][] = [
  // Jakarta (Tg. Priok) trunk routes
  ['jakarta', 'singapore'],
  ['jakarta', 'shanghai'],
  ['jakarta', 'tokyo'],
  ['jakarta', 'busan'],
  ['jakarta', 'mumbai'],
  ['jakarta', 'dubai'],
  ['jakarta', 'jeddah'],
  ['jakarta', 'rotterdam'],
  ['jakarta', 'hamburg'],
  ['jakarta', 'istanbul'],
  ['jakarta', 'sydney'],
  ['jakarta', 'fremantle'],
  ['jakarta', 'durban'],
  ['jakarta', 'mombasa'],
  ['jakarta', 'losangeles'],
  ['jakarta', 'houston'],
  ['jakarta', 'santos'],
  // Sumatra / Dumai / Belawan (Biofuels, UCO, CPO, Agri)
  ['dumai', 'singapore'],
  ['dumai', 'rotterdam'],
  ['dumai', 'mumbai'],
  ['belawan', 'chennai'],
  ['belawan', 'colombo'],
  ['belawan', 'karachi'],
  // Java / Surabaya / Semarang (Charcoal, Briquettes, Spices, General)
  ['surabaya', 'dubai'],
  ['surabaya', 'jeddah'],
  ['surabaya', 'qingdao'],
  ['surabaya', 'melbourne'],
  ['semarang', 'portklang'],
  // Kalimantan / Balikpapan / Banjarmasin (Coal, Energy, Bulk)
  ['balikpapan', 'shanghai'],
  ['balikpapan', 'tokyo'],
  ['balikpapan', 'kaohsiung'],
  ['banjarmasin', 'chennai'],
  // Sulawesi / Morowali / Makassar / Bitung (Minerals, Nickel, Spices, Cocoa)
  ['morowali', 'qingdao'],
  ['morowali', 'ningbo'],
  ['makassar', 'manila'],
  ['makassar', 'hochiminh'],
  ['makassar', 'sydney'],
  ['bitung', 'bangkok'],
  // European & Trans-Atlantic continuation
  ['singapore', 'portsaid'],
  ['portsaid', 'marseille'],
  ['portsaid', 'rotterdam'],
  ['rotterdam', 'newyork'],
  ['rotterdam', 'antwerp'],
  ['dubai', 'dammam'],
  ['losangeles', 'panama'],
  ['panama', 'houston'],
];

// Precompute accurate real-world landmass, borders & graticule
const topology = worldAtlas as unknown as Topology<{
  countries: GeometryCollection;
  land: GeometryCollection;
}>;
const landGeo = feature(topology, topology.objects.land);
const bordersGeo = mesh(topology, topology.objects.countries, (a, b) => a !== b);
const graticuleGeo = geoGraticule10();

const TRADE_ARCS = ROUTE_PAIRS.map(([fromId, toId], idx) => {
  const from = PORT_MAP.get(fromId);
  const to = PORT_MAP.get(toId);
  if (!from || !to) return null;
  const interp = geoInterpolate([from.lon, from.lat], [to.lon, to.lat]);
  const coords: [number, number][] = [];
  const segs = 28;
  for (let i = 0; i <= segs; i++) {
    coords.push(interp(i / segs) as [number, number]);
  }
  return {
    from,
    to,
    coords,
    geo: { type: 'LineString' as const, coordinates: coords },
    isPrimary: from.id === 'jakarta',
    speed: 0.16 + (idx % 4) * 0.045,
    phase: (idx * 0.13) % 1,
  };
}).filter((a): a is NonNullable<typeof a> => a !== null);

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

    let rotLon = -108; // Centers Indonesia & Indo-Pacific trade hub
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
          rotLon -= 0.13;
        }
        rotLon += velLon;
        rotLat += velLat;
        velLon *= 0.93;
        velLat *= 0.93;
        if (rotLat > 55) rotLat *= 0.97;
        if (rotLat < -45) rotLat *= 0.97;
      }

      projection.scale(radius).translate([cx, cy]).rotate([rotLon, rotLat, 0]);
      ctx.clearRect(0, 0, size, size);

      // 1. Ambient atmospheric outer halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius * 1.38);
      if (isLight) {
        halo.addColorStop(0, 'rgba(12, 24, 52, 0.24)');
        halo.addColorStop(0.45, 'rgba(196, 148, 42, 0.2)');
        halo.addColorStop(1, 'rgba(196, 148, 42, 0)');
      } else {
        halo.addColorStop(0, 'rgba(218, 170, 62, 0.26)');
        halo.addColorStop(0.48, 'rgba(28, 56, 112, 0.24)');
        halo.addColorStop(1, 'rgba(10, 20, 44, 0)');
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.38, 0, Math.PI * 2);
      ctx.fill();

      // 2. Dotted compass ring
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
      oceanGrad.addColorStop(0, '#162a4e');
      oceanGrad.addColorStop(0.54, '#0b162c');
      oceanGrad.addColorStop(1, '#040812');
      ctx.fillStyle = oceanGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Clip interior features to sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // 4. Graticule lines
      ctx.beginPath();
      path(graticuleGeo);
      ctx.strokeStyle = 'rgba(160, 190, 235, 0.09)';
      ctx.lineWidth = 0.55;
      ctx.stroke();

      // 5. Real-world landmass brushed gold fill
      const landGrad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
      landGrad.addColorStop(0, 'rgba(244, 212, 124, 0.42)');
      landGrad.addColorStop(0.5, 'rgba(216, 165, 55, 0.32)');
      landGrad.addColorStop(1, 'rgba(166, 118, 28, 0.25)');
      ctx.beginPath();
      path(landGeo);
      ctx.fillStyle = landGrad;
      ctx.fill();

      // 6. Subtle country borders
      ctx.beginPath();
      path(bordersGeo);
      ctx.strokeStyle = 'rgba(248, 224, 150, 0.22)';
      ctx.lineWidth = 0.5;
      ctx.stroke();

      // 7. Crisp golden coastline outlines
      ctx.beginPath();
      path(landGeo);
      ctx.strokeStyle = 'rgba(246, 216, 128, 0.92)';
      ctx.lineWidth = 0.95;
      ctx.lineJoin = 'round';
      ctx.stroke();

      // 8. Specular 3D rim light
      const specGrad = ctx.createRadialGradient(
        cx - radius * 0.38,
        cy - radius * 0.38,
        0,
        cx - radius * 0.2,
        cy - radius * 0.2,
        radius * 0.95
      );
      specGrad.addColorStop(0, 'rgba(255, 244, 212, 0.1)');
      specGrad.addColorStop(0.45, 'rgba(105, 148, 220, 0.04)');
      specGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = specGrad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // 9. Global great-circle trade routes (POL -> POD)
      for (let i = 0; i < TRADE_ARCS.length; i++) {
        const arc = TRADE_ARCS[i];
        ctx.beginPath();
        path(arc.geo);
        ctx.strokeStyle = arc.isPrimary
          ? 'rgba(255, 226, 138, 0.62)'
          : 'rgba(125, 211, 252, 0.32)';
        ctx.lineWidth = arc.isPrimary ? 1.25 : 0.85;
        ctx.stroke();

        // Animated cargo pulse packets (staggered across routes)
        if (!reducedMotion && (arc.isPrimary || i % 2 === 0)) {
          const rawT = elapsed * arc.speed + arc.phase;
          const t = ((rawT % 1) + 1) % 1;
          const idx = Math.max(
            0,
            Math.min(arc.coords.length - 1, Math.floor(t * (arc.coords.length - 1)))
          );
          const pt = arc.coords[idx];
          if (pt && isFront(pt[0], pt[1])) {
            const xy = projection(pt);
            if (xy) {
              const g = ctx.createRadialGradient(xy[0], xy[1], 0, xy[0], xy[1], 6.5);
              g.addColorStop(0, arc.isPrimary ? 'rgba(255, 250, 224, 1)' : 'rgba(224, 242, 254, 0.95)');
              g.addColorStop(0.45, arc.isPrimary ? 'rgba(242, 207, 111, 0.82)' : 'rgba(125, 211, 252, 0.65)');
              g.addColorStop(1, 'rgba(242, 207, 111, 0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(xy[0], xy[1], 6.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      ctx.restore();

      // 10. Outer golden-navy Fresnel rim
      ctx.strokeStyle = 'rgba(242, 207, 111, 0.44)';
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // 11. Draw ALL visible port markers first (distinct POL gold vs POD icy-cyan)
      const visiblePorts: { port: Port; x: number; y: number }[] = [];
      for (const port of PORTS) {
        if (!isFront(port.lon, port.lat)) continue;
        const xy = projection([port.lon, port.lat]);
        if (!xy) continue;
        visiblePorts.push({ port, x: xy[0], y: xy[1] });
      }

      for (const { port, x, y } of visiblePorts) {
        if (port.kind === 'hq') {
          const pulse = reducedMotion ? 0.35 : (((elapsed * 0.85) % 1) + 1) % 1;
          const pulse2 = reducedMotion ? 0.7 : (((elapsed * 0.85 + 0.5) % 1) + 1) % 1;
          ctx.strokeStyle = `rgba(255, 224, 128, ${(1 - pulse) * 0.92})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(x, y, 5 + pulse * 22, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255, 245, 204, ${(1 - pulse2) * 0.58})`;
          ctx.lineWidth = 1.05;
          ctx.beginPath();
          ctx.arc(x, y, 5 + pulse2 * 22, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = '#fff9de';
          ctx.beginPath();
          ctx.arc(x, y, 4.4, 0, Math.PI * 2);
          ctx.fill();
        } else if (port.kind === 'pol') {
          ctx.fillStyle = '#f5c542';
          ctx.beginPath();
          ctx.arc(x, y, 2.7, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(5, 10, 20, 0.75)';
          ctx.lineWidth = 0.7;
          ctx.stroke();
        } else {
          ctx.fillStyle = '#93d8fa';
          ctx.beginPath();
          ctx.arc(x, y, 2.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 12. Smart collision-avoidance port labels (highest priority ports never overlap)
      visiblePorts.sort((a, b) => b.port.priority - a.port.priority);
      const placedBoxes: { x1: number; y1: number; x2: number; y2: number }[] = [];
      for (const { port, x, y } of visiblePorts) {
        if (port.priority < 52 && size < 440) continue;
        ctx.font =
          port.kind === 'hq'
            ? '700 9.5px ui-monospace, SFMono-Regular, monospace'
            : '600 8.2px ui-monospace, SFMono-Regular, monospace';
        const tw = ctx.measureText(port.name).width;
        const padX = port.kind === 'hq' ? 10 : 6;
        const h = port.kind === 'hq' ? 14 : 11.5;
        const box = { x1: x + 6, y1: y - h / 2, x2: x + 6 + tw + padX, y2: y + h / 2 };

        // Skip if colliding with already placed higher-priority label
        const collides = placedBoxes.some(
          (b) => !(box.x2 + 2 < b.x1 || box.x1 > b.x2 + 2 || box.y2 + 1 < b.y1 || box.y1 > b.y2 + 1)
        );
        if (collides) continue;
        // Skip if wildly outside globe container
        if (box.x2 > size - 4 || box.x1 < 4 || box.y1 < 4 || box.y2 > size - 4) continue;

        placedBoxes.push(box);
        ctx.fillStyle =
          port.kind === 'hq' ? 'rgba(5, 10, 20, 0.86)' : 'rgba(5, 10, 20, 0.68)';
        ctx.fillRect(box.x1, box.y1, box.x2 - box.x1, box.y2 - box.y1);
        ctx.fillStyle =
          port.kind === 'hq' ? '#f5d477' : port.kind === 'pol' ? '#fde68a' : '#e0f2fe';
        ctx.fillText(port.name, box.x1 + (port.kind === 'hq' ? 5 : 3), y + 3);
      }

      // 13. Tilted 3D Orbital Telemetry Rings & Satellites
      const drawOrbitRing = (rx: number, ry: number, tilt: number, speed: number, color: string) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        if (!reducedMotion) {
          const ang = elapsed * speed;
          const sx = Math.cos(ang) * rx;
          const sy = Math.sin(ang) * ry;
          const sGlow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 7);
          sGlow.addColorStop(0, 'rgba(255, 249, 214, 1)');
          sGlow.addColorStop(0.45, 'rgba(242, 207, 111, 0.8)');
          sGlow.addColorStop(1, 'rgba(242, 207, 111, 0)');
          ctx.fillStyle = sGlow;
          ctx.beginPath();
          ctx.arc(sx, sy, 7, 0, Math.PI * 2);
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
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D Earth showing Indonesian loading ports, global destination hubs, and maritime trade corridors"
        style={{
          display: 'block',
          cursor: 'grab',
          touchAction: 'none',
          marginInline: 'auto',
        }}
      />
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '0.5rem 1.1rem',
          marginTop: '-0.25rem',
          marginBottom: '0.45rem',
          fontFamily: 'var(--font-mono), monospace',
          fontSize: '0.62rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          opacity: 0.88,
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ width: 7, height: 7, borderRadius: 99, background: '#f5c542', display: 'inline-block' }} />
          Loading Ports (ID) · 11
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ width: 7, height: 7, borderRadius: 99, background: '#93d8fa', display: 'inline-block' }} />
          Global Hubs (POD) · 34
        </span>
      </div>
    </div>
  );
}
