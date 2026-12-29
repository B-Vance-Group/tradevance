'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { geoGraticule10, geoOrthographic, geoPath, geoInterpolate } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import { ArrowRight, Clock, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import worldAtlas from 'world-atlas/countries-110m.json';
import { usePreferences } from './PreferencesProvider';
import styles from './TradeGlobe3D.module.css';

type PortKind = 'hq' | 'pol' | 'pod';
type DivisionKey = 'all' | 'energy' | 'minerals' | 'biofuels' | 'charcoal';
type RouteDivision = Exclude<DivisionKey, 'all'>;

interface Port {
  id: string;
  name: string;
  country: string;
  lon: number;
  lat: number;
  tz: string;
  kind: PortKind;
  priority: number;
  focusEn: string;
  focusId: string;
}

interface RouteDef {
  fromId: string;
  toId: string;
  divisions: RouteDivision[];
  transitDays: string;
  incoterms: string;
}

const DIVISION_FILTERS: {
  id: DivisionKey;
  labelEn: string;
  labelId: string;
  dotColor?: string;
}[] = [
  { id: 'all', labelEn: 'All Routes', labelId: 'Semua Rute' },
  { id: 'energy', labelEn: 'Energy', labelId: 'Energi', dotColor: '#fbbf24' },
  { id: 'minerals', labelEn: 'Minerals', labelId: 'Mineral', dotColor: '#38bdf8' },
  { id: 'biofuels', labelEn: 'Biofuels', labelId: 'Biofuel', dotColor: '#4ade80' },
  { id: 'charcoal', labelEn: 'Charcoal & Agri', labelId: 'Arang & Agri', dotColor: '#fb923c' },
];

const DIVISION_STROKE: Record<RouteDivision, { line: string; glow: string }> = {
  energy: { line: 'rgba(251, 191, 36, 0.88)', glow: 'rgba(251, 191, 36, 0.9)' },
  minerals: { line: 'rgba(56, 189, 248, 0.88)', glow: 'rgba(56, 189, 248, 0.9)' },
  biofuels: { line: 'rgba(74, 222, 128, 0.86)', glow: 'rgba(74, 222, 128, 0.9)' },
  charcoal: { line: 'rgba(251, 146, 60, 0.88)', glow: 'rgba(251, 146, 60, 0.9)' },
};

