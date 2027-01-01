export type Lang = 'en' | 'id';

export interface DivisionItem {
  id: 'energy' | 'minerals' | 'biofuels' | 'agriculture' | 'strategic';
  num: string;
  image: string;
  title: { en: string; id: string };
  shortTitle: { en: string; id: string };
  tagline: { en: string; id: string };
  summary: { en: string; id: string };
  products: { en: string[]; id: string[] };
  verification: { en: string[]; id: string[] };
  disclaimer: { en: string; id: string };
}

export const DIVISIONS: DivisionItem[] = [
  {
    id: 'energy',
    num: '01',
    image: '/images/division-energy.webp',
    title: {
      en: 'Oil, Gas & Petroleum Products',
      id: 'Minyak, Gas & Produk Minyak Bumi',
    },
    shortTitle: { en: 'Energy & Petroleum', id: 'Energi & Minyak' },
    tagline: {
      en: 'Energy resources require precision at every specification.',
      id: 'Sumber daya energi menuntut presisi pada setiap spesifikasi.',
    },
    summary: {
      en: 'Sourcing support for selected crude oil, middle distillates, and aviation fuel requirements—subject to exact technical specification, origin verification, regulatory eligibility, and logistics qualification.',
      id: 'Dukungan pengadaan untuk minyak mentah, produk distilat menengah, dan bahan bakar penerbangan terpilih—tunduk pada spesifikasi teknis pasti, verifikasi asal, kelayakan regulasi, dan kualifikasi logistik.',
    },
    products: {
      en: [
        'Crude oil and selected petroleum products',
        'Diesel and gasoil grades (e.g., EN590 10PPM, D2, D6 subject to exact spec)',
        'Aviation fuel including Jet A-1',
        'Other energy-related commodities assessed per mandate',
      ],
      id: [
        'Minyak mentah dan produk minyak bumi terpilih',
        'Grade diesel dan gasoil (mis. EN590 10PPM, D2, D6 sesuai spesifikasi teknis)',
        'Bahan bakar penerbangan termasuk Jet A-1',
        'Komoditas energi lainnya yang dikaji sesuai mandat',
      ],
    },
    verification: {
      en: [
        'Product specification & refinery origin check',
        'Allocation & demonstrable source control',
        'Regulatory, licensing & trade-control screening',
        'Port, vessel, tank & carrier acceptance review',
      ],
      id: [
        'Pemeriksaan spesifikasi produk & asal kilang',
        'Alokasi & bukti kontrol sumber pasokan',
        'Penapisan regulasi, perizinan & kontrol perdagangan',
        'Tinjauan pelabuhan, kapal, tangki & penerimaan operator',
      ],
    },
    disclaimer: {
      en: 'Grades, allocation, origin, and availability are assessed and confirmed strictly per transaction, subject to contract and verification.',
      id: 'Grade, alokasi, asal, dan ketersediaan dikaji serta dikonfirmasi secara khusus per transaksi, tunduk pada kontrak dan verifikasi.',
    },
  },
  {
    id: 'minerals',
    num: '02',
    image: '/images/division-minerals.webp',
    title: {
      en: 'Minerals & Metals',
      id: 'Mineral & Logam',
    },
    shortTitle: { en: 'Minerals & Metals', id: 'Mineral & Logam' },
    tagline: {
      en: 'Industrial minerals aligned with buyer specifications.',
      id: 'Mineral industri yang selaras dengan spesifikasi pembeli.',
    },
    summary: {
      en: 'Structured sourcing across metallic, energy, and non-metallic mineral categories. Every inquiry is evaluated against grade, assay, mining legality, origin documentation, and export eligibility.',
      id: 'Pengadaan terstruktur untuk kategori mineral logam, energi, dan non-logam. Setiap permintaan dievaluasi berdasarkan grade, hasil uji (assay), legalitas tambang, dokumen asal, dan kelayakan ekspor.',
    },
    products: {
      en: [
        'Metallic minerals: Nickel, Copper, Gold & selected industrial metals',
        'Energy minerals: Coal and selected thermal/industrial grades',
        'Non-metallic minerals: Silica sand and process minerals',
        'Custom mineral specifications subject to verified origin',
      ],
      id: [
        'Mineral logam: Nikel, Tembaga, Emas & logam industri terpilih',
        'Mineral energi: Batubara dan grade termal/industri terpilih',
        'Mineral non-logam: Pasir silika dan mineral proses',
        'Spesifikasi mineral khusus tunduk pada asal yang terverifikasi',
      ],
    },
    verification: {
      en: [
        'Product grade & independent assay / COA',
        'Origin, concession & mining legality verification',
        'Export licensing & regulatory eligibility',
        'Packaging, stowage & buyer spec alignment',
      ],
      id: [
        'Grade produk & hasil uji assay / COA independen',
        'Verifikasi asal, konsesi & legalitas tambang',
        'Perizinan ekspor & kelayakan regulasi',
        'Penyelarasan kemasan, pemuatan & spesifikasi pembeli',
      ],
    },
    disclaimer: {
      en: 'Inclusion indicates sourcing mandate only. Mining legality, assay, export eligibility, and volume must be verified before commitment.',
      id: 'Pencantuman hanya menunjukkan mandat pengadaan. Legalitas tambang, assay, kelayakan ekspor, dan volume wajib diverifikasi sebelum komitmen.',
    },
  },
  {
    id: 'biofuels',
    num: '03',
    image: '/images/division-biofuels.webp',
    title: {
      en: 'Biodiesel & Renewable Energy',
      id: 'Biodiesel & Energi Terbarukan',
    },
    shortTitle: { en: 'Biofuels & Renewables', id: 'Biofuel & Terbarukan' },
    tagline: {
      en: 'Feedstocks for a transitioning energy landscape.',
      id: 'Bahan baku untuk lanskap energi yang terus bertransformasi.',
    },
    summary: {
      en: 'Connecting renewable feedstock supply opportunities with industrial and energy-sector buyers, with disciplined attention to traceability, sustainability documentation, and quality specs.',
      id: 'Menghubungkan peluang pasokan bahan baku energi terbarukan dengan pembeli industri dan sektor energi, dengan perhatian disiplin terhadap ketertelusuran, dokumen keberlanjutan, dan spesifikasi mutu.',
    },
    products: {
      en: [
        'Used Cooking Oil (UCO)',
        'Crude Palm Oil (CPO) and related feedstocks',
        'Biomass and biofuel-related raw materials',
        'Selected renewable industrial inputs upon qualification',
      ],
      id: [
        'Minyak Jelantah (Used Cooking Oil / UCO)',
        'Minyak Sawit Mentah (CPO) dan bahan baku terkait',
        'Biomassa dan bahan baku terkait biofuel',
        'Input industri terbarukan terpilih setelah kualifikasi',
      ],
    },
    verification: {
      en: [
        'Feedstock traceability & chain-of-custody evidence',
        'Sustainability criteria assessment per market',
        'FFA, moisture, impurities & lab spec verification',
        'Storage, flexitank / bulk vessel & export clearance',
      ],
      id: [
        'Ketertelusuran bahan baku & bukti chain-of-custody',
        'Evaluasi kriteria keberlanjutan sesuai pasar tujuan',
        'Verifikasi FFA, kadar air, kotoran & spesifikasi lab',
        'Penyimpanan, flexitank / kapal curah & izin ekspor',
      ],
    },
    disclaimer: {
      en: 'Traceability, sustainability certifications, and specification claims are assessed strictly against verifiable evidence per transaction.',
      id: 'Ketertelusuran, sertifikasi keberlanjutan, dan klaim spesifikasi dinilai hanya berdasarkan bukti yang dapat diverifikasi per transaksi.',
    },
  },
  {
    id: 'agriculture',
    num: '04',
    image: '/images/division-agriculture.webp',
    title: {
      en: 'Agriculture, Spices & Biomass Derivatives',
      id: 'Pertanian, Rempah & Turunan Biomassa',
    },
    shortTitle: { en: 'Agriculture & Spices', id: 'Pertanian & Rempah' },
    tagline: {
      en: 'Origin-led products for food and industrial markets.',
      id: 'Produk berbasis asal untuk pasar pangan dan industri.',
    },
    summary: {
      en: 'Selective sourcing of Indonesian and regional agricultural commodities, spices, plantation products, and biomass derivatives aligned with buyer quality, packing, and traceability standards.',
      id: 'Pengadaan selektif komoditas pertanian, rempah, hasil perkebunan, dan turunan biomassa asal Indonesia dan kawasan sesuai standar mutu, kemasan, dan ketertelusuran pembeli.',
    },
    products: {
      en: [
        'Selected spices (cinnamon, nutmeg, pepper & plantation crops)',
        'Cocoa beans and cocoa-based commodities',
        'Coffee beans and related products',
        'Biomass derivatives and customized agricultural sourcing',
      ],
      id: [
        'Rempah pilihan (kayu manis, pala, lada & hasil perkebunan)',
        'Biji kakao dan komoditas turunan kakao',
        'Biji kopi dan produk terkait',
        'Turunan biomassa dan pengadaan pertanian khusus',
      ],
    },
    verification: {
      en: [
        'Origin, harvest consistency & supplier identity',
        'Moisture, defect ratio, grading & phytosanitary readiness',
        'Food-safety / industrial packing specification match',
        'Export documentation & destination import rules',
      ],
      id: [
        'Asal produk, konsistensi panen & identitas pemasok',
        'Kadar air, rasio cacat, grading & kesiapan fitosanitari',
        'Kesesuaian kemasan pangan / industri',
        'Dokumen ekspor & ketentuan impor negara tujuan',
      ],
    },
    disclaimer: {
      en: 'Seasonal availability, crop grading, certifications, and pricing are confirmed strictly per transaction after supplier verification.',
      id: 'Ketersediaan musiman, grading panen, sertifikasi, dan harga dikonfirmasi secara khusus per transaksi setelah verifikasi pemasok.',
    },
  },
  {
    id: 'strategic',
    num: '05',
    image: '/images/division-strategic.webp',
    title: {
      en: 'Other Strategic Commodities & Resources',
      id: 'Komoditas & Sumber Daya Strategis Lainnya',
    },
    shortTitle: { en: 'Strategic Resources', id: 'Sumber Daya Strategis' },
    tagline: {
      en: 'Flexible sourcing for specialized industrial needs.',
      id: 'Pengadaan fleksibel untuk kebutuhan industri khusus.',
    },
    summary: {
      en: 'A case-by-case procurement desk for non-standard industrial raw materials, specialty bulk requirements, and customized packaging specifications evaluated against compliance and capability.',
      id: 'Unit pengadaan berbasis kajian per kasus untuk bahan baku industri non-standar, kebutuhan curah khusus, dan spesifikasi kemasan kustom yang dinilai berdasarkan kepatuhan dan kapabilitas.',
    },
    products: {
      en: [
        'Industrial raw materials and process inputs',
        'Specialty and bulk commodity requirements',
        'Customized product, grade, OEM & packaging specs',
        'New categories assessed case by case against compliance',
      ],
      id: [
        'Bahan baku industri dan input proses manufaktur',
        'Kebutuhan komoditas curah dan spesialisasi khusus',
        'Spesifikasi produk, grade, OEM & kemasan kustom',
        'Kategori baru yang dikaji per kasus terhadap kepatuhan',
      ],
    },
    verification: {
      en: [
        'Regulatory, HS-code & KBLI scope check',
        'Direct manufacturer / source validation',
        'Packaging, dangerous-goods & carrier check',
        'Written contract & risk-allocation alignment',
      ],
      id: [
        'Pemeriksaan regulasi, kode HS & ruang lingkup KBLI',
        'Validasi langsung produsen / sumber pasokan',
        'Pemeriksaan kemasan, barang berbahaya & operator kapal',
        'Penyelarasan kontrak tertulis & alokasi risiko',
      ],
    },
    disclaimer: {
      en: 'New categories are accepted strictly on a case-by-case basis, subject to regulatory scope, licensing, and verifiable supply capability.',
      id: 'Kategori baru diterima secara kasus per kasus, tunduk pada ruang lingkup regulasi, perizinan, dan kapabilitas pasokan terverifikasi.',
    },
  },
];

