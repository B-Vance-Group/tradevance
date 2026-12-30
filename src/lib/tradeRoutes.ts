export type PortKind = 'hq' | 'pol' | 'pod';
export type DivisionKey = 'all' | 'energy' | 'minerals' | 'biofuels' | 'charcoal';
export type RouteDivision = Exclude<DivisionKey, 'all'>;

export interface Port {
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

export interface RouteDef {
  fromId: string;
  toId: string;
  divisions: RouteDivision[];
  transitDays: string;
  /** Indicative market ocean freight benchmark range in USD per MT (non-binding estimate) */
  freightUsdMt: string;
  incoterms: string;
  vesselModesEn: string;
  vesselModesId: string;
  /** Approximate nautical distance multiplier above straight great-circle (e.g., Suez / straits detour) */
  seaFactor?: number;
  viaNoteEn?: string;
  viaNoteId?: string;
}

export interface CarrierOption {
  name: string;
  mode: 'Container' | 'Dry Bulk' | 'Liquid Tanker' | 'Regional Feeder';
  noteEn: string;
  noteId: string;
  url: string;
}

export const DIVISION_FILTERS: {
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

export const DIVISION_STROKE: Record<RouteDivision, { line: string; glow: string }> = {
  energy: { line: 'rgba(251, 191, 36, 0.88)', glow: 'rgba(251, 191, 36, 0.9)' },
  minerals: { line: 'rgba(56, 189, 248, 0.88)', glow: 'rgba(56, 189, 248, 0.9)' },
  biofuels: { line: 'rgba(74, 222, 128, 0.86)', glow: 'rgba(74, 222, 128, 0.9)' },
  charcoal: { line: 'rgba(251, 146, 60, 0.88)', glow: 'rgba(251, 146, 60, 0.9)' },
};

export const PORTS: Port[] = [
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

export const PORT_MAP = new Map(PORTS.map((p) => [p.id, p]));

const STD_CONTAINER_BULK_EN = "20'/40' HC FCL · Breakbulk · Handysize";
const STD_CONTAINER_BULK_ID = "FCL 20'/40' HC · Breakbulk · Handysize";
const ENERGY_BULK_EN = 'Supramax / Panamax Bulk · Product Tanker';
const ENERGY_BULK_ID = 'Curah Supramax / Panamax · Tanker Produk';
const TANKER_BIO_EN = 'Flexitank 20ft · Chemical/Parcel Tanker';
const TANKER_BIO_ID = 'Flexitank 20ft · Tanker Kimia / Parsel';

export const ROUTES: RouteDef[] = [
  // Jakarta (17 corridors)
  { fromId: 'jakarta', toId: 'singapore', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±3–5d', freightUsdMt: '~$12–22', incoterms: 'FOB / CIF', vesselModesEn: "Feeder 20'/40' · Coastal Tanker · Barge", vesselModesId: "Feeder 20'/40' · Tanker Pantai · Tongkang", seaFactor: 1.18 },
  { fromId: 'jakarta', toId: 'shanghai', divisions: ['energy', 'minerals', 'charcoal'], transitDays: '±10–14d', freightUsdMt: '~$22–38', incoterms: 'FOB / CFR', vesselModesEn: STD_CONTAINER_BULK_EN, vesselModesId: STD_CONTAINER_BULK_ID, seaFactor: 1.2 },
  { fromId: 'jakarta', toId: 'tokyo', divisions: ['energy', 'charcoal', 'biofuels'], transitDays: '±13–17d', freightUsdMt: '~$26–44', incoterms: 'FOB / CIF', vesselModesEn: STD_CONTAINER_BULK_EN, vesselModesId: STD_CONTAINER_BULK_ID, seaFactor: 1.18 },
  { fromId: 'jakarta', toId: 'busan', divisions: ['energy', 'charcoal', 'biofuels'], transitDays: '±12–16d', freightUsdMt: '~$24–42', incoterms: 'FOB / CIF', vesselModesEn: STD_CONTAINER_BULK_EN, vesselModesId: STD_CONTAINER_BULK_ID, seaFactor: 1.18 },
  { fromId: 'jakarta', toId: 'mumbai', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±12–16d', freightUsdMt: '~$25–43', incoterms: 'FOB / CFR', vesselModesEn: "20'/40' HC · Flexitank · Supramax", vesselModesId: "20'/40' HC · Flexitank · Supramax", seaFactor: 1.22, viaNoteEn: 'Via Malacca Strait', viaNoteId: 'Via Selat Malaka' },
  { fromId: 'jakarta', toId: 'dubai', divisions: ['charcoal', 'energy'], transitDays: '±18–23d', freightUsdMt: '~$32–55', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL · Handysize · Breakbulk", vesselModesId: "FCL 20'/40' HC · Handysize · Breakbulk", seaFactor: 1.24, viaNoteEn: 'Via Malacca & Arabian Sea', viaNoteId: 'Via Selat Malaka & Laut Arab' },
  { fromId: 'jakarta', toId: 'jeddah', divisions: ['charcoal', 'biofuels'], transitDays: '±22–28d', freightUsdMt: '~$38–64', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL · Flexitank", vesselModesId: "FCL 20'/40' HC · Flexitank", seaFactor: 1.28, viaNoteEn: 'Via Bab el-Mandeb (Red Sea)', viaNoteId: 'Via Bab el-Mandeb (Laut Merah)' },
  { fromId: 'jakarta', toId: 'rotterdam', divisions: ['biofuels', 'charcoal'], transitDays: '±32–40d', freightUsdMt: '~$48–85', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC · Flexitank · Parcel Tanker", vesselModesId: "20'/40' HC · Flexitank · Tanker Parsel", seaFactor: 1.38, viaNoteEn: 'Suez Canal (or Cape reroute +10–14d)', viaNoteId: 'Terusan Suez (atau Tanjung Harapan +10–14 hari)' },
  { fromId: 'jakarta', toId: 'hamburg', divisions: ['charcoal', 'minerals'], transitDays: '±34–42d', freightUsdMt: '~$52–88', incoterms: 'FOB / CIF', vesselModesEn: STD_CONTAINER_BULK_EN, vesselModesId: STD_CONTAINER_BULK_ID, seaFactor: 1.4, viaNoteEn: 'Via Suez / North Sea', viaNoteId: 'Via Suez / Laut Utara' },
  { fromId: 'jakarta', toId: 'istanbul', divisions: ['charcoal', 'minerals'], transitDays: '±28–35d', freightUsdMt: '~$44–76', incoterms: 'FOB / CIF', vesselModesEn: STD_CONTAINER_BULK_EN, vesselModesId: STD_CONTAINER_BULK_ID, seaFactor: 1.34, viaNoteEn: 'Via Suez & Mediterranean', viaNoteId: 'Via Suez & Mediterania' },
  { fromId: 'jakarta', toId: 'sydney', divisions: ['charcoal'], transitDays: '±14–18d', freightUsdMt: '~$30–50', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL (Direct / T/S)", vesselModesId: "FCL 20'/40' HC (Langsung / Transshipment)", seaFactor: 1.26 },
  { fromId: 'jakarta', toId: 'fremantle', divisions: ['energy', 'minerals'], transitDays: '±9–12d', freightUsdMt: '~$20–36', incoterms: 'FOB / CFR', vesselModesEn: "20'/40' HC · Handysize Bulk", vesselModesId: "20'/40' HC · Curah Handysize", seaFactor: 1.15 },
  { fromId: 'jakarta', toId: 'durban', divisions: ['energy', 'charcoal'], transitDays: '±18–24d', freightUsdMt: '~$34–58', incoterms: 'FOB / CFR', vesselModesEn: STD_CONTAINER_BULK_EN, vesselModesId: STD_CONTAINER_BULK_ID, seaFactor: 1.14 },
  { fromId: 'jakarta', toId: 'mombasa', divisions: ['energy', 'charcoal'], transitDays: '±17–22d', freightUsdMt: '~$34–56', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL · Handysize", vesselModesId: "FCL 20'/40' HC · Handysize", seaFactor: 1.16 },
  { fromId: 'jakarta', toId: 'losangeles', divisions: ['charcoal'], transitDays: '±26–34d', freightUsdMt: '~$55–95', incoterms: 'FOB / CIF', vesselModesEn: "40' HC / 20' FCL (Transpacific)", vesselModesId: "FCL 40' HC / 20' (Transpasifik)", seaFactor: 1.14 },
  { fromId: 'jakarta', toId: 'houston', divisions: ['energy', 'charcoal'], transitDays: '±38–46d', freightUsdMt: '~$68–112', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC · Product Tanker", vesselModesId: "20'/40' HC · Tanker Produk", seaFactor: 1.32, viaNoteEn: 'Via Panama or Suez depending on carrier', viaNoteId: 'Via Panama atau Suez tergantung pelayaran' },
  { fromId: 'jakarta', toId: 'santos', divisions: ['charcoal', 'minerals'], transitDays: '±35–44d', freightUsdMt: '~$62–105', incoterms: 'FOB / CIF', vesselModesEn: STD_CONTAINER_BULK_EN, vesselModesId: STD_CONTAINER_BULK_ID, seaFactor: 1.24, viaNoteEn: 'Via Cape of Good Hope', viaNoteId: 'Via Tanjung Harapan' },

  // Other Indonesian Loading Ports
  { fromId: 'dumai', toId: 'singapore', divisions: ['biofuels', 'energy'], transitDays: '±2–4d', freightUsdMt: '~$10–18', incoterms: 'FOB / CFR', vesselModesEn: TANKER_BIO_EN, vesselModesId: TANKER_BIO_ID, seaFactor: 1.2 },
  { fromId: 'dumai', toId: 'rotterdam', divisions: ['biofuels'], transitDays: '±28–36d', freightUsdMt: '~$45–82', incoterms: 'FOB / CIF', vesselModesEn: TANKER_BIO_EN, vesselModesId: TANKER_BIO_ID, seaFactor: 1.38, viaNoteEn: 'Via Suez Canal', viaNoteId: 'Via Terusan Suez' },
  { fromId: 'dumai', toId: 'mumbai', divisions: ['biofuels', 'energy'], transitDays: '±10–14d', freightUsdMt: '~$22–38', incoterms: 'FOB / CFR', vesselModesEn: TANKER_BIO_EN, vesselModesId: TANKER_BIO_ID, seaFactor: 1.2 },
  { fromId: 'belawan', toId: 'chennai', divisions: ['biofuels', 'charcoal'], transitDays: '±6–9d', freightUsdMt: '~$16–28', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC · Flexitank", vesselModesId: "20'/40' HC · Flexitank", seaFactor: 1.15 },
  { fromId: 'belawan', toId: 'colombo', divisions: ['biofuels', 'charcoal'], transitDays: '±6–10d', freightUsdMt: '~$15–26', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC · Feeder", vesselModesId: "20'/40' HC · Feeder", seaFactor: 1.14 },
  { fromId: 'belawan', toId: 'karachi', divisions: ['biofuels', 'energy'], transitDays: '±11–15d', freightUsdMt: '~$24–40', incoterms: 'FOB / CFR', vesselModesEn: TANKER_BIO_EN, vesselModesId: TANKER_BIO_ID, seaFactor: 1.22 },
  { fromId: 'surabaya', toId: 'dubai', divisions: ['charcoal'], transitDays: '±19–24d', freightUsdMt: '~$33–56', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL", vesselModesId: "FCL 20'/40' HC", seaFactor: 1.26 },
  { fromId: 'surabaya', toId: 'jeddah', divisions: ['charcoal'], transitDays: '±23–29d', freightUsdMt: '~$39–66', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL", vesselModesId: "FCL 20'/40' HC", seaFactor: 1.3 },
  { fromId: 'surabaya', toId: 'qingdao', divisions: ['charcoal', 'minerals'], transitDays: '±12–16d', freightUsdMt: '~$24–40', incoterms: 'FOB / CFR', vesselModesEn: STD_CONTAINER_BULK_EN, vesselModesId: STD_CONTAINER_BULK_ID, seaFactor: 1.2 },
  { fromId: 'surabaya', toId: 'melbourne', divisions: ['charcoal'], transitDays: '±13–17d', freightUsdMt: '~$29–49', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL", vesselModesId: "FCL 20'/40' HC", seaFactor: 1.24 },
  { fromId: 'semarang', toId: 'portklang', divisions: ['charcoal', 'biofuels'], transitDays: '±5–7d', freightUsdMt: '~$14–24', incoterms: 'FOB / CIF', vesselModesEn: "Feeder 20'/40' HC", vesselModesId: "Feeder 20'/40' HC", seaFactor: 1.22 },
  { fromId: 'palembang', toId: 'singapore', divisions: ['energy', 'biofuels'], transitDays: '±3–5d', freightUsdMt: '~$11–19', incoterms: 'FOB / CFR', vesselModesEn: 'Barge / Tug · Coastal Feeder', vesselModesId: 'Tongkang / Tug · Feeder Pantai', seaFactor: 1.25 },
  { fromId: 'balikpapan', toId: 'shanghai', divisions: ['energy', 'minerals'], transitDays: '±9–13d', freightUsdMt: '~$16–30', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.18 },
  { fromId: 'balikpapan', toId: 'tokyo', divisions: ['energy'], transitDays: '±11–15d', freightUsdMt: '~$19–34', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.18 },
  { fromId: 'balikpapan', toId: 'kaohsiung', divisions: ['energy'], transitDays: '±7–10d', freightUsdMt: '~$14–26', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.18 },
  { fromId: 'banjarmasin', toId: 'chennai', divisions: ['energy', 'minerals'], transitDays: '±11–15d', freightUsdMt: '~$18–32', incoterms: 'FOB / CFR', vesselModesEn: 'Supramax / Panamax Dry Bulk', vesselModesId: 'Curah Kering Supramax / Panamax', seaFactor: 1.24 },
  { fromId: 'morowali', toId: 'qingdao', divisions: ['minerals'], transitDays: '±11–15d', freightUsdMt: '~$17–31', incoterms: 'FOB / CFR', vesselModesEn: 'Handymax / Supramax Ore Bulk', vesselModesId: 'Curah Bijih / Mineral Handymax–Supramax', seaFactor: 1.18 },
  { fromId: 'morowali', toId: 'ningbo', divisions: ['minerals'], transitDays: '±9–13d', freightUsdMt: '~$16–28', incoterms: 'FOB / CFR', vesselModesEn: 'Handymax / Supramax Ore Bulk', vesselModesId: 'Curah Bijih / Mineral Handymax–Supramax', seaFactor: 1.18 },
  { fromId: 'makassar', toId: 'manila', divisions: ['energy', 'charcoal'], transitDays: '±6–9d', freightUsdMt: '~$16–28', incoterms: 'FOB / CIF', vesselModesEn: "Feeder 20'/40' · Handysize", vesselModesId: "Feeder 20'/40' · Handysize", seaFactor: 1.2 },
  { fromId: 'makassar', toId: 'hochiminh', divisions: ['charcoal', 'minerals'], transitDays: '±7–10d', freightUsdMt: '~$18–30', incoterms: 'FOB / CIF', vesselModesEn: STD_CONTAINER_BULK_EN, vesselModesId: STD_CONTAINER_BULK_ID, seaFactor: 1.22 },
  { fromId: 'makassar', toId: 'sydney', divisions: ['charcoal'], transitDays: '±13–17d', freightUsdMt: '~$30–50', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL", vesselModesId: "FCL 20'/40' HC", seaFactor: 1.24 },
  { fromId: 'bitung', toId: 'bangkok', divisions: ['charcoal', 'biofuels'], transitDays: '±8–11d', freightUsdMt: '~$20–34', incoterms: 'FOB / CIF', vesselModesEn: "Feeder 20'/40' · Flexitank", vesselModesId: "Feeder 20'/40' · Flexitank", seaFactor: 1.26 },

  // Global Relay & Transshipment Corridors
  { fromId: 'singapore', toId: 'portsaid', divisions: ['energy', 'biofuels'], transitDays: '±18–24d', freightUsdMt: '~$34–60', incoterms: 'CIF / CFR', vesselModesEn: TANKER_BIO_EN, vesselModesId: TANKER_BIO_ID, seaFactor: 1.28, viaNoteEn: 'Via Suez Canal Approach', viaNoteId: 'Via Jalur Terusan Suez' },
  { fromId: 'portsaid', toId: 'marseille', divisions: ['energy', 'charcoal'], transitDays: '±5–8d', freightUsdMt: '~$16–28', incoterms: 'CIF', vesselModesEn: 'Short-Sea Container · Tanker', vesselModesId: 'Kontainer Jarak Pendek · Tanker', seaFactor: 1.15 },
  { fromId: 'portsaid', toId: 'rotterdam', divisions: ['biofuels', 'charcoal'], transitDays: '±9–13d', freightUsdMt: '~$20–36', incoterms: 'CIF', vesselModesEn: "20'/40' HC · Parcel Tanker", vesselModesId: "20'/40' HC · Tanker Parsel", seaFactor: 1.32, viaNoteEn: 'Via Strait of Gibraltar', viaNoteId: 'Via Selat Gibraltar' },
  { fromId: 'rotterdam', toId: 'newyork', divisions: ['biofuels', 'charcoal'], transitDays: '±10–14d', freightUsdMt: '~$26–48', incoterms: 'CIF', vesselModesEn: "Transatlantic 20'/40' HC", vesselModesId: "Transatlantik 20'/40' HC", seaFactor: 1.1 },
  { fromId: 'rotterdam', toId: 'antwerp', divisions: ['minerals', 'biofuels'], transitDays: '±1–2d', freightUsdMt: '~$6–12', incoterms: 'DDP / CIF', vesselModesEn: 'Inland Barge · Short-Sea Feeder', vesselModesId: 'Tongkang Sungai · Feeder Pendek', seaFactor: 1.4 },
  { fromId: 'dubai', toId: 'dammam', divisions: ['energy', 'charcoal'], transitDays: '±2–4d', freightUsdMt: '~$9–16', incoterms: 'CFR / CIF', vesselModesEn: 'Gulf Feeder · Coastal Bulk', vesselModesId: 'Feeder Teluk · Curah Pantai', seaFactor: 1.25 },
  { fromId: 'losangeles', toId: 'panama', divisions: ['charcoal', 'energy'], transitDays: '±8–12d', freightUsdMt: '~$22–38', incoterms: 'CIF', vesselModesEn: "20'/40' HC · Product Tanker", vesselModesId: "20'/40' HC · Tanker Produk", seaFactor: 1.16 },
  { fromId: 'panama', toId: 'houston', divisions: ['energy', 'minerals'], transitDays: '±5–8d', freightUsdMt: '~$16–28', incoterms: 'CIF', vesselModesEn: 'Gulf Tanker · Handysize Bulk', vesselModesId: 'Tanker Teluk · Curah Handysize', seaFactor: 1.28 },
];

/** Haversine great-circle nautical miles × sea routing factor, rounded to nearest 50 NM. */
export function estimateSeaNm(from: Port, to: Port, seaFactor = 1.2): number {
  const rad = Math.PI / 180;
  const dLat = (to.lat - from.lat) * rad;
  const dLon = (to.lon - from.lon) * rad;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(from.lat * rad) * Math.cos(to.lat * rad) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const rawNm = 3440.065 * c * seaFactor;
  return rawNm < 200 ? Math.round(rawNm / 10) * 10 : Math.round(rawNm / 50) * 50;
}

const CARRIER_DB: Record<string, CarrierOption> = {
  maersk: { name: 'Maersk', mode: 'Container', noteEn: 'Global mainline FCL & intermodal network', noteId: 'Jaringan mainline FCL & intermodal global', url: 'https://www.maersk.com/' },
  msc: { name: 'MSC', mode: 'Container', noteEn: 'Extensive Asia–MENA–Europe & global loops', noteId: 'Rute luas Asia–Timur Tengah–Eropa & global', url: 'https://www.msc.com/' },
  cma: { name: 'CMA CGM', mode: 'Container', noteEn: 'Strong Mediterranean, Africa & EU coverage', noteId: 'Cakupan kuat Mediterania, Afrika & Eropa', url: 'https://www.cma-cgm.com/' },
  cosco: { name: 'COSCO Shipping', mode: 'Container', noteEn: 'High-frequency Indonesia–China & bulk links', noteId: 'Frekuensi tinggi rute Indonesia–Tiongkok', url: 'https://lines.coscoshipping.com/' },
  hapag: { name: 'Hapag-Lloyd', mode: 'Container', noteEn: 'Strong EU, Middle East & Americas reliability', noteId: 'Andal untuk rute Eropa, Timur Tengah & Amerika', url: 'https://www.hapag-lloyd.com/' },
  one: { name: 'ONE (Ocean Network)', mode: 'Container', noteEn: 'Leading Japan/Korea/Asia–global container line', noteId: 'Pelayaran kontainer utama Jepang/Korea/Asia', url: 'https://www.one-line.com/' },
  evergreen: { name: 'Evergreen Marine', mode: 'Container', noteEn: 'Major Asia–US West Coast & EU express loops', noteId: 'Kuat untuk jalur Asia–AS Barat & Eropa', url: 'https://www.evergreen-line.com/' },
  pil: { name: 'PIL (Pacific Int’l)', mode: 'Container', noteEn: 'Strong Africa, Red Sea & Middle East specialist', noteId: 'Spesialis rute Afrika, Laut Merah & Timur Tengah', url: 'https://www.pilship.com/' },
  samudera: { name: 'Samudera Indonesia', mode: 'Regional Feeder', noteEn: 'Indonesian feeder & regional tanker/container line', noteId: 'Pelayaran feeder & kontainer/tanker regional RI', url: 'https://www.samudera.id/' },
  sitc: { name: 'SITC', mode: 'Regional Feeder', noteEn: 'High-frequency intra-Asia & China–ASEAN service', noteId: 'Frekuensi tinggi rute intra-Asia & Tiongkok–ASEAN', url: 'https://www.sitc.com/' },
  wanhai: { name: 'Wan Hai Lines', mode: 'Regional Feeder', noteEn: 'Intra-Asia, India & Middle East express calls', noteId: 'Koneksi ekspres intra-Asia, India & Timur Tengah', url: 'https://www.wanhai.com/' },
  meratus: { name: 'Meratus Line', mode: 'Regional Feeder', noteEn: 'Domestic Indonesia POL feeders & ASEAN reach', noteId: 'Feeder domestik pelabuhan RI & koneksi ASEAN', url: 'https://www.meratusline.com/' },
  oldendorff: { name: 'Oldendorff Carriers', mode: 'Dry Bulk', noteEn: 'Global coal, mineral & industrial dry bulk charter', noteId: 'Charter curah kering batubara, mineral & industri', url: 'https://www.oldendorff.com/' },
  pacificbasin: { name: 'Pacific Basin', mode: 'Dry Bulk', noteEn: 'Handysize & Supramax bulk specialist (Asia-Pacific)', noteId: 'Spesialis curah Handysize/Supramax Asia-Pasifik', url: 'https://www.pacificbasin.com/' },
  starbulk: { name: 'Star Bulk', mode: 'Dry Bulk', noteEn: 'Major dry bulk carrier for coal, ore & agri bulk', noteId: 'Armada curah kering besar untuk batubara & bijih', url: 'https://www.starbulk.com/' },
  stolt: { name: 'Stolt Tankers', mode: 'Liquid Tanker', noteEn: 'Leading parcel tanker for UCO, biofuels & chemicals', noteId: 'Tanker parsel terkemuka UCO, biofuel & kimia', url: 'https://www.stolt-nielsen.com/' },
  odfjell: { name: 'Odfjell', mode: 'Liquid Tanker', noteEn: 'Deep-sea chemical & renewable feedstock tankers', noteId: 'Tanker laut dalam kimia & bahan baku biofuel', url: 'https://www.odfjell.com/' },
  pis: { name: 'Pertamina Int’l Shipping', mode: 'Liquid Tanker', noteEn: 'Indonesian energy, oil, gas & liquid bulk fleet', noteId: 'Armada energi, migas & curah cair Indonesia', url: 'https://www.pertamina-pis.com/' },
};

/**
 * Returns non-endorsed, realistic global/regional reference carrier options matching a corridor & cargo divisions.
 */
export function getCarriersForRoute(
  from: Port,
  to: Port,
  divisions: RouteDivision[]
): CarrierOption[] {
  const ids = new Set<string>();
  const targetIds = [from.id, to.id];

  const isIntraAsia =
    ['singapore', 'portklang', 'hochiminh', 'bangkok', 'manila', 'kaohsiung'].some((p) =>
      targetIds.includes(p)
    );
  const isChinaJapanKorea = ['shanghai', 'ningbo', 'qingdao', 'busan', 'tokyo'].some((p) =>
    targetIds.includes(p)
  );
  const isMiddleEastAfrica = ['dubai', 'dammam', 'jeddah', 'mombasa', 'durban', 'portsaid'].some(
    (p) => targetIds.includes(p)
  );
  const isEurope = ['rotterdam', 'hamburg', 'antwerp', 'marseille', 'istanbul'].some((p) =>
    targetIds.includes(p)
  );
  const isAmericas = ['losangeles', 'houston', 'newyork', 'santos', 'panama'].some((p) =>
    targetIds.includes(p)
  );

  // Mode-specific priority carriers first
  if (divisions.includes('biofuels')) {
    ids.add('stolt');
    ids.add('odfjell');
    if (from.country === 'Indonesia' || isIntraAsia) ids.add('pis');
  }
  if (divisions.includes('energy') || divisions.includes('minerals')) {
    ids.add('pacificbasin');
    ids.add('oldendorff');
    if (isChinaJapanKorea || isEurope || isAmericas) ids.add('starbulk');
  }

  // Regional container mainlines & feeders
  if (isIntraAsia) {
    ids.add('samudera');
    ids.add('sitc');
    ids.add('meratus');
    ids.add('wanhai');
  } else if (isChinaJapanKorea) {
    ids.add('cosco');
    ids.add('one');
    ids.add('sitc');
    ids.add('maersk');
  } else if (isMiddleEastAfrica) {
    ids.add('msc');
    ids.add('pil');
    ids.add('hapag');
    ids.add('maersk');
  } else if (isEurope) {
    ids.add('maersk');
    ids.add('msc');
    ids.add('cma');
    ids.add('hapag');
  } else if (isAmericas) {
    ids.add('evergreen');
    ids.add('maersk');
    ids.add('msc');
    ids.add('hapag');
  } else {
    // Australia / South Asia fallback
    ids.add('maersk');
    ids.add('msc');
    ids.add('wanhai');
    ids.add('one');
  }

  return Array.from(ids)
    .slice(0, 5)
    .map((key) => CARRIER_DB[key])
    .filter(Boolean);
}

export function getRouteDocs(divisions: RouteDivision[], lang: 'en' | 'id'): string[] {
  const docs =
    lang === 'en'
      ? ['B/L (Bill of Lading)', 'Commercial Invoice & PL', 'Certificate of Origin (COO)', 'COA / Independent Surveyor']
      : ['B/L (Bill of Lading)', 'Invoice & Packing List', 'Surat Keterangan Asal (COO)', 'COA / Surveyor Independen'];
  if (divisions.includes('charcoal')) {
    docs.push(lang === 'en' ? 'MSDS / Self-Heating Test (DG)' : 'MSDS / Uji Self-Heating (DG)');
  }
  if (divisions.includes('biofuels')) {
    docs.push(lang === 'en' ? 'ISCC / Traceability (if req.)' : 'ISCC / Traceability (bila perlu)');
  }
  if (divisions.includes('minerals')) {
    docs.push(lang === 'en' ? 'Export Permit / Royalty Verification' : 'Izin Ekspor / Verifikasi Royalti');
  }
  return docs;
}
