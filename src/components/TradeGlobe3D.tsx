'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { geoGraticule10, geoOrthographic, geoPath, geoInterpolate } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Clock,
  Lock,
  RotateCcw,
  Search,
  Ship,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import worldAtlas from 'world-atlas/countries-110m.json';
import { usePreferences } from './PreferencesProvider';
import {
  DIVISION_FILTERS,
  DIVISION_STROKE,
  estimateSeaNm,
  getCarriersForRoute,
  getRouteDocs,
  PORT_MAP,
  PORTS,
  ROUTES,
  type DivisionKey,
  type NetworkScope,
  type Port,
  type RouteDef,
} from '@/lib/tradeRoutes';
import styles from './TradeGlobe3D.module.css';

const REGIONS = [
  { id: 'all', label: 'ALL', lon: -20, lat: -10, zoom: 1.0 },
  { id: 'asia', label: 'ASIA', lon: -108, lat: -18, zoom: 1.65 },
  { id: 'id', label: 'ID', lon: -113, lat: 3.5, zoom: 2.75 },
  { id: 'me', label: 'ME', lon: -50, lat: -22, zoom: 2.1 },
  { id: 'af', label: 'AF', lon: -18, lat: 0, zoom: 1.55 },
  { id: 'eu', label: 'EU', lon: -10, lat: -46, zoom: 2.0 },
  { id: 'am', label: 'AM', lon: 84, lat: -10, zoom: 1.35 },
  { id: 'au', label: 'AU', lon: -140, lat: 26, zoom: 1.85 },
] as const;

const QUICK_HUBS: { id: string; label: string; region: string; zoom: number }[] = [
  { id: 'singapore', label: 'Singapore', region: 'asia', zoom: 1.9 },
  { id: 'dubai', label: 'Dubai', region: 'me', zoom: 2.0 },
  { id: 'rotterdam', label: 'Rotterdam', region: 'eu', zoom: 2.0 },
  { id: 'shanghai', label: 'Shanghai', region: 'asia', zoom: 1.85 },
  { id: 'jakarta', label: 'Jakarta', region: 'id', zoom: 2.65 },
];

const topology = worldAtlas as unknown as Topology<{
  countries: GeometryCollection;
  land: GeometryCollection;
}>;
const landGeo = feature(topology, topology.objects.land);
const bordersGeo = mesh(topology, topology.objects.countries, (a, b) => a !== b);
const graticuleGeo = geoGraticule10();

interface TradeArc extends RouteDef {
  key: string;
  from: Port;
  to: Port;
  coords: [number, number][];
  geo: { type: 'LineString'; coordinates: [number, number][] };
  touchesIndonesia: boolean;
  speed: number;
  phase: number;
  distanceNm: number;
}

const TRADE_ARCS: TradeArc[] = ROUTES.map((route, idx) => {
  const from = PORT_MAP.get(route.fromId);
  const to = PORT_MAP.get(route.toId);
  if (!from || !to) return null;
  const interp = geoInterpolate([from.lon, from.lat], [to.lon, to.lat]);
  const coords: [number, number][] = [];
  const segs = 28;
  for (let i = 0; i <= segs; i++) {
    coords.push(interp(i / segs) as [number, number]);
  }
  return {
    ...route,
    key: `${route.fromId}__${route.toId}`,
    from,
    to,
    coords,
    geo: { type: 'LineString' as const, coordinates: coords },
    touchesIndonesia: from.region === 'id' || to.region === 'id',
    speed: 0.14 + (idx % 4) * 0.04,
    phase: (idx * 0.13) % 1,
    distanceNm: estimateSeaNm(from, to, route.seaFactor ?? 1.2),
  };
}).filter((a): a is TradeArc => a !== null);

const ID_PORT_COUNT = PORTS.filter((p) => p.region === 'id').length;
const GLOBAL_PORT_COUNT = PORTS.length - ID_PORT_COUNT;

const MIN_ZOOM = 1.0;
const MAX_ZOOM = 3.6;

function formatLocalPortTime(tz: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZoneName: 'short',
    }).format(new Date());
  } catch {
    return 'UTC';
  }
}

export interface TradeGlobe3DProps {
  onPortOpenChange?: (open: boolean) => void;
}

