import type { RouteDivision } from './tradeRoutes';

export type TransportModeId =
  | 'fcl20'
  | 'fcl40hc'
  | 'flexi20'
  | 'breakbulk'
  | 'handysize'
  | 'supramax';

export interface TransportMode {
  id: TransportModeId;
  labelEn: string;
  labelId: string;
  /** Indicative max payload in metric tons per unit */
  payloadMt: number;
  /** Indicative internal volume in CBM per unit */
  cbm: number;
  /** Unit noun singular */
  unitEn: string;
  unitId: string;
  /** Typical freight multiplier relative to baseline route benchmark */
  freightFactor: number;
  bestForEn: string;
  bestForId: string;
}

export const TRANSPORT_MODES: TransportMode[] = [
  {
    id: 'fcl20',
    labelEn: "20' FCL Container",
    labelId: "Kontainer 20' FCL",
    payloadMt: 18,
    cbm: 28,
    unitEn: "20' container",
    unitId: "kontainer 20'",
    freightFactor: 1.05,
    bestForEn: 'Dense cargo: charcoal briquettes, spices, bagged minerals',
    bestForId: 'Kargo padat: briket arang, rempah, mineral karung',
  },
  {
    id: 'fcl40hc',
    labelEn: "40' High Cube FCL",
    labelId: "Kontainer 40' HC",
    payloadMt: 26,
    cbm: 68,
    unitEn: "40' HC container",
    unitId: "kontainer 40' HC",
    freightFactor: 0.92,
    bestForEn: 'Boxed shisha/BBQ charcoal, coffee, cocoa, light bulk',
    bestForId: 'Briket arang boks, kopi, kakao, produk kemasan',
  },
  {
    id: 'flexi20',
    labelEn: '20ft Flexitank (Liquid)',
    labelId: 'Flexitank 20ft (Cair)',
    payloadMt: 21,
    cbm: 24,
    unitEn: 'flexitank',
    unitId: 'flexitank',
    freightFactor: 1.12,
    bestForEn: 'UCO, CPO, renewable biodiesel feedstocks (non-DG liquid)',
    bestForId: 'UCO, CPO, bahan baku biodiesel (cair non-DG)',
  },
  {
    id: 'breakbulk',
    labelEn: 'Breakbulk / Jumbo Bag',
    labelId: 'Breakbulk / Jumbo Bag',
    payloadMt: 1500,
    cbm: 1900,
    unitEn: 'parcel lot',
    unitId: 'lot kargo',
    freightFactor: 0.96,
    bestForEn: 'Palletized metals, bagged industrial minerals, steel',
    bestForId: 'Logam palet, mineral industri karung, baja',
  },
  {
    id: 'handysize',
    labelEn: 'Handysize Bulk Vessel',
    labelId: 'Kapal Curah Handysize',
    payloadMt: 25000,
    cbm: 32000,
    unitEn: 'vessel shipment',
    unitId: 'pengapalan kapal',
    freightFactor: 0.72,
    bestForEn: 'Coal, silica sand, nickel ore/intermediates, agri bulk',
    bestForId: 'Batubara, pasir silika, mineral, curah agrikultur',
  },
  {
    id: 'supramax',
    labelEn: 'Supramax Bulk Vessel',
    labelId: 'Kapal Curah Supramax',
    payloadMt: 50000,
    cbm: 64000,
    unitEn: 'vessel shipment',
    unitId: 'pengapalan kapal',
    freightFactor: 0.62,
    bestForEn: 'Large export lots: thermal coal, ores, industrial bulk',
    bestForId: 'Volume ekspor besar: batubara termal, bijih mineral',
  },
];

export interface SpecParamTemplate {
  key: string;
  labelEn: string;
  labelId: string;
  defaultValue: string;
  placeholder: string;
}

export interface CommoditySpecTemplate {
  id: string;
  division: RouteDivision;
  divisionQuery: string;
  nameEn: string;
  nameId: string;
  recommendedMode: TransportModeId;
  /** Indicative MT packed per 40' HC or 20' FCL for box calculations */
  boxKg?: number;
  typicalBulkMt: number;
  defaultIncoterms: string;
  defaultInspection: string;
  docsEn: string[];
  docsId: string[];
  params: SpecParamTemplate[];
}

