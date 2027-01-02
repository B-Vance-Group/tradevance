export type PortKind = 'hq' | 'pol' | 'pod';
export type DivisionKey = 'all' | 'energy' | 'minerals' | 'biofuels' | 'charcoal';
export type RouteDivision = Exclude<DivisionKey, 'all'>;
export type NetworkScope = 'all' | 'cross' | 'indonesia';

export interface Port {
  id: string;
  name: string;
  country: string;
  region: 'id' | 'asia' | 'me' | 'af' | 'eu' | 'am' | 'au';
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
  /** Highlights gently on default ALL globe view to prevent visual clutter */
  trunk?: boolean;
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
  { id: 'all', labelEn: 'All Divisions', labelId: 'Semua Divisi' },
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
  // Headquarters & Indonesian Ports (11)
  { id: 'jakarta', name: 'JAKARTA (Tg. Priok)', country: 'Indonesia', region: 'id', lon: 106.88, lat: -6.11, tz: 'Asia/Jakarta', kind: 'hq', priority: 100, focusEn: 'Tradevance HQ & primary Indonesian gateway for containerized, industrial, and strategic cargo.', focusId: 'Kantor pusat Tradevance & gerbang utama kargo kontainer, industri, dan komoditas strategis RI.' },
  { id: 'surabaya', name: 'SURABAYA', country: 'Indonesia', region: 'id', lon: 112.73, lat: -7.2, tz: 'Asia/Jakarta', kind: 'pol', priority: 70, focusEn: 'Charcoal briquettes, natural charcoal, spices, agricultural & general bulk exports.', focusId: 'Briket arang, arang alami, rempah, hasil pertanian & ekspor umum.' },
  { id: 'semarang', name: 'SEMARANG', country: 'Indonesia', region: 'id', lon: 110.42, lat: -6.95, tz: 'Asia/Jakarta', kind: 'pol', priority: 44, focusEn: 'Central Java charcoal, wood biomass, coffee & manufactured goods.', focusId: 'Arang Jawa Tengah, biomassa kayu, kopi & produk manufaktur.' },
  { id: 'belawan', name: 'BELAWAN', country: 'Indonesia', region: 'id', lon: 98.69, lat: 3.79, tz: 'Asia/Jakarta', kind: 'pol', priority: 60, focusEn: 'Sumatra biofuels, CPO, UCO, coffee, spices & agricultural products.', focusId: 'Biofuel Sumatra, CPO, UCO, kopi, rempah & produk perkebunan.' },
  { id: 'dumai', name: 'DUMAI', country: 'Indonesia', region: 'id', lon: 101.45, lat: 1.68, tz: 'Asia/Jakarta', kind: 'pol', priority: 55, focusEn: 'CPO, UCO, renewable biodiesel feedstocks & bulk liquid energy.', focusId: 'CPO, UCO, bahan baku biodiesel & kargo energi curah cair.' },
  { id: 'palembang', name: 'PALEMBANG', country: 'Indonesia', region: 'id', lon: 104.76, lat: -2.99, tz: 'Asia/Jakarta', kind: 'pol', priority: 40, focusEn: 'South Sumatra energy resources, coal, rubber & agricultural commodities.', focusId: 'Sumber daya energi Sumatra Selatan, batubara, karet & agrikultur.' },
  { id: 'banjarmasin', name: 'BANJARMASIN', country: 'Indonesia', region: 'id', lon: 114.59, lat: -3.32, tz: 'Asia/Makassar', kind: 'pol', priority: 46, focusEn: 'Thermal coal, bulk minerals & Kalimantan biomass derivatives.', focusId: 'Batubara termal, mineral curah & biomassa Kalimantan.' },
  { id: 'balikpapan', name: 'BALIKPAPAN', country: 'Indonesia', region: 'id', lon: 116.83, lat: -1.27, tz: 'Asia/Makassar', kind: 'pol', priority: 65, focusEn: 'East Kalimantan coal, oil & gas gateway, industrial raw materials.', focusId: 'Gerbang batubara, migas & bahan baku industri Kalimantan Timur.' },
  { id: 'morowali', name: 'MOROWALI', country: 'Indonesia', region: 'id', lon: 122.15, lat: -2.83, tz: 'Asia/Makassar', kind: 'pol', priority: 58, focusEn: 'Nickel & metallic mineral industrial processing corridor.', focusId: 'Koridor industri pengolahan nikel & mineral logam.' },
  { id: 'makassar', name: 'MAKASSAR', country: 'Indonesia', region: 'id', lon: 119.42, lat: -5.13, tz: 'Asia/Makassar', kind: 'pol', priority: 62, focusEn: 'Eastern Indonesia hub for cocoa, spices, agriculture & bulk cargo.', focusId: 'Hub Indonesia Timur untuk kakao, rempah, pertanian & curah.' },
  { id: 'bitung', name: 'BITUNG', country: 'Indonesia', region: 'id', lon: 125.19, lat: 1.44, tz: 'Asia/Makassar', kind: 'pol', priority: 42, focusEn: 'North Sulawesi coconut derivatives, spices & Pacific export link.', focusId: 'Turunan kelapa Sulawesi Utara, rempah & jalur ekspor Pasifik.' },

  // Southeast Asia (5)
  { id: 'singapore', name: 'SINGAPORE', country: 'Singapore', region: 'asia', lon: 103.82, lat: 1.26, tz: 'Asia/Singapore', kind: 'pod', priority: 98, focusEn: 'Global transshipment, bunker, refined energy & commodity trading nexus.', focusId: 'Hub transshipment global, bunker, energi olahan & perdagangan komoditas.' },
  { id: 'portklang', name: 'PORT KLANG', country: 'Malaysia', region: 'asia', lon: 101.39, lat: 3.0, tz: 'Asia/Kuala_Lumpur', kind: 'pod', priority: 52, focusEn: 'ASEAN mainline hub for industrial commodities, agri & biofuels.', focusId: 'Gerbang ASEAN untuk komoditas industri, agrikultur & biofuel.' },
  { id: 'hochiminh', name: 'HO CHI MINH', country: 'Vietnam', region: 'asia', lon: 106.76, lat: 10.76, tz: 'Asia/Ho_Chi_Minh', kind: 'pod', priority: 58, focusEn: 'Fast-growing manufacturing, coal, steel & industrial feedstock hub.', focusId: 'Hub manufaktur, energi industri & bahan baku Vietnam.' },
  { id: 'bangkok', name: 'LAEM CHABANG', country: 'Thailand', region: 'asia', lon: 100.88, lat: 13.08, tz: 'Asia/Bangkok', kind: 'pod', priority: 50, focusEn: 'Thailand deep-sea gateway for bulk, agri & containerized trade.', focusId: 'Pelabuhan laut dalam Thailand untuk kargo curah, agri & kontainer.' },
  { id: 'manila', name: 'MANILA', country: 'Philippines', region: 'asia', lon: 120.96, lat: 14.59, tz: 'Asia/Manila', kind: 'pod', priority: 59, focusEn: 'Philippines import gateway for energy, agri & industrial cargo.', focusId: 'Hub impor Filipina untuk energi, agrikultur & industri.' },

  // East Asia (8)
  { id: 'shanghai', name: 'SHANGHAI', country: 'China', region: 'asia', lon: 121.47, lat: 31.23, tz: 'Asia/Shanghai', kind: 'pod', priority: 96, focusEn: 'World’s busiest container hub for minerals, energy, agri & chemicals.', focusId: 'Pelabuhan kontainer terbesar dunia untuk mineral, energi, agri & kimia.' },
  { id: 'shenzhen', name: 'SHENZHEN (Yantian)', country: 'China', region: 'asia', lon: 114.27, lat: 22.57, tz: 'Asia/Shanghai', kind: 'pod', priority: 68, focusEn: 'Southern China export/import powerhouse linking Asia, EU & Americas.', focusId: 'Hub utama Tiongkok Selatan yang menghubungkan Asia, Eropa & Amerika.' },
  { id: 'hongkong', name: 'HONG KONG', country: 'Hong Kong SAR', region: 'asia', lon: 114.13, lat: 22.33, tz: 'Asia/Hong_Kong', kind: 'pod', priority: 78, focusEn: 'International trade finance, transshipment & South China relay hub.', focusId: 'Hub perdagangan internasional, pembiayaan & transshipment Asia Timur.' },
  { id: 'ningbo', name: 'NINGBO', country: 'China', region: 'asia', lon: 121.85, lat: 29.87, tz: 'Asia/Shanghai', kind: 'pod', priority: 56, focusEn: 'Major bulk & container port for metals, ores & industrial goods.', focusId: 'Pelabuhan curah & kontainer utama untuk logam, bijih & industri.' },
  { id: 'qingdao', name: 'QINGDAO', country: 'China', region: 'asia', lon: 120.38, lat: 36.07, tz: 'Asia/Shanghai', kind: 'pod', priority: 66, focusEn: 'Northern China energy, mineral, iron ore & agricultural import hub.', focusId: 'Hub impor energi, mineral & agrikultur Tiongkok Utara.' },
  { id: 'kaohsiung', name: 'KAOHSIUNG', country: 'Taiwan', region: 'asia', lon: 120.28, lat: 22.62, tz: 'Asia/Taipei', kind: 'pod', priority: 50, focusEn: 'Industrial energy, petrochemicals & East Asia transshipment hub.', focusId: 'Hub energi industri, petrokimia & transshipment Asia Timur.' },
  { id: 'busan', name: 'BUSAN', country: 'South Korea', region: 'asia', lon: 129.04, lat: 35.1, tz: 'Asia/Seoul', kind: 'pod', priority: 76, focusEn: 'Northeast Asia megahub for metals, biomass, charcoal & Pacific relays.', focusId: 'Megahub Asia Timur Laut untuk logam, biomassa, arang & rute Pasifik.' },
  { id: 'tokyo', name: 'TOKYO', country: 'Japan', region: 'asia', lon: 139.77, lat: 35.62, tz: 'Asia/Tokyo', kind: 'pod', priority: 90, focusEn: 'High-spec industrial energy, carbon materials, LNG & agri hub.', focusId: 'Hub energi industri, material karbon & agrikultur spesifikasi tinggi.' },