export function TradeGlobe3D({ onPortOpenChange }: TradeGlobe3DProps) {
  const { lang } = usePreferences();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedPort, setSelectedPort] = useState<Port | null>(null);
  const [selectedRouteKey, setSelectedRouteKey] = useState<string | null>(null);
  const [routeSearch, setRouteSearch] = useState<string>('');
  const [activeRegion, setActiveRegion] = useState<string>('all');
  const [activeDivision, setActiveDivision] = useState<DivisionKey>('all');
  const [networkScope, setNetworkScope] = useState<NetworkScope>('all');
  const [zoomLabel, setZoomLabel] = useState<string>('1.0×');
  const [localClock, setLocalClock] = useState<string>('');

  useEffect(() => {
    onPortOpenChange?.(Boolean(selectedPort));
  }, [selectedPort, onPortOpenChange]);

  useEffect(() => {
    if (!selectedPort) {
      setLocalClock('');
      return;
    }
    const update = () => setLocalClock(formatLocalPortTime(selectedPort.tz));
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, [selectedPort]);

  const GLOBE_STATE_KEY = 'tvg_globe_state';
  const hydratedRef = useRef(false);

  const cameraRef = useRef({
    targetLon: -106.8,
    targetLat: 6.2,
    targetZoom: 1.0,
    autoSpin: true,
    selectedId: null as string | null,
    selectedRouteKey: null as string | null,
    division: 'all' as DivisionKey,
    scope: 'all' as NetworkScope,
  });

  // Restore last opened globe view when returning via browser Back button
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(GLOBE_STATE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as {
          portId?: string | null;
          routeKey?: string | null;
          region?: string;
          division?: DivisionKey;
          scope?: NetworkScope;
          lon?: number;
          lat?: number;
          zoom?: number;
        };
        if (saved.region) setActiveRegion(saved.region);
        if (saved.division) {
          setActiveDivision(saved.division);
          cameraRef.current.division = saved.division;
        }
        if (saved.scope) {
          setNetworkScope(saved.scope);
          cameraRef.current.scope = saved.scope;
        }
        if (saved.portId) {
          const p = PORT_MAP.get(saved.portId);
          if (p) {
            setSelectedPort(p);
            cameraRef.current.selectedId = p.id;
            cameraRef.current.autoSpin = false;
            if (saved.routeKey && TRADE_ARCS.some((a) => a.key === saved.routeKey)) {
              setSelectedRouteKey(saved.routeKey);
              cameraRef.current.selectedRouteKey = saved.routeKey;
            }
            if (typeof saved.lon === 'number') cameraRef.current.targetLon = saved.lon;
            if (typeof saved.lat === 'number') cameraRef.current.targetLat = saved.lat;
            if (typeof saved.zoom === 'number') {
              cameraRef.current.targetZoom = saved.zoom;
              setZoomLabel(`${saved.zoom.toFixed(1)}×`);
            }
          }
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      hydratedRef.current = true;
    }
  }, []);

  useEffect(() => {
    cameraRef.current.selectedId = selectedPort?.id || null;
  }, [selectedPort]);

  useEffect(() => {
    cameraRef.current.selectedRouteKey = selectedRouteKey;
  }, [selectedRouteKey]);

  useEffect(() => {
    cameraRef.current.division = activeDivision;
  }, [activeDivision]);

  useEffect(() => {
    cameraRef.current.scope = networkScope;
  }, [networkScope]);

  // Persist current explorer state for Back navigation from /contact/ or /tools/
  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      if (!selectedPort) {
        window.sessionStorage.removeItem(GLOBE_STATE_KEY);
        return;
      }
      window.sessionStorage.setItem(
        GLOBE_STATE_KEY,
        JSON.stringify({
          portId: selectedPort.id,
          routeKey: selectedRouteKey,
          region: activeRegion,
          division: activeDivision,
          scope: networkScope,
          lon: cameraRef.current.targetLon,
          lat: cameraRef.current.targetLat,
          zoom: cameraRef.current.targetZoom,
        })
      );
    } catch {
      // ignore storage errors
    }
  }, [selectedPort, selectedRouteKey, activeRegion, activeDivision, networkScope]);

  const matchesScope = (arc: TradeArc, scope: NetworkScope) => {
    if (scope === 'cross') return !arc.touchesIndonesia;
    if (scope === 'indonesia') return arc.touchesIndonesia;
    return true;
  };

  const linkedRoutes = useMemo(() => {
    if (!selectedPort) return [];
    return TRADE_ARCS.filter((arc) => {
      const touchesPort = arc.from.id === selectedPort.id || arc.to.id === selectedPort.id;
      const matchesDiv = activeDivision === 'all' || arc.divisions.includes(activeDivision);
      const inScope = matchesScope(arc, networkScope);
      return touchesPort && matchesDiv && inScope;
    }).map((arc) => {
      const peer = arc.from.id === selectedPort.id ? arc.to : arc.from;
      return { arc, peer };
    });
  }, [selectedPort, activeDivision, networkScope]);

  const filteredLinkedRoutes = useMemo(() => {
    const q = routeSearch.trim().toLowerCase();
    if (!q) return linkedRoutes;
    return linkedRoutes.filter(
      ({ peer, arc }) =>
        peer.name.toLowerCase().includes(q) ||
        peer.country.toLowerCase().includes(q) ||
        arc.divisions.some((d) => d.includes(q)) ||
        arc.incoterms.toLowerCase().includes(q)
    );
  }, [linkedRoutes, routeSearch]);

  const activeRouteDetail = useMemo(() => {
    if (!selectedRouteKey) return null;
    const arc = TRADE_ARCS.find((a) => a.key === selectedRouteKey);
    if (!arc) return null;
    return {
      arc,
      carriers: getCarriersForRoute(arc.from, arc.to, arc.divisions),
      docs: getRouteDocs(arc.divisions, lang),
    };
  }, [selectedRouteKey, lang]);

  const activeRouteCount = useMemo(
    () =>
      TRADE_ARCS.filter(
        (a) =>
          (activeDivision === 'all' || a.divisions.includes(activeDivision)) &&
          matchesScope(a, networkScope)
      ).length,
    [activeDivision, networkScope]
  );

  const openQuickHub = (hub: (typeof QUICK_HUBS)[number]) => {
    const port = PORT_MAP.get(hub.id);
    if (!port) return;
    setActiveRegion(hub.region);
    setActiveDivision('all');
    setNetworkScope('all');
    setSelectedPort(port);
    setSelectedRouteKey(null);
    setRouteSearch('');
    cameraRef.current.targetLon = -port.lon;
    cameraRef.current.targetLat = -port.lat;
    cameraRef.current.targetZoom = hub.zoom;
    cameraRef.current.autoSpin = false;
    setZoomLabel(`${hub.zoom.toFixed(1)}×`);
  };

  const handleSelectRoute = (arc: TradeArc) => {
    setSelectedRouteKey(arc.key);
    const mid = arc.coords[Math.floor(arc.coords.length / 2)];
    if (mid) {
      cameraRef.current.targetLon = -mid[0];
      cameraRef.current.targetLat = -mid[1];
      const targetZ = arc.distanceNm > 4000 ? 1.2 : arc.distanceNm > 1800 ? 1.65 : 2.25;
      cameraRef.current.targetZoom = targetZ;
      setZoomLabel(`${targetZ.toFixed(1)}×`);
      cameraRef.current.autoSpin = false;
    }
  };

  const jumpRegion = (r: (typeof REGIONS)[number]) => {
    setActiveRegion(r.id);
    cameraRef.current.targetLon = r.lon;
    cameraRef.current.targetLat = r.lat;
    cameraRef.current.targetZoom = r.zoom;
    cameraRef.current.autoSpin = r.id === 'all' && !cameraRef.current.selectedId;
    setZoomLabel(`${r.zoom.toFixed(1)}×`);
  };

  const adjustZoom = (delta: number) => {
    const next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, cameraRef.current.targetZoom + delta));
    cameraRef.current.targetZoom = next;
    cameraRef.current.autoSpin =
      next <= 1.05 && activeRegion === 'all' && !cameraRef.current.selectedId;
    setZoomLabel(`${next.toFixed(1)}×`);
  };

  const resetView = () => {
    setSelectedPort(null);
    setSelectedRouteKey(null);
    setRouteSearch('');
    setActiveRegion('all');
    setActiveDivision('all');
    setNetworkScope('all');
    try {
      window.sessionStorage.removeItem(GLOBE_STATE_KEY);
    } catch {
      // ignore storage errors
    }
    cameraRef.current.targetLon = -106.8;
    cameraRef.current.targetLat = 6.2;
    cameraRef.current.targetZoom = 1.0;
    cameraRef.current.autoSpin = true;
    setZoomLabel('1.0×');
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rotLon = cameraRef.current.targetLon;
    let rotLat = cameraRef.current.targetLat;
    let zoom = cameraRef.current.targetZoom;
    let velLon = 0;
    let velLat = 0;
    let dragging = false;
    let dragDist = 0;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;
    const startTime = performance.now();

    const projection = geoOrthographic().clipAngle(90).precision(0.6);
    const path = geoPath(projection, ctx);

    let lastRenderedPorts: { port: Port; x: number; y: number }[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      const pw = parent?.clientWidth || 480;
      const isNarrow = window.innerWidth < 640;
      const size = isNarrow ? Math.min(Math.max(260, pw - 24), 360) : Math.min(pw, 560);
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
      const cam = cameraRef.current;
      const divFilter = cam.division;
      const scopeFilter = cam.scope;
      const selId = cam.selectedId;
      const selRouteKey = cam.selectedRouteKey;
      const size = logicalSize;
      const cx = size / 2;
      const cy = size / 2;
      const baseRadius = size * 0.4;
      const radius = baseRadius * zoom;

      zoom += (cam.targetZoom - zoom) * 0.1;

      if (!dragging) {
        if (cam.autoSpin && !reducedMotion && !selId) {
          if (elapsed > 1.5) {
            cam.targetLon -= 0.095;
          }
          rotLon = cam.targetLon;
          rotLat += (cam.targetLat - rotLat) * 0.08;
        } else {
          const dLon = ((cam.targetLon - rotLon + 540) % 360) - 180;
          if (Math.abs(velLon) > 0.01 || Math.abs(velLat) > 0.01) {
            rotLon += velLon;
            rotLat = Math.max(-60, Math.min(60, rotLat + velLat));
            cam.targetLon = rotLon;
            cam.targetLat = rotLat;
            velLon *= 0.9;
            velLat *= 0.9;
          } else {
            rotLon += dLon * 0.085;
            rotLat += (cam.targetLat - rotLat) * 0.085;
          }
        }
      }

      projection.scale(radius).translate([cx, cy]).rotate([rotLon, rotLat, 0]);
      ctx.clearRect(0, 0, size, size);

      // Ambient halo
      const haloR = Math.min(size * 0.5, baseRadius * 1.24);
      const halo = ctx.createRadialGradient(cx, cy, baseRadius * 0.65, cx, cy, haloR);
      if (isLight) {
        halo.addColorStop(0, 'rgba(12, 24, 52, 0.2)');
        halo.addColorStop(0.5, 'rgba(196, 148, 42, 0.18)');
        halo.addColorStop(1, 'rgba(196, 148, 42, 0)');
      } else {
        halo.addColorStop(0, 'rgba(218, 170, 62, 0.24)');
        halo.addColorStop(0.5, 'rgba(28, 56, 112, 0.22)');
        halo.addColorStop(1, 'rgba(10, 20, 44, 0)');
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
      ctx.fill();

      const viewR = baseRadius * 1.1;
      ctx.save();
      if (zoom > 1.08) {
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(viewR, radius), 0, Math.PI * 2);
        ctx.clip();
      }

      if (zoom < 1.15) {
        ctx.save();
        ctx.strokeStyle = isLight ? 'rgba(138, 95, 12, 0.28)' : 'rgba(242, 207, 111, 0.24)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 7]);
        ctx.beginPath();
        ctx.arc(cx, cy, baseRadius * 1.11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Ocean sphere
      const oceanGrad = ctx.createRadialGradient(
        cx - radius * 0.3,
        cy - radius * 0.3,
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

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Graticule
      ctx.beginPath();
      path(graticuleGeo);
      ctx.strokeStyle = 'rgba(160, 190, 235, 0.095)';
      ctx.lineWidth = 0.55;
      ctx.stroke();

      // Brushed gold continents
      const landGrad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
      landGrad.addColorStop(0, 'rgba(244, 212, 124, 0.42)');
      landGrad.addColorStop(0.5, 'rgba(216, 165, 55, 0.32)');
      landGrad.addColorStop(1, 'rgba(166, 118, 28, 0.25)');
      ctx.beginPath();
      path(landGeo);
      ctx.fillStyle = landGrad;
      ctx.fill();

      ctx.beginPath();
      path(bordersGeo);
      ctx.strokeStyle = 'rgba(248, 224, 150, 0.22)';
      ctx.lineWidth = 0.5;
      ctx.stroke();

      ctx.beginPath();
      path(landGeo);
      ctx.strokeStyle = 'rgba(246, 216, 128, 0.92)';
      ctx.lineWidth = zoom > 1.8 ? 1.15 : 0.9;
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Trade routes — clean, balanced neutral rendering (never tangled spaghetti!)
      const activePortIds = new Set<string>();
      const selRouteArc = selRouteKey
        ? TRADE_ARCS.find((a) => a.key === selRouteKey) || null
        : null;

      for (let i = 0; i < TRADE_ARCS.length; i++) {
        const arc = TRADE_ARCS[i];
        const inScope =
          scopeFilter === 'all' ||
          (scopeFilter === 'cross' ? !arc.touchesIndonesia : arc.touchesIndonesia);
        const matchesDiv =
          inScope && (divFilter === 'all' || arc.divisions.includes(divFilter));
        if (matchesDiv) {
          activePortIds.add(arc.from.id);
          activePortIds.add(arc.to.id);
        }
        const isExactRoute = selRouteKey ? arc.key === selRouteKey : false;
        const connected = selId ? arc.from.id === selId || arc.to.id === selId : true;
        const highlighted = selRouteKey ? isExactRoute : matchesDiv && connected;

        ctx.beginPath();
        path(arc.geo);
        if (selRouteKey) {
          if (isExactRoute) {
            ctx.strokeStyle = 'rgba(255, 236, 153, 1)';
            ctx.lineWidth = 2.6;
          } else {
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.045)';
            ctx.lineWidth = 0.35;
          }
        } else if (!matchesDiv) {
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.04)';
          ctx.lineWidth = 0.35;
        } else if (selId && connected) {
          ctx.strokeStyle =
            divFilter !== 'all'
              ? DIVISION_STROKE[divFilter].line
              : 'rgba(255, 232, 148, 0.92)';
          ctx.lineWidth = 1.9;
        } else if (selId && !connected) {
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.055)';
          ctx.lineWidth = 0.38;
        } else if (divFilter !== 'all') {
          ctx.strokeStyle = arc.trunk
            ? DIVISION_STROKE[divFilter].line
            : DIVISION_STROKE[divFilter].line.replace(/0\.\d+\)$/, '0.32)');
          ctx.lineWidth = arc.trunk ? 1.35 : 0.65;
        } else if (arc.trunk) {
          ctx.strokeStyle = arc.touchesIndonesia
            ? 'rgba(255, 226, 138, 0.56)'
            : 'rgba(147, 216, 250, 0.44)';
          ctx.lineWidth = 1.15;
        } else {
          ctx.strokeStyle = arc.touchesIndonesia
            ? 'rgba(245, 205, 108, 0.14)'
            : 'rgba(147, 216, 250, 0.13)';
          ctx.lineWidth = 0.52;
        }
        ctx.stroke();

        // Keep pulse packets sleek: exact route, selected port, or global trunks only
        const showPulse =
          !reducedMotion &&
          highlighted &&
          (isExactRoute || Boolean(selId) || (arc.trunk && i % 2 === 0));
        if (showPulse) {
          const speedMult = isExactRoute ? 1.65 : 1;
          const rawT = elapsed * arc.speed * speedMult + arc.phase;
          const t = ((rawT % 1) + 1) % 1;
          const idx = Math.max(
            0,
            Math.min(arc.coords.length - 1, Math.floor(t * (arc.coords.length - 1)))
          );
          const pt = arc.coords[idx];
          if (pt && isFront(pt[0], pt[1])) {
            const xy = projection(pt);
            if (xy) {
              const pulseR = isExactRoute ? 8.8 : selId ? 7.0 : 5.6;
              const g = ctx.createRadialGradient(xy[0], xy[1], 0, xy[0], xy[1], pulseR);
              g.addColorStop(0, 'rgba(255, 252, 235, 1)');
              g.addColorStop(
                0.45,
                isExactRoute
                  ? 'rgba(255, 220, 96, 0.95)'
                  : divFilter !== 'all'
                  ? DIVISION_STROKE[divFilter].glow
                  : arc.touchesIndonesia || selId
                  ? 'rgba(242, 207, 111, 0.85)'
                  : 'rgba(125, 211, 252, 0.72)'
              );
              g.addColorStop(1, 'rgba(242, 207, 111, 0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(xy[0], xy[1], pulseR, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      ctx.restore(); // sphere clip

      // Port markers
      const visiblePorts: { port: Port; x: number; y: number; active: boolean }[] = [];
      for (const port of PORTS) {
        if (!isFront(port.lon, port.lat)) continue;
        const xy = projection([port.lon, port.lat]);
        if (!xy) continue;
        const [x, y] = xy;
        if (Math.hypot(x - cx, y - cy) > Math.min(viewR, radius) - 2) continue;
        const inSelRoute = selRouteArc
          ? port.id === selRouteArc.from.id || port.id === selRouteArc.to.id
          : false;
        const active = selRouteArc
          ? inSelRoute
          : activePortIds.has(port.id) || port.id === selId;
        visiblePorts.push({ port, x, y, active });
      }
      lastRenderedPorts = visiblePorts.map(({ port, x, y }) => ({ port, x, y }));

      for (const { port, x, y, active } of visiblePorts) {
        const isSel =
          port.id === selId ||
          (selRouteArc ? port.id === selRouteArc.from.id || port.id === selRouteArc.to.id : false);
        ctx.save();
        if (!active) ctx.globalAlpha = 0.2;
        if (port.kind === 'hq' || isSel) {
          const pulse = reducedMotion ? 0.35 : (((elapsed * 0.85) % 1) + 1) % 1;
          ctx.strokeStyle = isSel
            ? `rgba(255, 234, 150, ${(1 - pulse) * 0.95})`
            : `rgba(255, 224, 128, ${(1 - pulse) * 0.85})`;
          ctx.lineWidth = isSel ? 2.1 : 1.4;
          ctx.beginPath();
          ctx.arc(x, y, 5 + pulse * 18, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = isSel ? '#ffffff' : '#fff9de';
          ctx.beginPath();
          ctx.arc(x, y, isSel ? 5.0 : 4.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (port.region === 'id') {
          ctx.fillStyle = '#f5c542';
          ctx.beginPath();
          ctx.arc(x, y, zoom > 1.8 ? 3.7 : 2.55, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(5, 10, 20, 0.78)';
          ctx.lineWidth = 0.75;
          ctx.stroke();
        } else {
          ctx.fillStyle = port.priority >= 75 ? '#bae6fd' : '#7dd3fc';
          ctx.beginPath();
          ctx.arc(x, y, zoom > 1.8 ? 3.3 : port.priority >= 75 ? 2.85 : 2.25, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Adaptive collision-free labels
      visiblePorts.sort((a, b) => {
        const aFocus =
          a.port.id === selId ||
          (selRouteArc ? a.port.id === selRouteArc.from.id || a.port.id === selRouteArc.to.id : false);
        const bFocus =
          b.port.id === selId ||
          (selRouteArc ? b.port.id === selRouteArc.from.id || b.port.id === selRouteArc.to.id : false);
        if (aFocus !== bFocus) return aFocus ? -1 : 1;
        if (a.active !== b.active) return a.active ? -1 : 1;
        return b.port.priority - a.port.priority;
      });
      const placedBoxes: { x1: number; y1: number; x2: number; y2: number }[] = [];
      for (const { port, x, y, active } of visiblePorts) {
        if (!active) continue;
        if (zoom < 1.35 && port.priority < 64 && !selId && !selRouteArc) continue;
        if (zoom < 1.65 && port.priority < 55 && size < 440 && !selId && !selRouteArc) continue;
        const isSel =
          port.id === selId ||
          (selRouteArc ? port.id === selRouteArc.from.id || port.id === selRouteArc.to.id : false);
        ctx.font =
          port.kind === 'hq' || isSel
            ? '700 9.4px ui-monospace, SFMono-Regular, monospace'
            : zoom > 1.9
            ? '600 8.6px ui-monospace, SFMono-Regular, monospace'
            : '600 7.9px ui-monospace, SFMono-Regular, monospace';
        const shortLabel = port.name.replace(/\s*\(.*?\)/, '');
        const tw = ctx.measureText(shortLabel).width;
        const padX = isSel || port.kind === 'hq' ? 9 : 6;
        const h = isSel || port.kind === 'hq' ? 14 : 11.5;
        const box = { x1: x + 6, y1: y - h / 2, x2: x + 6 + tw + padX, y2: y + h / 2 };

        const collides = placedBoxes.some(
          (b) => !(box.x2 + 2 < b.x1 || box.x1 > b.x2 + 2 || box.y2 + 1 < b.y1 || box.y1 > b.y2 + 1)
        );
        if (collides && !isSel) continue;
        if (box.x2 > size - 4 || box.x1 < 4 || box.y1 < 4 || box.y2 > size - 4) continue;

        placedBoxes.push(box);
        ctx.fillStyle = isSel
          ? 'rgba(216, 165, 55, 0.96)'
          : port.kind === 'hq'
          ? 'rgba(5, 10, 20, 0.86)'
          : 'rgba(5, 10, 20, 0.7)';
        ctx.fillRect(box.x1, box.y1, box.x2 - box.x1, box.y2 - box.y1);
        ctx.fillStyle = isSel
          ? '#070a10'
          : port.kind === 'hq' || port.region === 'id'
          ? '#f5d477'
          : '#e0f2fe';
        ctx.fillText(shortLabel, box.x1 + (isSel || port.kind === 'hq' ? 4.5 : 3), y + 2.8);
      }

      ctx.restore(); // viewport clip

      // Fresnel rim
      ctx.strokeStyle = 'rgba(242, 207, 111, 0.48)';
      ctx.lineWidth = zoom > 1.08 ? 1.8 : 1.35;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(viewR, radius), 0, Math.PI * 2);
      ctx.stroke();

      // Subtle orbital telemetry rings
      if (zoom < 1.25) {
        const drawOrbitRing = (rx: number, ry: number, tilt: number, speed: number, color: string) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(tilt);
          ctx.strokeStyle = color;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
          if (!reducedMotion) {
            const ang = elapsed * speed;
            const sx = Math.cos(ang) * rx;
            const sy = Math.sin(ang) * ry;
            const sGlow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 6.5);
            sGlow.addColorStop(0, 'rgba(255, 249, 214, 1)');
            sGlow.addColorStop(0.45, 'rgba(242, 207, 111, 0.8)');
            sGlow.addColorStop(1, 'rgba(242, 207, 111, 0)');
            ctx.fillStyle = sGlow;
            ctx.beginPath();
            ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        };
        drawOrbitRing(
          baseRadius * 1.22,
          baseRadius * 0.34,
          -0.34,
          0.42,
          isLight ? 'rgba(138, 95, 12, 0.24)' : 'rgba(242, 207, 111, 0.2)'
        );
        drawOrbitRing(
          baseRadius * 1.16,
          baseRadius * 0.25,
          0.56,
          -0.31,
          isLight ? 'rgba(15, 32, 68, 0.2)' : 'rgba(160, 190, 235, 0.16)'
        );
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    const pointers = new Map<number, { x: number; y: number }>();
    let prevPinchDist: number | null = null;
    let pinchHappened = false;
    let lastTapAt = 0;
    let lastZoomHudText = '1.0×';

    const syncZoomHud = (val: number) => {
      const txt = `${val.toFixed(1)}×`;
      if (txt !== lastZoomHudText) {
        lastZoomHudText = txt;
        setZoomLabel(txt);
      }
    };

    const getPinchDist = () => {
      const pts = Array.from(pointers.values());
      if (pts.length < 2) return null;
      return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') e.preventDefault();
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      canvas.setPointerCapture?.(e.pointerId);
      cameraRef.current.autoSpin = false;

      if (pointers.size === 1) {
        dragging = true;
        pinchHappened = false;
        prevPinchDist = null;
        dragDist = 0;
        lastX = e.clientX;
        lastY = e.clientY;
        velLon = 0;
        velLat = 0;
      } else if (pointers.size >= 2) {
        dragging = false;
        pinchHappened = true;
        velLon = 0;
        velLat = 0;
        prevPinchDist = getPinchDist();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointers.has(e.pointerId)) {
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      if (pointers.size >= 2) {
        if (e.cancelable) e.preventDefault();
        const dist = getPinchDist();
        if (dist !== null && prevPinchDist !== null && prevPinchDist > 8) {
          const ratio = dist / prevPinchDist;
          const next = Math.max(
            MIN_ZOOM,
            Math.min(MAX_ZOOM, cameraRef.current.targetZoom * ratio)
          );
          cameraRef.current.targetZoom = next;
          cameraRef.current.autoSpin = false;
          syncZoomHud(next);
        }
        prevPinchDist = dist;
        return;
      }

      if (!dragging) {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const hit = lastRenderedPorts.some((p) => Math.hypot(p.x - mx, p.y - my) < 12);
        canvas.style.cursor = hit ? 'pointer' : 'grab';
        return;
      }

      if (e.pointerType === 'touch' && e.cancelable) e.preventDefault();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      dragDist += Math.hypot(dx, dy);
      lastX = e.clientX;
      lastY = e.clientY;
      const sens = (e.pointerType === 'touch' ? 0.42 : 0.34) / Math.max(1, zoom * 0.85);
      velLon = dx * sens;
      velLat = -dy * sens;
      rotLon += velLon;
      rotLat = Math.max(-60, Math.min(60, rotLat + velLat));
      cameraRef.current.targetLon = rotLon;
      cameraRef.current.targetLat = rotLat;
    };

    const onPointerUp = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      canvas.releasePointerCapture?.(e.pointerId);

      if (pointers.size >= 2) {
        prevPinchDist = getPinchDist();
        return;
      }
      if (pointers.size === 1) {
        const rem = Array.from(pointers.values())[0];
        lastX = rem.x;
        lastY = rem.y;
        dragging = true;
        prevPinchDist = null;
        return;
      }

      dragging = false;
      prevPinchDist = null;

      if (!pinchHappened && dragDist < 8) {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const tapRadius = e.pointerType === 'touch' ? 24 : 16;
        let closest: { port: Port; d: number } | null = null;
        for (const p of lastRenderedPorts) {
          const d = Math.hypot(p.x - mx, p.y - my);
          if (d < tapRadius && (!closest || d < closest.d)) {
            closest = { port: p.port, d };
          }
        }
        if (closest) {
          setSelectedPort(closest.port);
          setSelectedRouteKey(null);
          setRouteSearch('');
          cameraRef.current.targetLon = -closest.port.lon;
          cameraRef.current.targetLat = -closest.port.lat;
          cameraRef.current.autoSpin = false;
          lastTapAt = 0;
        } else {
          const now = Date.now();
          if (now - lastTapAt < 300) {
            const next = cameraRef.current.targetZoom > 1.4 ? 1.0 : 2.2;
            cameraRef.current.targetZoom = next;
            cameraRef.current.autoSpin = next <= 1.05 && !cameraRef.current.selectedId;
            syncZoomHud(next);
            lastTapAt = 0;
          } else {
            lastTapAt = now;
          }
        }
      }
      pinchHappened = false;
    };

    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.3 : -0.3;
      const next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, cameraRef.current.targetZoom + delta));
      cameraRef.current.targetZoom = next;
      cameraRef.current.autoSpin = false;
      syncZoomHud(next);
    };

    const preventGesture = (ev: Event) => ev.preventDefault();

    canvas.addEventListener('pointerdown', onPointerDown, { passive: false });
    canvas.addEventListener('pointermove', onPointerMove, { passive: false });
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('gesturestart', preventGesture, { passive: false });
    canvas.addEventListener('gesturechange', preventGesture, { passive: false });

    drawNowRef = drawFrame;
    drawFrame(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('gesturestart', preventGesture);
      canvas.removeEventListener('gesturechange', preventGesture);
    };
  }, []);

  const routeQueryBase = activeRouteDetail
    ? `port=${encodeURIComponent(
        `${activeRouteDetail.arc.to.name}, ${activeRouteDetail.arc.to.country}`
      )}&pol=${encodeURIComponent(
        `${activeRouteDetail.arc.from.name}, ${activeRouteDetail.arc.from.country}`
      )}&division=${
        activeDivision !== 'all' ? activeDivision : activeRouteDetail.arc.divisions[0]
      }&route=${encodeURIComponent(
        `${activeRouteDetail.arc.from.name} → ${activeRouteDetail.arc.to.name} (${activeRouteDetail.arc.transitDays}, ref. freight ${activeRouteDetail.arc.freightUsdMt}/MT, ${activeRouteDetail.arc.incoterms})`
      )}`
    : '';

  const portInquireBuyerHref = selectedPort
    ? `/contact/?role=buyer&port=${encodeURIComponent(
        `${selectedPort.name}, ${selectedPort.country}`
      )}${activeDivision !== 'all' ? `&division=${activeDivision}` : ''}`
    : '/contact/?role=buyer';

  const portInquireSupplierHref = selectedPort
    ? `/contact/?role=supplier&pol=${encodeURIComponent(
        `${selectedPort.name}, ${selectedPort.country}`
      )}${activeDivision !== 'all' ? `&division=${activeDivision}` : ''}`
    : '/contact/?role=supplier';

  const shortPortName = selectedPort ? selectedPort.name.replace(/\s*\(.*?\)/, '') : '';

  return (
    <div className={styles.wrapper}>
      {/* Neutral Global Interactive Explorer Header */}
      <div className={styles.explorerHeader} id="globe-explorer-header">
        <div className={styles.explorerTopRow}>
          <div className={styles.explorerTitleWrap}>
            <span className={styles.explorerEyebrow}>
              <span className={styles.liveDot} />
              {lang === 'en' ? 'Global Route Explorer' : 'Eksplorer Rute Global'}
            </span>
            <span className={styles.explorerSub}>
              {lang === 'en'
                ? `${PORTS.length} hubs · ${TRADE_ARCS.length} cross-trade routes · Freight/MT & carriers`
                : `${PORTS.length} hub · ${TRADE_ARCS.length} rute global · Freight/MT & armada kapal`}
            </span>
          </div>
        </div>
        <div className={styles.quickHubRow} aria-label="Quick inspect major global hubs">
          {QUICK_HUBS.map((h) => (
            <button
              key={h.id}
              type="button"
              id={`globe-quick-${h.id}-btn`}
              className={`${styles.quickHubBtn} ${selectedPort?.id === h.id ? styles.quickHubBtnActive : ''}`}
              onClick={() => openQuickHub(h)}
            >
              {h.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.canvasWrap}>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          aria-label="Interactive neutral global 3D Earth trade route explorer with 64 strategic ports, 143 cross-trade corridors, freight benchmarks, and reference shipping lines"
        />

        {selectedPort && (
          <div className={styles.portCard} id="globe-port-detail-card" role="status">
            {activeRouteDetail ? (
              <>
                <div className={styles.portCardHead}>
                  <div style={{ minWidth: 0 }}>
                    <button
                      type="button"
                      id="globe-route-back-btn"
                      className={styles.backBtn}
                      onClick={() => {
                        setSelectedRouteKey(null);
                        cameraRef.current.targetLon = -selectedPort.lon;
                        cameraRef.current.targetLat = -selectedPort.lat;
                      }}
                    >
                      <ArrowLeft size={11} />
                      {lang === 'en'
                        ? `All ${shortPortName} Routes (${linkedRoutes.length})`
                        : `Semua Rute ${shortPortName} (${linkedRoutes.length})`}
                    </button>
                    <div className={styles.portName}>
                      {activeRouteDetail.arc.from.name.replace(/\s*\(.*?\)/, '')} ↔{' '}
                      {activeRouteDetail.arc.to.name.replace(/\s*\(.*?\)/, '')}
                    </div>
                    <div className={styles.portMeta}>
                      {activeRouteDetail.arc.from.country} ↔ {activeRouteDetail.arc.to.country}
                      {activeRouteDetail.arc.viaNoteEn
                        ? ` · ${
                            lang === 'en'
                              ? activeRouteDetail.arc.viaNoteEn
                              : activeRouteDetail.arc.viaNoteId
                          }`
                        : ''}
                    </div>
                  </div>
                  <button
                    type="button"
                    className={styles.closePort}
                    onClick={() => {
                      setSelectedPort(null);
                      setSelectedRouteKey(null);
                    }}
                    aria-label="Close route details"
                  >
                    <X size={13} />
                  </button>
                </div>

                <div className={styles.cardScrollBody}>
                  <div className={styles.kpiGrid} id="globe-route-kpis">
                    <div className={styles.kpiTile}>
                      <div className={styles.kpiLabel}>
                        {lang === 'en' ? 'Ref. Freight / MT' : 'Est. Freight / MT'}
                      </div>
                      <div className={styles.kpiVal}>
                        {activeRouteDetail.arc.freightUsdMt}
                      </div>
                    </div>
                    <div className={styles.kpiTile}>
                      <div className={styles.kpiLabel}>
                        {lang === 'en' ? 'Sea Transit' : 'Estimasi Transit'}
                      </div>
                      <div className={`${styles.kpiVal} ${styles.kpiValCyan}`}>
                        {activeRouteDetail.arc.transitDays}
                      </div>
                    </div>
                    <div className={styles.kpiTile}>
                      <div className={styles.kpiLabel}>
                        {lang === 'en' ? 'Est. Distance' : 'Estimasi Jarak'}
                      </div>
                      <div className={`${styles.kpiVal} ${styles.kpiValCyan}`}>
                        ~{activeRouteDetail.arc.distanceNm.toLocaleString('en-US')} NM
                      </div>
                    </div>
                    <div className={styles.kpiTile}>
                      <div className={styles.kpiLabel}>Incoterms</div>
                      <div className={styles.kpiVal}>{activeRouteDetail.arc.incoterms}</div>
                    </div>
                  </div>

                  <div className={styles.infoLine}>
                    <span className={styles.infoLabel}>
                      {lang === 'en' ? 'Vessel / Mode:' : 'Armada / Moda:'}
                    </span>
                    {lang === 'en'
                      ? activeRouteDetail.arc.vesselModesEn
                      : activeRouteDetail.arc.vesselModesId}
                  </div>

                  <div className={styles.corridorBox} id="globe-route-carriers">
                    <div className={styles.corridorHeadRow}>
                      <span className={styles.corridorHead} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}>
                        <Ship size={11} />
                        {lang === 'en'
                          ? 'Partner Vessel & Carrier Network'
                          : 'Jaringan Referensi Armada Kapal'}
                      </span>
                      <span className={styles.carrierLockPill}>
                        <Lock size={8} />
                        {lang === 'en' ? 'Desk Arranged' : 'Via Desk'}
                      </span>
                    </div>
                    <div className={styles.carrierList}>
                      {activeRouteDetail.carriers.map((c, idx) => (
                        <Link
                          key={`${c.mode}-${idx}`}
                          href={`/contact/?role=freight&topic=freight-desk&${routeQueryBase}`}
                          className={styles.carrierCard}
                          title={
                            lang === 'en'
                              ? 'Request vessel options via Tradevance Freight Desk'
                              : 'Ajukan kebutuhan kapal melalui Freight Desk Tradevance'
                          }
                        >
                          <div className={styles.carrierInfo}>
                            <div className={styles.carrierTop}>
                              <span
                                className={styles.carrierNameMasked}
                                aria-hidden="true"
                              >
                                {`Partner Line 0${idx + 1}`}
                              </span>
                              <span className={styles.srOnly}>
                                {lang === 'en'
                                  ? `Verified ${c.mode} carrier — identity disclosed via Tradevance Freight Desk`
                                  : `Armada ${c.mode} terverifikasi — identitas dibuka melalui Freight Desk Tradevance`}
                              </span>
                              <span className={styles.carrierMode}>{c.mode}</span>
                            </div>
                            <span className={styles.carrierNote}>
                              {lang === 'en' ? c.noteEn : c.noteId}
                            </span>
                          </div>
                          <Lock size={11} className={styles.carrierExt} />
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={`/contact/?role=freight&topic=freight-desk&${routeQueryBase}`}
                      className={styles.freightQuoteBtn}
                      id="globe-freight-quote-cta"
                    >
                      {lang === 'en'
                        ? 'Request Freight / Vessel Quote'
                        : 'Ajukan Kebutuhan Kapal / Freight'}
                      <ArrowRight size={11} />
                    </Link>
                    <p className={styles.fleetNoteLine}>
                      {lang === 'en' ? (
                        <>
                          Vessel owner / NVOCC?{' '}
                          <Link href="/contact/?role=partner" className={styles.fleetNoteLink}>
                            Register fleet
                          </Link>
                        </>
                      ) : (
                        <>
                          Pemilik kapal / NVOCC?{' '}
                          <Link href="/contact/?role=partner" className={styles.fleetNoteLink}>
                            Daftarkan armada
                          </Link>
                        </>
                      )}
                    </p>
                  </div>

                  <div className={styles.corridorBox}>
                    <div className={styles.corridorHead}>
                      {lang === 'en' ? 'Typical Trade Documents' : 'Dokumen Utama Rute'}
                    </div>
                    <div className={styles.docChips}>
                      {activeRouteDetail.docs.map((doc) => (
                        <span key={doc} className={styles.docChip}>
                          {doc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.portNote}>
                    {lang === 'en'
                      ? 'Carrier names & firm freight rates are disclosed exclusively through the Tradevance Freight Coordination Desk after route & RFQ verification (subject to space, BAF, contract & compliance).'
                      : 'Nama penyedia armada & tarif final dibuka eksklusif melalui Freight Coordination Desk Tradevance setelah verifikasi rute & RFQ (tunduk pada ruang kapal, BAF, kontrak & verifikasi).'}
                  </div>
                </div>

                {/* Neutral Dual-Role Action Bar (works for Buyer, Supplier, or CIF Calculation) */}
                <div className={styles.dualCtaRow}>
                  <Link
                    href={`/contact/?role=buyer&${routeQueryBase}`}
                    className={styles.portCta}
                    id="globe-port-inquire-cta"
                    style={{ flex: '1 1 92px' }}
                  >
                    RFQ
                    <ArrowRight size={11} />
                  </Link>
                  <Link
                    href={`/contact/?role=supplier&${routeQueryBase}`}
                    className={styles.portCtaSecondary}
                    id="globe-route-supply-cta"
                    style={{ flex: '1 1 92px' }}
                  >
                    {lang === 'en' ? 'Supply' : 'Pasok'}
                  </Link>
                  <a
                    href={`/tools/?tab=cost&routeKey=${encodeURIComponent(activeRouteDetail.arc.key)}`}
                    className={styles.portCtaCyan}
                    id="globe-route-estimate-cta"
                    style={{ flex: '1 1 132px' }}
                  >
                    {lang === 'en' ? 'CIF Calculation' : 'Kalkulasi CIF'}
                  </a>
                </div>
              </>
            ) : (
              <>
                <div className={styles.portCardHead}>
                  <div style={{ minWidth: 0 }}>
                    <div className={styles.portBadgeRow}>
                      <span className={`${styles.portKind} ${selectedPort.kind === 'hq' ? styles.kind_hq : selectedPort.region === 'id' ? styles.kind_pol : styles.kind_pod}`}>
                        {selectedPort.kind === 'hq'
                          ? 'TRADEVANCE HQ · HUB'
                          : selectedPort.region === 'id'
                          ? 'INDONESIA HUB'
                          : 'GLOBAL HUB'}
                      </span>
                      {localClock && (
                        <span className={styles.portClock} id="globe-port-local-clock">
                          <Clock size={10} />
                          {localClock}
                        </span>
                      )}
                    </div>
                    <div className={styles.portName}>{selectedPort.name}</div>
                    <div className={styles.portMeta}>
                      {selectedPort.country} · {linkedRoutes.length}{' '}
                      {lang === 'en' ? 'corridors linked' : 'rute terhubung'}
                    </div>
                  </div>
                  <button
                    type="button"
                    className={styles.closePort}
                    onClick={() => setSelectedPort(null)}
                    aria-label="Close port details"
                  >
                    <X size={13} />
                  </button>
                </div>

                <div className={styles.portFocus}>
                  {lang === 'en' ? selectedPort.focusEn : selectedPort.focusId}
                </div>

                {linkedRoutes.length > 5 && (
                  <div className={styles.searchWrap}>
                    <Search size={12} className={styles.searchIcon} />
                    <input
                      type="text"
                      id="globe-route-search"
                      className={styles.searchInput}
                      value={routeSearch}
                      onChange={(e) => setRouteSearch(e.target.value)}
                      placeholder={
                        lang === 'en'
                          ? `Filter ${linkedRoutes.length} routes (port, country, division)...`
                          : `Cari dari ${linkedRoutes.length} rute (kota, negara, divisi)...`
                      }
                    />
                  </div>
                )}

                <div className={styles.cardScrollBody}>
                  {filteredLinkedRoutes.length > 0 ? (
                    <div className={styles.corridorBox} id="globe-port-transit-list">
                      <div className={styles.corridorHeadRow}>
                        <span className={styles.corridorHead}>
                          {lang === 'en'
                            ? `All Routes (${filteredLinkedRoutes.length})`
                            : `Semua Rute (${filteredLinkedRoutes.length})`}
                        </span>
                        <span className={styles.corridorSubHint}>
                          {lang === 'en'
                            ? 'Tap route for carriers →'
                            : 'Klik rute untuk kapal →'}
                        </span>
                      </div>
                      <div className={styles.routeList}>
                        {filteredLinkedRoutes.map(({ arc, peer }) => (
                          <button
                            key={arc.key}
                            type="button"
                            className={styles.routeRowBtn}
                            onClick={() => handleSelectRoute(arc)}
                          >
                            <div className={styles.routeRowLeft}>
                              <span className={styles.routePeer}>
                                ↔ {peer.name.replace(/\s*\(.*?\)/, '')}
                              </span>
                              <span className={styles.routeCountry}>
                                {peer.country} · {arc.incoterms}
                              </span>
                            </div>
                            <div className={styles.routeRowRight}>
                              <div className={styles.routeStatsCol}>
                                <span className={styles.routeFreight}>{arc.freightUsdMt}/MT</span>
                                <span className={styles.routeTransit}>{arc.transitDays}</span>
                              </div>
                              <ChevronRight size={13} style={{ opacity: 0.7 }} />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className={styles.portNote}>
                      {lang === 'en'
                        ? 'No routes match your current filter or scope.'
                        : 'Tidak ada rute yang cocok dengan filter atau cakupan saat ini.'}
                    </div>
                  )}

                  <div className={styles.portNote}>
                    {lang === 'en'
                      ? 'Indicative global USD/MT freight & transit benchmarks — non-binding, subject to cargo, vessel mode, contract & verification.'
                      : 'Estimasi indikatif freight USD/MT & transit global — tidak mengikat, tunduk pada kargo, moda kapal, kontrak & verifikasi.'}
                  </div>
                </div>

                <div className={styles.dualCtaRow}>
                  <Link href={portInquireBuyerHref} className={styles.portCta} id="globe-port-inquire-cta" style={{ flex: 1 }}>
                    {lang === 'en' ? `RFQ · ${shortPortName}` : `RFQ · ${shortPortName}`}
                    <ArrowRight size={11} />
                  </Link>
                  <Link href={portInquireSupplierHref} className={styles.portCtaSecondary} style={{ flex: 1 }}>
                    {lang === 'en' ? 'Offer Supply' : 'Tawarkan Pasokan'}
                  </Link>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Network Scope Filter (All Global / Cross-Trade / Indonesia) */}
      <div className={styles.scopeBar} aria-label="Filter trade network scope">
        {([
          { id: 'all', en: 'All Global', idLabel: 'Semua Global' },
          { id: 'cross', en: 'Cross-Trade', idLabel: 'Cross-Trade' },
          { id: 'indonesia', en: 'Indonesia', idLabel: 'Indonesia' },
        ] as const).map((s) => (
          <button
            key={s.id}
            type="button"
            id={`globe-scope-${s.id}`}
            onClick={() => {
              setNetworkScope(s.id);
              setSelectedRouteKey(null);
            }}
            className={`${styles.scopeBtn} ${networkScope === s.id ? styles.scopeBtnActive : ''}`}
          >
            {lang === 'en' ? s.en : s.idLabel}
          </button>
        ))}
      </div>

      {/* Commodity Division Route Filter */}
      <div className={styles.divisionBar} aria-label="Filter trade routes by commodity division">
        {DIVISION_FILTERS.map((d) => (
          <button
            key={d.id}
            type="button"
            id={`globe-filter-${d.id}`}
            onClick={() => {
              setActiveDivision(d.id);
              setSelectedRouteKey(null);
            }}
            className={`${styles.divPill} ${activeDivision === d.id ? styles.divPillActive : ''}`}
          >
            {d.dotColor && (
              <span className={styles.divDot} style={{ backgroundColor: d.dotColor }} />
            )}
            {lang === 'en' ? d.labelEn : d.labelId}
          </button>
        ))}
      </div>

      {/* Interactive Region Jump + Zoom Controls */}
      <div className={styles.controlsBar} aria-label="3D Earth navigation and zoom controls">
        {REGIONS.map((r) => (
          <button
            key={r.id}
            type="button"
            id={`globe-region-${r.id}`}
            onClick={() => jumpRegion(r)}
            className={`${styles.ctrlBtn} ${activeRegion === r.id ? styles.ctrlBtnActive : ''}`}
          >
            {r.label}
          </button>
        ))}

        <span className={styles.zoomGroup}>
          <button
            type="button"
            id="globe-zoom-out"
            className={styles.zoomIconBtn}
            onClick={() => adjustZoom(-0.45)}
            aria-label="Zoom out globe"
            title="Zoom Out"
          >
            <ZoomOut size={13} />
          </button>
          <span className={styles.zoomReadout}>{zoomLabel}</span>
          <button
            type="button"
            id="globe-zoom-in"
            className={styles.zoomIconBtn}
            onClick={() => adjustZoom(0.45)}
            aria-label="Zoom in globe"
            title="Zoom In"
          >
            <ZoomIn size={13} />
          </button>
          <button
            type="button"
            id="globe-zoom-reset"
            className={styles.zoomIconBtn}
            onClick={resetView}
            aria-label="Reset globe view"
            title="Reset"
          >
            <RotateCcw size={12} />
          </button>
        </span>
      </div>

      <div className={styles.legend}>
        <span className={styles.legendItem}>
          <span className={styles.dotPod} />
          {lang === 'en' ? `Global Hubs · ${GLOBAL_PORT_COUNT}` : `Hub Global · ${GLOBAL_PORT_COUNT}`}
        </span>
        <span className={styles.legendItem}>
          <span className={styles.dotPol} />
          {lang === 'en' ? `Indonesia · ${ID_PORT_COUNT} (HQ)` : `Indonesia · ${ID_PORT_COUNT} (HQ)`}
        </span>
        <span className={styles.legendItem}>
          {activeRouteCount} {lang === 'en' ? 'Active Routes' : 'Rute Aktif'}
        </span>
      </div>
    </div>
  );
}