export const COMMODITY_SPEC_TEMPLATES: CommoditySpecTemplate[] = [
  {
    id: 'coconut-briquette',
    division: 'charcoal',
    divisionQuery: 'charcoal',
    nameEn: 'Coconut Shell Charcoal Briquettes (Shisha / BBQ)',
    nameId: 'Briket Arang Tempurung Kelapa (Shisha / BBQ)',
    recommendedMode: 'fcl40hc',
    boxKg: 10,
    typicalBulkMt: 26,
    defaultIncoterms: 'FOB',
    defaultInspection: 'SGS',
    docsEn: ['B/L', 'Commercial Invoice & PL', 'COO', 'COA / Lab Test', 'MSDS & Self-Heating Test'],
    docsId: ['B/L', 'Invoice & Packing List', 'COO', 'COA / Uji Lab', 'MSDS & Uji Self-Heating'],
    params: [
      { key: 'ash', labelEn: 'Ash Content', labelId: 'Kadar Abu (Ash)', defaultValue: '≤ 2.5% (white/cream ash)', placeholder: 'e.g. ≤ 2.5%' },
      { key: 'moisture', labelEn: 'Moisture', labelId: 'Kadar Air (Moisture)', defaultValue: '≤ 6.0%', placeholder: 'e.g. ≤ 6%' },
      { key: 'fc', labelEn: 'Fixed Carbon', labelId: 'Fixed Carbon', defaultValue: '≥ 75–80%', placeholder: 'e.g. ≥ 75%' },
      { key: 'shape', labelEn: 'Shape & Size', labelId: 'Bentuk & Ukuran', defaultValue: 'Cube 25×25×25 mm (or 26 mm)', placeholder: 'Cube / Hexa / Pillow' },
      { key: 'pack', labelEn: 'Packaging / OEM', labelId: 'Kemasan / OEM', defaultValue: '1 kg inner box, 10 kg master carton', placeholder: 'e.g. 10 kg master carton' },
      { key: 'burn', labelEn: 'Burning Time', labelId: 'Durasi Bara', defaultValue: '≥ 90–120 minutes', placeholder: 'e.g. ≥ 90 min' },
    ],
  },
  {
    id: 'hardwood-charcoal',
    division: 'charcoal',
    divisionQuery: 'charcoal',
    nameEn: 'Natural Hardwood / Lump Charcoal',
    nameId: 'Arang Kayu Keras Alami / Lump',
    recommendedMode: 'fcl40hc',
    boxKg: 15,
    typicalBulkMt: 22,
    defaultIncoterms: 'FOB',
    defaultInspection: 'Sucofindo',
    docsEn: ['B/L', 'Invoice & PL', 'COO', 'Legality / SVLK (if applicable)', 'MSDS / DG Check'],
    docsId: ['B/L', 'Invoice & PL', 'COO', 'Legalitas / SVLK (bila perlu)', 'MSDS / Cek DG'],
    params: [
      { key: 'wood', labelEn: 'Timber / Raw Source', labelId: 'Jenis Kayu / Bahan', defaultValue: 'Tamarind / Mangrove / Halaban (verified)', placeholder: 'Species / raw source' },
      { key: 'size', labelEn: 'Lump Size Grade', labelId: 'Ukuran Bongkahan', defaultValue: '40–120 mm (Restaurant Grade)', placeholder: 'e.g. 40–120 mm' },
      { key: 'moisture', labelEn: 'Moisture', labelId: 'Kadar Air', defaultValue: '≤ 8%', placeholder: 'e.g. ≤ 8%' },
      { key: 'ash', labelEn: 'Ash Content', labelId: 'Kadar Abu', defaultValue: '≤ 3–5%', placeholder: 'e.g. ≤ 4%' },
      { key: 'pack', labelEn: 'Packaging', labelId: 'Kemasan', defaultValue: '15–20 kg PP woven / kraft bags', placeholder: 'e.g. 15 kg kraft bag' },
    ],
  },
  {
    id: 'uco-biofuel',
    division: 'biofuels',
    divisionQuery: 'biofuels',
    nameEn: 'Used Cooking Oil (UCO) / Biofuel Feedstock',
    nameId: 'Minyak Jelantah (UCO) / Bahan Baku Biofuel',
    recommendedMode: 'flexi20',
    typicalBulkMt: 105,
    defaultIncoterms: 'CIF',
    defaultInspection: 'Intertek / Bureau Veritas',
    docsEn: ['B/L', 'Invoice & PL', 'COA', 'MSDS', 'ISCC / Traceability Declaration (if req.)'],
    docsId: ['B/L', 'Invoice & PL', 'COA', 'MSDS', 'ISCC / Traceability (bila diminta)'],
    params: [
      { key: 'ffa', labelEn: 'FFA (Free Fatty Acid)', labelId: 'FFA (Asam Lemak Bebas)', defaultValue: '≤ 5% (or per buyer spec)', placeholder: 'e.g. ≤ 5%' },
      { key: 'miu', labelEn: 'MIU (Moisture & Impurities)', labelId: 'MIU (Air & Kotoran)', defaultValue: '≤ 2.0%', placeholder: 'e.g. ≤ 2%' },
      { key: 'iv', labelEn: 'Iodine Value', labelId: 'Iodine Value', defaultValue: '≥ 45–60 (lab verified)', placeholder: 'e.g. 50–70' },
      { key: 'sulfur', labelEn: 'Sulfur / Phosphorus', labelId: 'Sulfur / Fosfor', defaultValue: 'Per destination refinery spec', placeholder: 'ppm limit' },
      { key: 'cert', labelEn: 'Sustainability Scheme', labelId: 'Sertifikasi Keberlanjutan', defaultValue: 'ISCC EU / RED II (if required)', placeholder: 'Optional' },
    ],
  },
  {
    id: 'thermal-coal',
    division: 'energy',
    divisionQuery: 'energy',
    nameEn: 'Indonesian Thermal Coal (GAR)',
    nameId: 'Batubara Termal Indonesia (GAR)',
    recommendedMode: 'supramax',
    typicalBulkMt: 50000,
    defaultIncoterms: 'FOB',
    defaultInspection: 'Sucofindo',
    docsEn: ['B/L', 'Invoice & PL', 'COO', 'COA (Load Port)', 'Export Permit / Royalty Check'],
    docsId: ['B/L', 'Invoice & PL', 'COO', 'COA (Pelabuhan Muat)', 'Izin Ekspor / Royalti'],
    params: [
      { key: 'gcv', labelEn: 'Calorific Value (GAR)', labelId: 'Nilai Kalori (GAR)', defaultValue: '4,200 / 5,000 / 5,500 kcal/kg (specify)', placeholder: 'e.g. GAR 4,200' },
      { key: 'tm', labelEn: 'Total Moisture (AR)', labelId: 'Total Moisture (AR)', defaultValue: '≤ 35% (grade dependent)', placeholder: 'e.g. ≤ 35%' },
      { key: 'ash', labelEn: 'Ash (ADB)', labelId: 'Ash (ADB)', defaultValue: '≤ 6–12%', placeholder: 'e.g. ≤ 8%' },
      { key: 'ts', labelEn: 'Total Sulfur (ADB)', labelId: 'Total Sulfur (ADB)', defaultValue: '≤ 0.8%', placeholder: 'e.g. ≤ 0.8%' },
      { key: 'size', labelEn: 'Sizing (0–50 mm)', labelId: 'Ukuran Crushed', defaultValue: '0–50 mm (min. 90%)', placeholder: '0–50 mm' },
    ],
  },
  {
    id: 'industrial-minerals',
    division: 'minerals',
    divisionQuery: 'minerals',
    nameEn: 'Industrial Minerals / Silica / Metals',
    nameId: 'Mineral Industri / Silika / Logam',
    recommendedMode: 'handysize',
    typicalBulkMt: 10000,
    defaultIncoterms: 'FOB',
    defaultInspection: 'SGS',
    docsEn: ['B/L', 'Invoice & PL', 'COO', 'Assay / COA', 'IUP / Export Compliance Docs'],
    docsId: ['B/L', 'Invoice & PL', 'COO', 'Assay / COA Lab', 'Dokumen Kepatuhan IUP / Ekspor'],
    params: [
      { key: 'grade', labelEn: 'Target Chemical Assay', labelId: 'Target Kadar / Assay', defaultValue: 'e.g. SiO2 ≥ 99% / Fe2O3 ≤ 0.05%', placeholder: 'Purity / element %' },
      { key: 'mesh', labelEn: 'Particle / Mesh Size', labelId: 'Ukuran Butiran / Mesh', defaultValue: 'Specify range (e.g. 40–140 mesh)', placeholder: 'Mesh / mm' },
      { key: 'moisture', labelEn: 'Moisture Limit', labelId: 'Batas Kadar Air', defaultValue: '≤ 5%', placeholder: 'e.g. ≤ 5%' },
      { key: 'pack', labelEn: 'Packing / Bulk', labelId: 'Kemasan / Curah', defaultValue: 'Bulk vessel or 1 MT Jumbo Bags', placeholder: 'Bulk / Jumbo bag' },
    ],
  },
  {
    id: 'spices-agri',
    division: 'charcoal',
    divisionQuery: 'agriculture',
    nameEn: 'Spices, Coffee & Agricultural Commodities',
    nameId: 'Rempah, Kopi & Komoditas Pertanian',
    recommendedMode: 'fcl20',
    boxKg: 25,
    typicalBulkMt: 18,
    defaultIncoterms: 'CIF',
    defaultInspection: 'Sucofindo',
    docsEn: ['B/L', 'Invoice & PL', 'COO', 'Phytosanitary Certificate', 'Fumigation & Health Cert'],
    docsId: ['B/L', 'Invoice & PL', 'COO', 'Phytosanitary Certificate', 'Sertifikat Fumigasi'],
    params: [
      { key: 'origin', labelEn: 'Preferred Origin', labelId: 'Asal Daerah Pilihan', defaultValue: 'Sumatra / Java / Sulawesi / Maluku', placeholder: 'Origin region' },
      { key: 'moisture', labelEn: 'Moisture', labelId: 'Kadar Air', defaultValue: '≤ 12–13%', placeholder: 'e.g. ≤ 12.5%' },
      { key: 'grade', labelEn: 'Grade / Defect Limit', labelId: 'Grade / Batas Defect', defaultValue: 'FAQ / Export Grade A', placeholder: 'e.g. Grade 1 / ASTA' },
      { key: 'pack', labelEn: 'Packaging', labelId: 'Kemasan', defaultValue: '25–50 kg jute / kraft / vacuum bags', placeholder: 'Bag size & material' },
    ],
  },
];