const PORTS: Port[] = [
  // HQ & Primary Indonesian Loading Ports (POL)
  { id: 'jakarta', name: 'JAKARTA (Tg. Priok)', country: 'Indonesia', lon: 106.88, lat: -6.11, tz: 'Asia/Jakarta', kind: 'hq', priority: 100, focusEn: 'Head office & primary export gateway for containerized, industrial, and strategic cargo.', focusId: 'Kantor pusat & gerbang ekspor utama kargo kontainer, industri, dan komoditas strategis.' },
  { id: 'surabaya', name: 'SURABAYA', country: 'Indonesia', lon: 112.73, lat: -7.2, tz: 'Asia/Jakarta', kind: 'pol', priority: 70, focusEn: 'Charcoal briquettes, natural charcoal, spices, agricultural & general bulk exports.', focusId: 'Briket arang, arang alami, rempah, hasil pertanian & ekspor umum.' },
  { id: 'semarang', name: 'SEMARANG', country: 'Indonesia', lon: 110.42, lat: -6.95, tz: 'Asia/Jakarta', kind: 'pol', priority: 44, focusEn: 'Central Java charcoal, wood biomass, coffee & manufactured goods.', focusId: 'Arang Jawa Tengah, biomassa kayu, kopi & produk manufaktur.' },
  { id: 'belawan', name: 'BELAWAN', country: 'Indonesia', lon: 98.69, lat: 3.79, tz: 'Asia/Jakarta', kind: 'pol', priority: 60, focusEn: 'Sumatra biofuels, CPO, UCO, coffee, spices & agricultural products.', focusId: 'Biofuel Sumatra, CPO, UCO, kopi, rempah & produk perkebunan.' },
  { id: 'dumai', name: 'DUMAI', country: 'Indonesia', lon: 101.45, lat: 1.68, tz: 'Asia/Jakarta', kind: 'pol', priority: 55, focusEn: 'CPO, UCO, renewable biodiesel feedstocks & bulk liquid energy.', focusId: 'CPO, UCO, bahan baku biodiesel & kargo energi curah cair.' },
  { id: 'palembang', name: 'PALEMBANG', country: 'Indonesia', lon: 104.76, lat: -2.99, tz: 'Asia/Jakarta', kind: 'pol', priority: 40, focusEn: 'South Sumatra energy resources, coal, rubber & agricultural commodities.', focusId: 'Sumber daya energi Sumatra Selatan, batubara, karet & agrikultur.' },
  { id: 'banjarmasin', name: 'BANJARMASIN', country: 'Indonesia', lon: 114.59, lat: -3.32, tz: 'Asia/Makassar', kind: 'pol', priority: 46, focusEn: 'Thermal coal, bulk minerals & Kalimantan biomass derivatives.', focusId: 'Batubara termal, mineral curah & biomassa Kalimantan.' },
  { id: 'balikpapan', name: 'BALIKPAPAN', country: 'Indonesia', lon: 116.83, lat: -1.27, tz: 'Asia/Makassar', kind: 'pol', priority: 65, focusEn: 'East Kalimantan coal, oil & gas gateway, industrial raw materials.', focusId: 'Gerbang batubara, migas & bahan baku industri Kalimantan Timur.' },
  { id: 'morowali', name: 'MOROWALI', country: 'Indonesia', lon: 122.15, lat: -2.83, tz: 'Asia/Makassar', kind: 'pol', priority: 58, focusEn: 'Nickel & metallic mineral industrial processing corridor.', focusId: 'Koridor industri pengolahan nikel & mineral logam.' },
  { id: 'makassar', name: 'MAKASSAR', country: 'Indonesia', lon: 119.42, lat: -5.13, tz: 'Asia/Makassar', kind: 'pol', priority: 62, focusEn: 'Eastern Indonesia hub for cocoa, spices, agriculture & bulk cargo.', focusId: 'Hub Indonesia Timur untuk kakao, rempah, pertanian & curah.' },
  { id: 'bitung', name: 'BITUNG', country: 'Indonesia', lon: 125.19, lat: 1.44, tz: 'Asia/Makassar', kind: 'pol', priority: 42, focusEn: 'North Sulawesi coconut derivatives, spices & Pacific export link.', focusId: 'Turunan kelapa Sulawesi Utara, rempah & jalur ekspor Pasifik.' },

  // Southeast Asia
  { id: 'singapore', name: 'SINGAPORE', country: 'Singapore', lon: 103.82, lat: 1.26, tz: 'Asia/Singapore', kind: 'pod', priority: 95, focusEn: 'Major regional transshipment, energy trading & bunker hub.', focusId: 'Hub transshipment regional, perdagangan energi & bunker utama.' },
  { id: 'portklang', name: 'PORT KLANG', country: 'Malaysia', lon: 101.39, lat: 3.0, tz: 'Asia/Kuala_Lumpur', kind: 'pod', priority: 48, focusEn: 'ASEAN gateway for industrial commodities, agri & biofuels.', focusId: 'Gerbang ASEAN untuk komoditas industri, agrikultur & biofuel.' },
  { id: 'hochiminh', name: 'HO CHI MINH', country: 'Vietnam', lon: 106.76, lat: 10.76, tz: 'Asia/Ho_Chi_Minh', kind: 'pod', priority: 56, focusEn: 'Manufacturing & industrial feedstock destination hub.', focusId: 'Tujuan bahan baku manufaktur & energi industri Vietnam.' },
  { id: 'bangkok', name: 'LAEM CHABANG', country: 'Thailand', lon: 100.88, lat: 13.08, tz: 'Asia/Bangkok', kind: 'pod', priority: 46, focusEn: 'Thailand deep-sea gateway for bulk & containerized goods.', focusId: 'Pelabuhan laut dalam Thailand untuk kargo curah & kontainer.' },
  { id: 'manila', name: 'MANILA', country: 'Philippines', lon: 120.96, lat: 14.59, tz: 'Asia/Manila', kind: 'pod', priority: 60, focusEn: 'Philippines import hub for coal, agri & industrial inputs.', focusId: 'Hub impor Filipina untuk energi, agrikultur & bahan industri.' },

  // East Asia
  { id: 'shanghai', name: 'SHANGHAI', country: 'China', lon: 121.47, lat: 31.23, tz: 'Asia/Shanghai', kind: 'pod', priority: 92, focusEn: 'East China gateway for minerals, energy, agri & chemicals.', focusId: 'Gerbang Tiongkok Timur untuk mineral, energi, agrikultur & kimia.' },
  { id: 'ningbo', name: 'NINGBO', country: 'China', lon: 121.85, lat: 29.87, tz: 'Asia/Shanghai', kind: 'pod', priority: 44, focusEn: 'Major bulk & container port for industrial metals & ores.', focusId: 'Pelabuhan curah & kontainer utama untuk logam & bijih industri.' },
  { id: 'qingdao', name: 'QINGDAO', country: 'China', lon: 120.38, lat: 36.07, tz: 'Asia/Shanghai', kind: 'pod', priority: 66, focusEn: 'Northern China energy, mineral & agricultural import hub.', focusId: 'Hub impor energi, mineral & agrikultur Tiongkok Utara.' },
  { id: 'kaohsiung', name: 'KAOHSIUNG', country: 'Taiwan', lon: 120.28, lat: 22.62, tz: 'Asia/Taipei', kind: 'pod', priority: 50, focusEn: 'Industrial energy, coal & transshipment hub.', focusId: 'Hub energi industri, batubara & transshipment Asia Timur.' },
  { id: 'busan', name: 'BUSAN', country: 'South Korea', lon: 129.04, lat: 35.1, tz: 'Asia/Seoul', kind: 'pod', priority: 74, focusEn: 'Northeast Asia hub for charcoal, biofuels, biomass & metals.', focusId: 'Hub Asia Timur Laut untuk arang, biofuel, biomassa & logam.' },
  { id: 'tokyo', name: 'TOKYO', country: 'Japan', lon: 139.77, lat: 35.62, tz: 'Asia/Tokyo', kind: 'pod', priority: 90, focusEn: 'High-spec industrial energy, carbon materials & agri destination.', focusId: 'Tujuan energi industri, material karbon & agrikultur spesifikasi tinggi.' },

  // South Asia
  { id: 'mumbai', name: 'MUMBAI', country: 'India', lon: 72.95, lat: 18.95, tz: 'Asia/Kolkata', kind: 'pod', priority: 86, focusEn: 'Western India hub for energy, CPO/biofuels, coal & spices.', focusId: 'Hub India Barat untuk energi, CPO/biofuel, batubara & rempah.' },
  { id: 'chennai', name: 'CHENNAI', country: 'India', lon: 80.29, lat: 13.08, tz: 'Asia/Kolkata', kind: 'pod', priority: 64, focusEn: 'East Coast India port for coal, minerals & agricultural cargo.', focusId: 'Pelabuhan Pantai Timur India untuk batubara, mineral & agrikultur.' },
  { id: 'colombo', name: 'COLOMBO', country: 'Sri Lanka', lon: 79.84, lat: 6.94, tz: 'Asia/Colombo', kind: 'pod', priority: 54, focusEn: 'Indian Ocean transshipment & agricultural gateway.', focusId: 'Gerbang transshipment & agrikultur Samudra Hindia.' },
  { id: 'karachi', name: 'KARACHI', country: 'Pakistan', lon: 67.0, lat: 24.84, tz: 'Asia/Karachi', kind: 'pod', priority: 52, focusEn: 'South Asia bulk destination for energy & edible oils.', focusId: 'Tujuan curah Asia Selatan untuk energi & minyak nabati.' },

  // Middle East & Africa
  { id: 'dubai', name: 'DUBAI (Jebel Ali)', country: 'UAE', lon: 55.02, lat: 25.01, tz: 'Asia/Dubai', kind: 'pod', priority: 88, focusEn: 'MENA premier hub for shisha charcoal, energy & re-export.', focusId: 'Hub utama Timur Tengah untuk arang shisha, energi & re-ekspor.' },
  { id: 'dammam', name: 'DAMMAM', country: 'Saudi Arabia', lon: 50.2, lat: 26.44, tz: 'Asia/Riyadh', kind: 'pod', priority: 49, focusEn: 'Gulf industrial, petroleum & charcoal import destination.', focusId: 'Pelabuhan industri, minyak bumi & impor arang Teluk.' },
  { id: 'jeddah', name: 'JEDDAH', country: 'Saudi Arabia', lon: 39.17, lat: 21.48, tz: 'Asia/Riyadh', kind: 'pod', priority: 68, focusEn: 'Red Sea gateway for coconut charcoal briquettes & agri.', focusId: 'Gerbang Laut Merah untuk briket arang kelapa & agrikultur.' },
  { id: 'portsaid', name: 'PORT SAID', country: 'Egypt', lon: 32.3, lat: 31.26, tz: 'Africa/Cairo', kind: 'pod', priority: 63, focusEn: 'Suez / Mediterranean corridor hub for Europe & MENA trade.', focusId: 'Hub koridor Suez / Mediterania menuju Eropa & MENA.' },
  { id: 'mombasa', name: 'MOMBASA', country: 'Kenya', lon: 39.66, lat: -4.05, tz: 'Africa/Nairobi', kind: 'pod', priority: 66, focusEn: 'East Africa gateway for energy, agri & industrial supply.', focusId: 'Gerbang Afrika Timur untuk energi, agrikultur & bahan industri.' },
  { id: 'durban', name: 'DURBAN', country: 'South Africa', lon: 31.03, lat: -29.87, tz: 'Africa/Johannesburg', kind: 'pod', priority: 72, focusEn: 'Southern Africa bulk & commodity import hub.', focusId: 'Hub impor komoditas curah Afrika Selatan.' },

  // Europe
  { id: 'rotterdam', name: 'ROTTERDAM', country: 'Netherlands', lon: 4.48, lat: 51.92, tz: 'Europe/Amsterdam', kind: 'pod', priority: 90, focusEn: 'Europe premier hub for UCO/biofuels, biomass, coffee & cocoa.', focusId: 'Hub utama Eropa untuk UCO/biofuel, biomassa, kopi & kakao.' },
  { id: 'hamburg', name: 'HAMBURG', country: 'Germany', lon: 9.99, lat: 53.55, tz: 'Europe/Berlin', kind: 'pod', priority: 68, focusEn: 'Central Europe destination for charcoal, spices & minerals.', focusId: 'Tujuan Eropa Tengah untuk arang, rempah & mineral.' },
  { id: 'antwerp', name: 'ANTWERP', country: 'Belgium', lon: 4.4, lat: 51.22, tz: 'Europe/Brussels', kind: 'pod', priority: 45, focusEn: 'European chemical, metals & bulk cargo gateway.', focusId: 'Gerbang kargo kimia, logam & curah Eropa.' },
  { id: 'marseille', name: 'MARSEILLE', country: 'France', lon: 5.36, lat: 43.3, tz: 'Europe/Paris', kind: 'pod', priority: 58, focusEn: 'Mediterranean gateway for energy, agri & industrial goods.', focusId: 'Gerbang Mediterania untuk energi, agrikultur & industri.' },
  { id: 'istanbul', name: 'ISTANBUL', country: 'Türkiye', lon: 28.98, lat: 41.01, tz: 'Europe/Istanbul', kind: 'pod', priority: 67, focusEn: 'Eurasia bridge for charcoal, spices & industrial commodities.', focusId: 'Penghubung Eurasia untuk arang, rempah & komoditas industri.' },

  // Oceania
  { id: 'sydney', name: 'SYDNEY', country: 'Australia', lon: 151.21, lat: -33.87, tz: 'Australia/Sydney', kind: 'pod', priority: 85, focusEn: 'Eastern Australia hub for BBQ charcoal, agri & specialties.', focusId: 'Hub Australia Timur untuk arang BBQ, agrikultur & produk khusus.' },
  { id: 'melbourne', name: 'MELBOURNE', country: 'Australia', lon: 144.96, lat: -37.82, tz: 'Australia/Melbourne', kind: 'pod', priority: 55, focusEn: 'Industrial & food commodity import destination.', focusId: 'Tujuan impor komoditas industri & pangan Australia.' },
  { id: 'fremantle', name: 'FREMANTLE', country: 'Australia', lon: 115.74, lat: -32.06, tz: 'Australia/Perth', kind: 'pod', priority: 64, focusEn: 'Western Australia mining, energy & Indian Ocean link.', focusId: 'Hub pertambangan, energi & jalur Samudra Hindia Australia Barat.' },

  // Americas
  { id: 'losangeles', name: 'LOS ANGELES', country: 'USA', lon: -118.24, lat: 33.74, tz: 'America/Los_Angeles', kind: 'pod', priority: 82, focusEn: 'US West Coast gateway for consumer charcoal & agri imports.', focusId: 'Gerbang Pantai Barat AS untuk arang & impor agrikultur.' },
  { id: 'houston', name: 'HOUSTON', country: 'USA', lon: -95.26, lat: 29.73, tz: 'America/Chicago', kind: 'pod', priority: 80, focusEn: 'Global energy, petroleum & petrochemical hub.', focusId: 'Hub global energi, minyak bumi & petrokimia.' },
  { id: 'newyork', name: 'NEW YORK', country: 'USA', lon: -74.01, lat: 40.68, tz: 'America/New_York', kind: 'pod', priority: 84, focusEn: 'US East Coast gateway for coffee, cocoa, spices & carbon.', focusId: 'Gerbang Pantai Timur AS untuk kopi, kakao, rempah & karbon.' },
  { id: 'santos', name: 'SANTOS', country: 'Brazil', lon: -46.3, lat: -23.96, tz: 'America/Sao_Paulo', kind: 'pod', priority: 75, focusEn: 'South America major bulk & agricultural trading hub.', focusId: 'Hub perdagangan curah & agrikultur terbesar Amerika Selatan.' },
  { id: 'panama', name: 'PANAMA', country: 'Panama', lon: -79.55, lat: 8.95, tz: 'America/Panama', kind: 'pod', priority: 62, focusEn: 'Strategic Atlantic–Pacific maritime transit chokepoint.', focusId: 'Jalur transit maritim strategis Atlantik–Pasifik.' },
];

