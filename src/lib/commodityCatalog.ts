export type CatalogSector =
  | 'energy'
  | 'minerals'
  | 'biofuels'
  | 'charcoal'
  | 'agriculture'
  | 'chemicals'
  | 'industrial'
  | 'packaging';

export type CatalogPriority = 'core' | 'expansion' | 'specialist';

export type ContactDivisionSlug =
  | 'energy'
  | 'minerals'
  | 'biofuels'
  | 'agriculture'
  | 'charcoal'
  | 'strategic';

export interface BilingualText {
  en: string;
  id: string;
}

export interface BilingualList {
  en: string[];
  id: string[];
}

export interface CatalogSectorMeta {
  id: CatalogSector;
  num: string;
  accent: string;
  label: BilingualText;
  shortLabel: BilingualText;
  description: BilingualText;
}

export interface CommodityItem {
  id: string;
  sector: CatalogSector;
  contactDivision: ContactDivisionSlug;
  hsCode: string;
  hsChapter: string;
  name: BilingualText;
  shortDesc: BilingualText;
  priority: CatalogPriority;
  specs: BilingualList;
  packingModes: BilingualText;
  typicalMoq: BilingualText;
  primaryDocs: BilingualList;
  originHubs: string[];
  demandHubs: string[];
  inspectionStandards: string[];
  incoterms: string[];
  defaultRouteKey: string;
  specTemplateId?: string;
  osCapability: BilingualText;
  complianceNote?: BilingualText;
}

export const CATALOG_SECTORS: CatalogSectorMeta[] = [
  {
    id: 'charcoal',
    num: '01',
    accent: '#f59e0b',
    label: { en: 'Charcoal & Carbon Products', id: 'Arang & Produk Karbon' },
    shortLabel: { en: 'Charcoal & Carbon', id: 'Arang & Karbon' },
    description: {
      en: 'Distinct carbon families: briquettes, natural lump charcoal, activated carbon, and biochar.',
      id: 'Rumpun karbon terpisah: briket, arang alami, karbon aktif, dan biochar dengan standar berbeda.',
    },
  },
  {
    id: 'energy',
    num: '02',
    accent: '#e5b84b',
    label: { en: 'Energy & Petroleum', id: 'Energi & Minyak Bumi' },
    shortLabel: { en: 'Energy', id: 'Energi' },
    description: {
      en: 'Bulk thermal fuels, refined petroleum distillates, gas liquids, and carbon feedstocks.',
      id: 'Bahan bakar termal curah, distilat minyak bumi, gas cair, dan bahan baku energi karbon.',
    },
  },
  {
    id: 'minerals',
    num: '03',
    accent: '#60a5fa',
    label: { en: 'Minerals & Metals', id: 'Mineral & Logam' },
    shortLabel: { en: 'Minerals', id: 'Mineral' },
    description: {
      en: 'Ferrous, non-ferrous, battery-grade, and industrial minerals governed by assay & legality.',
      id: 'Mineral logam, non-logam, bahan baterai, dan mineral industri berbasis assay & legalitas.',
    },
  },
  {
    id: 'biofuels',
    num: '04',
    accent: '#34d399',
    label: { en: 'Biofuels & Feedstock', id: 'Biofuel & Bahan Baku' },
    shortLabel: { en: 'Biofuels', id: 'Biofuel' },
    description: {
      en: 'Renewable liquid feedstocks, FAME biodiesel, biomass pellets, and traceable energy residues.',
      id: 'Bahan baku cair terbarukan, biodiesel FAME, pelet biomassa, dan residu energi tertelusur.',
    },
  },
  {
    id: 'agriculture',
    num: '05',
    accent: '#a3e635',
    label: { en: 'Agri & Food Commodities', id: 'Pertanian & Komoditas Pangan' },
    shortLabel: { en: 'Agri & Food', id: 'Agri & Pangan' },
    description: {
      en: 'Tropical agricultural exports, vegetable oils, spices, nuts, and plantation derivatives.',
      id: 'Ekspor pertanian tropis, minyak nabati, rempah-rempah, kacang, dan turunan perkebunan.',
    },
  },
  {
    id: 'chemicals',
    num: '06',
    accent: '#a78bfa',
    label: { en: 'Industrial Chemicals', id: 'Bahan Kimia Industri' },
    shortLabel: { en: 'Chemicals', id: 'Kimia' },
    description: {
      en: 'Process chemicals, fertilizers, oleochemicals, and solvents handled with SDS compliance.',
      id: 'Bahan kimia proses, pupuk, oleokimia, dan pelarut dengan kepatuhan SDS & regulasi.',
    },
  },
  {
    id: 'industrial',
    num: '07',
    accent: '#38bdf8',
    label: { en: 'Construction & Metals', id: 'Konstruksi & Material Industri' },
    shortLabel: { en: 'Industrial', id: 'Industri' },
    description: {
      en: 'Structural steel, cement, clinker, bitumen, and aluminum profiles for infrastructure demand.',
      id: 'Baja struktural, semen, klinker, bitumen, dan profil aluminium untuk proyek infrastruktur.',
    },
  },
  {
    id: 'packaging',
    num: '08',
    accent: '#f472b6',
    label: { en: 'Packaging & Strategic Supplies', id: 'Kemasan & Pasokan Strategis' },
    shortLabel: { en: 'Packaging', id: 'Kemasan' },
    description: {
      en: 'Export-grade packaging, FIBC bulk bags, flexitanks, and industrial consumables.',
      id: 'Kemasan ekspor, jumbo bag FIBC, flexitank, dan perlengkapan industri pendukung logistik.',
    },
  },
];

export const SECTOR_MAP = new Map(CATALOG_SECTORS.map((s) => [s.id, s]));

export const PRIORITY_META: Record<
  CatalogPriority,
  { label: BilingualText; tone: 'gold' | 'cyan' | 'slate' }
> = {
  core: {
    label: { en: 'Core Mandate', id: 'Mandat Inti' },
    tone: 'gold',
  },
  expansion: {
    label: { en: 'Expansion Scope', id: 'Skala Ekspansi' },
    tone: 'cyan',
  },
  specialist: {
    label: { en: 'Verification-Led', id: 'Berbasis Verifikasi' },
    tone: 'slate',
  },
};

