import type { InquiryRole } from './inquiry';

export interface SelectOption {
  value: string;
  en: string;
  id: string;
}

export interface DocumentSlot {
  id: string;
  labelEn: string;
  labelId: string;
  hintEn: string;
  hintId: string;
  required: boolean;
  accept: string;
}

export interface AttachedFileItem {
  slotId: string;
  slotLabel: string;
  name: string;
  type: string;
  size: number;
  base64: string;
}

export const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4 MB per file (reliable on Apps Script)
export const MAX_TOTAL_BYTES = 10 * 1024 * 1024; // 10 MB total payload
export const ALLOWED_EXTENSIONS = ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'jpg', 'jpeg', 'png'];

export const FREE_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'yahoo.com',
  'yahoo.co.id',
  'hotmail.com',
  'outlook.com',
  'live.com',
  'icloud.com',
  'aol.com',
  'proton.me',
  'protonmail.com',
  'yandex.com',
  'mail.com',
  'rocketmail.com',
]);

export const BUYER_ENTITY_TYPES: SelectOption[] = [
  { value: 'End-Buyer / Industrial User', en: 'End-Buyer / Industrial User', id: 'End-Buyer / Pengguna Industri' },
  { value: 'Authorized Corporate Mandate', en: 'Authorized Corporate Mandate', id: 'Mandat Korporasi Resmi' },
  { value: 'Licensed Trading House', en: 'Licensed Trading House', id: 'Perusahaan Trading Berizin' },
  { value: 'Importer / Distributor', en: 'Importer / Distributor', id: 'Importir / Distributor' },
];

export const BUYER_FREQUENCIES: SelectOption[] = [
  { value: 'Trial / Spot Shipment', en: 'Trial / Spot Shipment', id: 'Uji Coba / Spot Shipment' },
  { value: 'Monthly Contract', en: 'Monthly Contract', id: 'Kontrak Bulanan' },
  { value: 'Quarterly Supply', en: 'Quarterly Supply', id: 'Suplai Triwulanan' },
  { value: 'Annual Offtake', en: 'Annual Offtake', id: 'Kontrak Tahunan (Offtake)' },
];

export const INSPECTION_OPTIONS: SelectOption[] = [
  { value: 'To Be Discussed', en: 'To Be Discussed', id: 'Akan Dibahas' },
  { value: 'SGS', en: 'SGS Independent Inspection', id: 'Inspeksi Independen SGS' },
  { value: 'Sucofindo', en: 'Sucofindo / Surveyor Indonesia', id: 'Sucofindo / Surveyor Indonesia' },
  { value: 'Intertek / Bureau Veritas', en: 'Intertek / Bureau Veritas', id: 'Intertek / Bureau Veritas' },
  { value: 'Buyer Lab / COA Verified', en: 'COA / Accredited Lab Test', id: 'COA / Uji Lab Terakreditasi' },
];

// Directly aligned with PT Tradevance Global Resources Supplier Registration Form
export const SUPPLIER_OWNERSHIP_TYPES: SelectOption[] = [
  { value: 'Manufacturer / Producer', en: 'Manufacturer / Producer', id: 'Manufacturer / Produsen' },
  { value: 'Mining Company / Resource Owner', en: 'Mining Company / Resource Owner', id: 'Perusahaan Tambang / Pemilik Sumber Daya' },
  { value: 'Plantation / Agricultural Producer', en: 'Plantation / Agricultural Producer', id: 'Produsen Perkebunan / Pertanian' },
  { value: 'Authorized Distributor', en: 'Authorized Distributor (Principal LoA)', id: 'Distributor Resmi (dengan LoA)' },
  { value: 'Direct Stockist / Inventory Owner', en: 'Direct Stockist / Inventory Owner', id: 'Pemilik Persediaan Langsung (Stockist)' },
  { value: 'Other (Direct Control)', en: 'Other (Direct Verified Control)', id: 'Lainnya (dengan Bukti Penguasaan Langsung)' },
];

