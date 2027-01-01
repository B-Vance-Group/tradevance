export interface IncotermRow {
  stepEn: string;
  stepId: string;
  fob: 'seller' | 'buyer' | 'split';
  cfr: 'seller' | 'buyer' | 'split';
  cif: 'seller' | 'buyer' | 'split';
}

export const INCOTERMS_MATRIX: IncotermRow[] = [
  { stepEn: 'Export Packaging & Labeling', stepId: 'Kemasan & Label Ekspor', fob: 'seller', cfr: 'seller', cif: 'seller' },
  { stepEn: 'Inland Trucking to POL', stepId: 'Trucking ke Pelabuhan Muat (POL)', fob: 'seller', cfr: 'seller', cif: 'seller' },
  { stepEn: 'Export Clearance & Terminal Handling (POL)', stepId: 'Clearance Ekspor & THC (POL)', fob: 'seller', cfr: 'seller', cif: 'seller' },
  { stepEn: 'Loading On Board Vessel', stepId: 'Pemuatan ke Atas Kapal', fob: 'seller', cfr: 'seller', cif: 'seller' },
  { stepEn: 'Main Ocean Freight', stepId: 'Biaya Pengapalan Laut Utama', fob: 'buyer', cfr: 'seller', cif: 'seller' },
  { stepEn: 'Marine Cargo Insurance', stepId: 'Asuransi Kargo Laut', fob: 'buyer', cfr: 'buyer', cif: 'seller' },
  { stepEn: 'Unloading & Import Duty (POD)', stepId: 'Bongkar Muat & Bea Masuk (POD)', fob: 'buyer', cfr: 'buyer', cif: 'buyer' },
];

export interface GuideSection {
  id: string;
  num: string;
  tagEn: string;
  tagId: string;
  titleEn: string;
  titleId: string;
  summaryEn: string;
  summaryId: string;
  bulletsEn: string[];
  bulletsId: string[];
  ctaLabelEn: string;
  ctaLabelId: string;
  ctaHref: string;
}