  // South Asia (6)
  { id: 'mumbai', name: 'MUMBAI (Nhava Sheva)', country: 'India', region: 'asia', lon: 72.95, lat: 18.95, tz: 'Asia/Kolkata', kind: 'pod', priority: 86, focusEn: 'Western India gateway for energy, CPO/biofuels, coal & industrial trade.', focusId: 'Hub India Barat untuk energi, biofuel, batubara & perdagangan industri.' },
  { id: 'mundra', name: 'MUNDRA', country: 'India', region: 'asia', lon: 69.7, lat: 22.74, tz: 'Asia/Kolkata', kind: 'pod', priority: 60, focusEn: 'India’s largest private bulk, coal, edible oil & container port.', focusId: 'Pelabuhan curah, batubara, minyak nabati & kontainer swasta terbesar India.' },
  { id: 'chennai', name: 'CHENNAI', country: 'India', region: 'asia', lon: 80.29, lat: 13.08, tz: 'Asia/Kolkata', kind: 'pod', priority: 62, focusEn: 'East Coast India hub for coal, minerals & Bay of Bengal cargoes.', focusId: 'Pelabuhan Pantai Timur India untuk batubara, mineral & agrikultur.' },
  { id: 'colombo', name: 'COLOMBO', country: 'Sri Lanka', region: 'asia', lon: 79.84, lat: 6.94, tz: 'Asia/Colombo', kind: 'pod', priority: 58, focusEn: 'Indian Ocean premier east–west transshipment & South Asia relay.', focusId: 'Gerbang transshipment utama Samudra Hindia & Asia Selatan.' },
  { id: 'karachi', name: 'KARACHI', country: 'Pakistan', region: 'asia', lon: 67.0, lat: 24.84, tz: 'Asia/Karachi', kind: 'pod', priority: 52, focusEn: 'South Asia bulk gateway for energy, edible oils & coal.', focusId: 'Tujuan curah Asia Selatan untuk energi, minyak nabati & batubara.' },
  { id: 'chittagong', name: 'CHITTAGONG', country: 'Bangladesh', region: 'asia', lon: 91.81, lat: 22.33, tz: 'Asia/Dhaka', kind: 'pod', priority: 49, focusEn: 'Bay of Bengal gateway for fuel, agri bulk, clinker & manufacturing.', focusId: 'Gerbang Teluk Benggala untuk energi, kargo curah & manufaktur.' },

  // Middle East (5)
  { id: 'dubai', name: 'DUBAI (Jebel Ali)', country: 'UAE', region: 'me', lon: 55.02, lat: 25.01, tz: 'Asia/Dubai', kind: 'pod', priority: 94, focusEn: 'MENA premier global trade hub for re-export, energy, metals & charcoal.', focusId: 'Hub perdagangan global Timur Tengah untuk re-ekspor, energi & arang.' },
  { id: 'salalah', name: 'SALALAH', country: 'Oman', region: 'me', lon: 54.0, lat: 16.94, tz: 'Asia/Muscat', kind: 'pod', priority: 57, focusEn: 'Strategic Arabian Sea transshipment hub outside Strait of Hormuz.', focusId: 'Hub transshipment strategis Laut Arab di jalur utama timur–barat.' },
  { id: 'sohar', name: 'SOHAR', country: 'Oman', region: 'me', lon: 56.63, lat: 24.49, tz: 'Asia/Muscat', kind: 'pod', priority: 45, focusEn: 'Industrial metals, steel, petrochemicals & Gulf energy gateway.', focusId: 'Gerbang logam industri, baja, petrokimia & energi Teluk Oman.' },
  { id: 'dammam', name: 'DAMMAM', country: 'Saudi Arabia', region: 'me', lon: 50.2, lat: 26.44, tz: 'Asia/Riyadh', kind: 'pod', priority: 49, focusEn: 'Gulf industrial, petroleum & charcoal import destination.', focusId: 'Pelabuhan industri, migas & impor komoditas Teluk Arab.' },
  { id: 'jeddah', name: 'JEDDAH', country: 'Saudi Arabia', region: 'me', lon: 39.17, lat: 21.48, tz: 'Asia/Riyadh', kind: 'pod', priority: 70, focusEn: 'Red Sea gateway linking Suez, East Africa, Europe & MENA trade.', focusId: 'Gerbang Laut Merah penghubung Suez, Afrika Timur, Eropa & MENA.' },

  // Africa (6)
  { id: 'portsaid', name: 'PORT SAID', country: 'Egypt', region: 'af', lon: 32.3, lat: 31.26, tz: 'Africa/Cairo', kind: 'pod', priority: 72, focusEn: 'Suez / Mediterranean crossroads between Asia, Europe & Africa.', focusId: 'Simpang strategis Suez / Mediterania antara Asia, Eropa & Afrika.' },
  { id: 'tangier', name: 'TANGIER MED', country: 'Morocco', region: 'af', lon: -5.5, lat: 35.88, tz: 'Africa/Casablanca', kind: 'pod', priority: 74, focusEn: 'Mediterranean–Atlantic superhub connecting Europe, Americas & West Africa.', focusId: 'Superhub Mediterania–Atlantik penghubung Eropa, Amerika & Afrika Barat.' },
  { id: 'lagos', name: 'LAGOS (Apapa)', country: 'Nigeria', region: 'af', lon: 3.36, lat: 6.44, tz: 'Africa/Lagos', kind: 'pod', priority: 67, focusEn: 'West Africa’s largest commercial gateway for fuels, agri & industrial trade.', focusId: 'Gerbang dagang terbesar Afrika Barat untuk energi, agri & industri.' },
  { id: 'mombasa', name: 'MOMBASA', country: 'Kenya', region: 'af', lon: 39.66, lat: -4.05, tz: 'Africa/Nairobi', kind: 'pod', priority: 66, focusEn: 'East Africa primary gateway for energy, minerals & agricultural cargo.', focusId: 'Gerbang utama Afrika Timur untuk energi, mineral & agrikultur.' },
  { id: 'durban', name: 'DURBAN', country: 'South Africa', region: 'af', lon: 31.03, lat: -29.87, tz: 'Africa/Johannesburg', kind: 'pod', priority: 75, focusEn: 'Southern Africa bulk, coal, chrome & container trade hub.', focusId: 'Hub curah, batubara, mineral & kontainer terbesar Afrika bagian selatan.' },
  { id: 'capetown', name: 'CAPE TOWN', country: 'South Africa', region: 'af', lon: 18.43, lat: -33.9, tz: 'Africa/Johannesburg', kind: 'pod', priority: 58, focusEn: 'Cape of Good Hope strategic relay & agricultural export gateway.', focusId: 'Jalur strategis Tanjung Harapan & gerbang ekspor agrikultur.' },