export const CHARCOAL_FAMILIES = [
  {
    family: { en: 'Natural Charcoal', id: 'Arang Alami' },
    stage: { en: 'Phase 1–2', id: 'Tahap 1–2' },
    examples: {
      en: 'Coconut shell charcoal; hardwood charcoal; other biomass charcoal',
      id: 'Arang tempurung kelapa; arang kayu keras; arang biomassa lainnya',
    },
    focus: {
      en: 'Origin, feedstock, carbonization process, moisture, ash, fixed carbon, and batch consistency',
      id: 'Asal, bahan baku, proses karbonisasi, kadar air, abu, fixed carbon, dan konsistensi batch',
    },
  },
  {
    family: { en: 'Charcoal Briquettes', id: 'Briket Arang' },
    stage: { en: 'Entry Priority', id: 'Prioritas Awal' },
    examples: {
      en: 'Shisha / hookah cubes & flats; BBQ hexagonal; industrial briquettes',
      id: 'Briket shisha/hookah (kubus & flat); heksagonal BBQ; briket industri',
    },
    focus: {
      en: 'Shape, dimensions, binder type, ash content, moisture, burn behavior, odor/smoke, and export packaging',
      id: 'Bentuk, dimensi, jenis perekat, kadar abu, kadar air, perilaku pembakaran, bau/asap, dan kemasan ekspor',
    },
  },
  {
    family: { en: 'Activated Carbon', id: 'Karbon Aktif' },
    stage: { en: 'Expansion Category', id: 'Kategori Ekspansi' },
    examples: {
      en: 'PAC (powdered); GAC (granular); pelletized activated carbon',
      id: 'PAC (serbuk); GAC (granular); karbon aktif pelet',
    },
    focus: {
      en: 'Raw material, activation method, iodine number, adsorption performance, particle size, and end-use application',
      id: 'Bahan baku, metode aktivasi, angka iodin, kinerja adsorpsi, ukuran partikel, dan aplikasi akhir',
    },
  },
  {
    family: { en: 'Biochar & Derivatives', id: 'Biochar & Turunan' },
    stage: { en: 'Expansion Category', id: 'Kategori Ekspansi' },
    examples: {
      en: 'Agricultural/industrial biochar; charcoal powder; carbonized biomass materials',
      id: 'Biochar pertanian/industri; bubuk arang; material biomassa terkarbonisasi',
    },
    focus: {
      en: 'Feedstock traceability, pyrolysis process, contaminants, carbon content, particle size, and intended application',
      id: 'Ketertelusuran bahan baku, proses pirolisis, kontaminan, kandungan karbon, ukuran partikel, dan aplikasi tujuan',
    },
  },
];