export const TRADE_GUIDES: GuideSection[] = [
  {
    id: 'incoterms',
    num: '01',
    tagEn: 'Incoterms® 2020',
    tagId: 'Incoterms® 2020',
    titleEn: 'FOB vs CFR vs CIF: Who Pays & Bears Risk?',
    titleId: 'FOB vs CFR vs CIF: Siapa Menanggung Biaya & Risiko?',
    summaryEn:
      'Choosing the right Incoterm prevents unexpected terminal, freight, and insurance costs. Note that under all three terms, physical risk transfers once cargo is loaded on board at the Port of Loading (POL).',
    summaryId:
      'Pemilihan Incoterms yang tepat mencegah biaya tak terduga di pelabuhan. Pada FOB, CFR, maupun CIF, risiko fisik berpindah begitu kargo dimuat ke atas kapal di pelabuhan muat (POL).',
    bulletsEn: [
      'FOB (Free On Board): Ideal when the buyer controls preferred ocean freight contracts or consolidates multiple suppliers.',
      'CFR (Cost & Freight): Seller books and pays main sea freight to POD, while the buyer arranges their own marine insurance.',
      'CIF (Cost, Insurance & Freight): Convenient turnkey quote to destination port including minimum Institute Cargo Clauses (C) cover—upgrade to (A) if needed.',
      'Always define the exact named port (e.g., FOB Tanjung Priok vs CIF Jebel Ali) inside the executed contract.',
    ],
    bulletsId: [
      'FOB (Free On Board): Cocok bila buyer sudah punya kontrak pelayaran sendiri atau menggabungkan beberapa supplier.',
      'CFR (Cost & Freight): Penjual menanggung biaya kapal ke pelabuhan tujuan (POD), sedangkan asuransi kargo diurus buyer.',
      'CIF (Cost, Insurance & Freight): Praktis sampai pelabuhan tujuan termasuk asuransi standar minimum—bisa dinaikkan ke All-Risk (ICC A) sesuai kontrak.',
      'Selalu tulis nama pelabuhan secara spesifik (mis. FOB Tanjung Priok / CIF Jebel Ali) di dalam kontrak tertulis.',
    ],
    ctaLabelEn: 'Open FOB / CFR / CIF Estimator',
    ctaLabelId: 'Buka Kalkulator FOB / CFR / CIF',
    ctaHref: '/tools/?tab=cost',
  },
  {
    id: 'charcoal-docs',
    num: '02',
    tagEn: 'Export Documentation',
    tagId: 'Dokumen Ekspor',
    titleEn: 'Charcoal & Carbon Export Docs (MSDS & Self-Heating Test)',
    titleId: 'Panduan Dokumen Ekspor Arang (MSDS & Uji Self-Heating)',
    summaryEn:
      'Charcoal shipments face strict maritime carrier safety screening due to spontaneous combustion rules (IMDG / UN Class 4.2 awareness). Activated carbon and biochar require separate specifications and lab testing.',
    summaryId:
      'Pengiriman arang diawasi ketat oleh perusahaan pelayaran terkait aturan keamanan kargo (IMDG / UN Class 4.2). Karbon aktif dan biochar memerlukan spesifikasi serta pengujian laboratorium yang berbeda.',
    bulletsEn: [
      'Core shipping set: Bill of Lading (B/L), Commercial Invoice, Packing List, and Certificate of Origin (COO / Form D/AK/etc.).',
      'Safety & carrier approval: Up-to-date MSDS/SDS and Self-Heating Test (UN N.4 method where requested by shipping lines).',
      'Quality verification: Batch COA covering Ash, Moisture, Fixed Carbon, Volatile Matter, and Burning Time.',
      'Critical distinction: Ordinary charcoal briquettes are NOT interchangeable with Activated Carbon (PAC/GAC) or Biochar.',
    ],
    bulletsId: [
      'Dokumen inti pengapalan: Bill of Lading (B/L), Commercial Invoice, Packing List, dan COO (Form D/AK/dll.).',
      'Persetujuan pelayaran: MSDS/SDS terbaru dan Uji Self-Heating (metode UN N.4 bila diminta shipping line).',
      'Verifikasi kualitas: COA batch terbaru berisi Kadar Abu, Air, Fixed Carbon, Volatile Matter, & durasi bara.',
      'Perbedaan penting: Arang/briket biasa TIDAK sama dengan Karbon Aktif (PAC/GAC) maupun Biochar.',
    ],
    ctaLabelEn: 'Build Charcoal RFQ Spec PDF',
    ctaLabelId: 'Buat Draft RFQ Arang (PDF)',
    ctaHref: '/tools/?tab=spec&template=coconut-briquette',
  },
  {
    id: 'payment-inspection',
    num: '03',
    tagEn: 'Risk & Governance',
    tagId: 'Risiko & Tata Kelola',
    titleEn: 'LC at Sight vs TT & Independent Pre-Shipment Inspection',
    titleId: 'Alur LC at Sight vs TT & Inspeksi Independen (SGS/Sucofindo)',
    summaryEn:
      'Structured international commodity deals rely on independent verification before funds move—never on blind advance deposits or unverified broker claims.',
    summaryId:
      'Transaksi komoditas global yang aman selalu mengandalkan verifikasi independen sebelum pembayaran dirilis—bukan transfer tanpa kontrol atau janji perantara.',
    bulletsEn: [
      'Stage 1 (RFQ / Triage): No bank POF or BCL is required at initial inquiry. Focus on clear specs, volume, and verified company identity.',
      'Independent Inspection: Third-party surveyors (SGS, Sucofindo, Intertek, Bureau Veritas) verify weight, sampling, lab specs, and container sealing at POL.',
      'Irrevocable LC at Sight: Bank releases payment only when compliant shipping documents (B/L, COA, COO, Inspection Cert) match LC terms.',
      'TT (Telegraphic Transfer): Commonly structured with agreed milestones (e.g. balance against scan of B/L + independent inspection report), strictly per executed contract.',
    ],
    bulletsId: [
      'Tahap 1 (RFQ / Triage): Tidak perlu POF/BCL bank saat inquiry awal. Fokus pada spesifikasi, volume, dan kejelasan entitas perusahaan.',
      'Inspeksi Independen: Surveyor pihak ketiga (SGS, Sucofindo, Intertek, Bureau Veritas) mengecek berat, sampling, uji lab, & segel kontainer di POL.',
      'LC at Sight (Irrevocable): Bank hanya mencairkan pembayaran bila seluruh dokumen pengapalan (B/L, COA, COO, sertifikat inspeksi) sesuai syarat LC.',
      'TT (Telegraphic Transfer): Umumnya berbasis tahapan terkendali (mis. pelunasan terhadap salinan B/L + laporan surveyor), tunduk pada kontrak tertulis.',
    ],
    ctaLabelEn: 'Start Qualified Trade Inquiry',
    ctaLabelId: 'Ajukan Trade Inquiry Terstruktur',
    ctaHref: '/contact/?role=buyer',
  },
];