  // Europe & Mediterranean (8)
  { id: 'rotterdam', name: 'ROTTERDAM', country: 'Netherlands', region: 'eu', lon: 4.48, lat: 51.92, tz: 'Europe/Amsterdam', kind: 'pod', priority: 95, focusEn: 'Europe’s largest port: energy, biofuels/UCO, chemicals, metals & agri.', focusId: 'Pelabuhan terbesar Eropa: energi, biofuel/UCO, kimia, logam & agrikultur.' },
  { id: 'antwerp', name: 'ANTWERP', country: 'Belgium', region: 'eu', lon: 4.4, lat: 51.22, tz: 'Europe/Brussels', kind: 'pod', priority: 66, focusEn: 'European petrochemical, steel, metals & bulk commodity hub.', focusId: 'Hub petrokimia, baja, logam & komoditas curah Eropa Barat.' },
  { id: 'hamburg', name: 'HAMBURG', country: 'Germany', region: 'eu', lon: 9.99, lat: 53.55, tz: 'Europe/Berlin', kind: 'pod', priority: 74, focusEn: 'Central & Northern Europe gateway for charcoal, spices & industrial cargo.', focusId: 'Gerbang Eropa Tengah & Utara untuk arang, rempah & kargo industri.' },
  { id: 'valencia', name: 'VALENCIA', country: 'Spain', region: 'eu', lon: -0.32, lat: 39.44, tz: 'Europe/Madrid', kind: 'pod', priority: 60, focusEn: 'Western Mediterranean gateway linking EU, Latin America & MENA.', focusId: 'Gerbang Mediterania Barat penghubung Eropa, Amerika Latin & MENA.' },
  { id: 'marseille', name: 'MARSEILLE', country: 'France', region: 'eu', lon: 5.36, lat: 43.3, tz: 'Europe/Paris', kind: 'pod', priority: 56, focusEn: 'Southern France energy, refining & Mediterranean bulk hub.', focusId: 'Hub energi, kilang & kargo curah Mediterania Prancis Selatan.' },
  { id: 'genoa', name: 'GENOA', country: 'Italy', region: 'eu', lon: 8.9, lat: 44.4, tz: 'Europe/Rome', kind: 'pod', priority: 61, focusEn: 'Northern Italy industrial manufacturing, coffee & bulk gateway.', focusId: 'Gerbang manufaktur industri, kopi & curah Italia Utara.' },
  { id: 'piraeus', name: 'PIRAEUS', country: 'Greece', region: 'eu', lon: 23.62, lat: 37.94, tz: 'Europe/Athens', kind: 'pod', priority: 58, focusEn: 'Eastern Mediterranean gateway linking Suez, Balkans & Black Sea.', focusId: 'Gerbang Mediterania Timur penghubung Suez, Eropa Tenggara & Laut Hitam.' },
  { id: 'istanbul', name: 'ISTANBUL', country: 'Türkiye', region: 'eu', lon: 28.98, lat: 41.01, tz: 'Europe/Istanbul', kind: 'pod', priority: 69, focusEn: 'Eurasia bridge for charcoal, metals, chemicals & Black Sea trade.', focusId: 'Penghubung Eurasia untuk arang, logam, kimia & perdagangan Laut Hitam.' },

  // Americas (9)
  { id: 'vancouver', name: 'VANCOUVER', country: 'Canada', region: 'am', lon: -123.11, lat: 49.29, tz: 'America/Vancouver', kind: 'pod', priority: 70, focusEn: 'Canada Pacific gateway for coal, grain, timber & critical minerals.', focusId: 'Gerbang Pasifik Kanada untuk energi, biji-bijian & mineral kritis.' },
  { id: 'losangeles', name: 'LOS ANGELES', country: 'USA', region: 'am', lon: -118.24, lat: 33.74, tz: 'America/Los_Angeles', kind: 'pod', priority: 86, focusEn: 'US West Coast gateway for transpacific containerized & agri trade.', focusId: 'Gerbang Pantai Barat AS untuk perdagangan transpasifik & agrikultur.' },
  { id: 'manzanillo', name: 'MANZANILLO', country: 'Mexico', region: 'am', lon: -104.31, lat: 19.06, tz: 'America/Mexico_City', kind: 'pod', priority: 54, focusEn: 'Mexico Pacific hub connecting Asia, US & Latin American supply chains.', focusId: 'Hub Pasifik Meksiko penghubung Asia, AS & Amerika Latin.' },
  { id: 'houston', name: 'HOUSTON', country: 'USA', region: 'am', lon: -95.26, lat: 29.73, tz: 'America/Chicago', kind: 'pod', priority: 88, focusEn: 'Global capital for oil & gas, LNG, petrochemicals & energy trade.', focusId: 'Pusat global migas, LNG, petrokimia & perdagangan energi.' },
  { id: 'savannah', name: 'SAVANNAH', country: 'USA', region: 'am', lon: -81.09, lat: 32.08, tz: 'America/New_York', kind: 'pod', priority: 60, focusEn: 'Fast-growing US Southeast hub for biomass, agri & industrial imports.', focusId: 'Hub pesat Tenggara AS untuk biomassa, agrikultur & impor industri.' },
  { id: 'newyork', name: 'NEW YORK', country: 'USA', region: 'am', lon: -74.01, lat: 40.68, tz: 'America/New_York', kind: 'pod', priority: 87, focusEn: 'US East Coast financial & commodity hub (coffee, cocoa, carbon).', focusId: 'Hub Pantai Timur AS untuk kopi, kakao, rempah & material karbon.' },
  { id: 'panama', name: 'PANAMA', country: 'Panama', region: 'am', lon: -79.55, lat: 8.95, tz: 'America/Panama', kind: 'pod', priority: 71, focusEn: 'Strategic Atlantic–Pacific maritime transit chokepoint.', focusId: 'Jalur transit maritim strategis Atlantik–Pasifik.' },
  { id: 'callao', name: 'CALLAO', country: 'Peru', region: 'am', lon: -77.15, lat: -12.05, tz: 'America/Lima', kind: 'pod', priority: 56, focusEn: 'South America Pacific copper, zinc & critical minerals export hub.', focusId: 'Hub ekspor tembaga, seng & mineral kritis Pasifik Amerika Selatan.' },
  { id: 'santos', name: 'SANTOS', country: 'Brazil', region: 'am', lon: -46.3, lat: -23.96, tz: 'America/Sao_Paulo', kind: 'pod', priority: 80, focusEn: 'Latin America’s premier agri-bulk, biofuels, iron ore & coffee port.', focusId: 'Pelabuhan utama Amerika Latin untuk agrikultur, biofuel, bijih & kopi.' },
  { id: 'buenosaires', name: 'BUENOS AIRES', country: 'Argentina', region: 'am', lon: -58.36, lat: -34.6, tz: 'America/Argentina/Buenos_Aires', kind: 'pod', priority: 64, focusEn: 'South Atlantic hub for grains, vegetable oils, lithium & energy.', focusId: 'Hub Atlantik Selatan untuk biji-bijian, minyak nabati, litium & energi.' },

  // Oceania (4)
  { id: 'sydney', name: 'SYDNEY', country: 'Australia', region: 'au', lon: 151.21, lat: -33.87, tz: 'Australia/Sydney', kind: 'pod', priority: 84, focusEn: 'Eastern Australia hub for BBQ charcoal, agri & specialty imports.', focusId: 'Hub Australia Timur untuk arang BBQ, agrikultur & impor khusus.' },
  { id: 'brisbane', name: 'BRISBANE', country: 'Australia', region: 'au', lon: 153.17, lat: -27.38, tz: 'Australia/Brisbane', kind: 'pod', priority: 58, focusEn: 'Queensland coal, minerals, agri & Pacific shipping gateway.', focusId: 'Gerbang batubara, mineral, agrikultur & logistik Pasifik Queensland.' },
  { id: 'melbourne', name: 'MELBOURNE', country: 'Australia', region: 'au', lon: 144.96, lat: -37.82, tz: 'Australia/Melbourne', kind: 'pod', priority: 62, focusEn: 'Australia’s largest container port for industrial & food commodities.', focusId: 'Pelabuhan kontainer terbesar Australia untuk industri & pangan.' },
  { id: 'fremantle', name: 'FREMANTLE', country: 'Australia', region: 'au', lon: 115.74, lat: -32.06, tz: 'Australia/Perth', kind: 'pod', priority: 64, focusEn: 'Western Australia mining, lithium, energy & Indian Ocean gateway.', focusId: 'Hub pertambangan, litium, energi & jalur Samudra Hindia Australia Barat.' },
  { id: 'auckland', name: 'AUCKLAND', country: 'New Zealand', region: 'au', lon: 174.78, lat: -36.84, tz: 'Pacific/Auckland', kind: 'pod', priority: 55, focusEn: 'New Zealand primary import/export hub for agri, timber & energy.', focusId: 'Hub utama Selandia Baru untuk agrikultur, kayu & energi.' },
];

export const PORT_MAP = new Map(PORTS.map((p) => [p.id, p]));

const STD_CB_EN = "20'/40' HC FCL · Breakbulk · Handysize";
const STD_CB_ID = "FCL 20'/40' HC · Breakbulk · Handysize";
const ENERGY_BULK_EN = 'Supramax / Panamax Bulk · Product Tanker';
const ENERGY_BULK_ID = 'Curah Supramax / Panamax · Tanker Produk';
const TANKER_BIO_EN = 'Flexitank 20ft · Chemical/Parcel Tanker';
const TANKER_BIO_ID = 'Flexitank 20ft · Tanker Kimia / Parsel';