export const WORKFLOW_STEPS = [
  {
    num: '01',
    key: { en: 'Requirement', id: 'Kebutuhan' },
    title: { en: 'Buyer Inquiry & Requirement Assessment', id: 'Pertanyaan Pembeli & Asesmen Kebutuhan' },
    desc: {
      en: 'Capture exact product, specification, quantity, destination, delivery window, Incoterms, and payment expectations before engaging sources.',
      id: 'Catat produk, spesifikasi, kuantitas, tujuan, jadwal pengiriman, Incoterms, dan ekspektasi pembayaran sebelum menghubungi sumber.',
    },
    gate: { en: 'Complete RFQ Parameters', id: 'Parameter RFQ Lengkap' },
  },
  {
    num: '02',
    key: { en: 'Source', id: 'Sumber' },
    title: { en: 'Supplier Sourcing & Qualification', id: 'Pencarian & Kualifikasi Pemasok' },
    desc: {
      en: 'Identify relevant producers and verify legal identity, operational capability, demonstrable source access, and supporting documentation.',
      id: 'Identifikasi produsen relevan dan verifikasi identitas hukum, kapabilitas operasional, bukti kontrol sumber, serta dokumen pendukung.',
    },
    gate: { en: 'Identity & Evidence Record', id: 'Catatan Identitas & Bukti' },
  },
  {
    num: '03',
    key: { en: 'Offer', id: 'Penawaran' },
    title: { en: 'Product & Commercial Offer', id: 'Proposal Produk & Komersial' },
    desc: {
      en: 'Prepare a structured, conditional commercial offer only after key product specs, pricing basis, and supplier information are sufficiently supported.',
      id: 'Susun penawaran komersial terstruktur dan kondisional hanya setelah spesifikasi produk, dasar harga, dan info pemasok didukung bukti memadai.',
    },
    gate: { en: 'Conditional Offer Approval', id: 'Persetujuan Penawaran' },
  },
  {
    num: '04',
    key: { en: 'Agree', id: 'Sepakat' },
    title: { en: 'Negotiation & Contract Agreement', id: 'Negosiasi & Kesepakatan Kontrak' },
    desc: {
      en: 'Align price, quantity, quality tolerance, inspection method, delivery milestones, payment instruments, claims, liability, and dispute terms.',
      id: 'Selaraskan harga, kuantitas, toleransi mutu, metode inspeksi, jadwal pengiriman, instrumen pembayaran, klaim, tanggung jawab, dan sengketa.',
    },
    gate: { en: 'Signed Written Contract', id: 'Kontrak Tertulis Sah' },
  },
  {
    num: '05',
    key: { en: 'Verify', id: 'Verifikasi' },
    title: { en: 'Quality & Quantity Verification', id: 'Verifikasi Mutu & Kuantitas' },
    desc: {
      en: 'Coordinate agreed batch COA, testing, or independent inspection (such as SGS or equivalent) where required by contract and cargo type.',
      id: 'Koordinasikan COA batch, pengujian, atau inspeksi independen yang disepakati (seperti SGS atau setara) sesuai kontrak dan jenis kargo.',
    },
    gate: { en: 'Inspection / COA Sign-Off', id: 'Pengesahan Inspeksi / COA' },
  },
  {
    num: '06',
    key: { en: 'Ship', id: 'Kirim' },
    title: { en: 'Shipment & Export Documentation', id: 'Pengiriman & Dokumen Ekspor' },
    desc: {
      en: 'Coordinate logistics, shipping classification, carrier compliance, and export documentation in accordance with applicable rules and Incoterms.',
      id: 'Koordinasikan logistik, klasifikasi pengapalan, kepatuhan operator, dan dokumen ekspor sesuai aturan berlaku dan Incoterms.',
    },
    gate: { en: 'Bill of Lading & Export Pack', id: 'Bill of Lading & Dokumen Ekspor' },
  },
  {
    num: '07',
    key: { en: 'Close', id: 'Selesai' },
    title: { en: 'Delivery & Settlement', id: 'Pengiriman & Penyelesaian' },
    desc: {
      en: 'Track contractual delivery milestones and payment settlement, close the transaction cleanly, and archive full auditable trade records.',
      id: 'Pantau pencapaian pengiriman kontraktual dan penyelesaian pembayaran, tutup transaksi secara tertib, dan arsipkan rekam jejak audit.',
    },
    gate: { en: 'Settlement & Archive', id: 'Penyelesaian & Arsip' },
  },
];