// Exact 15 commodity categories from Tradevance Supplier Registration Form
export const SUPPLIER_CATEGORIES: string[] = [
  'Agricultural Commodities',
  'Food & Feed Commodities',
  'Soft Commodities',
  'Metals & Precious Metals',
  'Minerals & Industrial Minerals',
  'Critical Minerals & Rare Earth Elements',
  'Energy Resources',
  'Oil & Gas',
  'Coal & Solid Fuels',
  'Renewable Energy Resources',
  'Biofuels & Biomass',
  'Industrial Chemicals',
  'Battery & Advanced Materials',
  'Strategic Raw Materials',
  'Other Commodities / Resources',
];

export const EXPORT_EXPERIENCE_OPTIONS: SelectOption[] = [
  { value: 'Direct Exporter', en: 'Yes — direct international export experience', id: 'Ya — pernah ekspor secara langsung' },
  { value: 'Via Export Partner', en: 'Yes — supplied via authorized distributor / export partner', id: 'Ya — memasok melalui distributor / mitra ekspor resmi' },
  { value: 'Ready for Export', en: 'No export yet — ready to supply international markets', id: 'Belum pernah ekspor — siap memasok pasar internasional' },
  { value: 'Needs Export Support', en: 'No experience yet — needs export coordination support', id: 'Belum berpengalaman — butuh dukungan koordinasi ekspor' },
];

export type PartnerGroup = 'trade' | 'corporate';

export const TRADE_EXECUTION_CATEGORIES: SelectOption[] = [
  { value: 'Freight Forwarder / Shipping Line', en: 'Freight Forwarder / Shipping Line', id: 'Freight Forwarder / Pelayaran' },
  { value: 'Surveyor / Independent Inspection', en: 'Surveyor / Independent Inspection (SGS/Sucofindo/etc.)', id: 'Surveyor / Inspeksi Independen' },
  { value: 'Testing Laboratory', en: 'Accredited Testing Laboratory (ISO/KAN)', id: 'Laboratorium Pengujian Terakreditasi (ISO/KAN)' },
  { value: 'Customs Broker / PPJK', en: 'Customs Broker / PPJK', id: 'Customs Broker / PPJK' },
  { value: 'Trade Finance / Insurance', en: 'Trade Finance / Cargo Insurance', id: 'Trade Finance / Asuransi Kargo' },
  { value: 'Port / Warehousing / Tank Terminal', en: 'Port / Warehousing / Tank Terminal', id: 'Pelabuhan / Pergudangan / Tangki' },
  { value: 'Legal / Trade Advisory', en: 'Legal / Compliance / Trade Advisory', id: 'Legal / Kepatuhan / Konsultan Dagang' },
];

export const CORPORATE_VENDOR_CATEGORIES: SelectOption[] = [
  { value: 'Finance / Accounting / Tax Consultant', en: 'Finance / Accounting / Tax Consultant', id: 'Konsultan Keuangan / Akuntansi / Pajak' },
  { value: 'Office Equipment & ATK Supplier', en: 'Office Equipment, Supplies & ATK', id: 'Peralatan Kantor, Perlengkapan & ATK' },
  { value: 'IT / Software / Digital Services', en: 'IT / Software / Website & Digital Agency', id: 'IT / Software / Website & Agensi Digital' },
  { value: 'Local Logistics / Courier', en: 'Local Logistics / Courier / Transport', id: 'Logistik Lokal / Kurir / Transportasi' },
  { value: 'Facility / Interior / General Services', en: 'Facility / Interior / General Services', id: 'Fasilitas / Interior / Jasa Umum' },
  { value: 'Other Corporate Product / Service', en: 'Other General Product / Corporate Service', id: 'Produk / Jasa Umum Korporasi Lainnya' },
];

export const PARTNER_CATEGORIES: SelectOption[] = [
  ...TRADE_EXECUTION_CATEGORIES,
  ...CORPORATE_VENDOR_CATEGORIES,
];

const CORPORATE_VALUE_SET = new Set(CORPORATE_VENDOR_CATEGORIES.map((c) => c.value));

export function getPartnerGroup(categoryValue?: string): PartnerGroup {
  if (categoryValue && CORPORATE_VALUE_SET.has(categoryValue)) {
    return 'corporate';
  }
  return 'trade';
}