export const COMMODITY_CATALOG: CommodityItem[] = [
  // ===================== 01. CHARCOAL & CARBON PRODUCTS (PHASE 1 PRIORITY) =====================
  {
    id: 'coconut-briquettes',
    sector: 'charcoal',
    contactDivision: 'charcoal',
    hsCode: '4402.20',
    hsChapter: '44',
    name: { en: 'Coconut Shell Charcoal Briquettes (Shisha / BBQ)', id: 'Briket Arang Tempurung Kelapa (Shisha / BBQ)' },
    shortDesc: {
      en: 'Primary strategic export family: high-density cube, hexagonal, and finger briquettes made from 100% coconut shell charcoal.',
      id: 'Lini ekspor strategis utama: briket kubus, heksagonal, dan finger dari 100% arang tempurung kelapa.',
    },
    priority: 'core',
    specs: {
      en: ['Ash Content 1.8% – 2.5% (Premium Shisha)', 'Fixed Carbon ≥ 75% – 82%', 'Moisture ≤ 5%–7% · VM 12%–16%', 'Calorific ≥ 7,000–7,500 kcal/kg · Burn ≥ 90–120 min'],
      id: ['Kadar Abu 1,8% – 2,5% (Shisha Premium)', 'Fixed Carbon ≥ 75% – 82%', 'Kelembapan ≤ 5%–7% · VM 12%–16%', 'Kalori ≥ 7.000–7.500 kcal/kg · Nyala ≥ 90–120 mnt'],
    },
    packingModes: { en: '20\' FCL (~18–20 MT) · 40\' HC (~25–26 MT) OEM Boxes', id: 'FCL 20\' (~18–20 MT) · 40\' HC (~25–26 MT) Dus OEM' },
    typicalMoq: { en: '1 × 20\' FCL (~18 MT)', id: '1 × FCL 20\' (~18 MT)' },
    primaryDocs: {
      en: ['Self-Heating Test (UN N.4 / 4.2 Exemption)', 'ROA / Independent Lab COA', 'SDS (16-Section) & Factory Statement', 'COO & Bill of Lading', 'ISPM 15 / Fumigation (if palletized)'],
      id: ['Self-Heating Test (UN N.4 / Pembebasan 4.2)', 'COA Lab Independen / ROA', 'SDS (16 Bagian) & Surat Pabrik', 'COO & Bill of Lading', 'ISPM 15 / Fumigasi (bila berpalet)'],
    },
    originHubs: ['Surabaya', 'Semarang', 'Jakarta', 'Makassar'],
    demandHubs: ['Dubai', 'Jeddah', 'Rotterdam', 'Hamburg', 'Los Angeles', 'Sydney'],
    inspectionStandards: ['SGS', 'Sucofindo', 'Carsurin', 'Intertek'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'surabaya__dubai',
    specTemplateId: 'coconut-briquette',
    osCapability: {
      en: 'OEM box artwork vault, carrier DG/SHT pre-clearance tracker & sample-to-FCL QA log.',
      id: 'Vault desain dus OEM, pelacak izin DG/SHT pelayaran & log QA dari sampel ke FCL.',
    },
    complianceNote: {
      en: 'Ordinary briquette charcoal (HS 4402.20) is strictly distinct from Activated Carbon (HS 3802) and Biochar. Ocean carriers require valid Self-Heating Test (SHT) documentation prior to loading.',
      id: 'Briket arang biasa (HS 4402.20) berbeda secara teknis dari Karbon Aktif (HS 3802) dan Biochar. Maskapai pelayaran mewajibkan dokumen Self-Heating Test (SHT) yang masih berlaku sebelum muat.',
    },
  },
  {
    id: 'hardwood-lump',
    sector: 'charcoal',
    contactDivision: 'charcoal',
    hsCode: '4402.90',
    hsChapter: '44',
    name: { en: 'Hardwood & Biomass Lump Charcoal (BBQ)', id: 'Arang Kayu Keras & Biomassa (Lump BBQ)' },
    shortDesc: {
      en: 'Natural hardwood lump charcoal (tamarind, halaban, mangrove-compliant/legal wood) for HoReCa, retail, and grilling.',
      id: 'Arang kayu keras alami (asam, halaban, kayu legal bersertifikat) untuk HoReCa, ritel, dan BBQ.',
    },
    priority: 'expansion',
    specs: {
      en: ['Fixed Carbon ≥ 72% – 80%', 'Ash 3% – 5% · Moisture ≤ 6%–8%', 'Lump Size 30–150 mm (graded)', 'Zero spark, smokeless/low odor'],
      id: ['Fixed Carbon ≥ 72% – 80%', 'Abu 3% – 5% · Kelembapan ≤ 6%–8%', 'Ukuran 30–150 mm (tersaring)', 'Minim percikan, rendah asap & bau'],
    },
    packingModes: { en: '40\' HC (~18–22 MT) in 5–20 kg PP/Kraft Sacks', id: 'FCL 40\' HC (~18–22 MT) dalam Sak PP/Kraft 5–20 kg' },
    typicalMoq: { en: '1 × 40\' HC (~18–22 MT)', id: '1 × FCL 40\' HC (~18–22 MT)' },
    primaryDocs: {
      en: ['SVLK / FSC / Legal Timber Statement', 'SHT (DG Class 4.2 Compliance)', 'COA & Sieve Report', 'COO & Phytosanitary Cert', 'SDS & B/L'],
      id: ['SVLK / FSC / Pernyataan Legalitas Kayu', 'SHT (Kepatuhan DG Kelas 4.2)', 'COA & Laporan Ayakan', 'COO & Sertifikat Fitosanitari', 'SDS & B/L'],
    },
    originHubs: ['Jakarta', 'Surabaya', 'Bitung', 'Paraguay / Brazil', 'Nigeria'],
    demandHubs: ['Jeddah', 'Dubai', 'Rotterdam', 'Melbourne', 'Houston'],
    inspectionStandards: ['SGS', 'Sucofindo', 'Intertek'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'surabaya__jeddah',
    specTemplateId: 'hardwood-charcoal',
    osCapability: {
      en: 'Timber legality (SVLK/EUDR) evidence vault & container loading photo audits.',
      id: 'Vault bukti legalitas kayu (SVLK/EUDR) & audit foto stuffing kontainer.',
    },
  },
  {
    id: 'activated-carbon',
    sector: 'charcoal',
    contactDivision: 'charcoal',
    hsCode: '3802.10',
    hsChapter: '38',
    name: { en: 'Activated Carbon (Coconut Shell / Coal-Based)', id: 'Karbon Aktif (Tempurung Kelapa / Batubara)' },
    shortDesc: {
      en: 'High-surface-area steam-activated carbon (GAC / PAC / Pellet) for gold recovery, water treatment, air filtration & pharma.',
      id: 'Karbon aktif uap berluas permukaan tinggi (GAC/PAC/Pelet) untuk ekstraksi emas, air, udara & farmasi.',
    },
    priority: 'specialist',
    specs: {
      en: ['Iodine Value 800 – 1,200+ mg/g', 'BET Surface Area 900 – 1,250 m²/g', 'Ball-Pan Hardness ≥ 97%–99% (gold)', 'Mesh 6×12, 8×30, 12×40, or 200/325 PAC'],
      id: ['Bilangan Iodin 800 – 1.200+ mg/g', 'Luas Permukaan BET 900 – 1.250 m²/g', 'Kekerasan Ball-Pan ≥ 97%–99% (emas)', 'Mesh 6×12, 8×30, 12×40, atau PAC 200/325'],
    },
    packingModes: { en: '25 kg Kraft/PP Bags · 500–550 kg FIBC Jumbo Bags', id: 'Sak Kraft/PP 25 kg · Jumbo Bag FIBC 500–550 kg' },
    typicalMoq: { en: '10 – 20 MT (1 × 20\' / 40\' FCL)', id: '10 – 20 MT (1 × FCL 20\' / 40\')' },
    primaryDocs: {
      en: ['ASTM D4607 / AWWA B604 Lab COA', 'NSF / Halal / Food-Grade Cert (if water/F&B)', 'SDS (Non-DG Verification)', 'COO & Packing List', 'Lot Traceability Sheet'],
      id: ['COA Lab ASTM D4607 / AWWA B604', 'Sertifikat NSF / Halal / Food-Grade (bila perlu)', 'SDS (Verifikasi Non-DG)', 'COO & Packing List', 'Lembar Keterlusuran Lot'],
    },
    originHubs: ['India (Chennai/Cochin)', 'Sri Lanka (Colombo)', 'Indonesia', 'Philippines', 'China'],
    demandHubs: ['Fremantle (AU)', 'Durban (ZA)', 'Rotterdam', 'Houston', 'Tokyo'],
    inspectionStandards: ['SGS', 'Intertek', 'Sucofindo'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'jakarta__fremantle',
    osCapability: {
      en: 'Application-specific iodine/CTC/hardness matching & factory-direct lab qualification.',
      id: 'Pencocokan parameter iodin/CTC/kekerasan per aplikasi & kualifikasi lab pabrik.',
    },
    complianceNote: {
      en: 'NOT interchangeable with ordinary charcoal (HS 4402). Requires kiln activation equipment, BET/Iodine laboratory verification, and application-specific certification (e.g., NSF/AWWA for potable water).',
      id: 'TIDAK dapat disamakan dengan arang biasa (HS 4402). Membutuhkan proses aktivasi khusus, uji lab BET/Iodin, dan sertifikasi aplikasi (mis. NSF/AWWA untuk air minum).',
    },
  },
  {
    id: 'biochar',
    sector: 'charcoal',
    contactDivision: 'charcoal',
    hsCode: '4402.90',
    hsChapter: '44',
    name: { en: 'Agricultural Biochar (Carbon Removal / Soil)', id: 'Biochar Pertanian (Sekuestrasi Karbon / Tanah)' },
    shortDesc: {
      en: 'Pyrolyzed biomass carbon soil amendment engineered for EBC/IBI specs, agriculture, and carbon-credit projects.',
      id: 'Material karbon hasil pirolisis biomassa untuk perbaikan tanah, pertanian, dan proyek kredit karbon (EBC/IBI).',
    },
    priority: 'specialist',
    specs: {
      en: ['Organic Carbon (Corg) ≥ 60%–85%', 'H/Corg ratio ≤ 0.7 (EBC/IBI standard)', 'Heavy Metals & PAHs within EBC limits', 'Particle Size 0–5 mm / 2–10 mm'],
      id: ['Karbon Organik (Corg) ≥ 60%–85%', 'Rasio H/Corg ≤ 0,7 (standar EBC/IBI)', 'Logam Berat & PAH di bawah batas EBC', 'Ukuran Partikel 0–5 mm / 2–10 mm'],
    },
    packingModes: { en: 'FIBC Jumbo Bags · Palletized Sacks (20\'/40\' HC)', id: 'Jumbo Bag FIBC · Sak Berpalet (20\'/40\' HC)' },
    typicalMoq: { en: '1 × 40\' HC (~12–18 MT)', id: '1 × FCL 40\' HC (~12–18 MT)' },
    primaryDocs: {
      en: ['EBC / IBI Biochar Lab Report (PAH/H:C)', 'Feedstock Origin Declaration', 'Phytosanitary & COO', 'SDS & B/L', 'dMRV Data Pack (if carbon credit)'],
      id: ['Laporan Lab Biochar EBC / IBI (PAH/H:C)', 'Deklarasi Asal Bahan Baku', 'Fitosanitari & COO', 'SDS & B/L', 'Paket Data dMRV (bila kredit karbon)'],
    },
    originHubs: ['Indonesia', 'Thailand', 'Brazil', 'India', 'Europe'],
    demandHubs: ['Rotterdam', 'Hamburg', 'Sydney', 'Auckland', 'Los Angeles'],
    inspectionStandards: ['Eurofins', 'SGS', 'Control Union'],
    incoterms: ['FOB', 'CIF'],
    defaultRouteKey: 'jakarta__sydney',
    osCapability: {
      en: 'Feedstock pyrolysis logging & carbon-removal buyer matching (Puro/Verra alignment).',
      id: 'Pencatatan batch pirolisis & pencocokan buyer kredit karbon (selaras Puro/Verra).',
    },
    complianceNote: {
      en: 'Biochar is NOT fuel charcoal. Buyers require strict H/Corg stability ratios and low PAH/heavy-metal laboratory verification prior to contract.',
      id: 'Biochar BUKAN arang bahan bakar. Buyer mewajibkan uji rasio stabilitas H/Corg serta batas PAH/logam berat sebelum kontrak.',
    },
  },

  // ===================== 01. ENERGY & PETROLEUM =====================
  {
    id: 'thermal-coal',
    sector: 'energy',
    contactDivision: 'energy',
    hsCode: '2701.12',
    hsChapter: '27',
    name: { en: 'Thermal Steam Coal (GAR 3800–6300)', id: 'Batubara Termal (GAR 3800–6300)' },
    shortDesc: {
      en: 'Indonesian, Australian, and South African bituminous/sub-bituminous thermal coal for utilities and cement plants.',
      id: 'Batubara termal bituminous/sub-bituminous asal Indonesia, Australia, dan Afrika Selatan untuk pembangkit & semen.',
    },
    priority: 'core',
    specs: {
      en: ['GAR 3,800 – 6,300 kcal/kg (ARB)', 'Total Moisture 8% – 38% max', 'Total Sulphur 0.4% – 1.0% max', 'Ash Content 4% – 15% max (ASTM D3174)'],
      id: ['GAR 3.800 – 6.300 kcal/kg (ARB)', 'Total Moisture 8% – maks 38%', 'Total Sulphur 0,4% – maks 1,0%', 'Kadar Abu 4% – maks 15% (ASTM D3174)'],
    },
    packingModes: { en: 'Mother Vessel (Supramax / Panamax) · Barge', id: 'Mother Vessel (Supramax / Panamax) · Tongkang' },
    typicalMoq: { en: '25,000 – 75,000 MT / shipment', id: '25.000 – 75.000 MT / pengapalan' },
    primaryDocs: {
      en: ['Bill of Lading (B/L)', 'Certificate of Sampling & Analysis (COA)', 'Certificate of Origin (COO)', 'Draft Survey & Weight Cert', 'Export Permit / IUP-OPK Verification'],
      id: ['Bill of Lading (B/L)', 'Certificate of Sampling & Analysis (COA)', 'Surat Keterangan Asal (COO / SKA)', 'Draft Survey & Sertifikat Berat', 'Verifikasi Izin Ekspor / IUP-OPK'],
    },
    originHubs: ['Balikpapan', 'Banjarmasin', 'Newcastle (AU)', 'Richards Bay (ZA)'],
    demandHubs: ['Shanghai', 'Mumbai', 'Chennai', 'Kaohsiung', 'Tokyo'],
    inspectionStandards: ['SGS', 'Intertek', 'Sucofindo', 'Carsurin'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'balikpapan__shanghai',
    specTemplateId: 'thermal-coal',
    osCapability: {
      en: 'Direct mine allocation checks, laycan matching, LC draft workflows & live draft-survey vault.',
      id: 'Verifikasi alokasi tambang, pencocokan laycan, draf LC & ruang dokumen draft-survey privat.',
    },
  },
  {
    id: 'crude-oil',
    sector: 'energy',
    contactDivision: 'energy',
    hsCode: '2709.00',
    hsChapter: '27',
    name: { en: 'Crude Oil & Condensate', id: 'Minyak Mentah & Kondensat' },
    shortDesc: {
      en: 'Sourcing mandates for light/medium sweet and sour crude grades subject to refinery compatibility and KYC/sanctions clearance.',
      id: 'Mandat pengadaan minyak mentah & kondensat sesuai kompatibilitas kilang, KYC, dan kepatuhan sanksi.',
    },
    priority: 'specialist',
    specs: {
      en: ['API Gravity 28° – 48° (grade-specific)', 'Sulphur Content 0.05% – 2.5% wt', 'BS&W ≤ 0.5% vol', 'Reid Vapor Pressure per crude assay'],
      id: ['API Gravity 28° – 48° (sesuai grade)', 'Kadar Sulfur 0,05% – 2,5% wt', 'BS&W ≤ 0,5% vol', 'Reid Vapor Pressure sesuai assay'],
    },
    packingModes: { en: 'Aframax / Suezmax Tanker · STS', id: 'Tanker Aframax / Suezmax · STS' },
    typicalMoq: { en: '100,000 – 1,000,000 BBL (mandate basis)', id: '100.000 – 1.000.000 BBL (basis mandat)' },
    primaryDocs: {
      en: ['Full Crude Assay', 'Q&Q Inspection Report', 'COO (Sanctions-Screened)', 'SPA & Banking Compliance (KYC/AML)', 'Bill of Lading & Cargo Manifest'],
      id: ['Assay Minyak Mentah Lengkap', 'Laporan Inspeksi Q&Q', 'COO (Lolos Skrining Sanksi)', 'SPA & Kepatuhan Perbankan (KYC/AML)', 'Bill of Lading & Manifes Kargo'],
    },
    originHubs: ['Middle East Gulf', 'West Africa', 'Houston (US)', 'Asia-Pacific'],
    demandHubs: ['Singapore', 'Rotterdam', 'Shanghai', 'Mumbai'],
    inspectionStandards: ['SGS', 'Intertek', 'Saybolt'],
    incoterms: ['FOB', 'CIF', 'DES'],
    defaultRouteKey: 'mumbai__dubai',
    osCapability: {
      en: 'Strict NDA deal room, automated sanctions/AML screening & verified buyer/title-holder gating.',
      id: 'Ruang transaksi NDA ketat, skrining sanksi/AML & validasi buyer/title-holder terverifikasi.',
    },
  },
  {
    id: 'diesel-en590',
    sector: 'energy',
    contactDivision: 'energy',
    hsCode: '2710.19',
    hsChapter: '27',
    name: { en: 'Ultra-Low Sulphur Diesel (ULSD / EN590 10ppm)', id: 'Diesel Ultra-Low Sulphur (ULSD / EN590 10ppm)' },
    shortDesc: {
      en: 'Middle distillate fuel oil for industrial fleets, power generation, and regional bunkering/distribution.',
      id: 'Minyak distilat menengah untuk armada industri, pembangkit listrik, dan distribusi bahan bakar regional.',
    },
    priority: 'core',
    specs: {
      en: ['Sulphur ≤ 10 ppm (EN590) / 500 ppm industrial', 'Cetane Index ≥ 46–51', 'Density @15°C: 820–845 kg/m³', 'Flash Point ≥ 55–60°C'],
      id: ['Sulfur ≤ 10 ppm (EN590) / 500 ppm industri', 'Cetane Index ≥ 46–51', 'Densitas @15°C: 820–845 kg/m³', 'Flash Point ≥ 55–60°C'],
    },
    packingModes: { en: 'MR Product Tanker · Coastal Tanker · ISO Tank', id: 'Tanker Produk MR · Tanker Pantai · ISO Tank' },
    typicalMoq: { en: '5,000 – 50,000 MT / cargo', id: '5.000 – 50.000 MT / kargo' },
    primaryDocs: {
      en: ['Refinery COA & Batch Report', 'SGS / Intertek Q&Q Dip Test', 'COO & Export Clearance', 'SDS (MSDS)', 'Tank Receipt / TSR (FOB TTT)'],
      id: ['COA Kilang & Laporan Batch', 'Inspeksi Q&Q SGS / Intertek', 'COO & Izin Ekspor', 'SDS (MSDS)', 'Tank Receipt / TSR (FOB TTT)'],
    },
    originHubs: ['Singapore', 'Dubai / Fujairah', 'Houston (US)', 'Rotterdam'],
    demandHubs: ['Jakarta', 'Mombasa', 'Lagos', 'Durban', 'Chittagong'],
    inspectionStandards: ['SGS', 'Intertek', 'Saybolt', 'CoreLab'],
    incoterms: ['FOB', 'CIF'],
    defaultRouteKey: 'jakarta__singapore',
    osCapability: {
      en: 'Verified terminal/allocation vetting, anti-fraud doc matching & milestone LC coordination.',
      id: 'Verifikasi terminal/alokasi resmi, pencocokan dokumen anti-fraud & koordinasi LC bertahap.',
    },
  },
  {
    id: 'jet-a1',
    sector: 'energy',
    contactDivision: 'energy',
    hsCode: '2710.12',
    hsChapter: '27',
    name: { en: 'Aviation Turbine Fuel (Jet A-1)', id: 'Bahan Bakar Penerbangan (Jet A-1)' },
    shortDesc: {
      en: 'Aviation kerosene meeting DEF STAN 91-091 / ASTM D1655 specifications under strict chain-of-custody verification.',
      id: 'Avtur standar DEF STAN 91-091 / ASTM D1655 dengan verifikasi rantai pasok dan kualitas ketat.',
    },
    priority: 'specialist',
    specs: {
      en: ['ASTM D1655 / DEF STAN 91-091', 'Freezing Point ≤ -47°C', 'Flash Point ≥ 38°C', 'Thermal Stability (JFTOT) Pass'],
      id: ['ASTM D1655 / DEF STAN 91-091', 'Titik Beku ≤ -47°C', 'Flash Point ≥ 38°C', 'Stabilitas Termal (JFTOT) Lulus'],
    },
    packingModes: { en: 'MR Tanker (Segregated Tanks) · Airport Hydrant', id: 'Tanker MR (Tangki Terpisah) · Hidran Bandara' },
    typicalMoq: { en: '100,000 – 500,000 BBL / mandate', id: '100.000 – 500.000 BBL / mandat' },
    primaryDocs: {
      en: ['Release Certificate & RCQ', 'ASTM D1655 Full Lab COA', 'SGS / Intertek Tank Q&Q', 'KYC/AML End-Buyer Verification', 'COO & Insurance Cert'],
      id: ['Release Certificate & RCQ', 'COA Lab Lengkap ASTM D1655', 'Q&Q Tangki SGS / Intertek', 'Verifikasi End-Buyer KYC/AML', 'COO & Sertifikat Asuransi'],
    },
    originHubs: ['Singapore', 'Fujairah / Dubai', 'Houston (US)', 'Rotterdam'],
    demandHubs: ['Rotterdam', 'Jakarta', 'Tokyo', 'New York'],
    inspectionStandards: ['SGS', 'Intertek', 'Saybolt'],
    incoterms: ['FOB', 'CIF'],
    defaultRouteKey: 'singapore__rotterdam',
    osCapability: {
      en: 'Protected aviation compliance vault, airport buyer pre-screening & real-time allocation verification.',
      id: 'Vault kepatuhan aviasi terproteksi, pra-skrining buyer bandara & verifikasi alokasi.',
    },
  },
  {
    id: 'lng-lpg',
    sector: 'energy',
    contactDivision: 'energy',
    hsCode: '2711.11',
    hsChapter: '27',
    name: { en: 'LNG & LPG (Propane / Butane Mix)', id: 'LNG & LPG (Propana / Butana)' },
    shortDesc: {
      en: 'Liquefied natural gas and pressurized/refrigerated LPG for utility, petrochemical, and industrial heating demand.',
      id: 'Gas alam cair dan LPG bertekanan/pendingin untuk kebutuhan utilitas, petrokimia, dan industri.',
    },
    priority: 'specialist',
    specs: {
      en: ['LPG C3/C4 ratio e.g. 30/70 or 50/50', 'LNG HHV ~1,000–1,150 BTU/scf', 'Hydrogen Sulphide (H₂S) Pass', 'Moisture / Free Water None'],
      id: ['Rasio LPG C3/C4 mis. 30/70 atau 50/50', 'LNG HHV ~1.000–1.150 BTU/scf', 'Uji Hidrogen Sulfida (H₂S) Lulus', 'Bebas Air / Kelembapan'],
    },
    packingModes: { en: 'VLGC / Pressurized Gas Carrier · ISO Tank', id: 'VLGC / Kapal Gas Bertekanan · ISO Tank' },
    typicalMoq: { en: '2,500 – 45,000 MT / cargo', id: '2.500 – 45.000 MT / kargo' },
    primaryDocs: {
      en: ['Terminal Compatibility & Q&Q', 'Gas Composition COA', 'COO & Vessel Vetting (SIRE)', 'SDS (Cryogenic/Flammable)', 'Customs & Import License'],
      id: ['Kompatibilitas Terminal & Q&Q', 'COA Komposisi Gas', 'COO & Vetting Kapal (SIRE)', 'SDS (Kriogenik/Mudah Terbakar)', 'Izin Impor & Kepabeanan'],
    },
    originHubs: ['Qatar / UAE', 'US Gulf (Houston)', 'Australia', 'Indonesia'],
    demandHubs: ['Tokyo', 'Busan', 'Shanghai', 'Mumbai', 'Chittagong'],
    inspectionStandards: ['SGS', 'Intertek', 'Saybolt'],
    incoterms: ['FOB', 'CFR', 'DES'],
    defaultRouteKey: 'jakarta__tokyo',
    osCapability: {
      en: 'Terminal-to-vessel compatibility checklists and multi-cargo term-contract management.',
      id: 'Checklist kompatibilitas terminal-kapal & manajemen kontrak jangka menengah multi-kargo.',
    },
  },
  {
    id: 'petcoke',
    sector: 'energy',
    contactDivision: 'energy',
    hsCode: '2713.11',
    hsChapter: '27',
    name: { en: 'Petroleum Coke (Fuel & Calcined Grade)', id: 'Petroleum Coke (Fuel & Calcined Grade)' },
    shortDesc: {
      en: 'High-calorific fuel-grade petcoke for cement kilns and calcined petcoke (CPC) for aluminum smelting.',
      id: 'Petcoke kelas bahan bakar untuk kiln semen serta calcined petcoke (CPC) untuk peleburan aluminium.',
    },
    priority: 'expansion',
    specs: {
      en: ['GCV ≥ 7,800 – 8,300 kcal/kg (Fuel)', 'Sulphur 0.5% – 5.5% (grade-specific)', 'Fixed Carbon ≥ 98% (CPC)', 'Moisture ≤ 8–10%'],
      id: ['GCV ≥ 7.800 – 8.300 kcal/kg (Fuel)', 'Sulfur 0,5% – 5,5% (sesuai grade)', 'Fixed Carbon ≥ 98% (CPC)', 'Kelembapan ≤ 8–10%'],
    },
    packingModes: { en: 'Handysize / Supramax Bulk · Jumbo Bag', id: 'Curah Handysize / Supramax · Jumbo Bag' },
    typicalMoq: { en: '10,000 – 50,000 MT (Bulk) · 500 MT (Bags)', id: '10.000 – 50.000 MT (Curah) · 500 MT (Bag)' },
    primaryDocs: {
      en: ['Bill of Lading', 'COA (Proximate & Ultimate)', 'COO', 'SDS / IMSBC Group B Notice', 'Draft Survey'],
      id: ['Bill of Lading', 'COA (Proximate & Ultimate)', 'COO', 'SDS / Pemberitahuan IMSBC Grup B', 'Draft Survey'],
    },
    originHubs: ['Houston (US)', 'Dubai / GCC', 'India (Mundra)', 'China'],
    demandHubs: ['Mundra', 'Shanghai', 'Istanbul', 'Rotterdam'],
    inspectionStandards: ['SGS', 'Intertek', 'Inspectorate'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'jakarta__istanbul',
    osCapability: {
      en: 'Grade/sulphur threshold alerts and bulk chartering comparison inside one deal room.',
      id: 'Filter batas sulfur/grade & perbandingan charter curah dalam satu deal room privat.',
    },
  },

  // ===================== 02. MINERALS & METALS =====================
  {
    id: 'nickel-ferro-mhp',
    sector: 'minerals',
    contactDivision: 'minerals',
    hsCode: '7202.60',
    hsChapter: '72',
    name: { en: 'Ferronickel / NPI & Nickel MHP', id: 'Feronikel / NPI & Nikel MHP' },
    shortDesc: {
      en: 'Downstream nickel products (NPI, FeNi, MHP, matte) aligned with export compliance and smelter specifications.',
      id: 'Produk hilirisasi nikel (NPI, FeNi, MHP, matte) sesuai regulasi ekspor dan spesifikasi smelter.',
    },
    priority: 'core',
    specs: {
      en: ['Ni Content 10%–14% (NPI) / 20%–35% (FeNi)', 'MHP Ni 34%–42% (dry basis)', 'Low P & S per buyer smelter spec', 'Cobalt / Moisture assay certified'],
      id: ['Kadar Ni 10%–14% (NPI) / 20%–35% (FeNi)', 'MHP Ni 34%–42% (basis kering)', 'P & S rendah sesuai spek smelter', 'Uji assay Kobalt & Kelembapan'],
    },
    packingModes: { en: 'Bulk Vessel · FIBC Jumbo Bags (MHP)', id: 'Kapal Curah · Jumbo Bag FIBC (MHP)' },
    typicalMoq: { en: '5,000 – 30,000 MT (smelter contract)', id: '5.000 – 30.000 MT (kontrak smelter)' },
    primaryDocs: {
      en: ['Smelter Assay COA (Load & Discharge)', 'Export License & Royalty Proof', 'COO & Environmental Compliance', 'IMSBC Moisture Limit (TML/FMP)', 'Weight & Draft Survey'],
      id: ['COA Assay Smelter (Muat & Bongkar)', 'Izin Ekspor & Bukti Royalti', 'COO & Kepatuhan Lingkungan', 'Batas Kelembapan IMSBC (TML/FMP)', 'Draft Survey & Berat'],
    },
    originHubs: ['Morowali (ID)', 'Halmahera (ID)', 'New Caledonia', 'Philippines'],
    demandHubs: ['Qingdao', 'Ningbo', 'Shanghai', 'Busan', 'Rotterdam'],
    inspectionStandards: ['SGS', 'Sucofindo', 'CCIC', 'Alfred H Knight'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'morowali__qingdao',
    osCapability: {
      en: 'Umpire assay workflows, final invoice adjustment tracking & smelter KYB verification.',
      id: 'Alur umpire assay, kalkulasi penyesuaian harga akhir & verifikasi KYB smelter.',
    },
  },
  {
    id: 'bauxite-alumina',
    sector: 'minerals',
    contactDivision: 'minerals',
    hsCode: '2606.00',
    hsChapter: '26',
    name: { en: 'Metallurgical Bauxite & Alumina (HS 2818)', id: 'Bauksit Metalurgi & Alumina (HS 2818)' },
    shortDesc: {
      en: 'Trihydrate/monohydrate bauxite ores (jurisdiction-eligible) and smelter-grade alumina (SGA).',
      id: 'Bijih bauksit metalurgi (sesuai izin yurisdiksi) serta alumina grade smelter (SGA).',
    },
    priority: 'expansion',
    specs: {
      en: ['Al₂O₃ 45%–54% (Bauxite) / ≥98.5% (SGA)', 'Reactive SiO₂ ≤ 2.5%–5%', 'Moisture 8%–12% (IMSBC TML compliant)', 'Size 0–100 mm (Bauxite)'],
      id: ['Al₂O₃ 45%–54% (Bauksit) / ≥98,5% (SGA)', 'SiO₂ Reaktif ≤ 2,5%–5%', 'Moisture 8%–12% (sesuai TML IMSBC)', 'Ukuran 0–100 mm (Bauksit)'],
    },
    packingModes: { en: 'Supramax / Panamax / Capesize Bulk', id: 'Curah Supramax / Panamax / Capesize' },
    typicalMoq: { en: '30,000 – 150,000 MT / voyage', id: '30.000 – 150.000 MT / pengapalan' },
    primaryDocs: {
      en: ['Bill of Lading', 'Mining Concession & Export Clearance', 'COA & TML Certificate', 'COO', 'Draft Survey'],
      id: ['Bill of Lading', 'Izin Tambang & Persetujuan Ekspor', 'COA & Sertifikat TML', 'COO', 'Draft Survey'],
    },
    originHubs: ['Guinea', 'Australia', 'Brazil', 'Indonesia (Alumina)'],
    demandHubs: ['Qingdao', 'Shanghai', 'Dubai / UAE', 'Rotterdam'],
    inspectionStandards: ['SGS', 'Bureau Veritas', 'Intertek'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'morowali__ningbo',
    osCapability: {
      en: 'Origin export-ban regulatory checks & dry-bulk freight index benchmarking.',
      id: 'Pemeriksaan regulasi larangan ekspor asal & acuan indeks freight curah kering.',
    },
    complianceNote: {
      en: 'Export eligibility strictly follows current origin-country mineral downstreaming rules (raw ore bans apply in several jurisdictions).',
      id: 'Kelayakan ekspor mengikuti aturan hilirisasi mineral negara asal yang berlaku (larangan bijih mentah berlaku di sejumlah yurisdiksi).',
    },
  },
  {
    id: 'copper-cathode',
    sector: 'minerals',
    contactDivision: 'minerals',
    hsCode: '7403.11',
    hsChapter: '74',
    name: { en: 'Copper Cathodes (Grade A, LME-Spec)', id: 'Katoda Tembaga (Grade A, Spek LME)' },
    shortDesc: {
      en: 'Electrolytic refined copper cathodes (Cu 99.9935% min) for wire-rod mills, cable makers, and EV supply chains.',
      id: 'Katoda tembaga murni elektrolitik (Cu min 99,9935%) untuk industri kabel, kawat, dan rantai pasok EV.',
    },
    priority: 'specialist',
    specs: {
      en: ['Cu ≥ 99.9935% (BS EN 1978 / ASTM B115)', 'Standard sheets ~914 × 914 × 12 mm', 'Bundles ~2.0–2.5 MT strapped', 'Total impurities ≤ 65 ppm'],
      id: ['Cu ≥ 99,9935% (BS EN 1978 / ASTM B115)', 'Lembaran standar ~914 × 914 × 12 mm', 'Bundel ~2,0–2,5 MT dengan strapping', 'Total pengotor ≤ 65 ppm'],
    },
    packingModes: { en: '20\' Heavy FCL · Breakbulk Hold', id: 'FCL 20\' Berat · Palka Breakbulk' },
    typicalMoq: { en: '100 – 5,000 MT / tranche', id: '100 – 5.000 MT / tranche' },
    primaryDocs: {
      en: ['Mill Certificate & Assay Report', 'SGS / AHK Load Inspection', 'Warehouse Receipt / B/L', 'COO', 'Bank LC / Escrow Instrument'],
      id: ['Sertifikat Pabrik & Laporan Assay', 'Inspeksi Muat SGS / AHK', 'Warehouse Receipt / B/L', 'COO', 'Instrumen Bank LC / Escrow'],
    },
    originHubs: ['Chile (Callao/Region)', 'DR Congo / Zambia', 'Indonesia', 'Australia'],
    demandHubs: ['Shanghai', 'Busan', 'Rotterdam', 'Houston', 'Mumbai'],
    inspectionStandards: ['SGS', 'Alfred H Knight', 'Alex Stewart'],
    incoterms: ['FOB', 'CIF', 'EXW (Bonded)'],
    defaultRouteKey: 'busan__callao',
    osCapability: {
      en: 'High-value metal verification, bonded-warehouse checks & LME QP pricing formula tracking.',
      id: 'Verifikasi logam bernilai tinggi, cek gudang berikat & pelacakan formula harga QP LME.',
    },
  },
  {
    id: 'iron-ore',
    sector: 'minerals',
    contactDivision: 'minerals',
    hsCode: '2601.11',
    hsChapter: '26',
    name: { en: 'Iron Ore Fines, Lump & Pellets', id: 'Bijih Besi Fines, Lump & Pelet' },
    shortDesc: {
      en: 'Direct-shipping iron ore fines/lump and blast-furnace pellets sourced from global mining basins.',
      id: 'Bijih besi fines, lump, dan pelet tanur tinggi dari sentra pertambangan global.',
    },
    priority: 'expansion',
    specs: {
      en: ['Fe 58% – 65% (dry basis)', 'SiO₂ 3%–8% · Al₂O₃ 1%–3%', 'P ≤ 0.08% · S ≤ 0.05%', 'Fines 0–10 mm / Lump 6.3–31.5 mm'],
      id: ['Fe 58% – 65% (basis kering)', 'SiO₂ 3%–8% · Al₂O₃ 1%–3%', 'P ≤ 0,08% · S ≤ 0,05%', 'Fines 0–10 mm / Lump 6,3–31,5 mm'],
    },
    packingModes: { en: 'Panamax / Capesize Bulk Vessel', id: 'Kapal Curah Panamax / Capesize' },
    typicalMoq: { en: '50,000 – 170,000 MT / voyage', id: '50.000 – 170.000 MT / pengapalan' },
    primaryDocs: {
      en: ['Bill of Lading', 'COA & Moisture Cert', 'COO', 'TML Safety Certificate', 'Draft Survey Report'],
      id: ['Bill of Lading', 'COA & Sertifikat Kelembapan', 'COO', 'Sertifikat Keamanan TML', 'Laporan Draft Survey'],
    },
    originHubs: ['Australia', 'Brazil (Santos/Tubarao)', 'South Africa', 'India'],
    demandHubs: ['Qingdao', 'Shanghai', 'Tokyo', 'Busan', 'Rotterdam'],
    inspectionStandards: ['SGS', 'Intertek', 'CCIC'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'shanghai__santos',
    osCapability: {
      en: 'Platts-linked pricing calculators & dry-bulk demurrage/laytime tracker.',
      id: 'Kalkulator referensi indeks harga & pelacak demurrage/laytime kapal curah kering.',
    },
  },
  {
    id: 'silica-sand',
    sector: 'minerals',
    contactDivision: 'minerals',
    hsCode: '2505.10',
    hsChapter: '25',
    name: { en: 'Industrial Silica Sand (Quartz)', id: 'Pasir Silika Industri (Kuarsa)' },
    shortDesc: {
      en: 'Washed high-purity silica sand for solar glass, float glass, foundry molding, and water filtration.',
      id: 'Pasir silika cuci kemurnian tinggi untuk kaca surya, kaca lembaran, pengecoran, dan filtrasi air.',
    },
    priority: 'core',
    specs: {
      en: ['SiO₂ ≥ 98.5% – 99.6% (solar glass grade)', 'Fe₂O₃ ≤ 0.015% – 0.05%', 'Mesh 20–40 / 40–70 / 40–100', 'Moisture ≤ 0.5% (dried) / ≤ 5% (washed)'],
      id: ['SiO₂ ≥ 98,5% – 99,6% (grade kaca surya)', 'Fe₂O₃ ≤ 0,015% – 0,05%', 'Mesh 20–40 / 40–70 / 40–100', 'Moisture ≤ 0,5% (kering) / ≤ 5% (cuci)'],
    },
    packingModes: { en: 'Handysize Bulk · 1 MT FIBC Jumbo Bag (20\' FCL)', id: 'Curah Handysize · Jumbo Bag 1 MT (FCL 20\')' },
    typicalMoq: { en: '500 MT (FCL Bags) · 20,000 MT (Bulk)', id: '500 MT (Bag FCL) · 20.000 MT (Curah)' },
    primaryDocs: {
      en: ['XRF / ICP Lab Assay (COA)', 'Sieve / PSD Analysis', 'COO & Mining Export Permit', 'B/L & Packing List', 'Radiation-Free Cert (if required)'],
      id: ['Uji Lab XRF / ICP (COA)', 'Analisis Ayakan / PSD', 'COO & Izin Ekspor Tambang', 'B/L & Packing List', 'Sertifikat Bebas Radiasi (bila diminta)'],
    },
    originHubs: ['Indonesia (Sumatra/Kalimantan)', 'Malaysia', 'Australia', 'Vietnam'],
    demandHubs: ['Shanghai', 'Qingdao', 'Ho Chi Minh', 'Mundra', 'Tokyo'],
    inspectionStandards: ['SGS', 'Sucofindo', 'Intertek'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'banjarmasin__chennai',
    specTemplateId: 'industrial-minerals',
    osCapability: {
      en: 'Fe₂O₃ grade matching against solar-glass buyer tolerances & quarry-legality vault.',
      id: 'Pencocokan toleransi Fe₂O₃ kaca surya & vault legalitas IUP tambang kuarsa.',
    },
  },
  {
    id: 'met-coke',
    sector: 'minerals',
    contactDivision: 'minerals',
    hsCode: '2704.00',
    hsChapter: '27',
    name: { en: 'Metallurgical Coke & Semi-Coke', id: 'Kokas Metalurgi (Met Coke) & Semi-Coke' },
    shortDesc: {
      en: 'High-strength reducing agent for blast furnaces, ferroalloy smelters, and industrial foundries.',
      id: 'Agen reduksi berkekuatan tinggi untuk tanur tinggi, smelter ferroalloy, dan pengecoran logam.',
    },
    priority: 'expansion',
    specs: {
      en: ['Fixed Carbon ≥ 84%–87%', 'Ash ≤ 12.5% · VM ≤ 1.5%', 'CSR ≥ 60–65% · CRI ≤ 25–28%', 'Size 25–75 mm / 10–30 mm (nut coke)'],
      id: ['Fixed Carbon ≥ 84%–87%', 'Abu ≤ 12,5% · VM ≤ 1,5%', 'CSR ≥ 60–65% · CRI ≤ 25–28%', 'Ukuran 25–75 mm / 10–30 mm (nut coke)'],
    },
    packingModes: { en: 'Supramax Bulk · Jumbo Bags', id: 'Curah Supramax · Jumbo Bag' },
    typicalMoq: { en: '10,000 – 40,000 MT / voyage', id: '10.000 – 40.000 MT / pengapalan' },
    primaryDocs: {
      en: ['COA (CSR/CRI & Proximate)', 'COO', 'Bill of Lading', 'Draft Survey', 'SDS'],
      id: ['COA (CSR/CRI & Proximate)', 'COO', 'Bill of Lading', 'Draft Survey', 'SDS'],
    },
    originHubs: ['China', 'Indonesia', 'Poland', 'Colombia'],
    demandHubs: ['Mundra', 'Chennai', 'Rotterdam', 'Santos', 'Durban'],
    inspectionStandards: ['SGS', 'Intertek', 'CCIC'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'qingdao__mundra',
    osCapability: {
      en: 'Smelter CSR/CRI tolerance matching & quarterly coke supply bidding.',
      id: 'Pencocokan toleransi CSR/CRI smelter & tender pasokan kokas kuartalan.',
    },
  },
  {
    id: 'limestone-quicklime',
    sector: 'minerals',
    contactDivision: 'minerals',
    hsCode: '2521.00',
    hsChapter: '25',
    name: { en: 'Limestone & Quicklime (CaO · HS 2522)', id: 'Batu Kapur & Quicklime (CaO · HS 2522)' },
    shortDesc: {
      en: 'High-calcium fluxing limestone and burnt lime for HPAL nickel processing, steelmaking, and FGD systems.',
      id: 'Batu kapur kalsium tinggi dan kapur tohor untuk pemrosesan HPAL nikel, baja, dan sistem FGD.',
    },
    priority: 'expansion',
    specs: {
      en: ['CaCO₃ ≥ 95%–98% (Limestone)', 'Available CaO ≥ 85%–92% (Quicklime)', 'MgO ≤ 1.5% · SiO₂ ≤ 1.0%', 'Reactivity T60 fast-burn spec'],
      id: ['CaCO₃ ≥ 95%–98% (Batu Kapur)', 'CaO Tersedia ≥ 85%–92% (Quicklime)', 'MgO ≤ 1,5% · SiO₂ ≤ 1,0%', 'Reaktivitas T60 cepat'],
    },
    packingModes: { en: 'Handysize Bulk · Moisture-Sealed 1 MT FIBC', id: 'Curah Handysize · FIBC 1 MT Tahan Lembap' },
    typicalMoq: { en: '1,000 MT (FIBC) · 15,000 MT (Bulk)', id: '1.000 MT (FIBC) · 15.000 MT (Curah)' },
    primaryDocs: {
      en: ['COA Chemical Analysis', 'Reactivity Lab Report', 'COO', 'SDS (Quicklime Corrosive Note)', 'Bill of Lading'],
      id: ['COA Analisis Kimia', 'Laporan Uji Reaktivitas', 'COO', 'SDS (Catatan Korosif Quicklime)', 'Bill of Lading'],
    },
    originHubs: ['Vietnam', 'Thailand', 'Indonesia', 'Oman (Sohar)'],
    demandHubs: ['Morowali', 'Mumbai', 'Chittagong', 'Brisbane'],
    inspectionStandards: ['SGS', 'Intertek', 'Sucofindo'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'mundra__sohar',
    osCapability: {
      en: 'Scheduled plant-delivery contracts and multi-vessel supply continuity tracking.',
      id: 'Kontrak pasokan terjadwal pabrik & pemantauan kontinuitas pengapalan multi-vessel.',
    },
  },
  {
    id: 'tin-ingot',
    sector: 'minerals',
    contactDivision: 'minerals',
    hsCode: '8001.10',
    hsChapter: '80',
    name: { en: 'Refined Tin Ingots (99.90% Sn)', id: 'Logam Timah Murni (Ingot 99,90% Sn)' },
    shortDesc: {
      en: 'Standard export tin ingots for electronics solder, tinplate packaging, and chemical stabilizers.',
      id: 'Ingot timah standar ekspor untuk solder elektronik, kemasan pelat timah, dan stabilisator kimia.',
    },
    priority: 'specialist',
    specs: {
      en: ['Sn ≥ 99.90% (min 99.85% ASTM B339)', 'Lead (Pb) ≤ 0.03%–0.05%', 'Ingot weight ~20–25 kg', 'Bundles ~1.0 MT strapped'],
      id: ['Sn ≥ 99,90% (min 99,85% ASTM B339)', 'Timbal (Pb) ≤ 0,03%–0,05%', 'Berat ingot ~20–25 kg', 'Bundel ~1,0 MT diikat baja'],
    },
    packingModes: { en: '20\' Heavy FCL (Secured Pallets)', id: 'FCL 20\' Berat (Palet Terikat)' },
    typicalMoq: { en: '25 – 250 MT / lot', id: '25 – 250 MT / lot' },
    primaryDocs: {
      en: ['Exchange/Smelter Warrant & COA', 'Conflict-Free / RMI Traceability', 'COO & Export Approval', 'SGS Weight & Packing', 'Bill of Lading'],
      id: ['Sertifikat Bursa/Smelter & COA', 'Keterlusuran Bebas Konflik / RMI', 'COO & Izin Ekspor', 'Timbang & Packing SGS', 'Bill of Lading'],
    },
    originHubs: ['Indonesia (Bangka)', 'Malaysia', 'Peru (Callao)', 'China'],
    demandHubs: ['Rotterdam', 'Tokyo', 'Busan', 'New York', 'Singapore'],
    inspectionStandards: ['SGS', 'Sucofindo', 'Surveyor Indonesia'],
    incoterms: ['FOB', 'CIF'],
    defaultRouteKey: 'jakarta__rotterdam',
    osCapability: {
      en: 'Chain-of-custody traceability documentation & responsible-sourcing (RMI) vault.',
      id: 'Vault dokumentasi keterlusuran rantai pasok & kepatuhan sumber bertanggung jawab (RMI).',
    },
  },

  // ===================== 03. BIOFUELS & FEEDSTOCK =====================
  {
    id: 'used-cooking-oil',
    sector: 'biofuels',
    contactDivision: 'biofuels',
    hsCode: '1518.00',
    hsChapter: '15',
    name: { en: 'Used Cooking Oil (UCO — Biofuel Feedstock)', id: 'Minyak Jelantah (UCO — Bahan Baku Biofuel)' },
    shortDesc: {
      en: 'Traceable waste-based liquid feedstock for HVO, SAF, and EU/global FAME biodiesel refineries.',
      id: 'Bahan baku cair berbasis limbah yang tertelusur untuk kilang HVO, SAF, dan biodiesel FAME global.',
    },
    priority: 'core',
    specs: {
      en: ['FFA ≤ 5% max (premium HVO/SAF)', 'MIU (Moisture+Impurities+Unsap.) ≤ 1%–2%', 'Iodine Value 70–105', 'Sulphur ≤ 30 ppm · Chlorine ≤ 50 ppm'],
      id: ['FFA ≤ maks 5% (premium HVO/SAF)', 'MIU (Air+Kotoran+Unsap.) ≤ 1%–2%', 'Iodine Value 70–105', 'Sulfur ≤ 30 ppm · Klorin ≤ 50 ppm'],
    },
    packingModes: { en: '20\' Flexitank (~20–21 MT) · Parcel Tanker', id: 'Flexitank 20\' (~20–21 MT) · Tanker Parsel' },
    typicalMoq: { en: '100 MT (Flexitank) · 1,000–5,000 MT (Tanker)', id: '100 MT (Flexitank) · 1.000–5.000 MT (Tanker)' },
    primaryDocs: {
      en: ['ISCC EU / CORSIA Proof of Sustainability (POS)', 'Independent Lab COA (FFA/MIU/Cl/P)', 'Self-Declaration of Waste Origin', 'Bill of Lading & COO', 'Export Quota / Permit (if origin requires)'],
      id: ['ISCC EU / CORSIA Proof of Sustainability (POS)', 'COA Lab Independen (FFA/MIU/Cl/P)', 'Self-Declaration Asal Limbah', 'Bill of Lading & COO', 'Izin/Kuota Ekspor (bila diwajibkan)'],
    },
    originHubs: ['Dumai', 'Jakarta', 'Singapore', 'Malaysia', 'China'],
    demandHubs: ['Rotterdam', 'Hamburg', 'Houston', 'Valencia', 'Tokyo'],
    inspectionStandards: ['SGS', 'Intertek', 'AmSpec', 'Control Union'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'dumai__rotterdam',
    specTemplateId: 'uco-biofuel',
    osCapability: {
      en: 'ISCC certificate expiry tracking, collector-point audit trails & automated batch matching.',
      id: 'Pelacakan masa berlaku ISCC, jejak audit titik pengumpul & pencocokan batch otomatis.',
    },
  },
  {
    id: 'pfad',
    sector: 'biofuels',
    contactDivision: 'biofuels',
    hsCode: '3823.19',
    hsChapter: '38',
    name: { en: 'Palm Fatty Acid Distillate (PFAD)', id: 'Palm Fatty Acid Distillate (PFAD)' },
    shortDesc: {
      en: 'High-FFA by-product of palm oil refining used in biodiesel, oleochemicals, and soap manufacturing.',
      id: 'Produk samping pemurnian sawit ber-FFA tinggi untuk biodiesel, oleokimia, dan industri sabun.',
    },
    priority: 'core',
    specs: {
      en: ['FFA (as palmitic) ≥ 70% – 85%', 'Moisture & Impurities ≤ 1.0% max', 'Saponification Value ~195–210', 'Non-edible industrial feedstock'],
      id: ['FFA (sebagai palmitat) ≥ 70% – 85%', 'Kelembapan & Kotoran ≤ maks 1,0%', 'Bilangan Penyabunan ~195–210', 'Bahan baku industri non-pangan'],
    },
    packingModes: { en: 'Heated Flexitank · ISO Tank · Chemical Tanker', id: 'Flexitank Berpemanas · ISO Tank · Tanker Kimia' },
    typicalMoq: { en: '200 MT (Flexitank) · 2,000+ MT (Tanker)', id: '200 MT (Flexitank) · 2.000+ MT (Tanker)' },
    primaryDocs: {
      en: ['Lab COA (FFA, M&I, IV)', 'NDPE / Traceability Statement', 'Bill of Lading & COO', 'Export Permit / Levy Proof', 'SDS'],
      id: ['COA Lab (FFA, M&I, IV)', 'Pernyataan NDPE / Keterlusuran', 'Bill of Lading & COO', 'Izin Ekspor / Bukti Pungutan', 'SDS'],
    },
    originHubs: ['Dumai', 'Belawan', 'Port Klang', 'Jakarta'],
    demandHubs: ['Rotterdam', 'Mumbai', 'Karachi', 'Valencia', 'Qingdao'],
    inspectionStandards: ['SGS', 'Intertek', 'Sucofindo'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'dumai__mumbai',
    osCapability: {
      en: 'Refinery levy reconciliation & sustainability compliance verification.',
      id: 'Rekonsiliasi pungutan/izin ekspor kilang & verifikasi kepatuhan keberlanjutan.',
    },
  },
  {
    id: 'fame-biodiesel',
    sector: 'biofuels',
    contactDivision: 'biofuels',
    hsCode: '3826.00',
    hsChapter: '38',
    name: { en: 'FAME Biodiesel (PME / UCOME · EN14214)', id: 'Biodiesel FAME (PME / UCOME · EN14214)' },
    shortDesc: {
      en: 'Fatty Acid Methyl Ester meeting EN14214 or ASTM D6751 standards for transport blending obligations.',
      id: 'Fatty Acid Methyl Ester standar EN14214 / ASTM D6751 untuk kewajiban pencampuran bahan bakar.',
    },
    priority: 'expansion',
    specs: {
      en: ['Ester Content ≥ 96.5% m/m', 'CFPP 0°C to +13°C (seasonal grade)', 'Water ≤ 500 ppm · Sulphur ≤ 10 ppm', 'Flash Point ≥ 101°C'],
      id: ['Kadar Ester ≥ 96,5% m/m', 'CFPP 0°C s.d. +13°C (grade musiman)', 'Air ≤ 500 ppm · Sulfur ≤ 10 ppm', 'Flash Point ≥ 101°C'],
    },
    packingModes: { en: 'Parcel Chemical Tanker · ISO Tank', id: 'Tanker Kimia Parsel · ISO Tank' },
    typicalMoq: { en: '1,000 – 15,000 MT / cargo', id: '1.000 – 15.000 MT / kargo' },
    primaryDocs: {
      en: ['EN14214 / ASTM D6751 COA', 'ISCC / RSB Sustainability Cert', 'SGS / Saybolt Q&Q Report', 'COO & Export Clearance', 'SDS'],
      id: ['COA EN14214 / ASTM D6751', 'Sertifikat Keberlanjutan ISCC / RSB', 'Laporan Q&Q SGS / Saybolt', 'COO & Izin Ekspor', 'SDS'],
    },
    originHubs: ['Dumai', 'Singapore', 'Malaysia', 'Rotterdam', 'Santos'],
    demandHubs: ['Rotterdam', 'Hamburg', 'Singapore', 'Los Angeles'],
    inspectionStandards: ['SGS', 'Intertek', 'Saybolt'],
    incoterms: ['FOB', 'CIF'],
    defaultRouteKey: 'rotterdam__santos',
    osCapability: {
      en: 'Seasonal CFPP spec matching & EU RED II/III GHG savings documentation vault.',
      id: 'Pencocokan spek musiman CFPP & vault dokumentasi penghematan emisi GHG EU RED.',
    },
  },
  {
    id: 'pome-oil',
    sector: 'biofuels',
    contactDivision: 'biofuels',
    hsCode: '2306.60',
    hsChapter: '23',
    name: { en: 'POME Oil (Palm Oil Mill Effluent Residue)', id: 'POME Oil (Residu Limbah Pabrik Kelapa Sawit)' },
    shortDesc: {
      en: 'Advanced waste oil residue recovered from palm oil mill ponds for HVO/biodiesel conversion.',
      id: 'Minyak residu hasil pengolahan kolam limbah pabrik sawit untuk bahan baku HVO/biodiesel.',
    },
    priority: 'core',
    specs: {
      en: ['FFA 35% – 70% (grade-specific)', 'MIU ≤ 2.0% – 3.0% max', 'Phosphorus & Metals reported', 'ISCC Annex IX Part A/B alignment'],
      id: ['FFA 35% – 70% (sesuai grade)', 'MIU ≤ maks 2,0% – 3,0%', 'Kadar Fosfor & Logam dilaporkan', 'Kesesuaian ISCC Annex IX Bagian A/B'],
    },
    packingModes: { en: '20\' Flexitank · Tanker Vessel', id: 'Flexitank 20\' · Kapal Tanker' },
    typicalMoq: { en: '200 – 3,000 MT / tranche', id: '200 – 3.000 MT / tranche' },
    primaryDocs: {
      en: ['ISCC Waste Origin & POS', 'Independent Lab COA', 'Bill of Lading & COO', 'Export Compliance / HS Verification', 'SDS'],
      id: ['POS & Asal Limbah ISCC', 'COA Lab Independen', 'Bill of Lading & COO', 'Kepatuhan Ekspor / Verifikasi HS', 'SDS'],
    },
    originHubs: ['Dumai', 'Belawan', 'Palembang', 'Port Klang'],
    demandHubs: ['Rotterdam', 'Singapore', 'Shanghai', 'Valencia'],
    inspectionStandards: ['SGS', 'Control Union', 'Intertek'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'belawan__chennai',
    osCapability: {
      en: 'Mill-by-mill waste traceability audit logs & regulatory HS-code alerts.',
      id: 'Log audit keterlusuran limbah per pabrik & notifikasi regulasi kode HS.',
    },
  },
  {
    id: 'wood-pellets',
    sector: 'biofuels',
    contactDivision: 'biofuels',
    hsCode: '4401.31',
    hsChapter: '44',
    name: { en: 'Wood Pellets (Industrial & ENplus A1/A2)', id: 'Pelet Kayu (Industri & ENplus A1/A2)' },
    shortDesc: {
      en: 'Densified biomass fuel pellets for utility co-firing in Japan/Korea/EU and residential heating.',
      id: 'Pelet biomassa padat untuk co-firing pembangkit listrik di Jepang/Korea/Eropa serta pemanas.',
    },
    priority: 'core',
    specs: {
      en: ['NCV ≥ 4,100 – 4,600 kcal/kg (ARB)', 'Ash ≤ 0.7% (ENplus A1) / ≤ 2.0% (Ind.)', 'Moisture ≤ 8%–10% · Diameter 6–8 mm', 'Durability ≥ 97.5% · Fines ≤ 1%'],
      id: ['NCV ≥ 4.100 – 4.600 kcal/kg (ARB)', 'Abu ≤ 0,7% (ENplus A1) / ≤ 2,0% (Ind.)', 'Kelembapan ≤ 8%–10% · Diameter 6–8 mm', 'Durabilitas ≥ 97,5% · Fines ≤ 1%'],
    },
    packingModes: { en: 'Handysize Bulk · 1 MT Jumbo Bag · 15 kg Bags (40\' HC)', id: 'Curah Handysize · Jumbo Bag 1 MT · Sak 15 kg (40\' HC)' },
    typicalMoq: { en: '500 MT (FCL) · 10,000+ MT (Bulk)', id: '500 MT (FCL) · 10.000+ MT (Curah)' },
    primaryDocs: {
      en: ['Lab COA (Calorific/Ash/Cl/S)', 'FSC / PEFC / SBP / SVLK (Origin)', 'Phytosanitary Certificate', 'COO & B/L', 'Fumigation (ISPM 15 pallets)'],
      id: ['COA Lab (Kalori/Abu/Cl/S)', 'FSC / PEFC / SBP / SVLK (Asal)', 'Sertifikat Fitosanitari', 'COO & B/L', 'Fumigasi (palet ISPM 15)'],
    },
    originHubs: ['Indonesia', 'Vietnam', 'Vancouver (CA)', 'US Southeast (Savannah)'],
    demandHubs: ['Tokyo', 'Busan', 'Rotterdam', 'Hamburg'],
    inspectionStandards: ['SGS', 'Control Union', 'Intertek'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'tokyo__vancouver',
    osCapability: {
      en: 'Sustainability certification tracking (SBP/FSC) & annual utility off-take tenders.',
      id: 'Pelacakan sertifikat keberlanjutan (SBP/FSC) & tender off-take utilitas tahunan.',
    },
  },
  {
    id: 'pks-biomass',
    sector: 'biofuels',
    contactDivision: 'biofuels',
    hsCode: '2306.90',
    hsChapter: '23',
    name: { en: 'Palm Kernel Shell (PKS — Biomass Fuel)', id: 'Cangkang Kelapa Sawit (PKS — Bahan Bakar Biomassa)' },
    shortDesc: {
      en: 'Screened, low-moisture palm kernel shells used for renewable power generation across East Asia.',
      id: 'Cangkang kelapa sawit tersaring berkadar air rendah untuk pembangkit listrik biomassa di Asia Timur.',
    },
    priority: 'core',
    specs: {
      en: ['NCV ≥ 3,800 – 4,100 kcal/kg (ARB)', 'Total Moisture ≤ 15%–20%', 'Ash ≤ 3%–5% · Sulphur ≤ 0.1%', 'Foreign matter ≤ 1%–2%'],
      id: ['NCV ≥ 3.800 – 4.100 kcal/kg (ARB)', 'Total Moisture ≤ 15%–20%', 'Abu ≤ 3%–5% · Sulfur ≤ 0,1%', 'Benda asing ≤ 1%–2%'],
    },
    packingModes: { en: 'Handysize / Supramax Dry Bulk · 1 MT Jumbo Bags', id: 'Curah Kering Handysize / Supramax · Jumbo Bag 1 MT' },
    typicalMoq: { en: '5,000 – 20,000 MT / vessel', id: '5.000 – 20.000 MT / pengapalan' },
    primaryDocs: {
      en: ['COA (NCV/Ash/Cl/TM)', 'Phytosanitary Certificate', 'COO & Export Allocation', 'GGL / RSPO / Sustainability Note', 'Draft Survey & B/L'],
      id: ['COA (NCV/Abu/Cl/TM)', 'Sertifikat Fitosanitari', 'COO & Alokasi Ekspor', 'GGL / RSPO / Catatan Keberlanjutan', 'Draft Survey & B/L'],
    },
    originHubs: ['Dumai', 'Belawan', 'Palembang', 'Port Klang'],
    demandHubs: ['Tokyo', 'Busan', 'Kaohsiung', 'Singapore'],
    inspectionStandards: ['SGS', 'Sucofindo', 'Carsurin'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'dumai__singapore',
    osCapability: {
      en: 'Stockpile moisture audits, Japanese FIT sustainability docs & laycan scheduling.',
      id: 'Audit kadar air stockpile, dokumen keberlanjutan FIT Jepang & jadwal laycan.',
    },
  },

  // ===================== 05. AGRI & FOOD COMMODITIES =====================
  {
    id: 'green-coffee',
    sector: 'agriculture',
    contactDivision: 'agriculture',
    hsCode: '0901.11',
    hsChapter: '09',
    name: { en: 'Green Coffee Beans (Arabica & Robusta)', id: 'Biji Kopi Hijau (Arabika & Robusta)' },
    shortDesc: {
      en: 'Specialty & commercial-grade green coffee beans aligned with KBLI 46314 trade mandate (export-ready lots).',
      id: 'Biji kopi hijau specialty & komersial sesuai mandat KBLI 46314 untuk kebutuhan roaster & importir global.',
    },
    priority: 'core',
    specs: {
      en: ['Grade 1 / EK-1 / Specialty (SCAA 80+)', 'Moisture ≤ 12.0%–12.5%', 'Screen 16–18 · Low defect count', 'Natural, Washed, Honey, Wet-Hulled'],
      id: ['Grade 1 / EK-1 / Specialty (SCAA 80+)', 'Kelembapan ≤ 12,0%–12,5%', 'Screen 16–18 · Cacat rendah', 'Proses Natural, Washed, Honey, Giling Basah'],
    },
    packingModes: { en: '20\' FCL (~18–19.2 MT) Jute + GrainPro Bags', id: 'FCL 20\' (~18–19,2 MT) Karung Goni + GrainPro' },
    typicalMoq: { en: '1 × 20\' FCL (300–320 bags × 60 kg)', id: '1 × FCL 20\' (300–320 karung × 60 kg)' },
    primaryDocs: {
      en: ['ICO Certificate of Origin', 'Phytosanitary Certificate', 'Cupping & Moisture COA', 'EUDR Deforestation Traceability (EU)', 'Bill of Lading & Weight Cert'],
      id: ['Sertifikat Asal ICO', 'Sertifikat Fitosanitari', 'COA Cupping & Kelembapan', 'Keterlusuran Bebas Deforestasi EUDR (EU)', 'Bill of Lading & Berat'],
    },
    originHubs: ['Belawan (ID)', 'Surabaya (ID)', 'Ho Chi Minh (VN)', 'Santos (BR)', 'Mombasa (KE)'],
    demandHubs: ['Rotterdam', 'Hamburg', 'New York', 'Tokyo', 'Dubai'],
    inspectionStandards: ['SGS', 'Sucofindo', 'Control Union'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'jakarta__hamburg',
    specTemplateId: 'spices-agri',
    osCapability: {
      en: 'Harvest-lot traceability (EUDR geo-polygons), sample cupping approvals & forward contracts.',
      id: 'Keterlusuran lot panen (geo-polygon EUDR), persetujuan sampel cupping & kontrak forward.',
    },
  },
  {
    id: 'cocoa-beans',
    sector: 'agriculture',
    contactDivision: 'agriculture',
    hsCode: '1801.00',
    hsChapter: '18',
    name: { en: 'Cocoa Beans & Cocoa Butter (HS 1804)', id: 'Biji Kakao & Lemak Kakao (HS 1804)' },
    shortDesc: {
      en: 'Fermented/unfermented cocoa beans, liquor, and deodorized cocoa butter aligned with KBLI 46314.',
      id: 'Biji kakao fermentasi/non-fermentasi, pasta kakao, dan cocoa butter sesuai mandat KBLI 46314.',
    },
    priority: 'expansion',
    specs: {
      en: ['Bean Count ≤ 100–110 / 100g', 'Moisture ≤ 7.5% · Mould ≤ 3%', 'FFA ≤ 1.75% (Cocoa Butter)', 'Fermentation ≥ 75% (Grade I)'],
      id: ['Bean Count ≤ 100–110 / 100g', 'Kelembapan ≤ 7,5% · Jamur ≤ 3%', 'FFA ≤ 1,75% (Cocoa Butter)', 'Fermentasi ≥ 75% (Grade I)'],
    },
    packingModes: { en: '20\'/40\' FCL Jute Bags · 25 kg Cartons (Butter)', id: 'FCL 20\'/40\' Karung Goni · Karton 25 kg (Butter)' },
    typicalMoq: { en: '12.5 – 25 MT (1 × 20\' FCL)', id: '12,5 – 25 MT (1 × FCL 20\')' },
    primaryDocs: {
      en: ['COA & Cut-Test Report', 'Phytosanitary & Fumigation', 'EUDR Traceability & COO', 'Health Cert (Butter)', 'Bill of Lading'],
      id: ['COA & Laporan Cut-Test', 'Fitosanitari & Fumigasi', 'Keterlusuran EUDR & COO', 'Sertifikat Kesehatan (Butter)', 'Bill of Lading'],
    },
    originHubs: ['Makassar (ID)', 'Lagos / West Africa', 'Callao (PE)', 'Guayaquil (EC)'],
    demandHubs: ['Rotterdam', 'Antwerp', 'New York', 'Singapore', 'Shanghai'],
    inspectionStandards: ['SGS', 'Control Union', 'Sucofindo'],
    incoterms: ['FOB', 'CIF'],
    defaultRouteKey: 'makassar__hochiminh',
    osCapability: {
      en: 'Cut-test grading logs, EUDR farm polygon storage & forward price fixing.',
      id: 'Log uji cut-test, penyimpanan poligon kebun EUDR & kontrak penetapan harga forward.',
    },
  },
  {
    id: 'rbd-palm-oil',
    sector: 'agriculture',
    contactDivision: 'agriculture',
    hsCode: '1511.90',
    hsChapter: '15',
    name: { en: 'Refined Palm Oil & Olein (RBDPO / CP10 / CP8)', id: 'Minyak Sawit Rafinasi & Olein (RBDPO / CP10 / CP8)' },
    shortDesc: {
      en: 'Edible vegetable oil grades for food manufacturers, retail bottlers, and regional distributors.',
      id: 'Minyak nabati pangan untuk produsen makanan, industri pengemasan ritel, dan distributor regional.',
    },
    priority: 'core',
    specs: {
      en: ['FFA ≤ 0.1% max · M&I ≤ 0.1%', 'Color 3.0 R max (5.25" Lovibond)', 'Cloud Point ≤ 10°C (CP10) / 8°C (CP8)', 'Iodine Value ≥ 56 (Olein)'],
      id: ['FFA ≤ maks 0,1% · M&I ≤ 0,1%', 'Warna maks 3,0 R (Lovibond 5,25")', 'Cloud Point ≤ 10°C (CP10) / 8°C (CP8)', 'Iodine Value ≥ 56 (Olein)'],
    },
    packingModes: { en: '20\' Flexitank · Jerrycans (18/20/25L) · Tanker', id: 'Flexitank 20\' · Jerigen (18/20/25L) · Tanker' },
    typicalMoq: { en: '1 × 20\' FCL (~20 MT) · 1,000+ MT Tanker', id: '1 × FCL 20\' (~20 MT) · Tanker 1.000+ MT' },
    primaryDocs: {
      en: ['Health / Sanitary Certificate', 'Halal Certificate (if required)', 'COA & Export Levy Clearance', 'RSPO / ISPO Note', 'Bill of Lading & COO'],
      id: ['Sertifikat Kesehatan / Sanitasi', 'Sertifikat Halal (bila diminta)', 'COA & Izin Pungutan Ekspor', 'Catatan RSPO / ISPO', 'Bill of Lading & COO'],
    },
    originHubs: ['Dumai', 'Belawan', 'Jakarta', 'Port Klang'],
    demandHubs: ['Karachi', 'Mumbai', 'Chittagong', 'Mombasa', 'Lagos', 'Dubai'],
    inspectionStandards: ['SGS', 'Intertek', 'Sucofindo'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'belawan__karachi',
    osCapability: {
      en: 'Export-duty tracking, private-label jerrycan packaging & multi-destination schedules.',
      id: 'Pemantauan bea/pungutan ekspor, kemasan jerigen OEM & jadwal multi-pelabuhan.',
    },
  },
  {
    id: 'spices-pepper-cloves',
    sector: 'agriculture',
    contactDivision: 'agriculture',
    hsCode: '0904.11',
    hsChapter: '09',
    name: { en: 'Pepper, Cloves, Nutmeg & Cinnamon', id: 'Lada, Cengkeh, Pala & Kayu Manis' },
    shortDesc: {
      en: 'Export-grade dried whole spices cleaned and lab-tested for food-safety, moisture, and essential-oil specs.',
      id: 'Rempah kering utuh standar ekspor yang dibersihkan dan diuji lab keamanan pangan & minyak atsiri.',
    },
    priority: 'core',
    specs: {
      en: ['Black Pepper 500–550 g/L (ASTA)', 'Moisture ≤ 12.0%–13.5% · Admixture ≤ 1%', 'Aflatoxin & Ochratoxin EU-compliant', 'Steam-sterilized option on request'],
      id: ['Lada Hitam 500–550 g/L (ASTA)', 'Kelembapan ≤ 12,0%–13,5% · Kotoran ≤ 1%', 'Aflatoksin & Okratoksin sesuai batas EU', 'Opsi sterilisasi uap sesuai permintaan'],
    },
    packingModes: { en: '20\' FCL (~13–15 MT) · 40\' HC (~25 MT) PP/Kraft', id: 'FCL 20\' (~13–15 MT) · 40\' HC (~25 MT) PP/Kraft' },
    typicalMoq: { en: '5 – 15 MT (LCL/20\' FCL mixed allowed)', id: '5 – 15 MT (opsi konsolidasi LCL/FCL 20\')' },
    primaryDocs: {
      en: ['Phytosanitary Certificate', 'Lab COA (Micro, Pesticide, Aflatoxin)', 'COO & Fumigation Cert', 'Health Certificate', 'Packing List & B/L'],
      id: ['Sertifikat Fitosanitari', 'COA Lab (Mikro, Pestisida, Aflatoksin)', 'COO & Sertifikat Fumigasi', 'Sertifikat Kesehatan', 'Packing List & B/L'],
    },
    originHubs: ['Palembang', 'Belawan', 'Makassar', 'Ho Chi Minh', 'Colombo'],
    demandHubs: ['Rotterdam', 'Hamburg', 'New York', 'Dubai', 'Mumbai'],
    inspectionStandards: ['SGS', 'Eurofins', 'Sucofindo'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'belawan__colombo',
    specTemplateId: 'spices-agri',
    osCapability: {
      en: 'EU pesticide-residue compliance checks & consolidated multi-spice container loading.',
      id: 'Verifikasi residu pestisida standar EU & konsolidasi kontainer multi-rempah.',
    },
  },
  {
    id: 'desiccated-coconut',
    sector: 'agriculture',
    contactDivision: 'agriculture',
    hsCode: '0801.11',
    hsChapter: '08',
    name: { en: 'Desiccated Coconut & Copra (HS 1203)', id: 'Kelapa Parut Kering (DC) & Kopra (HS 1203)' },
    shortDesc: {
      en: 'High-fat and low-fat desiccated coconut for bakeries/confectionery plus industrial copra for oil mills.',
      id: 'Kelapa parut kering high-fat/low-fat untuk industri roti/makanan serta kopra untuk pabrik minyak.',
    },
    priority: 'expansion',
    specs: {
      en: ['Fat ≥ 62%–65% (High-Fat) / 45% (Low-Fat)', 'Moisture ≤ 3.0% · FFA ≤ 0.3%', 'Fine / Medium Grade · SO₂ free option', 'E.coli & Salmonella Absent/25g'],
      id: ['Lemak ≥ 62%–65% (High-Fat) / 45% (Low-Fat)', 'Kelembapan ≤ 3,0% · FFA ≤ 0,3%', 'Grade Fine / Medium · Opsi bebas SO₂', 'Negatif E.coli & Salmonella/25g'],
    },
    packingModes: { en: '40\' HC (~25–26 MT) in 25 kg Multi-Wall Kraft Bags', id: 'FCL 40\' HC (~25–26 MT) Sak Kraft 25 kg Multi-Lapis' },
    typicalMoq: { en: '1 × 20\' FCL (~12.5 MT) or 40\' HC (~26 MT)', id: '1 × FCL 20\' (~12,5 MT) atau 40\' HC (~26 MT)' },
    primaryDocs: {
      en: ['Food-Safety COA (Microbiology)', 'Health & Phytosanitary Cert', 'Halal / Kosher (if required)', 'HACCP / ISO 22000 Factory Copy', 'COO & B/L'],
      id: ['COA Keamanan Pangan (Mikrobiologi)', 'Sertifikat Kesehatan & Fitosanitari', 'Halal / Kosher (bila diminta)', 'Salinan HACCP / ISO 22000 Pabrik', 'COO & B/L'],
    },
    originHubs: ['Bitung (ID)', 'Jakarta', 'Manila (PH)', 'Colombo (LK)'],
    demandHubs: ['Dubai', 'Jeddah', 'Rotterdam', 'Sydney', 'Istanbul'],
    inspectionStandards: ['SGS', 'Intertek', 'Sucofindo'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'bitung__bangkok',
    osCapability: {
      en: 'Food-safety certificate renewal tracking & retail/industrial buyer matching.',
      id: 'Pelacakan masa berlaku sertifikat pangan & pencocokan buyer ritel/industri.',
    },
  },
  {
    id: 'cashew-nuts',
    sector: 'agriculture',
    contactDivision: 'agriculture',
    hsCode: '0801.32',
    hsChapter: '08',
    name: { en: 'Cashew Nuts (Shelled Kernels & RCN)', id: 'Kacang Mete (Kupas W180–W450 & Gelondong)' },
    shortDesc: {
      en: 'Export-graded cashew kernels (W180/W240/W320) and raw cashew nuts (RCN) sourced across Asia and Africa.',
      id: 'Kacang mete kupas (W180/W240/W320) dan gelondong (RCN) dari sentra produksi Asia & Afrika.',
    },
    priority: 'expansion',
    specs: {
      en: ['Kernels W180 / W240 / W320 / W450', 'Moisture ≤ 5% (Kernel) · ≤ 9% (RCN)', 'RCN KOR 46–52 lbs / 80 kg bag', 'Vacuum-packed tin/PE bags'],
      id: ['Kernel W180 / W240 / W320 / W450', 'Kelembapan ≤ 5% (Kernel) · ≤ 9% (RCN)', 'KOR RCN 46–52 lbs / karung 80 kg', 'Kemasan vakum kaleng/plastik PE'],
    },
    packingModes: { en: '20\'/40\' FCL (Cartons 22.68 kg / Jute 80 kg)', id: 'FCL 20\'/40\' (Karton 22,68 kg / Goni 80 kg)' },
    typicalMoq: { en: '1 × 20\' FCL (~15–16 MT)', id: '1 × FCL 20\' (~15–16 MT)' },
    primaryDocs: {
      en: ['COA / KOR Out-turn Report (RCN)', 'Phytosanitary & Fumigation', 'Health / Allergen Cert', 'COO & B/L', 'BRC / HACCP Factory Copy'],
      id: ['COA / Laporan KOR Out-turn (RCN)', 'Fitosanitari & Fumigasi', 'Sertifikat Kesehatan / Alergen', 'COO & B/L', 'Salinan BRC / HACCP Pabrik'],
    },
    originHubs: ['Ho Chi Minh', 'Mombasa (East Africa)', 'Lagos (West Africa)', 'Makassar'],
    demandHubs: ['Mumbai', 'Rotterdam', 'New York', 'Dubai', 'Tokyo'],
    inspectionStandards: ['SGS', 'Control Union', 'Intertek'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'mumbai__mombasa',
    osCapability: {
      en: 'Seasonal harvest calendars, KOR cut-test audits & direct processor verification.',
      id: 'Kalender panen musiman, audit cut-test KOR & verifikasi pabrik pengolah langsung.',
    },
  },

  // ===================== 06. INDUSTRIAL CHEMICALS =====================
  {
    id: 'caustic-soda',
    sector: 'chemicals',
    contactDivision: 'strategic',
    hsCode: '2815.12',
    hsChapter: '28',
    name: { en: 'Caustic Soda (Liquid 48–50% & Flakes 99%)', id: 'Caustic Soda (Cair 48–50% & Flakes 99%)' },
    shortDesc: {
      en: 'Sodium hydroxide (NaOH) for alumina refining, HPAL nickel, pulp & paper, textiles, and water neutralization.',
      id: 'Natrium hidroksida (NaOH) untuk pemurnian alumina, HPAL nikel, kertas, tekstil, dan pengolahan air.',
    },
    priority: 'core',
    specs: {
      en: ['Liquid NaOH 48%–50% (Membrane Grade)', 'Flakes / Pearls NaOH ≥ 99.0%', 'NaCl ≤ 0.03% · Fe₂O₃ ≤ 0.003%', 'UN 1824 / UN 1823 DG Class 8'],
      id: ['NaOH Cair 48%–50% (Grade Membran)', 'Flakes / Pearls NaOH ≥ 99,0%', 'NaCl ≤ 0,03% · Fe₂O₃ ≤ 0,003%', 'UN 1824 / UN 1823 DG Kelas 8'],
    },
    packingModes: { en: 'Chemical Tanker · ISO Tank · 25 kg Bags (Flakes)', id: 'Tanker Kimia · ISO Tank · Sak 25 kg (Flakes)' },
    typicalMoq: { en: '24 MT (1 × 20\' Flakes) · 3,000+ MT (Liquid)', id: '24 MT (1 × 20\' Flakes) · 3.000+ MT (Cair)' },
    primaryDocs: {
      en: ['Manufacturer COA', 'SDS (16-Section GHS)', 'IMDG Dangerous Goods Declaration', 'COO & Export Compliance', 'Bill of Lading'],
      id: ['COA Produsen', 'SDS (16 Bagian GHS)', 'Deklarasi Barang Berbahaya IMDG', 'COO & Kepatuhan Ekspor', 'Bill of Lading'],
    },
    originHubs: ['Qingdao', 'Shanghai', 'Busan', 'Saudi Arabia / UAE', 'Houston'],
    demandHubs: ['Jakarta', 'Morowali', 'Fremantle', 'Durban', 'Mundra'],
    inspectionStandards: ['SGS', 'Intertek', 'Bureau Veritas'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'jakarta__shanghai',
    osCapability: {
      en: 'DG Class 8 carrier acceptance checks & smelter term-contract demand aggregation.',
      id: 'Verifikasi penerimaan DG Kelas 8 di pelayaran & agregasi kontrak smelter.',
    },
  },
  {
    id: 'sulfuric-acid',
    sector: 'chemicals',
    contactDivision: 'strategic',
    hsCode: '2807.00',
    hsChapter: '28',
    name: { en: 'Sulfuric Acid (Industrial 98%)', id: 'Asam Sulfat (Industri 98%)' },
    shortDesc: {
      en: 'Commercial bulk sulfuric acid supporting HPAL battery-nickel plants, fertilizers, and mining operations.',
      id: 'Asam sulfat curah komersial untuk pabrik HPAL nikel baterai, pupuk, dan industri pertambangan.',
    },
    priority: 'specialist',
    specs: {
      en: ['H₂SO₄ ≥ 98.0% wt (Smelter/Sulphur-burn)', 'Fe ≤ 50–100 ppm · Low As/Hg', 'Colorless to light amber', 'UN 1830 DG Class 8'],
      id: ['H₂SO₄ ≥ 98,0% wt (Smelter/Belerang)', 'Fe ≤ 50–100 ppm · As/Hg rendah', 'Jernih hingga kuning pucat', 'UN 1830 DG Kelas 8'],
    },
    packingModes: { en: 'Dedicated Acid Tanker (Stainless/Lined)', id: 'Tanker Asam Khusus (Stainless/Lapisan Anti-Korosi)' },
    typicalMoq: { en: '5,000 – 25,000 MT / voyage', id: '5.000 – 25.000 MT / pengapalan' },
    primaryDocs: {
      en: ['Lab COA', 'GHS SDS & Emergency Response Plan', 'IMDG / IBC Code Certificate', 'COO & End-User Declaration', 'B/L'],
      id: ['COA Lab', 'SDS GHS & Rencana Tanggap Darurat', 'Sertifikat IMDG / IBC Code', 'COO & Deklarasi End-User', 'B/L'],
    },
    originHubs: ['Tokyo / Japan', 'Busan / Korea', 'China', 'Oman / GCC'],
    demandHubs: ['Morowali', 'Mundra', 'Durban', 'Callao'],
    inspectionStandards: ['SGS', 'Intertek', 'Saybolt'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'morowali__qingdao',
    osCapability: {
      en: 'Tanker availability radar & dual-use/end-user compliance screening.',
      id: 'Pemetaan ketersediaan tanker asam & skrining kepatuhan end-user.',
    },
  },
  {
    id: 'methanol',
    sector: 'chemicals',
    contactDivision: 'energy',
    hsCode: '2905.11',
    hsChapter: '29',
    name: { en: 'Methanol (IMPCA Grade · Industrial)', id: 'Metanol (Grade IMPCA · Industri)' },
    shortDesc: {
      en: 'Chemical & marine-fuel feedstock essential for biodiesel transesterification, formaldehyde, and plastics.',
      id: 'Bahan baku kimia & bahan bakar kapal yang vital untuk transesterifikasi biodiesel, resin, dan plastik.',
    },
    priority: 'expansion',
    specs: {
      en: ['Purity ≥ 99.85% wt (IMPCA spec)', 'Water ≤ 0.10% wt · Acetone ≤ 30 ppm', 'Specific Gravity @20°C: 0.791–0.793', 'UN 1230 Flammable / Toxic'],
      id: ['Kemurnian ≥ 99,85% wt (spek IMPCA)', 'Air ≤ 0,10% wt · Aseton ≤ 30 ppm', 'Berat Jenis @20°C: 0,791–0,793', 'UN 1230 Mudah Terbakar / Toksik'],
    },
    packingModes: { en: 'Chemical Parcel Tanker · ISO Tank', id: 'Tanker Kimia Parsel · ISO Tank' },
    typicalMoq: { en: '500 – 10,000 MT / tranche', id: '500 – 10.000 MT / tranche' },
    primaryDocs: {
      en: ['IMPCA Lab COA', 'SGS Load & Wall-Wash Test', 'SDS (GHS)', 'COO & Import Permit', 'Bill of Lading'],
      id: ['COA Lab IMPCA', 'Uji Muat & Wall-Wash SGS', 'SDS (GHS)', 'COO & Izin Impor', 'Bill of Lading'],
    },
    originHubs: ['Malaysia', 'Indonesia', 'Oman (Sohar)', 'Saudi Arabia', 'Houston'],
    demandHubs: ['Dumai', 'Singapore', 'Shanghai', 'Rotterdam', 'Mumbai'],
    inspectionStandards: ['SGS', 'Intertek', 'Saybolt'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'singapore__dubai',
    osCapability: {
      en: 'Wall-wash cleanliness certification & green-methanol traceability extensions.',
      id: 'Sertifikasi kebersihan tangki wall-wash & pelacakan metanol hijau.',
    },
  },
  {
    id: 'urea-npk',
    sector: 'chemicals',
    contactDivision: 'agriculture',
    hsCode: '3102.10',
    hsChapter: '31',
    name: { en: 'Urea (Prilled / Granular 46% N) & NPK', id: 'Urea (Prilled / Granular 46% N) & NPK' },
    shortDesc: {
      en: 'Agricultural nitrogen and compound fertilizers supporting large-scale plantation and crop production.',
      id: 'Pupuk nitrogen dan pupuk majemuk NPK untuk mendukung perkebunan dan produksi pangan berskala besar.',
    },
    priority: 'expansion',
    specs: {
      en: ['Nitrogen (N) ≥ 46.0% (Urea)', 'Biuret ≤ 1.0% · Moisture ≤ 0.5%', 'Granular 2–4 mm / Prilled 1–2.5 mm', 'NPK blends e.g. 15-15-15 / 16-16-16'],
      id: ['Nitrogen (N) ≥ 46,0% (Urea)', 'Biuret ≤ 1,0% · Kelembapan ≤ 0,5%', 'Granular 2–4 mm / Prilled 1–2,5 mm', 'Varian NPK mis. 15-15-15 / 16-16-16'],
    },
    packingModes: { en: 'Supramax Bulk · 50 kg PP Bags · 1 MT FIBC', id: 'Curah Supramax · Sak PP 50 kg · FIBC 1 MT' },
    typicalMoq: { en: '5,000 – 45,000 MT / tender', id: '5.000 – 45.000 MT / tender' },
    primaryDocs: {
      en: ['Lab COA (N/Biuret/Moisture/Size)', 'COO & Export Allocation', 'Non-Hazardous Cert (Urea)', 'Bill of Lading & Draft Survey', 'Phytosanitary (if required)'],
      id: ['COA Lab (N/Biuret/Moisture/Ukuran)', 'COO & Alokasi Ekspor', 'Sertifikat Non-Berbahaya (Urea)', 'Bill of Lading & Draft Survey', 'Fitosanitari (bila diminta)'],
    },
    originHubs: ['Middle East (Sohar/Qatar)', 'Indonesia', 'China', 'Egypt (Port Said)'],
    demandHubs: ['Mumbai', 'Santos', 'Brisbane', 'Mombasa', 'Ho Chi Minh'],
    inspectionStandards: ['SGS', 'Intertek', 'Bureau Veritas'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'mundra__dubai',
    osCapability: {
      en: 'Seasonal planting-window tender matching & bulk discharge port planning.',
      id: 'Pencocokan tender musim tanam & perencanaan bongkar pelabuhan curah.',
    },
  },
  {
    id: 'glycerine',
    sector: 'chemicals',
    contactDivision: 'biofuels',
    hsCode: '2905.45',
    hsChapter: '29',
    name: { en: 'Refined & Crude Glycerine (80% / 99.7% USP)', id: 'Gliserin Murni & Mentah (80% / 99,7% USP)' },
    shortDesc: {
      en: 'Oleochemical co-product of biodiesel refining used in cosmetics, pharma, resins, and animal feed.',
      id: 'Produk samping oleokimia dari kilang biodiesel untuk kosmetik, farmasi, resin, dan pakan ternak.',
    },
    priority: 'expansion',
    specs: {
      en: ['Refined USP/Kosher ≥ 99.7% glycerol', 'Crude 80% min glycerol · Water ≤ 15%', 'Color ≤ 10 APHA (Refined)', 'Methanol ≤ 0.1% (Crude)'],
      id: ['Murni USP/Kosher ≥ 99,7% gliserol', 'Mentah min 80% gliserol · Air ≤ 15%', 'Warna ≤ 10 APHA (Murni)', 'Metanol ≤ 0,1% (Mentah)'],
    },
    packingModes: { en: '20\' Flexitank · IBC 1.25 MT · 250 kg Drums', id: 'Flexitank 20\' · IBC 1,25 MT · Drum 250 kg' },
    typicalMoq: { en: '20 – 200 MT (FCL Flexitank/Drums)', id: '20 – 200 MT (FCL Flexitank/Drum)' },
    primaryDocs: {
      en: ['COA (USP / Tech Grade)', 'Halal / Kosher / REACH (if applicable)', 'SDS', 'COO & Non-GMO Statement', 'Bill of Lading'],
      id: ['COA (USP / Tech Grade)', 'Halal / Kosher / REACH (bila berlaku)', 'SDS', 'COO & Pernyataan Non-GMO', 'Bill of Lading'],
    },
    originHubs: ['Dumai', 'Singapore', 'Malaysia', 'Santos (BR)', 'Rotterdam'],
    demandHubs: ['Shanghai', 'Mumbai', 'Rotterdam', 'Houston', 'Busan'],
    inspectionStandards: ['SGS', 'Intertek'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'dumai__singapore',
    osCapability: {
      en: 'Pharma/cosmetic document vault (GMP/REACH) & flexitank booking alignment.',
      id: 'Vault dokumen farmasi/kosmetik (GMP/REACH) & koordinasi booking flexitank.',
    },
  },
  {
    id: 'industrial-ethanol',
    sector: 'chemicals',
    contactDivision: 'biofuels',
    hsCode: '2207.20',
    hsChapter: '22',
    name: { en: 'Denatured & Fuel Ethanol (95%–99.8%)', id: 'Etanol Denaturasi & Bahan Bakar (95%–99,8%)' },
    shortDesc: {
      en: 'Industrial solvent and anhydrous bioethanol blends for chemical processing, coatings, and transport fuel.',
      id: 'Pelarut industri dan bioetanol anhidrat untuk industri kimia, cat/pelapis, dan bahan bakar.',
    },
    priority: 'specialist',
    specs: {
      en: ['Purity 95%–96% (Hydrous) / ≥99.5% (Anhyd.)', 'Water ≤ 0.3% (Anhydrous)', 'Specific Denaturant per buyer country', 'UN 1170 / DG Class 3'],
      id: ['Kemurnian 95%–96% / ≥99,5% (Anhidrat)', 'Air ≤ 0,3% (Anhidrat)', 'Denaturan sesuai aturan negara tujuan', 'UN 1170 / DG Kelas 3'],
    },
    packingModes: { en: 'ISO Tank · Chemical Tanker · Steel Drums', id: 'ISO Tank · Tanker Kimia · Drum Baja' },
    typicalMoq: { en: '100 – 5,000 MT / mandate', id: '100 – 5.000 MT / mandat' },
    primaryDocs: {
      en: ['Lab COA & Denaturing Proof', 'Excise / Import Permit (Destination)', 'SDS & IMDG DG Declaration', 'COO & Bill of Lading', 'ISCC (if fuel grade)'],
      id: ['COA Lab & Bukti Denaturasi', 'Izin Cukai / Impor (Negara Tujuan)', 'SDS & Deklarasi DG IMDG', 'COO & Bill of Lading', 'ISCC (bila grade bahan bakar)'],
    },
    originHubs: ['Santos (BR)', 'Houston (US)', 'Pakistan (Karachi)', 'Thailand'],
    demandHubs: ['Rotterdam', 'Tokyo', 'Busan', 'Singapore', 'Mumbai'],
    inspectionStandards: ['SGS', 'Intertek', 'Saybolt'],
    incoterms: ['FOB', 'CIF'],
    defaultRouteKey: 'rotterdam__santos',
    osCapability: {
      en: 'Destination excise/denaturant verification & DG Class 3 logistics routing.',
      id: 'Verifikasi aturan cukai/denaturan negara tujuan & rute logistik DG Kelas 3.',
    },
  },

  // ===================== 07. CONSTRUCTION & METALS =====================
  {
    id: 'cement-clinker',
    sector: 'industrial',
    contactDivision: 'minerals',
    hsCode: '2523.10',
    hsChapter: '25',
    name: { en: 'Cement Clinker & Ordinary Portland Cement', id: 'Klinker Semen & Semen Portland (OPC)' },
    shortDesc: {
      en: 'Bulk grey clinker and CEM I 42.5N/R bagged or jumbo-bagged cement for global infrastructure and grinding units.',
      id: 'Klinker abu-abu curah serta semen OPC CEM I 42.5N/R untuk unit penggilingan dan proyek infrastruktur.',
    },
    priority: 'core',
    specs: {
      en: ['OPC EN 197-1 CEM I 42.5N / 42.5R / 52.5N', 'Clinker C3S ≥ 55% · Free CaO ≤ 1.5%', 'Setting time & compressive strength ASTM/EN', 'LOI ≤ 3% · MgO ≤ 3.5%'],
      id: ['OPC EN 197-1 CEM I 42.5N / 42.5R / 52.5N', 'Klinker C3S ≥ 55% · Free CaO ≤ 1,5%', 'Waktu ikat & kuat tekan standar ASTM/EN', 'LOI ≤ 3% · MgO ≤ 3,5%'],
    },
    packingModes: { en: 'Supramax Bulk (Clinker) · 50 kg Sling / 1.5 MT FIBC', id: 'Curah Supramax (Klinker) · Sling 50 kg / FIBC 1,5 MT' },
    typicalMoq: { en: '10,000 – 50,000 MT / vessel', id: '10.000 – 50.000 MT / kapal' },
    primaryDocs: {
      en: ['EN/ASTM 28-Day Mill Test Cert', 'SGS Chemical/Physical COA', 'COO & Export Clearance', 'Bill of Lading & Draft Survey', 'Pre-Shipment Weight Cert'],
      id: ['Sertifikat Uji Pabrik 28 Hari EN/ASTM', 'COA Kimia/Fisik SGS', 'COO & Izin Ekspor', 'Bill of Lading & Draft Survey', 'Sertifikat Berat Pra-Kirim'],
    },
    originHubs: ['Vietnam', 'Indonesia', 'Oman / UAE', 'Turkey (Istanbul)'],
    demandHubs: ['Chittagong', 'Manila', 'Lagos', 'Brisbane', 'Houston'],
    inspectionStandards: ['SGS', 'Intertek', 'Bureau Veritas'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'singapore__chittagong',
    osCapability: {
      en: 'Grinding-mill off-take matching & port bagging/discharge rate planning.',
      id: 'Pencocokan off-take pabrik semen & perencanaan kapasitas bongkar/pengantongan.',
    },
  },
  {
    id: 'hrc-crc-steel',
    sector: 'industrial',
    contactDivision: 'minerals',
    hsCode: '7208.39',
    hsChapter: '72',
    name: { en: 'Hot-Rolled & Cold-Rolled Steel Coils (HRC/CRC)', id: 'Kumparan Baja HRC & CRC' },
    shortDesc: {
      en: 'Flat-rolled carbon steel coils for automotive stamping, pipe mills, shipbuilding, and fabrication.',
      id: 'Baja lembaran gulungan (HRC/CRC) untuk otomotif, pabrik pipa, perkapalan, dan fabrikasi.',
    },
    priority: 'expansion',
    specs: {
      en: ['Grades ASTM A36 / SS400 / S235JR / SPCC', 'HRC 1.6 – 16 mm · Width 1,000–2,000 mm', 'Coil weight 15–28 MT (eye horizontal/sky)', 'Full Mill Test Cert EN 10204 3.1'],
      id: ['Grade ASTM A36 / SS400 / S235JR / SPCC', 'HRC 1,6 – 16 mm · Lebar 1.000–2.000 mm', 'Berat coil 15–28 MT', 'Mill Test Certificate EN 10204 3.1'],
    },
    packingModes: { en: 'Breakbulk Geared Vessel · 20\' Heavy FCL (slit)', id: 'Kapal Breakbulk · FCL 20\' Berat (slit)' },
    typicalMoq: { en: '500 – 10,000 MT / mill lot', id: '500 – 10.000 MT / lot pabrik' },
    primaryDocs: {
      en: ['Mill Test Certificate (EN 10204 3.1)', 'Packing List (Coil Heat Numbers)', 'COO & Anti-Dumping/Tariff Check', 'SGS Pre-Shipment Tally', 'Bill of Lading'],
      id: ['Mill Test Certificate (EN 10204 3.1)', 'Packing List (Nomor Heat Coil)', 'COO & Cek Anti-Dumping/Tarif', 'Tally Pra-Kirim SGS', 'Bill of Lading'],
    },
    originHubs: ['Shanghai', 'Busan', 'Tokyo', 'Vietnam', 'India (Mundra)'],
    demandHubs: ['Jakarta', 'Ho Chi Minh', 'Rotterdam', 'Houston', 'Valencia'],
    inspectionStandards: ['SGS', 'Bureau Veritas', 'TÜV'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'shanghai__rotterdam',
    osCapability: {
      en: 'Destination anti-dumping/CBAM carbon-reporting checks & coil heat-number tracking.',
      id: 'Verifikasi bea anti-dumping/CBAM negara tujuan & pelacakan nomor heat coil.',
    },
  },
  {
    id: 'rebar-structural',
    sector: 'industrial',
    contactDivision: 'minerals',
    hsCode: '7214.20',
    hsChapter: '72',
    name: { en: 'Deformed Steel Rebar & Wire Rod', id: 'Besi Beton Ulir (Rebar) & Wire Rod' },
    shortDesc: {
      en: 'High-tensile reinforcing steel bars and mesh-grade wire rod conforming to ASTM/BS/JIS building codes.',
      id: 'Baja tulangan ulir berkekuatan tarik tinggi dan wire rod sesuai standar konstruksi ASTM/BS/JIS.',
    },
    priority: 'expansion',
    specs: {
      en: ['ASTM A615 Gr 60 / BS4449 B500B / JIS', 'Diameters 8 – 32 mm · Length 12 m', 'Bundled 2.0–2.5 MT tagged', 'Chemical & Tensile MTC included'],
      id: ['ASTM A615 Gr 60 / BS4449 B500B / JIS', 'Diameter 8 – 32 mm · Panjang 12 m', 'Bundel 2,0–2,5 MT berlabel', 'Dilengkapi MTC Kimia & Uji Tarik'],
    },
    packingModes: { en: 'Breakbulk Vessel · 40\' Open-Top / Flat', id: 'Kapal Breakbulk · Kontainer Open-Top 40\'' },
    typicalMoq: { en: '1,000 – 15,000 MT / project', id: '1.000 – 15.000 MT / proyek' },
    primaryDocs: {
      en: ['Mill Test Certificate (EN 10204 3.1)', 'Third-Party Tensile Lab Cert', 'COO & Product Conformity (SNI/SIRIM/SASO)', 'B/L & Tally Sheet', 'Packing List'],
      id: ['Mill Test Certificate (EN 10204 3.1)', 'Uji Tarik Lab Independen', 'COO & Sertifikasi Produk (SNI/SIRIM/SASO)', 'B/L & Tally Sheet', 'Packing List'],
    },
    originHubs: ['Turkey (Istanbul)', 'China', 'Malaysia', 'Oman', 'Vietnam'],
    demandHubs: ['Dubai', 'Jeddah', 'Lagos', 'Manila', 'New York'],
    inspectionStandards: ['SGS', 'Intertek', 'Bureau Veritas'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'jakarta__jeddah',
    osCapability: {
      en: 'Project bill-of-quantities (BOQ) multi-size scheduling & port-conformity document vaults.',
      id: 'Penjadwalan BOQ multi-diameter proyek & vault sertifikasi kesesuaian pelabuhan.',
    },
  },
  {
    id: 'bitumen',
    sector: 'industrial',
    contactDivision: 'energy',
    hsCode: '2713.20',
    hsChapter: '27',
    name: { en: 'Bitumen / Paving Asphalt (60/70 · 80/100)', id: 'Bitumen / Aspal Jalan (60/70 · 80/100)' },
    shortDesc: {
      en: 'Penetration-grade petroleum bitumen for highway paving, airport runways, and waterproofing membranes.',
      id: 'Aspal minyak grade penetrasi untuk pembangunan jalan raya, landasan bandara, dan waterproofing.',
    },
    priority: 'core',
    specs: {
      en: ['Penetration 60/70 or 80/100 (ASTM D5)', 'Softening Point 46°C – 56°C', 'Flash Point ≥ 230°C · Ductility ≥ 100 cm', 'Solubility in TCE ≥ 99.0%'],
      id: ['Penetrasi 60/70 atau 80/100 (ASTM D5)', 'Titik Lembek 46°C – 56°C', 'Flash Point ≥ 230°C · Daktilitas ≥ 100 cm', 'Kelarutan TCE ≥ 99,0%'],
    },
    packingModes: { en: '180/200 kg Steel Drums · 1 MT Jumbo Bag · Bitumen Tanker', id: 'Drum Baja 180/200 kg · Jumbo Bag 1 MT · Tanker Bitumen' },
    typicalMoq: { en: '100 MT (Drums/FCL) · 2,000+ MT (Tanker)', id: '100 MT (Drum/FCL) · 2.000+ MT (Tanker)' },
    primaryDocs: {
      en: ['ASTM Penetration Lab COA', 'SGS Drum/Tanker Inspection', 'COO (Sanctions-Checked)', 'SDS', 'Bill of Lading'],
      id: ['COA Lab Penetrasi ASTM', 'Inspeksi Drum/Tanker SGS', 'COO (Lolos Cek Sanksi)', 'SDS', 'Bill of Lading'],
    },
    originHubs: ['Singapore', 'Dubai / GCC', 'Bahrain', 'South Korea (Busan)', 'China'],
    demandHubs: ['Jakarta', 'Mombasa', 'Lagos', 'Chittagong', 'Manila'],
    inspectionStandards: ['SGS', 'Intertek', 'Bureau Veritas'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'jakarta__mombasa',
    osCapability: {
      en: 'Origin sanctions compliance screening & heated-bitumen vessel availability.',
      id: 'Skrining kepatuhan sanksi negara asal & ketersediaan kapal tanker bitumen panas.',
    },
  },
  {
    id: 'aluminum-profiles',
    sector: 'industrial',
    contactDivision: 'minerals',
    hsCode: '7604.29',
    hsChapter: '76',
    name: { en: 'Aluminum Billets, Ingots & Extrusion Profiles', id: 'Billet, Ingot & Profil Ekstrusi Aluminium' },
    shortDesc: {
      en: 'Primary aluminum ingots (P1020), 6063 extrusion billets, and solar-frame / architectural profiles.',
      id: 'Ingot aluminium primer (P1020), billet ekstrusi 6063, serta profil rangka surya/arsitektur.',
    },
    priority: 'expansion',
    specs: {
      en: ['Ingot Al ≥ 99.7% (P1020) · Billet 6063/6061', 'Extrusion custom dies & anodized/powder coat', 'Mill tolerances ASTM B221 / EN 755', 'Low-carbon smelter docs optional'],
      id: ['Ingot Al ≥ 99,7% (P1020) · Billet 6063/6061', 'Ekstrusi cetakan khusus, anodize/powder coat', 'Toleransi pabrik ASTM B221 / EN 755', 'Opsi dokumen smelter rendah karbon'],
    },
    packingModes: { en: '20\'/40\' FCL (Secured Bundles / Wooden Crates)', id: 'FCL 20\'/40\' (Bundel / Peti Kayu)' },
    typicalMoq: { en: '15 – 500 MT (per die/alloy)', id: '15 – 500 MT (per profil/paduan)' },
    primaryDocs: {
      en: ['Alloy Chemical COA / MTC', 'Dimensional QA Report', 'COO & Tariff Origin Cert', 'ISPM 15 Crating Cert', 'Bill of Lading'],
      id: ['COA Kimia Paduan / MTC', 'Laporan QA Dimensi', 'COO & Sertifikat Asal Tarif', 'Sertifikat Peti ISPM 15', 'Bill of Lading'],
    },
    originHubs: ['Malaysia', 'China (Qingdao)', 'UAE (Dubai)', 'Indonesia', 'Australia'],
    demandHubs: ['Rotterdam', 'Los Angeles', 'Tokyo', 'Sydney', 'Hamburg'],
    inspectionStandards: ['SGS', 'Intertek', 'TÜV'],
    incoterms: ['FOB', 'CIF', 'DDP (Select)'],
    defaultRouteKey: 'shenzhen__losangeles',
    osCapability: {
      en: 'Custom CAD drawing RFQ uploads & alloy premium (MJP/Rotterdam) linking.',
      id: 'Unggah gambar CAD khusus pada RFQ & acuan premi paduan aluminium.',
    },
  },

  // ===================== 08. PACKAGING & STRATEGIC SUPPLIES =====================
  {
    id: 'fibc-jumbo-bags',
    sector: 'packaging',
    contactDivision: 'strategic',
    hsCode: '6305.32',
    hsChapter: '63',
    name: { en: 'FIBC Jumbo Bags (Bulk Bags 500–2,000 kg)', id: 'Jumbo Bag FIBC (Karung Curah 500–2.000 kg)' },
    shortDesc: {
      en: 'Heavy-duty woven PP flexible intermediate bulk containers (Type A/B/C/UN) for minerals, chemicals, charcoal, and agri.',
      id: 'Wadah curah fleksibel PP tenun (Tipe A/B/C/UN) untuk mineral, kimia, arang, dan produk pertanian.',
    },
    priority: 'core',
    specs: {
      en: ['SWL 500 – 2,000 kg · SF 5:1 / 6:1', 'UV-stabilized virgin PP · optional PE liner', '4-loop, baffle (Q-bag), spout top/bottom', 'Food-grade / UN certified options'],
      id: ['SWL 500 – 2.000 kg · SF 5:1 / 6:1', 'PP murni tahan UV · opsi liner PE dalam', '4-loop, baffle (Q-bag), cerat atas/bawah', 'Opsi food-grade / sertifikasi UN'],
    },
    packingModes: { en: '40\' HC (~8,000 – 15,000 bags compressed bales)', id: 'FCL 40\' HC (~8.000 – 15.000 tas dalam bal pres)' },
    typicalMoq: { en: '1 × 20\' FCL (~4,000 bags)', id: '1 × FCL 20\' (~4.000 tas)' },
    primaryDocs: {
      en: ['ISO 21898 Load/Drop Test Cert', 'UN Packing Cert (if DG)', 'Food-Contact Cert (if agri)', 'COO & Packing List', 'Bill of Lading'],
      id: ['Sertifikat Uji Beban ISO 21898', 'Sertifikat Kemasan UN (bila DG)', 'Sertifikat Kontak Pangan (bila agri)', 'COO & Packing List', 'Bill of Lading'],
    },
    originHubs: ['Vietnam', 'India (Mundra)', 'China', 'Indonesia', 'Turkey'],
    demandHubs: ['Jakarta', 'Dubai', 'Rotterdam', 'Houston', 'Fremantle'],
    inspectionStandards: ['SGS', 'Intertek', 'Labortest'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'jakarta__singapore',
    osCapability: {
      en: 'Custom spec configurator & recurring plant packaging call-off contracts.',
      id: 'Konfigurator spesifikasi ukuran khusus & kontrak pasokan kemasan rutin pabrik.',
    },
  },
  {
    id: 'pp-kraft-sacks',
    sector: 'packaging',
    contactDivision: 'strategic',
    hsCode: '4819.30',
    hsChapter: '48',
    name: { en: 'Multi-Wall Kraft & PP Woven Export Sacks', id: 'Sak Kraft Multi-Lapis & Karung Tenun PP' },
    shortDesc: {
      en: 'Printed 10–50 kg valve and open-mouth sacks for cement, charcoal, spices, fertilizers, and desiccated coconut.',
      id: 'Sak cetak 10–50 kg model valve/mulut terbuka untuk semen, arang, rempah, pupuk, dan kelapa kering.',
    },
    priority: 'core',
    specs: {
      en: ['2–4 ply extensible kraft (70–90 gsm) + PE', 'BOPP laminated PP woven option', 'Up to 6–8 color flexo/gravure printing', 'Anti-slip & micro-perforated options'],
      id: ['Kraft 2–4 lapis (70–90 gsm) + liner PE', 'Opsi PP woven laminasi BOPP', 'Cetak hingga 6–8 warna flexo/gravure', 'Opsi anti-slip & mikro-perforasi'],
    },
    packingModes: { en: '40\' HC Palletized or Compressed Bales', id: 'FCL 40\' HC Berpalet atau Bal Pres' },
    typicalMoq: { en: '50,000 – 100,000 pcs per print SKU', id: '50.000 – 100.000 lembar per SKU cetak' },
    primaryDocs: {
      en: ['Burst/Tensile Strength QA Report', 'Artwork Approval Proof', 'Food-Safe Ink Cert (if F&B)', 'COO & Packing List', 'Bill of Lading'],
      id: ['Laporan QA Uji Tarik/Sobek', 'Bukti Persetujuan Desain Cetak', 'Sertifikat Tinta Aman Pangan (bila F&B)', 'COO & Packing List', 'Bill of Lading'],
    },
    originHubs: ['Indonesia', 'Vietnam', 'China', 'India'],
    demandHubs: ['Dubai', 'Jeddah', 'Mombasa', 'Manila', 'Rotterdam'],
    inspectionStandards: ['SGS', 'Intertek'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'semarang__portklang',
    osCapability: {
      en: 'SKU artwork revision locking & synchronized delivery alongside commodity orders.',
      id: 'Penguncian revisi artwork SKU & sinkronisasi pengiriman dengan jadwal komoditas.',
    },
  },
  {
    id: 'master-cartons',
    sector: 'packaging',
    contactDivision: 'strategic',
    hsCode: '4819.10',
    hsChapter: '48',
    name: { en: 'Corrugated Export Master Cartons (OEM)', id: 'Dus Karton Ekspor Bergelombang (OEM)' },
    shortDesc: {
      en: 'Moisture-resistant 5-ply / 7-ply double-wall master cartons engineered for charcoal briquettes and F&B containers.',
      id: 'Dus master 5-ply / 7-ply tahan lembap yang dirancang khusus untuk briket arang & kontainer pangan.',
    },
    priority: 'core',
    specs: {
      en: ['5-ply BC flute / 7-ply high ECT', 'Moisture-barrier kraft liners for sea legs', 'Inner box + full-color master box sets', 'FSC-certified paperboard option'],
      id: ['5-ply flute BC / 7-ply ECT tinggi', 'Lapisan kraft tahan lembap jalur laut', 'Set inner box + master box cetak penuh', 'Opsi karton bersertifikat FSC'],
    },
    packingModes: { en: 'Flat-packed in 40\' HC (up to 40,000+ sets)', id: 'Kemasan datar FCL 40\' HC (40.000+ set)' },
    typicalMoq: { en: '5,000 – 10,000 sets per artwork', id: '5.000 – 10.000 set per desain' },
    primaryDocs: {
      en: ['ECT / BCT Compression Report', 'FSC Chain-of-Custody (if ordered)', 'COO & Packing List', 'ISPM 15 (if palletized)', 'Bill of Lading'],
      id: ['Laporan Uji Tekan ECT / BCT', 'Sertifikat FSC (bila diminta)', 'COO & Packing List', 'ISPM 15 (bila berpalet)', 'Bill of Lading'],
    },
    originHubs: ['Indonesia', 'Vietnam', 'Malaysia', 'China'],
    demandHubs: ['Dubai', 'Jeddah', 'Rotterdam', 'Los Angeles', 'Sydney'],
    inspectionStandards: ['SGS', 'Intertek'],
    incoterms: ['FOB', 'CIF'],
    defaultRouteKey: 'jakarta__losangeles',
    osCapability: {
      en: 'Bundled charcoal + OEM carton sourcing to compress lead time & prevent color drift.',
      id: 'Pengadaan terpadu arang + dus OEM untuk mempercepat lead time & menjaga kualitas cetak.',
    },
  },
  {
    id: 'flexitanks',
    sector: 'packaging',
    contactDivision: 'strategic',
    hsCode: '3923.21',
    hsChapter: '39',
    name: { en: '20\' Container Flexitanks (Food & Industrial)', id: 'Flexitank Kontainer 20\' (Pangan & Industri)' },
    shortDesc: {
      en: 'Single-trip 16,000–24,000 L multi-layer PE/PP liquid bladders for UCO, palm oil, glycerine, and non-DG chemicals.',
      id: 'Kantung cairan sekali pakai 16.000–24.000 L untuk UCO, sawit, gliserin, dan kimia non-DG.',
    },
    priority: 'expansion',
    specs: {
      en: ['Capacity 16,000 – 24,000 L (top/bottom load)', 'COA-approved 4-ply PE + woven PP outer', 'Optional heating pad for PFAD/cold routes', 'Bulkhead steel bars & warning labels'],
      id: ['Kapasitas 16.000 – 24.000 L (isi atas/bawah)', '4 lapis PE + luar woven PP standar COA', 'Opsi bantalan pemanas untuk PFAD/rute dingin', 'Palang baja sekat & label peringatan'],
    },
    packingModes: { en: '20\'/40\' FCL Flat Rolls or On-Site Fitting', id: 'FCL 20\'/40\' Gulungan atau Pemasangan di Lokasi' },
    typicalMoq: { en: '50 – 200 units (wholesale lots)', id: '50 – 200 unit (lot grosir)' },
    primaryDocs: {
      en: ['COA / PAS 1008 Rail/Impact Test Cert', 'FDA / EU Food-Contact Approval', 'Product Liability Insurance Proof', 'COO & Installation Manual', 'B/L'],
      id: ['Sertifikat Uji COA / PAS 1008', 'Persetujuan Kontak Pangan FDA / EU', 'Bukti Asuransi Tanggung Gugat Produk', 'COO & Panduan Pemasangan', 'B/L'],
    },
    originHubs: ['China (Qingdao)', 'Malaysia', 'Singapore', 'Europe'],
    demandHubs: ['Dumai', 'Belawan', 'Jakarta', 'Santos', 'Houston'],
    inspectionStandards: ['COA Approved', 'SGS'],
    incoterms: ['FOB', 'CIF'],
    defaultRouteKey: 'jakarta__houston',
    osCapability: {
      en: 'Direct pairing with liquid-cargo booking & heating-pad compatibility alerts.',
      id: 'Pencocokan langsung dengan booking kargo cair & peringatan kompatibilitas pemanas.',
    },
  },
  {
    id: 'industrial-ppe',
    sector: 'packaging',
    contactDivision: 'strategic',
    hsCode: '6210.10',
    hsChapter: '62',
    name: { en: 'Industrial Safety & PPE Supplies', id: 'Perlengkapan Keselamatan Kerja & APD (PPE)' },
    shortDesc: {
      en: 'Certified helmets, gloves, coveralls, goggles, and safety boots for mines, smelters, ports, and refineries.',
      id: 'Helm, sarung tangan, coverall, kacamata, dan sepatu safety bersertifikat untuk tambang, smelter & pelabuhan.',
    },
    priority: 'expansion',
    specs: {
      en: ['EN ISO / ANSI Z87 / CE / SNI compliant', 'FR-treated coveralls for oil & gas', 'Cut-resistant gloves (EN 388 Level 5)', 'Steel/composite toe boots (S3/SRC)'],
      id: ['Standar EN ISO / ANSI Z87 / CE / SNI', 'Coverall tahan api (FR) migas', 'Sarung tangan anti-sayat (EN 388 Lv 5)', 'Sepatu ujung baja/komposit (S3/SRC)'],
    },
    packingModes: { en: '20\'/40\' FCL Export Cartons (Mixed SKU)', id: 'FCL 20\'/40\' Karton Ekspor (Multi-SKU)' },
    typicalMoq: { en: '1 × 20\' FCL or USD 25k consolidated order', id: '1 × FCL 20\' atau konsolidasi setara USD 25k' },
    primaryDocs: {
      en: ['CE / ANSI / EN Test Certificates', 'Manufacturer ISO 9001 Copy', 'COO & Commercial Packing List', 'Safety Data / Care Labels', 'B/L'],
      id: ['Sertifikat Uji CE / ANSI / EN', 'Salinan ISO 9001 Pabrik', 'COO & Packing List Komersial', 'Label Perawatan & Keamanan', 'B/L'],
    },
    originHubs: ['China', 'Malaysia', 'Vietnam', 'India', 'Indonesia'],
    demandHubs: ['Morowali', 'Balikpapan', 'Dubai', 'Durban', 'Fremantle'],
    inspectionStandards: ['SGS', 'TÜV', 'Intertek'],
    incoterms: ['FOB', 'CFR', 'CIF'],
    defaultRouteKey: 'shanghai__lagos',
    osCapability: {
      en: 'Consolidated corporate vendor catalogs & multi-site mine/smelter procurement.',
      id: 'Katalog vendor korporat terpadu & pengadaan multi-lokasi tambang/smelter.',
    },
  },
];

export const CATALOG_FAQS: { q: BilingualText; a: BilingualText }[] = [
  {
    q: {
      en: 'Does listing a commodity in this HS-Code Index mean immediate stock is held?',
      id: 'Apakah komoditas yang tercantum di indeks HS-Code ini berarti stoknya langsung tersedia?',
    },
    a: {
      en: 'No. This index represents Tradevance’s structured global sourcing taxonomy and procurement mandates—not guaranteed warehouse stock or binding spot offers. Availability, origin, exact assay/spec, pricing, and delivery timelines are strictly subject to contract, verification, and regulatory eligibility per transaction.',
      id: 'Tidak. Indeks ini menunjukkan taksonomi pengadaan global dan mandat sourcing Tradevance—bukan stok gudang terjamin atau penawaran spot yang mengikat. Ketersediaan, asal, spesifikasi/assay, harga, dan jadwal pengiriman selalu tunduk pada kontrak, verifikasi, dan kelayakan regulasi per transaksi.',
    },
  },
  {
    q: {
      en: 'Are the HS codes shown here legally binding for customs clearance?',
      id: 'Apakah kode HS di halaman ini mengikat secara hukum untuk kepabeanan?',
    },
    a: {
      en: 'No. Listed HS-4/HS-6 codes are indicative international references to simplify B2B discovery and RFQ preparation. Final tariff classification (8–10 digit national code, e.g., Indonesia BTKI / EU CN / US HTS) must always be confirmed with your licensed customs broker against exact product composition and processing.',
      id: 'Tidak. Kode HS-4/HS-6 yang ditampilkan adalah referensi internasional indikatif untuk memudahkan pencarian B2B dan penyusunan RFQ. Klasifikasi tarif final (8–10 digit nasional, mis. BTKI Indonesia / CN Eropa / HTS AS) wajib dikonfirmasi bersama PPJK/customs broker sesuai komposisi & proses produk.',
    },
  },
  {
    q: {
      en: 'Why are Charcoal Briquettes (HS 4402), Activated Carbon (HS 3802), and Biochar separated?',
      id: 'Mengapa Briket Arang (HS 4402), Karbon Aktif (HS 3802), dan Biochar dipisahkan?',
    },
    a: {
      en: 'They are technically and commercially distinct products. Ordinary briquettes/lump charcoal are fuel products requiring SHT (Self-Heating Test) shipping documents; Activated Carbon requires steam/chemical activation and BET/Iodine lab verification; Biochar is a pyrolysis soil/carbon-removal material governed by EBC/IBI H:Corg limits. Never substitute one specification for another.',
      id: 'Ketiganya adalah produk berbeda secara teknis dan komersial. Briket/arang alami adalah bahan bakar yang membutuhkan uji SHT pelayaran; Karbon Aktif membutuhkan proses aktivasi khusus & uji lab BET/Iodin; Biochar adalah material tanah/kredit karbon dengan standar rasio H:Corg EBC/IBI. Spesifikasinya tidak boleh dipertukarkan.',
    },
  },
  {
    q: {
      en: 'Can I request a commodity or industrial product not listed in this catalog?',
      id: 'Bisakah saya mengajukan komoditas atau produk industri yang belum tercantum di katalog?',
    },
    a: {
      en: 'Yes. Submit a Custom Sourcing Mandate via our Trade Inquiry form with your target HS code (if known), specifications, volume, destination port, and preferred Incoterms. Our team reviews feasibility across Indonesia, Southeast Asia, and global cross-trade networks.',
      id: 'Bisa. Kirimkan Mandat Pengadaan Khusus melalui formulir Trade Inquiry dengan mencantumkan kode HS target (bila ada), spesifikasi, volume, pelabuhan tujuan, serta Incoterms. Tim kami akan menilai kelayakannya di Indonesia, Asia Tenggara, dan jaringan cross-trade global.',
    },
  },
  {
    q: {
      en: 'What is the difference between this public Index and Tradevance OS?',
      id: 'Apa perbedaan antara Indeks publik ini dengan Tradevance OS?',
    },
    a: {
      en: 'This website (tradevanceglobal.com) is our open discovery, reference, SEO, and lead-intake layer—no login required. Tradevance OS (os.tradevanceglobal.com) is the separate authenticated execution layer built for live bilateral matching, KYB document vaults, private NDA deal rooms, LC/BL milestone tracking, and future market-data APIs.',
      id: 'Website ini (tradevanceglobal.com) adalah lapisan terbuka untuk pencarian, referensi HS-code, kalkulator, dan pengajuan inquiry tanpa login. Tradevance OS (os.tradevanceglobal.com) adalah platform eksekusi terpisah berbasis akun untuk pencocokan bilateral langsung, vault dokumen KYB, ruang negosiasi NDA privat, pelacakan milestone LC/BL, dan integrasi API pasar.',
    },
  },
];