export const SOLUTIONS = [
  {
    num: '01',
    title: { en: 'Bulk Commodity Supply', id: 'Suplai Komoditas Curah' },
    desc: {
      en: 'Structured sourcing and commercial coordination for industrial and commercial volume requirements, subject to confirmed source availability.',
      id: 'Pengadaan terstruktur dan koordinasi komersial untuk kebutuhan volume industri dan komersial, tunduk pada ketersediaan sumber terkonfirmasi.',
    },
  },
  {
    num: '02',
    title: { en: 'Direct Source Engagement', id: 'Akses Sumber Langsung' },
    desc: {
      en: 'Disciplined preference for actual producers, processors, and manufacturers with verifiable operations and demonstrable control of supply.',
      id: 'Prioritas disiplin pada produsen, pengolah, dan pabrik langsung dengan operasi terverifikasi serta kontrol pasokan yang dapat dibuktikan.',
    },
  },
  {
    num: '03',
    title: { en: 'OEM, Private Label & White Label', id: 'OEM, Private Label & White Label' },
    desc: {
      en: 'Coordination for customized product dimensions, branding, inner boxes, and export packaging where producer capability is confirmed.',
      id: 'Koordinasi penyesuaian dimensi produk, merek, kotak dalam, dan kemasan ekspor apabila kapabilitas produsen telah dikonfirmasi.',
    },
  },
  {
    num: '04',
    title: { en: 'Specification Matching', id: 'Penyelarasan Spesifikasi' },
    desc: {
      en: 'Alignment of product grade, technical quality parameters, packing format, volume schedule, delivery point, and Incoterms.',
      id: 'Penyelarasan grade produk, parameter mutu teknis, format kemasan, jadwal volume, titik serah, dan ketentuan Incoterms.',
    },
  },
  {
    num: '05',
    title: { en: 'Export & Trade Coordination', id: 'Koordinasi Ekspor & Perdagangan' },
    desc: {
      en: 'Commercial workflow support and export documentation coordination within agreed scope, regulations, and service-provider acceptance.',
      id: 'Dukungan alur kerja komersial dan koordinasi dokumen ekspor sesuai ruang lingkup yang disepakati, regulasi, dan penerimaan mitra jasa.',
    },
  },
];