export interface ReadinessQuestion {
  id: string;
  weight: number;
  labelEn: string;
  labelId: string;
  descEn: string;
  descId: string;
  docFixEn: string;
  docFixId: string;
}

export const EXPORT_READINESS_QUESTIONS: ReadinessQuestion[] = [
  {
    id: 'legal',
    weight: 20,
    labelEn: 'Registered Business Entity & NIB / License',
    labelId: 'Badan Hukum Aktif & NIB / Izin Usaha',
    descEn: 'Company is legally registered (PT / CV / Mine / Factory) with active NIB or equivalent permit.',
    descId: 'Perusahaan terdaftar resmi (PT / Tambang / Pabrik) dengan NIB & izin operasional aktif.',
    docFixEn: 'Prepare NIB / OSS registration & company profile (confidential items may be redacted).',
    docFixId: 'Siapkan NIB / izin usaha & Company Profile (bagian rahasia boleh disamarkan).',
  },
  {
    id: 'direct',
    weight: 20,
    labelEn: 'Direct Production, Stock, or Principal LoA',
    labelId: 'Bukti Pabrik, Tambang, Stok, atau LoA Resmi',
    descEn: 'You own/operate the source facility OR hold written authorization from the producer (no broker chains).',
    descId: 'Memiliki fasilitas/stok sendiri ATAU Surat Penunjukan Resmi (LoA) dari produsen.',
    docFixEn: 'Prepare factory/mine proof, IUP, inventory photo, or principal Letter of Authorization.',
    docFixId: 'Siapkan bukti pabrik/tambang/IUP, bukti stok, atau LoA tertulis dari principal.',
  },
  {
    id: 'capacity',
    weight: 15,
    labelEn: 'Consistent Monthly Supply Capacity',
    labelId: 'Kapasitas Pasokan Bulanan yang Jelas',
    descEn: 'Can state realistic monthly tonnage/containers and standard production lead time.',
    descId: 'Mampu menjelaskan kapasitas realistis per bulan (MT/kontainer) & estimasi waktu produksi.',
    docFixEn: 'Document monthly production capacity, MOQ, and realistic lead time.',
    docFixId: 'Tulis kapasitas bulanan, MOQ, dan waktu produksi/pengiriman realistis.',
  },
  {
    id: 'lab',
    weight: 20,
    labelEn: 'Technical Spec Sheet / COA / SDS (MSDS)',
    labelId: 'Spesifikasi Teknis / COA / Hasil Uji Lab',
    descEn: 'Recent lab analysis (COA / Assay / MSDS / Self-Heating Test if applicable) is available.',
    descId: 'Tersedia data uji laboratorium terbaru (COA / Assay / MSDS / Self-Heating jika relevan).',
    docFixEn: 'Arrange a current batch COA from an accredited lab (e.g., Sucofindo, SGS, Intertek, KAN).',
    docFixId: 'Siapkan COA batch terbaru dari lab terakreditasi (mis. Sucofindo, SGS, KAN).',
  },
  {
    id: 'pack',
    weight: 15,
    labelEn: 'Export-Ready Packaging & Labeling',
    labelId: 'Standar Kemasan Ekspor & Labeling',
    descEn: 'Able to deliver palletized cartons, jumbo bags, flexitanks, or export-compliant bulk loading.',
    descId: 'Siap mengemas sesuai standar ekspor (boks, jumbo bag, flexitank, atau curah kapal).',
    docFixEn: 'Prepare carton/pallet photos, net/gross weights, and container stuffing plan.',
    docFixId: 'Siapkan foto kemasan/palet, berat bersih/kotor, & kapasitas muat kontainer.',
  },
  {
    id: 'port',
    weight: 10,
    labelEn: 'Nearest Loading Port (POL) & Incoterms',
    labelId: 'Akses Pelabuhan Muat (POL) & Incoterms',
    descEn: 'Clear transport access to an Indonesian POL (e.g., Tanjung Priok, Surabaya, Dumai, Balikpapan).',
    descId: 'Akses jelas ke pelabuhan ekspor (POL) seperti Tg. Priok, Surabaya, Dumai, atau Balikpapan.',
    docFixEn: 'Confirm preferred POL, inland trucking estimate, and whether you quote EXW / FOB.',
    docFixId: 'Pastikan POL pilihan, estimasi trucking ke pelabuhan, & preferensi EXW / FOB.',
  },
];