export const OS_INTEREST_OPTIONS: SelectOption[] = [
  { value: 'Buyer Workspace', en: 'Buyer / Procurement Workspace', id: 'Workspace Pembeli / Pengadaan' },
  { value: 'Supplier Onboarding', en: 'Supplier Qualification Portal', id: 'Portal Kualifikasi Pemasok' },
  { value: 'Trade Compliance & Docs', en: 'Trade Documentation & Compliance', id: 'Dokumentasi & Kepatuhan Dagang' },
  { value: 'Strategic Pilot / Partnership', en: 'Strategic Pilot / Ecosystem Partner', id: 'Pilot Strategis / Mitra Ekosistem' },
];

export const PARTNER_DOC_SLOTS: Record<PartnerGroup, DocumentSlot[]> = {
  trade: [
    {
      id: 'partner_profile',
      labelEn: 'Company Profile / Capability Deck *',
      labelId: 'Company Profile / Capability Deck *',
      hintEn: 'Service scope, ports/regions covered, & track record (max 4 MB)',
      hintId: 'Cakupan layanan, pelabuhan/wilayah, & rekam jejak (maks. 4 MB)',
      required: true,
      accept: '.pdf,.doc,.docx,.jpg,.jpeg,.png',
    },
    {
      id: 'partner_license',
      labelEn: 'Operating License / Accreditation *',
      labelId: 'Lisensi / Akreditasi Usaha *',
      hintEn: 'e.g., SIUJPT, PPJK, ISO/IEC 17025, KAN, or equivalent permit',
      hintId: 'Mis. SIUJPT, PPJK, ISO/IEC 17025, KAN, atau izin setara',
      required: true,
      accept: '.pdf,.jpg,.jpeg,.png',
    },
    {
      id: 'partner_rates',
      labelEn: 'Indicative Rate Card / Service List',
      labelId: 'Daftar Layanan / Rate Card Indikatif',
      hintEn: 'Optional — accelerates partner onboarding triage (max 4 MB)',
      hintId: 'Opsional — mempercepat proses peninjauan awal (maks. 4 MB)',
      required: false,
      accept: '.pdf,.xls,.xlsx,.doc,.docx',
    },
  ],
  corporate: [
    {
      id: 'vendor_profile',
      labelEn: 'Company Profile / Product & Service Catalogue *',
      labelId: 'Company Profile / Katalog Produk atau Jasa *',
      hintEn: 'Overview of your products, packages, or consulting scope (max 4 MB)',
      hintId: 'Ringkasan produk, paket jasa, atau ruang lingkup layanan (maks. 4 MB)',
      required: true,
      accept: '.pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png',
    },
    {
      id: 'vendor_legality',
      labelEn: 'Business Registration (NIB / NPWP / Legalitas) *',
      labelId: 'Legalitas Usaha (NIB / NPWP / Akta) *',
      hintEn: 'Confidential parts may be redacted while core identity stays legible',
      hintId: 'Bagian rahasia boleh disamarkan selama data inti tetap terbaca',
      required: true,
      accept: '.pdf,.jpg,.jpeg,.png',
    },
    {
      id: 'vendor_proposal',
      labelEn: 'Rate Card / Proposal / Price List',
      labelId: 'Rate Card / Proposal / Daftar Harga',
      hintEn: 'Optional — helps procurement review your offering faster (max 4 MB)',
      hintId: 'Opsional — mempermudah tim pengadaan menilai penawaran (maks. 4 MB)',
      required: false,
      accept: '.pdf,.xls,.xlsx,.doc,.docx',
    },
  ],
};