export const COMPLIANCE_CHECKS = [
  {
    num: '01',
    title: { en: 'Counterparty & Source Capability', id: 'Kapabilitas Pihak & Sumber' },
    desc: {
      en: 'Verify legal entity identity, ownership/authority, address, operational existence, and verifiable access to production.',
      id: 'Verifikasi identitas badan hukum, kepemilikan/wewenang, alamat, eksistensi operasional, dan akses produksi terverifikasi.',
    },
  },
  {
    num: '02',
    title: { en: 'Technical Specs & Batch COA', id: 'Spesifikasi Teknis & COA Batch' },
    desc: {
      en: 'Support quality discussions with technical data sheets, batch COA, lab test reports, and site documentation where applicable.',
      id: 'Dukung pembahasan mutu dengan lembar data teknis, COA batch, laporan uji lab, dan dokumentasi lokasi sesuai kebutuhan.',
    },
  },
  {
    num: '03',
    title: { en: 'Independent Inspection', id: 'Inspeksi Independen' },
    desc: {
      en: 'Arrange loading-port or pre-shipment inspection through qualified independent surveyors (e.g., SGS or equivalent) where contracted.',
      id: 'Atur inspeksi pelabuhan muat atau pra-pengapalan melalui surveyor independen (mis. SGS atau setara) apabila disepakati dalam kontrak.',
    },
  },
  {
    num: '04',
    title: { en: 'Origin, Permits & Trade Controls', id: 'Asal, Perizinan & Kontrol Dagang' },
    desc: {
      en: 'Screen origin legality, export eligibility, permits, sanctions, restricted-party exposure, and applicable KBLI scope per transaction.',
      id: 'Tapis legalitas asal, kelayakan ekspor, perizinan, sanksi, eksposur pihak terlarang, serta ruang lingkup KBLI per transaksi.',
    },
  },
  {
    num: '05',
    title: { en: 'Packaging & Carrier Compliance', id: 'Kemasan & Kepatuhan Pengangkut' },
    desc: {
      en: 'Confirm shipping classification, dangerous-goods rules (where relevant), stowage, and carrier acceptance prior to dispatch.',
      id: 'Konfirmasi klasifikasi pengapalan, aturan barang berbahaya (jika relevan), pemuatan, dan persetujuan operator kapal sebelum kirim.',
    },
  },
  {
    num: '06',
    title: { en: 'Written Contractual Safeguards', id: 'Perlindungan Kontrak Tertulis' },
    desc: {
      en: 'Anchor every transaction in written terms defining specification, inspection, claims, payment security, liability, and dispute resolution.',
      id: 'Landasi setiap transaksi dengan kontrak tertulis yang mengatur spesifikasi, inspeksi, klaim, keamanan pembayaran, tanggung jawab, dan sengketa.',
    },
  },
];