export interface SourcingMandate {
  id: string;
  division: RouteDivision;
  divisionQuery: string;
  statusEn: string;
  statusId: string;
  titleEn: string;
  titleId: string;
  targetMarketEn: string;
  targetMarketId: string;
  indicativeVolumeEn: string;
  indicativeVolumeId: string;
  specSummaryEn: string;
  specSummaryId: string;
  incoterms: string;
  docsNoteEn: string;
  docsNoteId: string;
}

/**
 * Strictly honest Sourcing Mandates (indicative market targets open for direct supplier qualification).
 * Never claims a committed purchase order or fake buyer identity.
 */
export const SOURCING_MANDATES: SourcingMandate[] = [
  {
    id: 'm-charcoal-mena',
    division: 'charcoal',
    divisionQuery: 'charcoal',
    statusEn: 'Target Mandate · Open Qualification',
    statusId: 'Mandat Target · Kualifikasi Terbuka',
    titleEn: 'Coconut Shell Charcoal Briquettes (Shisha Cube)',
    titleId: 'Briket Arang Tempurung Kelapa (Shisha Cube)',
    targetMarketEn: 'Middle East (Dubai / Jeddah) & Europe',
    targetMarketId: 'Timur Tengah (Dubai / Jeddah) & Eropa',
    indicativeVolumeEn: '1–4 × 40\' HC / month (subject to buyer trial)',
    indicativeVolumeId: '1–4 × 40\' HC / bulan (tergantung uji coba buyer)',
    specSummaryEn: 'Ash ≤ 2.5% · Moisture ≤ 6% · FC ≥ 75% · OEM/plain carton',
    specSummaryId: 'Ash ≤ 2,5% · Moisture ≤ 6% · FC ≥ 75% · Karton OEM/polos',
    incoterms: 'FOB / CIF',
    docsNoteEn: 'Direct factory proof, COA, MSDS & self-heating test required',
    docsNoteId: 'Wajib bukti pabrik langsung, COA, MSDS & uji self-heating',
  },
  {
    id: 'm-charcoal-bbq',
    division: 'charcoal',
    divisionQuery: 'charcoal',
    statusEn: 'Target Mandate · Open Qualification',
    statusId: 'Mandat Target · Kualifikasi Terbuka',
    titleEn: 'Natural Hardwood & BBQ Charcoal',
    titleId: 'Arang Kayu Keras Alami & BBQ',
    targetMarketEn: 'East Asia (Japan / Korea) & Australia',
    targetMarketId: 'Asia Timur (Jepang / Korea) & Australia',
    indicativeVolumeEn: '1–2 × 40\' HC / shipment (trial first)',
    indicativeVolumeId: '1–2 × 40\' HC / pengapalan (uji coba awal)',
    specSummaryEn: 'Restaurant lump 40–120 mm · Verified legal raw source',
    specSummaryId: 'Lump restoran 40–120 mm · Bahan baku legal terverifikasi',
    incoterms: 'FOB',
    docsNoteEn: 'Production facility proof, origin legality & batch COA',
    docsNoteId: 'Bukti fasilitas produksi, legalitas asal & COA batch',
  },
  {
    id: 'm-biofuel-uco',
    division: 'biofuels',
    divisionQuery: 'biofuels',
    statusEn: 'Target Mandate · Open Qualification',
    statusId: 'Mandat Target · Kualifikasi Terbuka',
    titleEn: 'Used Cooking Oil (UCO) & Biofuel Feedstocks',
    titleId: 'UCO / Minyak Jelantah & Bahan Baku Biofuel',
    targetMarketEn: 'Singapore, India & Europe (Rotterdam)',
    targetMarketId: 'Singapura, India & Eropa (Rotterdam)',
    indicativeVolumeEn: '50–500 MT / lot (Flexitank / Parcel)',
    indicativeVolumeId: '50–500 MT / lot (Flexitank / Parsel)',
    specSummaryEn: 'Low FFA / MIU · Traceable direct collector / processor',
    specSummaryId: 'FFA / MIU terkendali · Pengumpul / pengolah langsung terlacak',
    incoterms: 'FOB / CIF',
    docsNoteEn: 'COA, storage proof & sustainability traceability (ISCC if req.)',
    docsNoteId: 'COA, bukti tangki/stok & keterlacakan (ISCC bila perlu)',
  },
  {
    id: 'm-energy-coal',
    division: 'energy',
    divisionQuery: 'energy',
    statusEn: 'Target Mandate · Open Qualification',
    statusId: 'Mandat Target · Kualifikasi Terbuka',
    titleEn: 'Thermal Coal (GAR 4,200 – 5,500)',
    titleId: 'Batubara Termal (GAR 4.200 – 5.500)',
    targetMarketEn: 'India, China, Taiwan & ASEAN',
    targetMarketId: 'India, Tiongkok, Taiwan & ASEAN',
    indicativeVolumeEn: 'Bulk Supramax / Panamax (spot or term)',
    indicativeVolumeId: 'Curah Supramax / Panamax (spot atau kontrak)',
    specSummaryEn: 'Crushed 0–50 mm · Low sulfur · Verified jetty/POL access',
    specSummaryId: 'Crushed 0–50 mm · Sulfur rendah · Akses jetty/POL jelas',
    incoterms: 'FOB MV / CFR',
    docsNoteEn: 'IUP / mine authorization, COA & export compliance verification',
    docsNoteId: 'IUP / otorisasi tambang, COA & verifikasi kepabeanan ekspor',
  },
  {
    id: 'm-minerals-silica',
    division: 'minerals',
    divisionQuery: 'minerals',
    statusEn: 'Target Mandate · Open Qualification',
    statusId: 'Mandat Target · Kualifikasi Terbuka',
    titleEn: 'Industrial Minerals & High-Grade Silica Sand',
    titleId: 'Mineral Industri & Pasir Silika Grade Industri',
    targetMarketEn: 'East Asia (China / Korea / Japan)',
    targetMarketId: 'Asia Timur (Tiongkok / Korea / Jepang)',
    indicativeVolumeEn: 'Containerized Jumbo Bags or Handysize Bulk',
    indicativeVolumeId: 'Jumbo Bag Kontainer atau Curah Handysize',
    specSummaryEn: 'Assay-verified purity · Low Fe2O3 · Consistent sizing',
    specSummaryId: 'Kemurnian terverifikasi lab · Fe2O3 rendah · Ukuran stabil',
    incoterms: 'FOB / CFR',
    docsNoteEn: 'Assay lab report, mine/quarry rights & export permit check',
    docsNoteId: 'Laporan assay lab, izin tambang/kuari & verifikasi izin ekspor',
  },
];