export const DOCUMENT_SLOTS_BY_ROLE: Record<InquiryRole, DocumentSlot[]> = {
  buyer: [
    {
      id: 'buyer_profile',
      labelEn: 'Company Profile / Business Registration',
      labelId: 'Company Profile / Legalitas Perusahaan',
      hintEn: 'Optional for fast-track triage (PDF / JPG / PNG, max 4 MB)',
      hintId: 'Opsional untuk percepatan verifikasi awal (PDF / JPG / PNG, maks. 4 MB)',
      required: false,
      accept: '.pdf,.doc,.docx,.jpg,.jpeg,.png',
    },
    {
      id: 'buyer_rfq',
      labelEn: 'LOI / RFQ Specification Sheet',
      labelId: 'LOI / Lembar Spesifikasi RFQ',
      hintEn: 'Product specs, target volume, or packaging requirements (max 4 MB)',
      hintId: 'Spesifikasi produk, target volume, atau kemasan (maks. 4 MB)',
      required: false,
      accept: '.pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png',
    },
  ],
  supplier: [
    {
      id: 'sup_profile',
      labelEn: 'Company Profile / Facility Presentation *',
      labelId: 'Company Profile / Presentasi Fasilitas *',
      hintEn: 'Overview of operations, facilities & corporate background (max 4 MB)',
      hintId: 'Gambaran operasional, fasilitas produksi & profil usaha (maks. 4 MB)',
      required: true,
      accept: '.pdf,.doc,.docx,.jpg,.jpeg,.png',
    },
    {
      id: 'sup_legality',
      labelEn: 'Legal Registration (NIB / Business License) *',
      labelId: 'Legalitas Usaha (NIB / Izin Usaha / Akta) *',
      hintEn: 'Confidential sections may be redacted where verification stays intact',
      hintId: 'Bagian rahasia boleh disamarkan selama data inti tetap terbaca',
      required: true,
      accept: '.pdf,.jpg,.jpeg,.png',
    },
    {
      id: 'sup_specs',
      labelEn: 'Catalogue / TDS / COA / SDS (MSDS) *',
      labelId: 'Katalog / TDS / COA / SDS (MSDS) *',
      hintEn: 'Specs, grade, recent lab report, or price list (PDF / XLS / JPG)',
      hintId: 'Spesifikasi, grade, hasil uji lab terbaru, atau daftar harga',
      required: true,
      accept: '.pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png',
    },
    {
      id: 'sup_authority',
      labelEn: 'Direct Supply Evidence (Facility / IUP / LoA / Stock) *',
      labelId: 'Bukti Kepemilikan / Otorisasi Langsung *',
      hintEn: 'Factory/mine/plantation proof, principal LoA, or inventory evidence',
      hintId: 'Bukti pabrik/tambang/kebun, LoA resmi principal, atau bukti stok',
      required: true,
      accept: '.pdf,.doc,.docx,.jpg,.jpeg,.png',
    },
  ],
  partner: PARTNER_DOC_SLOTS.trade,
  os: [],
};

export function getDocumentSlots(role: InquiryRole, partnerCategory?: string): DocumentSlot[] {
  if (role === 'partner') {
    return PARTNER_DOC_SLOTS[getPartnerGroup(partnerCategory)];
  }
  return DOCUMENT_SLOTS_BY_ROLE[role];
}

export interface PreScreeningInput {
  role: InquiryRole;
  fullName: string;
  jobTitle: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  website: string;
  productSpec: string;
  volume: string;
  destination: string;
  supplierOwnership: string;
  supplierRelation: string;
  supplierCategories: string[];
  supplierOrigin: string;
  supplierCapacity: string;
  partnerCategory: string;
  partnerRegions: string;
  partnerLicenses: string;
  message: string;
  attachedFiles: AttachedFileItem[];
  consentAccuracy: boolean;
  consentData: boolean;
}

export interface ScreeningCheck {
  id: string;
  status: 'pass' | 'warn' | 'missing';
  en: string;
  idLabel: string;
}

export interface PreScreeningResult {
  score: number;
  tier: 'ready' | 'review' | 'incomplete';
  tierLabelEn: string;
  tierLabelId: string;
  checks: ScreeningCheck[];
  redFlagsEn: string[];
  redFlagsId: string[];
}