export const UI_COPY = {
  nav: {
    home: { en: 'Home', id: 'Beranda' },
    about: { en: 'About', id: 'Tentang' },
    divisions: { en: 'Divisions', id: 'Divisi' },
    products: { en: 'Products', id: 'Produk' },
    catalog: { en: 'Catalog', id: 'Katalog' },
    charcoal: { en: 'Charcoal', id: 'Arang & Karbon' },
    process: { en: 'Process', id: 'Proses' },
    tools: { en: 'Trade Tools', id: 'Trade Tools' },
    inquiry: { en: 'Trade Inquiry', id: 'Formulir Inquiry' },
    contactUs: { en: 'Contact Us', id: 'Hubungi Kami' },
    contact: { en: 'Contact', id: 'Kontak' },
    inquireCta: { en: 'Submit RFQ', id: 'Kirim RFQ' },
    osBadge: { en: 'Tradevance OS', id: 'Tradevance OS' },
  },
  footer: {
    summary: {
      en: 'Indonesian B2B trading and procurement company focused on industrial commodities, energy resources, and strategic raw materials.',
      id: 'Perusahaan perdagangan dan pengadaan B2B Indonesia yang berfokus pada komoditas industri, sumber daya energi, dan bahan baku strategis.',
    },
    navigation: { en: 'Company', id: 'Perusahaan' },
    portfolios: { en: 'Mandates', id: 'Portofolio' },
    contactHeading: { en: 'Head Office', id: 'Kantor Pusat' },
    legalNote: {
      en: 'Information on this website reflects the company’s sourcing mandate and corporate profile. Product availability, supplier status, origin, specifications, certifications, pricing, and delivery arrangements are strictly subject to contract, verification, and regulatory eligibility.',
      id: 'Informasi pada situs ini mencerminkan mandat pengadaan dan profil perusahaan. Ketersediaan produk, status pemasok, asal, spesifikasi, sertifikasi, harga, dan pengaturan pengiriman tunduk sepenuhnya pada kontrak, verifikasi, dan kelayakan regulasi.',
    },
    osTeaserLabel: { en: 'Upcoming Platform', id: 'Platform Mendatang' },
    osTeaserLink: { en: 'Tradevance OS — Private Preview', id: 'Tradevance OS — Pratinjau Privat' },
    rights: {
      en: 'All rights reserved.',
      id: 'Seluruh hak cipta dilindungi.',
    },
  },
  home: {
    heroEyebrow: {
      en: 'PT Tradevance Global Resources · Jakarta, Indonesia',
      id: 'PT Tradevance Global Resources · Jakarta, Indonesia',
    },
    heroTitle: {
      en: 'Global Trade. Built on Trust.',
      id: 'Perdagangan Global. Dibangun di Atas Kepercayaan.',
    },
    heroSubtitle: {
      en: 'International industrial and commodity procurement and supply—connecting qualified supply sources with genuine buyer demand across Indonesia, Southeast Asia, and global markets.',
      id: 'Pengadaan dan suplai industri serta komoditas internasional—menghubungkan sumber pasokan terkualifikasi dengan kebutuhan pembeli nyata di Indonesia, Asia Tenggara, dan pasar global.',
    },
    heroPrimaryCta: { en: 'Submit Trade Inquiry', id: 'Ajukan Permintaan Dagang' },
    heroSecondaryCta: { en: 'Explore Divisions', id: 'Jelajahi Divisi' },
    heroCorridor: {
      en: 'Indonesia  →  Southeast Asia  →  Global Markets',
      id: 'Indonesia  →  Asia Tenggara  →  Pasar Global',
    },
    stats: [
      { value: { en: '05', id: '05' }, label: { en: 'Core Commodity Divisions', id: 'Divisi Komoditas Inti' } },
      { value: { en: '07', id: '07' }, label: { en: 'Stage Governed Workflow', id: 'Tahap Alur Terkendali' } },
      { value: { en: 'Direct', id: 'Langsung' }, label: { en: 'Producer Qualification Focus', id: 'Fokus Kualifikasi Produsen' } },
      { value: { en: 'Jakarta', id: 'Jakarta' }, label: { en: 'Rasuna Said CBD Head Office', id: 'Kantor Pusat CBD Rasuna Said' } },
    ],
    overviewIndex: { en: '01 / Company Overview', id: '01 / Profil Perusahaan' },
    overviewTitle: {
      en: 'Connecting industrial demand with qualified supply sources.',
      id: 'Menghubungkan permintaan industri dengan sumber pasokan terkualifikasi.',
    },
    overviewBody: {
      en: 'PT Tradevance Global Resources operates around disciplined qualification, transparent communication, documented evidence, and transaction-specific execution. Where required, we coordinate with qualified inspection, logistics, and financial service providers under agreed terms.',
      id: 'PT Tradevance Global Resources beroperasi dengan prinsip kualifikasi disiplin, komunikasi transparan, bukti terdokumentasi, dan eksekusi berbasis transaksi. Bila diperlukan, kami berkoordinasi dengan penyedia jasa inspeksi, logistik, dan keuangan sesuai ketentuan yang disepakati.',
    },
    overviewLink: { en: 'Corporate Profile & Governance', id: 'Profil Perusahaan & Tata Kelola' },
    pillars: [
      {
        num: 'I',
        title: { en: 'Source Access', id: 'Akses Sumber' },
        desc: {
          en: 'Priority engagement with verified producers, processors, and parties holding demonstrable control of supply.',
          id: 'Prioritas kemitraan dengan produsen, pengolah, dan pihak dengan kontrol sumber pasokan yang dapat dibuktikan.',
        },
      },
      {
        num: 'II',
        title: { en: 'Commercial Coordination', id: 'Koordinasi Komersial' },
        desc: {
          en: 'Structured buyer–supplier alignment spanning grade, volume, packing, Incoterms, documentation, and delivery schedules.',
          id: 'Penyelarasan pembeli–pemasok yang terstruktur meliputi grade, volume, kemasan, Incoterms, dokumen, dan jadwal pengiriman.',
        },
      },
      {
        num: 'III',
        title: { en: 'Evidence-Led Execution', id: 'Eksekusi Berbasis Bukti' },
        desc: {
          en: 'Conditional commitments progressing only against verifiable documentation, independent inspection, and signed contracts.',
          id: 'Komitmen kondisional yang berjalan hanya berdasarkan dokumen terverifikasi, inspeksi independen, dan kontrak tertulis.',
        },
      },
    ],
    divisionsIndex: { en: '02 / Core Business Divisions', id: '02 / Divisi Bisnis Inti' },
    divisionsTitle: {
      en: 'A focused portfolio across strategic resource markets.',
      id: 'Portofolio terfokus pada pasar sumber daya strategis.',
    },
    divisionsNote: {
      en: 'Product categories represent Tradevance’s sourcing mandate—not confirmed stock, immediate availability, or a binding offer. All specifications, origin, pricing, and compliance are subject to verification and contract.',
      id: 'Kategori produk merepresentasikan mandat pengadaan Tradevance—bukan konfirmasi stok, ketersediaan segera, atau penawaran mengikat. Seluruh spesifikasi, asal, harga, dan kepatuhan tunduk pada verifikasi dan kontrak.',
    },
    divisionsCta: { en: 'View All Divisions', id: 'Lihat Semua Divisi' },
    charcoalSpotlightEyebrow: {
      en: 'Strategic Product Focus',
      id: 'Fokus Produk Strategis',
    },
    charcoalSpotlightTitle: {
      en: 'Charcoal & Carbon Products',
      id: 'Arang & Produk Karbon',
    },
    charcoalSpotlightBody: {
      en: 'Our dedicated commercial development line spans coconut shell charcoal and briquettes as the initial entry priority, with structured expansion pathways toward activated carbon and biochar—each governed by distinct technical qualification.',
      id: 'Lini pengembangan komersial khusus kami mencakup arang tempurung kelapa dan briket sebagai prioritas awal, dengan jalur ekspansi terstruktur menuju karbon aktif dan biochar—masing-masing dengan kualifikasi teknis tersendiri.',
    },
    charcoalSpotlightCta: { en: 'Explore Charcoal Scope', id: 'Lihat Cakupan Arang' },
    solutionsIndex: { en: '03 / Procurement Solutions', id: '03 / Solusi Pengadaan' },
    solutionsTitle: {
      en: 'From requirement to coordinated supply.',
      id: 'Dari kebutuhan hingga pasokan terkoordinasi.',
    },
    workflowIndex: { en: '04 / Trading Workflow', id: '04 / Alur Perdagangan' },
    workflowTitle: {
      en: 'A disciplined process from inquiry to settlement.',
      id: 'Proses disiplin dari pertanyaan hingga penyelesaian.',
    },
    workflowControl: {
      en: 'Control Point: Inspection, shipping, payment instruments, and delivery arrangements are strictly subject to written contract, applicable regulation, and service-provider acceptance.',
      id: 'Titik Kendali: Inspeksi, pengapalan, instrumen pembayaran, dan pengaturan pengiriman tunduk sepenuhnya pada kontrak tertulis, regulasi berlaku, dan penerimaan penyedia jasa.',
    },
    workflowCta: { en: 'Full Process & Commercial Terms', id: 'Proses Lengkap & Ketentuan Komersial' },
    complianceIndex: { en: '05 / Quality & Compliance', id: '05 / Mutu & Kepatuhan' },
    complianceTitle: {
      en: 'Evidence before assurance.',
      id: 'Bukti sebelum jaminan.',
    },
    complianceTagline: {
      en: 'Transparent Process. Documented Evidence. Human Accountability.',
      id: 'Proses Transparan. Bukti Terdokumentasi. Akuntabilitas Manusia.',
    },
    osIndex: { en: '06 / Next Chapter · Digital Layer', id: '06 / Bab Berikutnya · Lapisan Digital' },
    osTitle: {
      en: 'Introducing Tradevance OS',
      id: 'Memperkenalkan Tradevance OS',
    },
    osBody: {
      en: 'Alongside our physical trading and procurement desk, we are building Tradevance OS—an upcoming digital trade workspace designed to bring structured RFQs, counterparty verification records, and governed workflows together. Development is ongoing; private preview access is available by inquiry.',
      id: 'Seiring operasional perdagangan dan pengadaan fisik kami, kami tengah membangun Tradevance OS—ruang kerja perdagangan digital mendatang untuk menyatukan RFQ terstruktur, catatan verifikasi pihak terkait, dan alur kerja terkendali. Pengembangan terus berlangsung; akses pratinjau privat tersedia melalui permintaan.',
    },
    osPrimaryCta: { en: 'Request Early Access', id: 'Ajukan Akses Awal' },
    osSecondaryCta: { en: 'Preview Workspace', id: 'Pratinjau Workspace' },
    ctaEyebrow: { en: 'Global Partnerships', id: 'Kemitraan Global' },
    ctaTitle: {
      en: 'Let’s build trusted trade partnerships.',
      id: 'Mari membangun kemitraan dagang yang tepercaya.',
    },
    ctaBody: {
      en: 'We welcome verified industrial buyers, direct producers, manufacturers, and strategic logistics, inspection, and finance partners.',
      id: 'Kami menyambut pembeli industri terverifikasi, produsen langsung, pabrik, serta mitra strategis logistik, inspeksi, dan keuangan.',
    },
  },
  contact: {
    index: { en: 'Contact & Trade Inquiry', id: 'Kontak & Permintaan Dagang' },
    title: {
      en: 'Initiate a structured trade conversation.',
      id: 'Mulai komunikasi perdagangan yang terstruktur.',
    },
    subtitle: {
      en: 'Share your sourcing requirement, supply capability, or partnership inquiry. Every submission generates a structured RFQ reference ready for immediate dispatch via WhatsApp or Email.',
      id: 'Sampaikan kebutuhan pengadaan, kapabilitas pasokan, atau pertanyaan kemitraan Anda. Setiap pengajuan menghasilkan nomor referensi RFQ terstruktur yang siap dikirim langsung via WhatsApp atau Email.',
    },
    formTitle: { en: 'Trade Inquiry / RFQ Form', id: 'Formulir Permintaan Dagang / RFQ' },
    formNote: {
      en: 'All submissions are treated as exploratory inquiries and do not constitute a binding offer or commitment of supply. Final terms are subject to verification and written contract.',
      id: 'Seluruh pengajuan bersifat pertanyaan awal dan bukan merupakan penawaran mengikat atau komitmen pasokan. Ketentuan akhir tunduk pada verifikasi dan kontrak tertulis.',
    },
    roles: [
      { id: 'buyer', label: { en: 'Buyer / Importer', id: 'Pembeli / Importir' } },
      { id: 'supplier', label: { en: 'Producer / Supplier', id: 'Produsen / Pemasok' } },
      { id: 'partner', label: { en: 'Partner & Vendor', id: 'Partner & Vendor' } },
      { id: 'os', label: { en: 'Tradevance OS Preview', id: 'Pratinjau Tradevance OS' } },
    ],
    fields: {
      fullName: { en: 'Full Name *', id: 'Nama Lengkap *' },
      company: { en: 'Company / Organization *', id: 'Perusahaan / Organisasi *' },
      email: { en: 'Corporate Email *', id: 'Email Perusahaan *' },
      phone: { en: 'Phone / WhatsApp *', id: 'Telepon / WhatsApp *' },
      country: { en: 'Country *', id: 'Negara *' },
      division: { en: 'Commodity Division / Topic', id: 'Divisi Komoditas / Topik' },
      productSpec: { en: 'Product, Grade & Specification', id: 'Produk, Grade & Spesifikasi' },
      volume: { en: 'Estimated Volume / Quantity', id: 'Estimasi Volume / Kuantitas' },
      incoterms: { en: 'Preferred Incoterms', id: 'Preferensi Incoterms' },
      destination: { en: 'Destination / Loading Port', id: 'Pelabuhan Tujuan / Muat' },
      paymentTerm: { en: 'Payment Expectation', id: 'Ekspektasi Pembayaran' },
      message: { en: 'Additional Details & Timeline *', id: 'Detail Tambahan & Jadwal *' },
      consent: {
        en: 'I acknowledge that inquiries are subject to verification, compliance screening, and written contract before any commercial commitment.',
        id: 'Saya memahami bahwa permintaan ini tunduk pada verifikasi, pemeriksaan kepatuhan, dan kontrak tertulis sebelum adanya komitmen komersial.',
      },
    },
    submit: { en: 'Prepare & Submit Inquiry', id: 'Siapkan & Kirim Permintaan' },
    submitting: { en: 'Recording Inquiry…', id: 'Memproses Permintaan…' },
    successTitle: { en: 'Trade Inquiry Ready', id: 'Permintaan Dagang Siap' },
    successLead: {
      en: 'Dispatch your structured inquiry directly to our commercial desk via WhatsApp or Email so our team can respond promptly.',
      id: 'Kirimkan rincian permintaan terstruktur Anda langsung ke tim komersial kami melalui WhatsApp atau Email agar dapat segera ditindaklanjuti.',
    },
    sendWhatsapp: { en: 'Send via WhatsApp', id: 'Kirim via WhatsApp' },
    sendEmail: { en: 'Send via Email', id: 'Kirim via Email' },
    copySummary: { en: 'Copy Summary', id: 'Salin Ringkasan' },
    copied: { en: 'Copied!', id: 'Tersalin!' },
    downloadTxt: { en: 'Download .txt', id: 'Unduh .txt' },
    newInquiry: { en: 'Submit Another Inquiry', id: 'Buat Permintaan Baru' },
  },
} as const;