export const ROUTES: RouteDef[] = [
  // ============ INDONESIA OUTBOUND / INBOUND (39 CORRIDORS) ============
  { fromId: 'jakarta', toId: 'singapore', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±3–5d', freightUsdMt: '~$12–22', incoterms: 'FOB / CIF', vesselModesEn: "Feeder 20'/40' · Coastal Tanker · Barge", vesselModesId: "Feeder 20'/40' · Tanker Pantai · Tongkang", seaFactor: 1.18, trunk: true },
  { fromId: 'jakarta', toId: 'shanghai', divisions: ['energy', 'minerals', 'charcoal'], transitDays: '±10–14d', freightUsdMt: '~$22–38', incoterms: 'FOB / CFR', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.2, trunk: true },
  { fromId: 'jakarta', toId: 'tokyo', divisions: ['energy', 'charcoal', 'biofuels'], transitDays: '±13–17d', freightUsdMt: '~$26–44', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.18, trunk: true },
  { fromId: 'jakarta', toId: 'busan', divisions: ['energy', 'charcoal', 'biofuels'], transitDays: '±12–16d', freightUsdMt: '~$24–42', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.18 },
  { fromId: 'jakarta', toId: 'mumbai', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±12–16d', freightUsdMt: '~$25–43', incoterms: 'FOB / CFR', vesselModesEn: "20'/40' HC · Flexitank · Supramax", vesselModesId: "20'/40' HC · Flexitank · Supramax", seaFactor: 1.22, viaNoteEn: 'Via Malacca Strait', viaNoteId: 'Via Selat Malaka' },
  { fromId: 'jakarta', toId: 'dubai', divisions: ['charcoal', 'energy'], transitDays: '±18–23d', freightUsdMt: '~$32–55', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL · Handysize · Breakbulk", vesselModesId: "FCL 20'/40' HC · Handysize · Breakbulk", seaFactor: 1.24, trunk: true, viaNoteEn: 'Via Malacca & Arabian Sea', viaNoteId: 'Via Selat Malaka & Laut Arab' },
  { fromId: 'jakarta', toId: 'jeddah', divisions: ['charcoal', 'biofuels'], transitDays: '±22–28d', freightUsdMt: '~$38–64', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL · Flexitank", vesselModesId: "FCL 20'/40' HC · Flexitank", seaFactor: 1.28, viaNoteEn: 'Via Red Sea', viaNoteId: 'Via Laut Merah' },
  { fromId: 'jakarta', toId: 'rotterdam', divisions: ['biofuels', 'charcoal'], transitDays: '±32–40d', freightUsdMt: '~$48–85', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC · Flexitank · Parcel Tanker", vesselModesId: "20'/40' HC · Flexitank · Tanker Parsel", seaFactor: 1.38, trunk: true, viaNoteEn: 'Suez Canal (Cape reroute +10–14d)', viaNoteId: 'Terusan Suez (Tanjung Harapan +10–14h)' },
  { fromId: 'jakarta', toId: 'hamburg', divisions: ['charcoal', 'minerals'], transitDays: '±34–42d', freightUsdMt: '~$52–88', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.4, viaNoteEn: 'Via Suez / North Sea', viaNoteId: 'Via Suez / Laut Utara' },
  { fromId: 'jakarta', toId: 'istanbul', divisions: ['charcoal', 'minerals'], transitDays: '±28–35d', freightUsdMt: '~$44–76', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.34, viaNoteEn: 'Via Suez & Mediterranean', viaNoteId: 'Via Suez & Mediterania' },
  { fromId: 'jakarta', toId: 'sydney', divisions: ['charcoal'], transitDays: '±14–18d', freightUsdMt: '~$30–50', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL (Direct / T/S)", vesselModesId: "FCL 20'/40' HC (Langsung / T/S)", seaFactor: 1.26, trunk: true },
  { fromId: 'jakarta', toId: 'fremantle', divisions: ['energy', 'minerals'], transitDays: '±9–12d', freightUsdMt: '~$20–36', incoterms: 'FOB / CFR', vesselModesEn: "20'/40' HC · Handysize Bulk", vesselModesId: "20'/40' HC · Curah Handysize", seaFactor: 1.15 },
  { fromId: 'jakarta', toId: 'durban', divisions: ['energy', 'charcoal'], transitDays: '±18–24d', freightUsdMt: '~$34–58', incoterms: 'FOB / CFR', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.14 },
  { fromId: 'jakarta', toId: 'mombasa', divisions: ['energy', 'charcoal'], transitDays: '±17–22d', freightUsdMt: '~$34–56', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL · Handysize", vesselModesId: "FCL 20'/40' HC · Handysize", seaFactor: 1.16 },
  { fromId: 'jakarta', toId: 'losangeles', divisions: ['charcoal'], transitDays: '±26–34d', freightUsdMt: '~$55–95', incoterms: 'FOB / CIF', vesselModesEn: "40' HC / 20' FCL (Transpacific)", vesselModesId: "FCL 40' HC / 20' (Transpasifik)", seaFactor: 1.14, trunk: true },
  { fromId: 'jakarta', toId: 'houston', divisions: ['energy', 'charcoal'], transitDays: '±38–46d', freightUsdMt: '~$68–112', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC · Product Tanker", vesselModesId: "20'/40' HC · Tanker Produk", seaFactor: 1.32 },
  { fromId: 'jakarta', toId: 'santos', divisions: ['charcoal', 'minerals'], transitDays: '±35–44d', freightUsdMt: '~$62–105', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.24, viaNoteEn: 'Via Cape of Good Hope', viaNoteId: 'Via Tanjung Harapan' },
  { fromId: 'dumai', toId: 'singapore', divisions: ['biofuels', 'energy'], transitDays: '±2–4d', freightUsdMt: '~$10–18', incoterms: 'FOB / CFR', vesselModesEn: TANKER_BIO_EN, vesselModesId: TANKER_BIO_ID, seaFactor: 1.2 },
  { fromId: 'dumai', toId: 'rotterdam', divisions: ['biofuels'], transitDays: '±28–36d', freightUsdMt: '~$45–82', incoterms: 'FOB / CIF', vesselModesEn: TANKER_BIO_EN, vesselModesId: TANKER_BIO_ID, seaFactor: 1.38 },
  { fromId: 'dumai', toId: 'mumbai', divisions: ['biofuels', 'energy'], transitDays: '±10–14d', freightUsdMt: '~$22–38', incoterms: 'FOB / CFR', vesselModesEn: TANKER_BIO_EN, vesselModesId: TANKER_BIO_ID, seaFactor: 1.2 },
  { fromId: 'belawan', toId: 'chennai', divisions: ['biofuels', 'charcoal'], transitDays: '±6–9d', freightUsdMt: '~$16–28', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC · Flexitank", vesselModesId: "20'/40' HC · Flexitank", seaFactor: 1.15 },
  { fromId: 'belawan', toId: 'colombo', divisions: ['biofuels', 'charcoal'], transitDays: '±6–10d', freightUsdMt: '~$15–26', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC · Feeder", vesselModesId: "20'/40' HC · Feeder", seaFactor: 1.14 },
  { fromId: 'belawan', toId: 'karachi', divisions: ['biofuels', 'energy'], transitDays: '±11–15d', freightUsdMt: '~$24–40', incoterms: 'FOB / CFR', vesselModesEn: TANKER_BIO_EN, vesselModesId: TANKER_BIO_ID, seaFactor: 1.22 },
  { fromId: 'surabaya', toId: 'dubai', divisions: ['charcoal'], transitDays: '±19–24d', freightUsdMt: '~$33–56', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL", vesselModesId: "FCL 20'/40' HC", seaFactor: 1.26 },
  { fromId: 'surabaya', toId: 'jeddah', divisions: ['charcoal'], transitDays: '±23–29d', freightUsdMt: '~$39–66', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL", vesselModesId: "FCL 20'/40' HC", seaFactor: 1.3 },
  { fromId: 'surabaya', toId: 'qingdao', divisions: ['charcoal', 'minerals'], transitDays: '±12–16d', freightUsdMt: '~$24–40', incoterms: 'FOB / CFR', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.2 },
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
  { fromId: 'makassar', toId: 'hochiminh', divisions: ['charcoal', 'minerals'], transitDays: '±7–10d', freightUsdMt: '~$18–30', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.22 },
  { fromId: 'makassar', toId: 'sydney', divisions: ['charcoal'], transitDays: '±13–17d', freightUsdMt: '~$30–50', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL", vesselModesId: "FCL 20'/40' HC", seaFactor: 1.24 },
  { fromId: 'bitung', toId: 'bangkok', divisions: ['charcoal', 'biofuels'], transitDays: '±8–11d', freightUsdMt: '~$20–34', incoterms: 'FOB / CIF', vesselModesEn: "Feeder 20'/40' · Flexitank", vesselModesId: "Feeder 20'/40' · Flexitank", seaFactor: 1.26 },

  // ============ GLOBAL CROSS-TRADE NETWORK (78 CORRIDORS) ============
  // Intra-Asia & Asia Relay
  { fromId: 'singapore', toId: 'portklang', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±1–2d', freightUsdMt: '~$6–12', incoterms: 'FOB / CIF', vesselModesEn: 'Coastal Feeder · Barge', vesselModesId: 'Feeder Pantai · Tongkang', seaFactor: 1.2 },
  { fromId: 'singapore', toId: 'hochiminh', divisions: ['energy', 'minerals', 'charcoal'], transitDays: '±3–5d', freightUsdMt: '~$10–18', incoterms: 'FOB / CIF', vesselModesEn: "Feeder 20'/40' · Handysize", vesselModesId: "Feeder 20'/40' · Handysize", seaFactor: 1.18 },
  { fromId: 'singapore', toId: 'bangkok', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±3–6d', freightUsdMt: '~$12–20', incoterms: 'FOB / CIF', vesselModesEn: "Feeder 20'/40' · Tanker", vesselModesId: "Feeder 20'/40' · Tanker", seaFactor: 1.22 },
  { fromId: 'singapore', toId: 'hongkong', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±4–6d', freightUsdMt: '~$13–24', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.15, trunk: true },
  { fromId: 'singapore', toId: 'shanghai', divisions: ['energy', 'minerals', 'biofuels'], transitDays: '±7–10d', freightUsdMt: '~$17–30', incoterms: 'FOB / CFR', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.18, trunk: true },
  { fromId: 'singapore', toId: 'busan', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±8–11d', freightUsdMt: '~$19–33', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.16 },
  { fromId: 'singapore', toId: 'tokyo', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±9–12d', freightUsdMt: '~$21–36', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.16 },
  { fromId: 'singapore', toId: 'chittagong', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±5–8d', freightUsdMt: '~$14–25', incoterms: 'FOB / CFR', vesselModesEn: "Feeder 20'/40' · Coastal Bulk", vesselModesId: "Feeder 20'/40' · Curah Pantai", seaFactor: 1.16 },
  { fromId: 'singapore', toId: 'colombo', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±4–7d', freightUsdMt: '~$12–22', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.14 },
  { fromId: 'singapore', toId: 'mumbai', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±7–10d', freightUsdMt: '~$18–32', incoterms: 'FOB / CFR', vesselModesEn: "20'/40' HC · Product Tanker", vesselModesId: "20'/40' HC · Tanker Produk", seaFactor: 1.2 },
  { fromId: 'singapore', toId: 'dubai', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±11–15d', freightUsdMt: '~$24–42', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.22, trunk: true },
  { fromId: 'singapore', toId: 'sydney', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±11–15d', freightUsdMt: '~$26–44', incoterms: 'FOB / CIF', vesselModesEn: "20'/40' HC FCL", vesselModesId: "FCL 20'/40' HC", seaFactor: 1.24 },
  { fromId: 'singapore', toId: 'fremantle', divisions: ['energy', 'minerals'], transitDays: '±6–9d', freightUsdMt: '~$16–29', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.14 },
  { fromId: 'singapore', toId: 'portsaid', divisions: ['energy', 'biofuels'], transitDays: '±18–24d', freightUsdMt: '~$34–60', incoterms: 'CIF / CFR', vesselModesEn: TANKER_BIO_EN, vesselModesId: TANKER_BIO_ID, seaFactor: 1.28, trunk: true, viaNoteEn: 'Via Suez Canal', viaNoteId: 'Via Terusan Suez' },
  { fromId: 'singapore', toId: 'rotterdam', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±26–33d', freightUsdMt: '~$42–75', incoterms: 'CIF / FOB', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.38, trunk: true },
  { fromId: 'singapore', toId: 'durban', divisions: ['energy', 'charcoal'], transitDays: '±15–20d', freightUsdMt: '~$30–52', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.16 },
  { fromId: 'hongkong', toId: 'shenzhen', divisions: ['energy', 'minerals', 'charcoal'], transitDays: '±1d', freightUsdMt: '~$5–10', incoterms: 'FOB / CIF', vesselModesEn: 'Barge / Feeder Shuttle', vesselModesId: 'Tongkang / Shuttle Feeder', seaFactor: 1.3 },
  { fromId: 'hongkong', toId: 'manila', divisions: ['energy', 'charcoal'], transitDays: '±2–4d', freightUsdMt: '~$10–18', incoterms: 'FOB / CIF', vesselModesEn: "Feeder 20'/40'", vesselModesId: "Feeder 20'/40'", seaFactor: 1.14 },
  { fromId: 'hongkong', toId: 'kaohsiung', divisions: ['minerals', 'energy'], transitDays: '±1–3d', freightUsdMt: '~$8–15', incoterms: 'FOB / CIF', vesselModesEn: 'Intra-Asia Feeder', vesselModesId: 'Feeder Intra-Asia', seaFactor: 1.12 },
  { fromId: 'shenzhen', toId: 'rotterdam', divisions: ['minerals', 'charcoal'], transitDays: '±27–35d', freightUsdMt: '~$44–78', incoterms: 'FOB / CIF', vesselModesEn: "40' HC / 20' Mainline", vesselModesId: "Mainline 40' HC / 20'", seaFactor: 1.36, trunk: true },
  { fromId: 'shenzhen', toId: 'losangeles', divisions: ['minerals', 'charcoal'], transitDays: '±14–19d', freightUsdMt: '~$40–72', incoterms: 'FOB / CIF', vesselModesEn: "40' HC Transpacific", vesselModesId: "Transpasifik 40' HC", seaFactor: 1.12 },
  { fromId: 'shenzhen', toId: 'dubai', divisions: ['energy', 'minerals', 'charcoal'], transitDays: '±15–20d', freightUsdMt: '~$28–48', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.24 },
  { fromId: 'shanghai', toId: 'busan', divisions: ['minerals', 'energy'], transitDays: '±2–4d', freightUsdMt: '~$10–18', incoterms: 'FOB / CIF', vesselModesEn: 'Short-Sea Container / Bulk', vesselModesId: 'Kontainer / Curah Pendek', seaFactor: 1.15 },
  { fromId: 'shanghai', toId: 'tokyo', divisions: ['minerals', 'energy', 'charcoal'], transitDays: '±3–5d', freightUsdMt: '~$12–21', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.15 },
  { fromId: 'shanghai', toId: 'ningbo', divisions: ['minerals', 'energy'], transitDays: '±1d', freightUsdMt: '~$5–9', incoterms: 'FOB / CFR', vesselModesEn: 'Coastal Feeder / Barge', vesselModesId: 'Feeder Pantai / Tongkang', seaFactor: 1.2 },
  { fromId: 'shanghai', toId: 'qingdao', divisions: ['minerals', 'energy'], transitDays: '±2–3d', freightUsdMt: '~$8–14', incoterms: 'FOB / CFR', vesselModesEn: 'Coastal Bulk / Feeder', vesselModesId: 'Curah Pantai / Feeder', seaFactor: 1.16 },
  { fromId: 'shanghai', toId: 'dubai', divisions: ['minerals', 'energy', 'charcoal'], transitDays: '±18–24d', freightUsdMt: '~$32–54', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.26, trunk: true },
  { fromId: 'shanghai', toId: 'rotterdam', divisions: ['minerals', 'energy', 'biofuels'], transitDays: '±30–38d', freightUsdMt: '~$46–82', incoterms: 'FOB / CIF', vesselModesEn: "Mainline 20'/40' HC · Bulk", vesselModesId: "Mainline 20'/40' HC · Curah", seaFactor: 1.38, trunk: true },
  { fromId: 'shanghai', toId: 'hamburg', divisions: ['minerals', 'charcoal'], transitDays: '±32–40d', freightUsdMt: '~$48–85', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.38 },
  { fromId: 'shanghai', toId: 'losangeles', divisions: ['minerals', 'energy', 'charcoal'], transitDays: '±13–17d', freightUsdMt: '~$38–68', incoterms: 'FOB / CIF', vesselModesEn: "40' HC Express Loop", vesselModesId: "Express 40' HC Transpasifik", seaFactor: 1.08, trunk: true },
  { fromId: 'shanghai', toId: 'vancouver', divisions: ['minerals', 'energy'], transitDays: '±12–16d', freightUsdMt: '~$34–60', incoterms: 'FOB / CFR', vesselModesEn: "40' HC · Panamax Bulk", vesselModesId: "40' HC · Curah Panamax", seaFactor: 1.1 },
  { fromId: 'shanghai', toId: 'santos', divisions: ['minerals', 'energy', 'biofuels'], transitDays: '±34–42d', freightUsdMt: '~$54–92', incoterms: 'FOB / CIF', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.25 },
  { fromId: 'shanghai', toId: 'sydney', divisions: ['minerals', 'charcoal'], transitDays: '±14–19d', freightUsdMt: '~$28–48', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.18 },
  { fromId: 'shanghai', toId: 'lagos', divisions: ['energy', 'minerals', 'charcoal'], transitDays: '±32–40d', freightUsdMt: '~$52–88', incoterms: 'CFR / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.24 },
  { fromId: 'shanghai', toId: 'mombasa', divisions: ['minerals', 'energy'], transitDays: '±22–28d', freightUsdMt: '~$38–62', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.22 },
  { fromId: 'shanghai', toId: 'mundra', divisions: ['minerals', 'energy'], transitDays: '±15–20d', freightUsdMt: '~$26–44', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.24 },
  { fromId: 'busan', toId: 'losangeles', divisions: ['energy', 'minerals', 'charcoal'], transitDays: '±11–15d', freightUsdMt: '~$36–64', incoterms: 'FOB / CIF', vesselModesEn: "40' HC Transpacific", vesselModesId: "Transpasifik 40' HC", seaFactor: 1.08, trunk: true },
  { fromId: 'busan', toId: 'manzanillo', divisions: ['minerals', 'energy'], transitDays: '±15–20d', freightUsdMt: '~$40–70', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.1 },
  { fromId: 'busan', toId: 'callao', divisions: ['minerals', 'energy'], transitDays: '±24–30d', freightUsdMt: '~$48–82', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.12 },
  { fromId: 'busan', toId: 'rotterdam', divisions: ['minerals', 'biofuels'], transitDays: '±32–40d', freightUsdMt: '~$48–84', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.38 },
  { fromId: 'tokyo', toId: 'losangeles', divisions: ['minerals', 'energy', 'charcoal'], transitDays: '±10–14d', freightUsdMt: '~$35–62', incoterms: 'FOB / CIF', vesselModesEn: "40' HC · Bulk", vesselModesId: "40' HC · Curah", seaFactor: 1.08 },
  { fromId: 'tokyo', toId: 'brisbane', divisions: ['energy', 'minerals'], transitDays: '±11–15d', freightUsdMt: '~$24–42', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.14 },
  { fromId: 'tokyo', toId: 'auckland', divisions: ['energy', 'charcoal'], transitDays: '±13–18d', freightUsdMt: '~$28–48', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.16 },
  { fromId: 'tokyo', toId: 'vancouver', divisions: ['energy', 'minerals'], transitDays: '±9–13d', freightUsdMt: '~$28–50', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.1 },
  { fromId: 'qingdao', toId: 'mundra', divisions: ['minerals', 'energy'], transitDays: '±17–22d', freightUsdMt: '~$26–45', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.24 },

  // South Asia ↔ Middle East / Africa / Europe
  { fromId: 'mumbai', toId: 'dubai', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±3–6d', freightUsdMt: '~$12–22', incoterms: 'FOB / CIF', vesselModesEn: "Feeder 20'/40' · Tanker", vesselModesId: "Feeder 20'/40' · Tanker", seaFactor: 1.14, trunk: true },
  { fromId: 'mumbai', toId: 'salalah', divisions: ['energy', 'minerals'], transitDays: '±3–5d', freightUsdMt: '~$12–21', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.12 },
  { fromId: 'mumbai', toId: 'mombasa', divisions: ['energy', 'charcoal'], transitDays: '±9–13d', freightUsdMt: '~$22–38', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.14 },
  { fromId: 'mumbai', toId: 'rotterdam', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±18–24d', freightUsdMt: '~$36–64', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.26 },
  { fromId: 'mundra', toId: 'sohar', divisions: ['energy', 'minerals'], transitDays: '±2–4d', freightUsdMt: '~$10–18', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.15 },
  { fromId: 'mundra', toId: 'dubai', divisions: ['energy', 'minerals', 'charcoal'], transitDays: '±3–5d', freightUsdMt: '~$11–19', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.16 },
  { fromId: 'colombo', toId: 'salalah', divisions: ['energy', 'charcoal'], transitDays: '±5–8d', freightUsdMt: '~$15–26', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.14 },
  { fromId: 'colombo', toId: 'rotterdam', divisions: ['biofuels', 'charcoal'], transitDays: '±19–25d', freightUsdMt: '~$36–62', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.26 },
  { fromId: 'karachi', toId: 'dubai', divisions: ['energy', 'charcoal'], transitDays: '±3–5d', freightUsdMt: '~$11–19', incoterms: 'FOB / CFR', vesselModesEn: "Feeder · Bulk", vesselModesId: "Feeder · Curah", seaFactor: 1.16 },
  { fromId: 'chittagong', toId: 'colombo', divisions: ['charcoal', 'energy'], transitDays: '±4–6d', freightUsdMt: '~$12–21', incoterms: 'FOB / CIF', vesselModesEn: "Feeder 20'/40'", vesselModesId: "Feeder 20'/40'", seaFactor: 1.18 },

  // Middle East ↔ Europe / Africa
  { fromId: 'dubai', toId: 'dammam', divisions: ['energy', 'charcoal'], transitDays: '±2–4d', freightUsdMt: '~$9–16', incoterms: 'CFR / CIF', vesselModesEn: 'Gulf Feeder · Coastal Bulk', vesselModesId: 'Feeder Teluk · Curah Pantai', seaFactor: 1.25 },
  { fromId: 'dubai', toId: 'sohar', divisions: ['energy', 'minerals'], transitDays: '±1–2d', freightUsdMt: '~$7–13', incoterms: 'FOB / CFR', vesselModesEn: 'Coastal Feeder · Bulk', vesselModesId: 'Feeder Pantai · Curah', seaFactor: 1.25 },
  { fromId: 'dubai', toId: 'salalah', divisions: ['energy', 'charcoal'], transitDays: '±3–5d', freightUsdMt: '~$11–18', incoterms: 'FOB / CIF', vesselModesEn: "Feeder 20'/40'", vesselModesId: "Feeder 20'/40'", seaFactor: 1.22 },
  { fromId: 'dubai', toId: 'jeddah', divisions: ['energy', 'charcoal'], transitDays: '±6–9d', freightUsdMt: '~$18–30', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.32 },
  { fromId: 'dubai', toId: 'mombasa', divisions: ['energy', 'charcoal'], transitDays: '±8–12d', freightUsdMt: '~$22–38', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.18 },
  { fromId: 'dubai', toId: 'durban', divisions: ['energy', 'minerals', 'charcoal'], transitDays: '±13–18d', freightUsdMt: '~$28–48', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.16 },
  { fromId: 'dubai', toId: 'rotterdam', divisions: ['energy', 'biofuels', 'charcoal'], transitDays: '±17–24d', freightUsdMt: '~$36–62', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.34, trunk: true, viaNoteEn: 'Via Suez Canal', viaNoteId: 'Via Terusan Suez' },
  { fromId: 'dubai', toId: 'piraeus', divisions: ['energy', 'charcoal'], transitDays: '±12–16d', freightUsdMt: '~$26–44', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.3 },
  { fromId: 'jeddah', toId: 'portsaid', divisions: ['energy', 'charcoal'], transitDays: '±3–5d', freightUsdMt: '~$12–21', incoterms: 'FOB / CIF', vesselModesEn: 'Red Sea Feeder / Tanker', vesselModesId: 'Feeder / Tanker Laut Merah', seaFactor: 1.16 },
  { fromId: 'jeddah', toId: 'tangier', divisions: ['energy', 'charcoal'], transitDays: '±9–13d', freightUsdMt: '~$24–40', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.2 },

  // Europe / Mediterranean Intra & Intercontinental
  { fromId: 'portsaid', toId: 'marseille', divisions: ['energy', 'charcoal'], transitDays: '±5–8d', freightUsdMt: '~$16–28', incoterms: 'CIF', vesselModesEn: 'Short-Sea Container · Tanker', vesselModesId: 'Kontainer Jarak Pendek · Tanker', seaFactor: 1.15 },
  { fromId: 'portsaid', toId: 'piraeus', divisions: ['energy', 'charcoal'], transitDays: '±2–4d', freightUsdMt: '~$10–18', incoterms: 'CIF / CFR', vesselModesEn: 'East Med Feeder', vesselModesId: 'Feeder Mediterania Timur', seaFactor: 1.14 },
  { fromId: 'portsaid', toId: 'istanbul', divisions: ['energy', 'charcoal', 'minerals'], transitDays: '±3–6d', freightUsdMt: '~$12–21', incoterms: 'CIF / CFR', vesselModesEn: 'Short-Sea Feeder · Bulk', vesselModesId: 'Feeder Pendek · Curah', seaFactor: 1.18 },
  { fromId: 'portsaid', toId: 'genoa', divisions: ['energy', 'charcoal'], transitDays: '±4–7d', freightUsdMt: '~$14–25', incoterms: 'CIF', vesselModesEn: 'Med Container · Tanker', vesselModesId: 'Kontainer Med · Tanker', seaFactor: 1.16 },
  { fromId: 'portsaid', toId: 'rotterdam', divisions: ['biofuels', 'charcoal'], transitDays: '±9–13d', freightUsdMt: '~$20–36', incoterms: 'CIF', vesselModesEn: "20'/40' HC · Parcel Tanker", vesselModesId: "20'/40' HC · Tanker Parsel", seaFactor: 1.32, trunk: true },
  { fromId: 'rotterdam', toId: 'antwerp', divisions: ['minerals', 'biofuels', 'energy'], transitDays: '±1–2d', freightUsdMt: '~$6–12', incoterms: 'DDP / CIF', vesselModesEn: 'Inland Barge · Short-Sea', vesselModesId: 'Tongkang · Feeder Pendek', seaFactor: 1.35 },
  { fromId: 'rotterdam', toId: 'hamburg', divisions: ['energy', 'minerals', 'biofuels'], transitDays: '±1–3d', freightUsdMt: '~$8–14', incoterms: 'CIF / DDP', vesselModesEn: 'North Sea Feeder · Barge', vesselModesId: 'Feeder Laut Utara', seaFactor: 1.25 },
  { fromId: 'rotterdam', toId: 'valencia', divisions: ['biofuels', 'charcoal'], transitDays: '±5–8d', freightUsdMt: '~$16–28', incoterms: 'CIF / CFR', vesselModesEn: 'Short-Sea EU Feeder', vesselModesId: 'Feeder Eropa Barat', seaFactor: 1.35 },
  { fromId: 'rotterdam', toId: 'tangier', divisions: ['biofuels', 'energy', 'charcoal'], transitDays: '±5–8d', freightUsdMt: '~$16–28', incoterms: 'FOB / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.25 },
  { fromId: 'rotterdam', toId: 'newyork', divisions: ['biofuels', 'charcoal', 'energy'], transitDays: '±10–14d', freightUsdMt: '~$26–48', incoterms: 'CIF / FOB', vesselModesEn: "Transatlantic 20'/40' HC", vesselModesId: "Transatlantik 20'/40' HC", seaFactor: 1.1, trunk: true },
  { fromId: 'rotterdam', toId: 'houston', divisions: ['energy', 'biofuels'], transitDays: '±15–20d', freightUsdMt: '~$32–56', incoterms: 'CIF / FOB', vesselModesEn: TANKER_BIO_EN, vesselModesId: TANKER_BIO_ID, seaFactor: 1.18 },
  { fromId: 'rotterdam', toId: 'santos', divisions: ['biofuels', 'minerals', 'energy'], transitDays: '±18–24d', freightUsdMt: '~$36–62', incoterms: 'CIF / FOB', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.12, trunk: true },
  { fromId: 'rotterdam', toId: 'lagos', divisions: ['energy', 'charcoal', 'biofuels'], transitDays: '±14–19d', freightUsdMt: '~$30–52', incoterms: 'CFR / CIF', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.2 },
  { fromId: 'rotterdam', toId: 'capetown', divisions: ['energy', 'minerals'], transitDays: '±18–24d', freightUsdMt: '~$34–58', incoterms: 'CIF / CFR', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.15 },
  { fromId: 'hamburg', toId: 'savannah', divisions: ['minerals', 'charcoal'], transitDays: '±14–19d', freightUsdMt: '~$30–52', incoterms: 'CIF / FOB', vesselModesEn: "Transatlantic 20'/40' HC", vesselModesId: "Transatlantik 20'/40' HC", seaFactor: 1.14 },
  { fromId: 'antwerp', toId: 'houston', divisions: ['energy', 'minerals'], transitDays: '±16–21d', freightUsdMt: '~$32–56', incoterms: 'CIF / FOB', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.18 },
  { fromId: 'valencia', toId: 'buenosaires', divisions: ['biofuels', 'charcoal'], transitDays: '±18–24d', freightUsdMt: '~$36–60', incoterms: 'CIF / FOB', vesselModesEn: STD_CB_EN, vesselModesId: STD_CB_ID, seaFactor: 1.12 },
  { fromId: 'genoa', toId: 'istanbul', divisions: ['minerals', 'charcoal'], transitDays: '±4–7d', freightUsdMt: '~$14–24', incoterms: 'CIF / CFR', vesselModesEn: 'Med Feeder · Bulk', vesselModesId: 'Feeder Med · Curah', seaFactor: 1.22 },
  { fromId: 'tangier', toId: 'lagos', divisions: ['energy', 'charcoal'], transitDays: '±8–12d', freightUsdMt: '~$22–38', incoterms: 'CFR / CIF', vesselModesEn: "West Africa 20'/40' HC", vesselModesId: "Afrika Barat 20'/40' HC", seaFactor: 1.18 },
  { fromId: 'tangier', toId: 'newyork', divisions: ['energy', 'charcoal'], transitDays: '±10–14d', freightUsdMt: '~$26–46', incoterms: 'CIF / FOB', vesselModesEn: "Transatlantic 20'/40' HC", vesselModesId: "Transatlantik 20'/40' HC", seaFactor: 1.08 },
  { fromId: 'durban', toId: 'capetown', divisions: ['energy', 'minerals'], transitDays: '±3–5d', freightUsdMt: '~$12–21', incoterms: 'FOB / CFR', vesselModesEn: 'Coastal Feeder · Bulk', vesselModesId: 'Feeder Pantai · Curah', seaFactor: 1.18 },
  { fromId: 'capetown', toId: 'santos', divisions: ['minerals', 'energy'], transitDays: '±10–14d', freightUsdMt: '~$24–42', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.08, trunk: true },

  // Americas Intra & Trans-Ocean
  { fromId: 'losangeles', toId: 'vancouver', divisions: ['energy', 'minerals'], transitDays: '±3–6d', freightUsdMt: '~$14–25', incoterms: 'CIF / FOB', vesselModesEn: 'Pacific Coastal Feeder', vesselModesId: 'Feeder Pantai Pasifik', seaFactor: 1.14 },
  { fromId: 'losangeles', toId: 'manzanillo', divisions: ['energy', 'charcoal'], transitDays: '±4–7d', freightUsdMt: '~$15–26', incoterms: 'CIF / FOB', vesselModesEn: "Coastal 20'/40' HC", vesselModesId: "Feeder 20'/40' HC", seaFactor: 1.12 },
  { fromId: 'losangeles', toId: 'panama', divisions: ['charcoal', 'energy'], transitDays: '±8–12d', freightUsdMt: '~$22–38', incoterms: 'CIF', vesselModesEn: "20'/40' HC · Product Tanker", vesselModesId: "20'/40' HC · Tanker Produk", seaFactor: 1.16 },
  { fromId: 'losangeles', toId: 'sydney', divisions: ['charcoal', 'energy'], transitDays: '±18–24d', freightUsdMt: '~$36–62', incoterms: 'FOB / CIF', vesselModesEn: "Transpacific 20'/40' HC", vesselModesId: "Transpasifik 20'/40' HC", seaFactor: 1.1, trunk: true },
  { fromId: 'panama', toId: 'houston', divisions: ['energy', 'minerals'], transitDays: '±5–8d', freightUsdMt: '~$16–28', incoterms: 'CIF', vesselModesEn: 'Gulf Tanker · Handysize Bulk', vesselModesId: 'Tanker Teluk · Curah Handysize', seaFactor: 1.28 },
  { fromId: 'panama', toId: 'newyork', divisions: ['energy', 'charcoal'], transitDays: '±6–9d', freightUsdMt: '~$18–32', incoterms: 'CIF / FOB', vesselModesEn: "20'/40' HC · Tanker", vesselModesId: "20'/40' HC · Tanker", seaFactor: 1.16 },
  { fromId: 'panama', toId: 'callao', divisions: ['minerals', 'energy'], transitDays: '±4–7d', freightUsdMt: '~$15–26', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.12 },
  { fromId: 'houston', toId: 'savannah', divisions: ['energy', 'biofuels'], transitDays: '±4–7d', freightUsdMt: '~$14–24', incoterms: 'CIF / FOB', vesselModesEn: 'US Coastal Tanker / Feeder', vesselModesId: 'Tanker / Feeder Pantai AS', seaFactor: 1.32 },
  { fromId: 'houston', toId: 'santos', divisions: ['energy', 'biofuels'], transitDays: '±14–19d', freightUsdMt: '~$28–48', incoterms: 'FOB / CIF', vesselModesEn: TANKER_BIO_EN, vesselModesId: TANKER_BIO_ID, seaFactor: 1.16 },
  { fromId: 'newyork', toId: 'savannah', divisions: ['charcoal', 'energy'], transitDays: '±2–4d', freightUsdMt: '~$10–18', incoterms: 'FOB / CIF', vesselModesEn: 'Coastal Feeder', vesselModesId: 'Feeder Pantai', seaFactor: 1.16 },
  { fromId: 'santos', toId: 'buenosaires', divisions: ['biofuels', 'energy', 'charcoal'], transitDays: '±3–6d', freightUsdMt: '~$12–22', incoterms: 'FOB / CFR', vesselModesEn: 'South Atlantic Feeder / Bulk', vesselModesId: 'Feeder / Curah Atlantik Selatan', seaFactor: 1.14 },
  { fromId: 'buenosaires', toId: 'callao', divisions: ['minerals', 'biofuels'], transitDays: '±10–15d', freightUsdMt: '~$24–42', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.24 },

  // Oceania Regional Links
  { fromId: 'sydney', toId: 'brisbane', divisions: ['energy', 'charcoal'], transitDays: '±2–3d', freightUsdMt: '~$9–16', incoterms: 'FOB / CIF', vesselModesEn: 'Coastal Feeder', vesselModesId: 'Feeder Pantai', seaFactor: 1.16 },
  { fromId: 'sydney', toId: 'melbourne', divisions: ['charcoal', 'energy'], transitDays: '±2–3d', freightUsdMt: '~$9–16', incoterms: 'FOB / CIF', vesselModesEn: 'Coastal Feeder', vesselModesId: 'Feeder Pantai', seaFactor: 1.18 },
  { fromId: 'sydney', toId: 'auckland', divisions: ['charcoal', 'energy'], transitDays: '±4–6d', freightUsdMt: '~$14–24', incoterms: 'FOB / CIF', vesselModesEn: "Tasman 20'/40' HC", vesselModesId: "Tasman 20'/40' HC", seaFactor: 1.1 },
  { fromId: 'fremantle', toId: 'melbourne', divisions: ['minerals', 'energy'], transitDays: '±4–7d', freightUsdMt: '~$15–26', incoterms: 'FOB / CFR', vesselModesEn: 'Bulk / Coastal Feeder', vesselModesId: 'Curah / Feeder Pantai', seaFactor: 1.14 },
  { fromId: 'brisbane', toId: 'shanghai', divisions: ['energy', 'minerals'], transitDays: '±12–16d', freightUsdMt: '~$20–35', incoterms: 'FOB / CFR', vesselModesEn: ENERGY_BULK_EN, vesselModesId: ENERGY_BULK_ID, seaFactor: 1.16 },
];

/** Haversine great-circle nautical miles × sea routing factor, rounded cleanly. */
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

export const CARRIER_DB: Record<string, CarrierOption> = {
  maersk: { name: 'Maersk', mode: 'Container', noteEn: 'Global mainline FCL & intermodal network', noteId: 'Jaringan mainline FCL & intermodal global', url: 'https://www.maersk.com/' },
  msc: { name: 'MSC', mode: 'Container', noteEn: 'Broadest global container & transshipment reach', noteId: 'Jaringan kontainer & transshipment terluas global', url: 'https://www.msc.com/' },
  cma: { name: 'CMA CGM', mode: 'Container', noteEn: 'Strong Mediterranean, Africa, EU & Americas lines', noteId: 'Kuat di Mediterania, Afrika, Eropa & Amerika', url: 'https://www.cma-cgm.com/' },
  cosco: { name: 'COSCO Shipping', mode: 'Container', noteEn: 'High-frequency Asia–global container & bulk', noteId: 'Frekuensi tinggi rute Asia–global & curah', url: 'https://lines.coscoshipping.com/' },
  hapag: { name: 'Hapag-Lloyd', mode: 'Container', noteEn: 'Strong EU, Middle East, LatAm & Atlantic loops', noteId: 'Andal di Eropa, Timur Tengah, LatAm & Atlantik', url: 'https://www.hapag-lloyd.com/' },
  one: { name: 'ONE (Ocean Network)', mode: 'Container', noteEn: 'Leading Japan/Korea/Asia–global container line', noteId: 'Pelayaran kontainer utama Jepang/Korea/Asia', url: 'https://www.one-line.com/' },
  evergreen: { name: 'Evergreen Marine', mode: 'Container', noteEn: 'Major Asia–US West Coast & EU express loops', noteId: 'Kuat untuk jalur Asia–AS Barat & Eropa', url: 'https://www.evergreen-line.com/' },
  zim: { name: 'ZIM', mode: 'Container', noteEn: 'Agile Mediterranean, US East Coast & Asia express', noteId: 'Lincah di Mediterania, Pantai Timur AS & Asia', url: 'https://www.zim.com/' },
  pil: { name: 'PIL (Pacific Int’l)', mode: 'Container', noteEn: 'Strong Africa, Red Sea & Middle East specialist', noteId: 'Spesialis rute Afrika, Laut Merah & Timur Tengah', url: 'https://www.pilship.com/' },
  samudera: { name: 'Samudera Indonesia', mode: 'Regional Feeder', noteEn: 'Indonesian feeder & regional tanker/container line', noteId: 'Pelayaran feeder & kontainer/tanker regional RI', url: 'https://www.samudera.id/' },
  sitc: { name: 'SITC', mode: 'Regional Feeder', noteEn: 'High-frequency intra-Asia & China–ASEAN service', noteId: 'Frekuensi tinggi rute intra-Asia & Tiongkok–ASEAN', url: 'https://www.sitc.com/' },
  wanhai: { name: 'Wan Hai Lines', mode: 'Regional Feeder', noteEn: 'Intra-Asia, India & Middle East express calls', noteId: 'Koneksi ekspres intra-Asia, India & Timur Tengah', url: 'https://www.wanhai.com/' },
  meratus: { name: 'Meratus Line', mode: 'Regional Feeder', noteEn: 'Domestic Indonesia POL feeders & ASEAN reach', noteId: 'Feeder domestik pelabuhan RI & koneksi ASEAN', url: 'https://www.meratusline.com/' },
  oldendorff: { name: 'Oldendorff Carriers', mode: 'Dry Bulk', noteEn: 'Global coal, mineral & industrial dry bulk charter', noteId: 'Charter curah kering batubara, mineral & industri', url: 'https://www.oldendorff.com/' },
  pacificbasin: { name: 'Pacific Basin', mode: 'Dry Bulk', noteEn: 'Handysize & Supramax bulk specialist worldwide', noteId: 'Spesialis curah Handysize/Supramax global', url: 'https://www.pacificbasin.com/' },
  starbulk: { name: 'Star Bulk', mode: 'Dry Bulk', noteEn: 'Major global dry bulk fleet for coal, ore & grain', noteId: 'Armada curah kering besar untuk batubara & bijih', url: 'https://www.starbulk.com/' },
  stolt: { name: 'Stolt Tankers', mode: 'Liquid Tanker', noteEn: 'Leading parcel tanker for UCO, biofuels & chemicals', noteId: 'Tanker parsel terkemuka UCO, biofuel & kimia', url: 'https://www.stolt-nielsen.com/' },
  odfjell: { name: 'Odfjell', mode: 'Liquid Tanker', noteEn: 'Deep-sea chemical & renewable feedstock tankers', noteId: 'Tanker laut dalam kimia & bahan baku biofuel', url: 'https://www.odfjell.com/' },
  pis: { name: 'Pertamina Int’l Shipping', mode: 'Liquid Tanker', noteEn: 'Indonesian energy, oil, gas & liquid bulk fleet', noteId: 'Armada energi, migas & curah cair Indonesia', url: 'https://www.pertamina-pis.com/' },
};

/**
 * Returns non-endorsed, realistic global/regional reference carrier options matching any global corridor & cargo divisions.
 */
export function getCarriersForRoute(
  from: Port,
  to: Port,
  divisions: RouteDivision[]
): CarrierOption[] {
  const ids = new Set<string>();
  const regions = new Set([from.region, to.region]);
  const hasIndonesia = regions.has('id');
  const intraAsia =
    (from.region === 'id' || from.region === 'asia') &&
    (to.region === 'id' || to.region === 'asia');

  if (divisions.includes('biofuels')) {
    ids.add('stolt');
    ids.add('odfjell');
    if (hasIndonesia || intraAsia) ids.add('pis');
  }
  if (divisions.includes('energy') || divisions.includes('minerals')) {
    ids.add('pacificbasin');
    ids.add('oldendorff');
    if (!intraAsia) ids.add('starbulk');
  }

  if (intraAsia) {
    if (hasIndonesia) ids.add('samudera');
    ids.add('sitc');
    ids.add('wanhai');
    if (hasIndonesia) ids.add('meratus');
    ids.add('cosco');
  } else if (regions.has('af') || regions.has('me')) {
    ids.add('msc');
    ids.add('pil');
    ids.add('cma');
    ids.add('maersk');
  } else if (regions.has('eu')) {
    ids.add('maersk');
    ids.add('msc');
    ids.add('hapag');
    ids.add('cma');
    if (from.country === 'Greece' || to.country === 'Greece' || from.country === 'Egypt' || to.country === 'Egypt') {
      ids.add('zim');
    }
  } else if (regions.has('am')) {
    ids.add('evergreen');
    ids.add('hapag');
    ids.add('maersk');
    ids.add('msc');
    ids.add('one');
  } else {
    ids.add('maersk');
    ids.add('msc');
    ids.add('one');
    ids.add('cosco');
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