const PORT_MAP = new Map(PORTS.map((p) => [p.id, p]));

const ROUTES: RouteDef[] = [
  { fromId: 'jakarta', toId: 'singapore', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±3–5d', incoterms: 'FOB / CIF' },
  { fromId: 'jakarta', toId: 'shanghai', divisions: ['energy', 'minerals', 'charcoal'], transitDays: '±10–14d', incoterms: 'FOB / CFR' },
  { fromId: 'jakarta', toId: 'tokyo', divisions: ['energy', 'charcoal', 'biofuels'], transitDays: '±13–17d', incoterms: 'FOB / CIF' },
  { fromId: 'jakarta', toId: 'busan', divisions: ['energy', 'charcoal', 'biofuels'], transitDays: '±12–16d', incoterms: 'FOB / CIF' },
  { fromId: 'jakarta', toId: 'mumbai', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±12–16d', incoterms: 'FOB / CFR' },
  { fromId: 'jakarta', toId: 'dubai', divisions: ['charcoal', 'energy'], transitDays: '±18–23d', incoterms: 'FOB / CIF' },
  { fromId: 'jakarta', toId: 'jeddah', divisions: ['charcoal', 'biofuels'], transitDays: '±22–28d', incoterms: 'FOB / CIF' },
  { fromId: 'jakarta', toId: 'rotterdam', divisions: ['biofuels', 'charcoal'], transitDays: '±32–40d', incoterms: 'FOB / CIF' },
  { fromId: 'jakarta', toId: 'hamburg', divisions: ['charcoal', 'minerals'], transitDays: '±34–42d', incoterms: 'FOB / CIF' },
  { fromId: 'jakarta', toId: 'istanbul', divisions: ['charcoal', 'minerals'], transitDays: '±28–35d', incoterms: 'FOB / CIF' },
  { fromId: 'jakarta', toId: 'sydney', divisions: ['charcoal'], transitDays: '±14–18d', incoterms: 'FOB / CIF' },
  { fromId: 'jakarta', toId: 'fremantle', divisions: ['energy', 'minerals'], transitDays: '±9–12d', incoterms: 'FOB / CFR' },
  { fromId: 'jakarta', toId: 'durban', divisions: ['energy', 'charcoal'], transitDays: '±18–24d', incoterms: 'FOB / CFR' },
  { fromId: 'jakarta', toId: 'mombasa', divisions: ['energy', 'charcoal'], transitDays: '±17–22d', incoterms: 'FOB / CIF' },
  { fromId: 'jakarta', toId: 'losangeles', divisions: ['charcoal'], transitDays: '±26–34d', incoterms: 'FOB / CIF' },
  { fromId: 'jakarta', toId: 'houston', divisions: ['energy', 'charcoal'], transitDays: '±38–46d', incoterms: 'FOB / CIF' },
  { fromId: 'jakarta', toId: 'santos', divisions: ['charcoal', 'minerals'], transitDays: '±35–44d', incoterms: 'FOB / CIF' },
  { fromId: 'dumai', toId: 'singapore', divisions: ['biofuels', 'energy'], transitDays: '±2–4d', incoterms: 'FOB / CFR' },
  { fromId: 'dumai', toId: 'rotterdam', divisions: ['biofuels'], transitDays: '±28–36d', incoterms: 'FOB / CIF' },
  { fromId: 'dumai', toId: 'mumbai', divisions: ['biofuels', 'energy'], transitDays: '±10–14d', incoterms: 'FOB / CFR' },
  { fromId: 'belawan', toId: 'chennai', divisions: ['biofuels', 'charcoal'], transitDays: '±6–9d', incoterms: 'FOB / CIF' },
  { fromId: 'belawan', toId: 'colombo', divisions: ['biofuels', 'charcoal'], transitDays: '±6–10d', incoterms: 'FOB / CIF' },
  { fromId: 'belawan', toId: 'karachi', divisions: ['biofuels', 'energy'], transitDays: '±11–15d', incoterms: 'FOB / CFR' },
  { fromId: 'surabaya', toId: 'dubai', divisions: ['charcoal'], transitDays: '±19–24d', incoterms: 'FOB / CIF' },
  { fromId: 'surabaya', toId: 'jeddah', divisions: ['charcoal'], transitDays: '±23–29d', incoterms: 'FOB / CIF' },
  { fromId: 'surabaya', toId: 'qingdao', divisions: ['charcoal', 'minerals'], transitDays: '±12–16d', incoterms: 'FOB / CFR' },
  { fromId: 'surabaya', toId: 'melbourne', divisions: ['charcoal'], transitDays: '±13–17d', incoterms: 'FOB / CIF' },
  { fromId: 'semarang', toId: 'portklang', divisions: ['charcoal', 'biofuels'], transitDays: '±5–7d', incoterms: 'FOB / CIF' },
  { fromId: 'palembang', toId: 'singapore', divisions: ['energy', 'biofuels'], transitDays: '±3–5d', incoterms: 'FOB / CFR' },
  { fromId: 'balikpapan', toId: 'shanghai', divisions: ['energy', 'minerals'], transitDays: '±9–13d', incoterms: 'FOB / CFR' },
  { fromId: 'balikpapan', toId: 'tokyo', divisions: ['energy'], transitDays: '±11–15d', incoterms: 'FOB / CFR' },
  { fromId: 'balikpapan', toId: 'kaohsiung', divisions: ['energy'], transitDays: '±7–10d', incoterms: 'FOB / CFR' },
  { fromId: 'banjarmasin', toId: 'chennai', divisions: ['energy', 'minerals'], transitDays: '±11–15d', incoterms: 'FOB / CFR' },
  { fromId: 'morowali', toId: 'qingdao', divisions: ['minerals'], transitDays: '±11–15d', incoterms: 'FOB / CFR' },
  { fromId: 'morowali', toId: 'ningbo', divisions: ['minerals'], transitDays: '±9–13d', incoterms: 'FOB / CFR' },
  { fromId: 'makassar', toId: 'manila', divisions: ['energy', 'charcoal'], transitDays: '±6–9d', incoterms: 'FOB / CIF' },
  { fromId: 'makassar', toId: 'hochiminh', divisions: ['charcoal', 'minerals'], transitDays: '±7–10d', incoterms: 'FOB / CIF' },
  { fromId: 'makassar', toId: 'sydney', divisions: ['charcoal'], transitDays: '±13–17d', incoterms: 'FOB / CIF' },
  { fromId: 'bitung', toId: 'bangkok', divisions: ['charcoal', 'biofuels'], transitDays: '±8–11d', incoterms: 'FOB / CIF' },
  { fromId: 'singapore', toId: 'portsaid', divisions: ['energy', 'biofuels'], transitDays: '±18–24d', incoterms: 'CIF / CFR' },
  { fromId: 'portsaid', toId: 'marseille', divisions: ['energy', 'charcoal'], transitDays: '±5–8d', incoterms: 'CIF' },
  { fromId: 'portsaid', toId: 'rotterdam', divisions: ['biofuels', 'charcoal'], transitDays: '±9–13d', incoterms: 'CIF' },
  { fromId: 'rotterdam', toId: 'newyork', divisions: ['biofuels', 'charcoal'], transitDays: '±10–14d', incoterms: 'CIF' },
  { fromId: 'rotterdam', toId: 'antwerp', divisions: ['minerals', 'biofuels'], transitDays: '±1–2d', incoterms: 'DDP / CIF' },
  { fromId: 'dubai', toId: 'dammam', divisions: ['energy', 'charcoal'], transitDays: '±2–4d', incoterms: 'CFR / CIF' },
  { fromId: 'losangeles', toId: 'panama', divisions: ['charcoal', 'energy'], transitDays: '±8–12d', incoterms: 'CIF' },
  { fromId: 'panama', toId: 'houston', divisions: ['energy', 'minerals'], transitDays: '±5–8d', incoterms: 'CIF' },
];

const REGIONS = [
  { id: 'all', label: 'ALL', lon: -108, lat: 6, zoom: 1.0 },
  { id: 'id', label: 'ID', lon: -113, lat: 3.5, zoom: 2.8 },
  { id: 'asia', label: 'ASIA', lon: -108, lat: -18, zoom: 1.65 },
  { id: 'me', label: 'ME·AF', lon: -48, lat: -12, zoom: 1.55 },
  { id: 'eu', label: 'EU', lon: -12, lat: -46, zoom: 1.9 },
  { id: 'am', label: 'AM', lon: 84, lat: -18, zoom: 1.45 },
  { id: 'au', label: 'AU', lon: -134, lat: 24, zoom: 1.85 },
] as const;

const topology = worldAtlas as unknown as Topology<{
  countries: GeometryCollection;
  land: GeometryCollection;
}>;
const landGeo = feature(topology, topology.objects.land);
const bordersGeo = mesh(topology, topology.objects.countries, (a, b) => a !== b);
const graticuleGeo = geoGraticule10();

const TRADE_ARCS = ROUTES.map((route, idx) => {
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
    from,
    to,
    coords,
    geo: { type: 'LineString' as const, coordinates: coords },
    isPrimary: from.id === 'jakarta',
    speed: 0.16 + (idx % 4) * 0.045,
    phase: (idx * 0.13) % 1,
  };
}).filter((a): a is NonNullable<typeof a> => a !== null);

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
  const [activeRegion, setActiveRegion] = useState<string>('all');
  const [activeDivision, setActiveDivision] = useState<DivisionKey>('all');
  const [zoomLabel, setZoomLabel] = useState<string>('1.0×');
  const [localClock, setLocalClock] = useState<string>('');

  // Notify parent (HomeView) so floating pills fade smoothly while the port card is open
  useEffect(() => {
    onPortOpenChange?.(Boolean(selectedPort));
  }, [selectedPort, onPortOpenChange]);

  // Real-time local port clock while a port card is open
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

  // Shared mutable camera/filter ref (avoids re-creating rAF loop on React state changes)
  const cameraRef = useRef({
    targetLon: -108,
    targetLat: 6,
    targetZoom: 1.0,
    autoSpin: true,
    selectedId: null as string | null,
    division: 'all' as DivisionKey,
  });

  useEffect(() => {
    cameraRef.current.selectedId = selectedPort?.id || null;
  }, [selectedPort]);

  useEffect(() => {
    cameraRef.current.division = activeDivision;
  }, [activeDivision]);

  const linkedRoutes = useMemo(() => {
    if (!selectedPort) return [];
    return TRADE_ARCS.filter((arc) => {
      const touchesPort = arc.from.id === selectedPort.id || arc.to.id === selectedPort.id;
      const matchesDiv =
        activeDivision === 'all' || arc.divisions.includes(activeDivision);
      return touchesPort && matchesDiv;
    }).map((arc) => {
      const peer = arc.from.id === selectedPort.id ? arc.to : arc.from;
      return {
        peer,
        transitDays: arc.transitDays,
        incoterms: arc.incoterms,
      };
    });
  }, [selectedPort, activeDivision]);

  const activeRouteCount = useMemo(() => {
    if (activeDivision === 'all') return TRADE_ARCS.length;
    return TRADE_ARCS.filter((a) => a.divisions.includes(activeDivision)).length;
  }, [activeDivision]);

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
    cameraRef.current.autoSpin = next <= 1.05 && activeRegion === 'all' && !cameraRef.current.selectedId;
    setZoomLabel(`${next.toFixed(1)}×`);
  };

  const resetView = () => {
    setSelectedPort(null);
    setActiveRegion('all');
    setActiveDivision('all');
    cameraRef.current.targetLon = -108;
    cameraRef.current.targetLat = 6;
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

    let rotLon = -108;
    let rotLat = 6;
    let zoom = 1.0;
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
      const size = logicalSize;
      const cx = size / 2;
      const cy = size / 2;
      const baseRadius = size * 0.4;
      const radius = baseRadius * zoom;

      // Smooth camera interpolation (zoom & shortest-path region focus)
      zoom += (cam.targetZoom - zoom) * 0.1;

      if (!dragging) {
        if (cam.autoSpin && !reducedMotion && !cam.selectedId) {
          cam.targetLon -= 0.11;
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

      // 1. Ambient outer halo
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

      // Clip zoomed globe nicely inside a crisp circular viewport frame
      const viewR = baseRadius * 1.1;
      ctx.save();
      if (zoom > 1.08) {
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(viewR, radius), 0, Math.PI * 2);
        ctx.clip();
      }

      // 2. Dotted compass ring (when unzoomed)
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

      // 3. Rich Deep Dark Navy 3D Ocean Sphere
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

      // Clip interior map to actual sphere radius
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // 4. Graticule
      ctx.beginPath();
      path(graticuleGeo);
      ctx.strokeStyle = 'rgba(160, 190, 235, 0.095)';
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
      ctx.strokeStyle = 'rgba(248, 224, 150, 0.24)';
      ctx.lineWidth = 0.55;
      ctx.stroke();

      // 7. Crisp golden coastline outlines
      ctx.beginPath();
      path(landGeo);
      ctx.strokeStyle = 'rgba(246, 216, 128, 0.94)';
      ctx.lineWidth = zoom > 1.8 ? 1.15 : 0.95;
      ctx.lineJoin = 'round';
      ctx.stroke();

      // 8. Great-circle trade routes (with division filter + selected port highlight!)
      const selId = cam.selectedId;
      const activePortIds = new Set<string>();
      for (let i = 0; i < TRADE_ARCS.length; i++) {
        const arc = TRADE_ARCS[i];
        const matchesDiv = divFilter === 'all' || arc.divisions.includes(divFilter);
        if (matchesDiv) {
          activePortIds.add(arc.from.id);
          activePortIds.add(arc.to.id);
        }
        const connected = selId ? arc.from.id === selId || arc.to.id === selId : true;
        const highlighted = matchesDiv && connected;

        ctx.beginPath();
        path(arc.geo);
        if (!matchesDiv) {
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
          ctx.lineWidth = 0.45;
        } else if (selId && connected) {
          ctx.strokeStyle =
            divFilter !== 'all'
              ? DIVISION_STROKE[divFilter].line
              : 'rgba(255, 232, 148, 0.95)';
          ctx.lineWidth = 2.05;
        } else if (selId && !connected) {
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
          ctx.lineWidth = 0.55;
        } else if (divFilter !== 'all') {
          ctx.strokeStyle = DIVISION_STROKE[divFilter].line;
          ctx.lineWidth = 1.45;
        } else {
          ctx.strokeStyle = arc.isPrimary
            ? 'rgba(255, 226, 138, 0.62)'
            : 'rgba(125, 211, 252, 0.32)';
          ctx.lineWidth = arc.isPrimary ? 1.25 : 0.85;
        }
        ctx.stroke();

        // Cargo pulse packets
        const showPulse =
          !reducedMotion &&
          highlighted &&
          (Boolean(selId) || divFilter !== 'all' || arc.isPrimary || i % 2 === 0);
        if (showPulse) {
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
              const pulseR = selId || divFilter !== 'all' ? 7.4 : 6.1;
              const g = ctx.createRadialGradient(xy[0], xy[1], 0, xy[0], xy[1], pulseR);
              g.addColorStop(0, 'rgba(255, 252, 235, 1)');
              g.addColorStop(
                0.45,
                divFilter !== 'all'
                  ? DIVISION_STROKE[divFilter].glow
                  : selId || arc.isPrimary
                  ? 'rgba(242, 207, 111, 0.85)'
                  : 'rgba(125, 211, 252, 0.65)'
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

      // 9. Port markers
      const visiblePorts: { port: Port; x: number; y: number; active: boolean }[] = [];
      for (const port of PORTS) {
        if (!isFront(port.lon, port.lat)) continue;
        const xy = projection([port.lon, port.lat]);
        if (!xy) continue;
        const [x, y] = xy;
        if (Math.hypot(x - cx, y - cy) > Math.min(viewR, radius) - 2) continue;
        const active = divFilter === 'all' || activePortIds.has(port.id) || port.id === selId;
        visiblePorts.push({ port, x, y, active });
      }
      lastRenderedPorts = visiblePorts.map(({ port, x, y }) => ({ port, x, y }));

      for (const { port, x, y, active } of visiblePorts) {
        const isSel = port.id === selId;
        ctx.save();
        if (!active) ctx.globalAlpha = 0.25;
        if (port.kind === 'hq' || isSel) {
          const pulse = reducedMotion ? 0.35 : (((elapsed * 0.85) % 1) + 1) % 1;
          ctx.strokeStyle = isSel
            ? `rgba(255, 234, 150, ${(1 - pulse) * 0.95})`
            : `rgba(255, 224, 128, ${(1 - pulse) * 0.9})`;
          ctx.lineWidth = isSel ? 2.1 : 1.5;
          ctx.beginPath();
          ctx.arc(x, y, 5 + pulse * 20, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = isSel ? '#ffffff' : '#fff9de';
          ctx.beginPath();
          ctx.arc(x, y, isSel ? 5.2 : 4.4, 0, Math.PI * 2);
          ctx.fill();
        } else if (port.kind === 'pol') {
          ctx.fillStyle = '#f5c542';
          ctx.beginPath();
          ctx.arc(x, y, zoom > 1.8 ? 3.8 : 2.75, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(5, 10, 20, 0.78)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        } else {
          ctx.fillStyle = '#93d8fa';
          ctx.beginPath();
          ctx.arc(x, y, zoom > 1.8 ? 3.3 : 2.45, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 10. Adaptive collision-free labels
      visiblePorts.sort((a, b) => {
        if (a.port.id === selId) return -1;
        if (b.port.id === selId) return 1;
        if (a.active !== b.active) return a.active ? -1 : 1;
        return b.port.priority - a.port.priority;
      });
      const placedBoxes: { x1: number; y1: number; x2: number; y2: number }[] = [];
      for (const { port, x, y, active } of visiblePorts) {
        if (!active && !port.id.includes('jakarta')) continue;
        if (zoom < 1.5 && port.priority < 52 && size < 440) continue;
        const isSel = port.id === selId;
        ctx.font =
          port.kind === 'hq' || isSel
            ? '700 9.5px ui-monospace, SFMono-Regular, monospace'
            : zoom > 1.9
            ? '600 8.8px ui-monospace, SFMono-Regular, monospace'
            : '600 8.1px ui-monospace, SFMono-Regular, monospace';
        const tw = ctx.measureText(port.name).width;
        const padX = isSel || port.kind === 'hq' ? 10 : 6;
        const h = isSel || port.kind === 'hq' ? 14.5 : 12;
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
          : 'rgba(5, 10, 20, 0.72)';
        ctx.fillRect(box.x1, box.y1, box.x2 - box.x1, box.y2 - box.y1);
        ctx.fillStyle = isSel
          ? '#070a10'
          : port.kind === 'hq'
          ? '#f5d477'
          : port.kind === 'pol'
          ? '#fde68a'
          : '#e0f2fe';
        ctx.fillText(port.name, box.x1 + (isSel || port.kind === 'hq' ? 5 : 3), y + 3);
      }

      ctx.restore(); // viewport clip

      // 11. Outer crisp Fresnel rim around the active circular lens
      ctx.strokeStyle = 'rgba(242, 207, 111, 0.48)';
      ctx.lineWidth = zoom > 1.08 ? 1.8 : 1.35;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(viewR, radius), 0, Math.PI * 2);
      ctx.stroke();

      // 12. Tilted 3D Orbital Telemetry Rings (unzoomed hero ambience)
      if (zoom < 1.25) {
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

      // Two-finger pinch-to-zoom (touch / trackpad touchpoints)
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
        // Transition seamlessly back to 1-finger drag after lifting one pinch finger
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
          cameraRef.current.targetLon = -closest.port.lon;
          cameraRef.current.targetLat = -closest.port.lat;
          cameraRef.current.autoSpin = false;
          lastTapAt = 0;
        } else {
          // Double-tap empty globe area to toggle smooth zoom (1.0x <-> 2.2x)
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

    // Prevent legacy iOS Safari gesture zoom conflicts on the canvas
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

  const inquireHref = selectedPort
    ? selectedPort.kind === 'pod'
      ? `/contact/?role=buyer&port=${encodeURIComponent(`${selectedPort.name}, ${selectedPort.country}`)}${activeDivision !== 'all' ? `&division=${activeDivision}` : ''}`
      : `/contact/?role=supplier&pol=${encodeURIComponent(`${selectedPort.name}, ${selectedPort.country}`)}${activeDivision !== 'all' ? `&division=${activeDivision}` : ''}`
    : '/contact/';

  const shortPortName = selectedPort ? selectedPort.name.replace(/\s*\(.*?\)/, '') : '';

  return (
    <div className={styles.wrapper}>
      <div className={styles.canvasWrap}>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          aria-label="Interactive zoomable 3D Earth trade corridor map with division filters, transit notes, local port time, and global hubs"
        />

        {selectedPort && (
          <div className={styles.portCard} id="globe-port-detail-card" role="status">
            <div className={styles.portCardHead}>
              <div>
                <div className={styles.portBadgeRow}>
                  <span className={`${styles.portKind} ${styles[`kind_${selectedPort.kind}`]}`}>
                    {selectedPort.kind === 'hq'
                      ? 'HQ · POL'
                      : selectedPort.kind === 'pol'
                      ? 'LOADING PORT'
                      : 'DESTINATION HUB'}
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
                  {lang === 'en' ? 'corridors shown' : 'rute ditampilkan'}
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

            {linkedRoutes.length > 0 && (
              <div className={styles.corridorBox} id="globe-port-transit-list">
                <div className={styles.corridorHead}>
                  {lang === 'en'
                    ? 'Indicative Transit & Incoterms'
                    : 'Estimasi Transit & Incoterms Indikatif'}
                </div>
                {linkedRoutes.slice(0, 3).map((r) => (
                  <div key={r.peer.id} className={styles.corridorRow}>
                    <span className={styles.corridorTarget}>
                      → {r.peer.name.replace(/\s*\(.*?\)/, '')}
                    </span>
                    <span className={styles.corridorMeta}>
                      {r.transitDays} · {r.incoterms}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className={styles.portNote}>
              {lang === 'en'
                ? 'Indicative sea transit — subject to carrier schedule, contract & verification.'
                : 'Estimasi pelayaran indikatif — tunduk pada jadwal kapal, kontrak & verifikasi.'}
            </div>

            <Link href={inquireHref} className={styles.portCta} id="globe-port-inquire-cta">
              {selectedPort.kind === 'pod'
                ? lang === 'en'
                  ? `Request RFQ · ${shortPortName}`
                  : `Ajukan RFQ · ${shortPortName}`
                : lang === 'en'
                ? `Register Supply · ${shortPortName}`
                : `Daftar Pasokan · ${shortPortName}`}
              <ArrowRight size={12} />
            </Link>
          </div>
        )}
      </div>

      {/* Commodity Division Route Filter */}
      <div className={styles.divisionBar} aria-label="Filter trade routes by commodity division">
        {DIVISION_FILTERS.map((d) => (
          <button
            key={d.id}
            type="button"
            id={`globe-filter-${d.id}`}
            onClick={() => setActiveDivision(d.id)}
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
          <span className={styles.dotPol} />
          POL (ID) · 11
        </span>
        <span className={styles.legendItem}>
          <span className={styles.dotPod} />
          POD Hubs · 34
        </span>
        <span className={styles.legendItem}>
          {activeRouteCount} {lang === 'en' ? 'Active Routes' : 'Rute Aktif'}
        </span>
      </div>
    </div>
  );
}