export function isFreeEmailDomain(email: string): boolean {
  const parts = email.trim().toLowerCase().split('@');
  if (parts.length !== 2) return false;
  return FREE_EMAIL_DOMAINS.has(parts[1]);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Deterministic Fase 1 Pre-Screening / Initial Triage Engine.
 * Runs instantaneously in the browser (Rp 0, zero API key required).
 * Never approves or guarantees counterparty legitimacy — always requires human verification.
 */
export function evaluatePreScreening(input: PreScreeningInput): PreScreeningResult {
  const checks: ScreeningCheck[] = [];
  const redFlagsEn: string[] = [];
  const redFlagsId: string[] = [];
  let earned = 0;
  let possible = 0;

  const add = (
    weight: number,
    status: 'pass' | 'warn' | 'missing',
    en: string,
    idLabel: string,
    id: string
  ) => {
    possible += weight;
    if (status === 'pass') earned += weight;
    else if (status === 'warn') earned += weight * 0.55;
    checks.push({ id, status, en, idLabel });
  };

  // 1. Identity & Core Contacts
  const hasCore =
    input.fullName.trim().length >= 2 &&
    input.company.trim().length >= 2 &&
    input.country.trim().length >= 2 &&
    input.phone.trim().length >= 5;
  add(
    18,
    hasCore ? 'pass' : 'missing',
    'Corporate identity & phone/WhatsApp',
    'Identitas perusahaan & kontak telepon/WA',
    'core'
  );

  // 2. Email Quality (corporate domain vs free webmail)
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.email.trim());
  if (!emailValid) {
    add(12, 'missing', 'Valid business email address', 'Alamat email bisnis yang valid', 'email');
  } else if (isFreeEmailDomain(input.email)) {
    add(
      12,
      'warn',
      'Email valid (free domain — corporate domain preferred)',
      'Email valid (domain gratis — domain korporat lebih disarankan)',
      'email'
    );
    redFlagsEn.push('Submitted with a free webmail address rather than a corporate domain.');
    redFlagsId.push('Menggunakan email gratis (bukan domain resmi perusahaan).');
  } else {
    add(12, 'pass', 'Corporate domain email verified format', 'Format email domain korporat valid', 'email');
  }

  // 3. Website / Digital Presence
  const hasWeb = input.website.trim().length >= 5;
  if (input.role !== 'os') {
    add(
      8,
      hasWeb ? 'pass' : 'warn',
      hasWeb ? 'Company website / LinkedIn provided' : 'Website / LinkedIn recommended for KYB triage',
      hasWeb ? 'Website / LinkedIn perusahaan dicantumkan' : 'Website / LinkedIn disarankan untuk verifikasi awal',
      'web'
    );
  }

  // 4. Role-Specific Qualification Checks
  if (input.role === 'buyer') {
    const hasSpec = input.productSpec.trim().length >= 3 && input.volume.trim().length >= 2;
    add(
      22,
      hasSpec ? 'pass' : 'missing',
      'Commodity specification & target volume',
      'Spesifikasi komoditas & target volume',
      'buyer_spec'
    );
    add(
      10,
      input.destination.trim().length >= 2 ? 'pass' : 'warn',
      'Destination port (POD) specified',
      'Pelabuhan tujuan (POD) dicantumkan',
      'buyer_pod'
    );
    add(
      10,
      input.jobTitle.trim().length >= 2 ? 'pass' : 'warn',
      'Contact role / title (authority check)',
      'Jabatan PIC (pengecekan kewenangan)',
      'job_title'
    );
  } else if (input.role === 'supplier') {
    const isDirect = Boolean(input.supplierOwnership);
    add(
      14,
      isDirect ? 'pass' : 'missing',
      'Direct supply ownership / authority declared',
      'Posisi kepemilikan / otorisasi pasokan langsung',
      'sup_owner'
    );
    const hasRelation = input.supplierRelation.trim().length >= 10;
    add(
      10,
      hasRelation ? 'pass' : 'missing',
      'Direct link to producer / resource explained',
      'Hubungan langsung ke produsen / sumber dijelaskan',
      'sup_rel'
    );
    const hasCats = input.supplierCategories.length > 0;
    add(
      10,
      hasCats ? 'pass' : 'missing',
      `Commodity category selected (${input.supplierCategories.length})`,
      `Kategori komoditas dipilih (${input.supplierCategories.length})`,
      'sup_cat'
    );
    const hasProdCap =
      input.supplierOrigin.trim().length >= 5 && input.supplierCapacity.trim().length >= 3;
    add(
      14,
      hasProdCap ? 'pass' : 'missing',
      'Product origin & monthly supply capacity',
      'Asal produk & kapasitas pasokan bulanan',
      'sup_cap'
    );
    if (input.supplierOwnership === 'Other (Direct Control)') {
      redFlagsEn.push('Non-standard supplier ownership role — verify Direct Supply Evidence manually.');
      redFlagsId.push('Peran kepemilikan non-standar — wajib cek manual Bukti Kepemilikan Langsung.');
    }
  } else if (input.role === 'partner') {
    const pGroup = getPartnerGroup(input.partnerCategory);
    add(
      14,
      input.partnerCategory ? 'pass' : 'missing',
      pGroup === 'corporate' ? 'Vendor category selected' : 'Service partner category selected',
      pGroup === 'corporate' ? 'Kategori vendor dipilih' : 'Kategori mitra jasa dipilih',
      'partner_cat'
    );
    add(
      14,
      input.partnerRegions.trim().length >= 3 ? 'pass' : 'missing',
      pGroup === 'corporate'
        ? 'Service area / delivery coverage'
        : 'Operating ports / coverage regions',
      pGroup === 'corporate'
        ? 'Wilayah layanan / cakupan pengiriman'
        : 'Cakupan pelabuhan / wilayah operasi',
      'partner_reg'
    );
    add(
      12,
      input.partnerLicenses.trim().length >= 2 ? 'pass' : 'warn',
      pGroup === 'corporate'
        ? 'Product / service offering details'
        : 'License / accreditation number or details',
      pGroup === 'corporate'
        ? 'Detail penawaran produk / jasa'
        : 'Nomor / rincian lisensi atau akreditasi',
      'partner_lic'
    );
  }

  // 5. Required Document Slots (dynamic for Partner & Vendor sub-group)
  const slots = getDocumentSlots(input.role, input.partnerCategory);
  const reqSlots = slots.filter((s) => s.required);
  if (reqSlots.length > 0) {
    const attachedIds = new Set(input.attachedFiles.map((f) => f.slotId));
    const missingReq = reqSlots.filter((s) => !attachedIds.has(s.id));
    add(
      26,
      missingReq.length === 0 ? 'pass' : attachedIds.size > 0 ? 'warn' : 'missing',
      missingReq.length === 0
        ? `All ${reqSlots.length} initial documents attached`
        : `${reqSlots.length - missingReq.length}/${reqSlots.length} required documents attached`,
      missingReq.length === 0
        ? `Seluruh ${reqSlots.length} dokumen awal terlampir`
        : `${reqSlots.length - missingReq.length}/${reqSlots.length} dokumen wajib terlampir`,
      'docs'
    );
    if (missingReq.length > 0) {
      redFlagsEn.push(`Missing ${missingReq.length} initial document(s) for expedited review.`);
      redFlagsId.push(`Belum melampirkan ${missingReq.length} dokumen tahap awal.`);
    }
  } else if (slots.length > 0) {
    const hasAnyDoc = input.attachedFiles.length > 0;
    add(
      10,
      hasAnyDoc ? 'pass' : 'warn',
      hasAnyDoc
        ? `${input.attachedFiles.length} supporting document(s) attached (fast-track)`
        : 'Optional LOI / Company Profile not yet attached',
      hasAnyDoc
        ? `${input.attachedFiles.length} dokumen pendukung terlampir (prioritas cepat)`
        : 'LOI / Company Profile opsional belum dilampirkan',
      'docs_opt'
    );
  }

  // 6. Message + Declarations
  add(
    8,
    input.message.trim().length >= 10 ? 'pass' : input.message.trim().length >= 5 ? 'warn' : 'missing',
    'Clear commercial context / notes',
    'Rincian konteks komersial / catatan jelas',
    'msg'
  );
  add(
    10,
    input.consentAccuracy && input.consentData ? 'pass' : 'missing',
    'Accuracy & data processing declarations',
    'Pernyataan kebenaran data & persetujuan privasi',
    'consent'
  );

  const score = possible > 0 ? Math.round((earned / possible) * 100) : 0;
  let tier: 'ready' | 'review' | 'incomplete' = 'incomplete';
  if (score >= 82 && reqSlots.every((s) => input.attachedFiles.some((f) => f.slotId === s.id))) {
    tier = 'ready';
  } else if (score >= 55) {
    tier = 'review';
  }

  const tierMap = {
    ready: { en: 'Pre-Screened · Ready for Review', id: 'Pra-Seleksi · Siap Ditinjau Tim' },
    review: { en: 'Partial · Needs Manual Follow-Up', id: 'Cukup · Perlu Tinjauan Tambahan' },
    incomplete: { en: 'Incomplete · Add Required Details', id: 'Belum Lengkap · Lengkapi Data Wajib' },
  };

  return {
    score,
    tier,
    tierLabelEn: tierMap[tier].en,
    tierLabelId: tierMap[tier].id,
    checks,
    redFlagsEn,
    redFlagsId,
  };
}
