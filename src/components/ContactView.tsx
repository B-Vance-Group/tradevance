'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { ThreadsIcon } from './ThreadsIcon';
import { DIVISIONS, UI_COPY } from '@/lib/i18n/content';
import { SITE_CONFIG } from '@/lib/config';
import { trackEvent } from '@/lib/analytics';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatInquirySummary,
  generateInquiryRef,
  persistTradeInquiry,
  type InquiryRole,
  type PersistenceResult,
  type TradeInquiryPayload,
} from '@/lib/inquiry';
import {
  ALLOWED_EXTENSIONS,
  BUYER_ENTITY_TYPES,
  BUYER_FREQUENCIES,
  CORPORATE_VENDOR_CATEGORIES,
  evaluatePreScreening,
  EXPORT_EXPERIENCE_OPTIONS,
  formatFileSize,
  getDocumentSlots,
  getPartnerGroup,
  INSPECTION_OPTIONS,
  MAX_FILE_BYTES,
  MAX_TOTAL_BYTES,
  OS_INTEREST_OPTIONS,
  PARTNER_CATEGORIES,
  SUPPLIER_CATEGORIES,
  SUPPLIER_OWNERSHIP_TYPES,
  TRADE_EXECUTION_CATEGORIES,
  type AttachedFileItem,
} from '@/lib/preScreening';
import styles from './ContactView.module.css';

const STRICT_EMAIL_RE =
  /^[a-zA-Z0-9_%+-]+([.][a-zA-Z0-9_%+-]+)*@[a-zA-Z0-9-]+([.][a-zA-Z0-9-]+)*[.][a-zA-Z]{2,}$/;

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const idx = result.indexOf(',');
      resolve(idx >= 0 ? result.slice(idx + 1) : result);
    };
    reader.onerror = () => reject(new Error('read-failed'));
    reader.readAsDataURL(file);
  });
}

function ContactFormInner() {
  const { lang } = usePreferences();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Common identity fields
  const [role, setRole] = useState<InquiryRole>('buyer');
  const [freightMode, setFreightMode] = useState(false);
  const [freightService, setFreightService] = useState('Container FCL (Port-to-Port)');
  const [freightPol, setFreightPol] = useState('');
  const [freightPod, setFreightPod] = useState('');
  const [freightDgStatus, setFreightDgStatus] = useState('Non-DG / General Cargo');
  const [freightLaycan, setFreightLaycan] = useState('');
  const [freightPacking, setFreightPacking] = useState("20' / 40' HC Container");
  const [fullName, setFullName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [officePhone, setOfficePhone] = useState('');
  const [country, setCountry] = useState('');
  const [website, setWebsite] = useState('');
  const [division, setDivision] = useState('Energy & Petroleum');
  const [message, setMessage] = useState('');

  // Buyer RFQ fields
  const [buyerEntity, setBuyerEntity] = useState(BUYER_ENTITY_TYPES[0].value);
  const [productSpec, setProductSpec] = useState('');
  const [volume, setVolume] = useState('');
  const [buyerFrequency, setBuyerFrequency] = useState(BUYER_FREQUENCIES[0].value);
  const [incoterms, setIncoterms] = useState('To Be Discussed');
  const [destination, setDestination] = useState('');
  const [paymentTerm, setPaymentTerm] = useState('Subject to Contract');
  const [inspectionPref, setInspectionPref] = useState(INSPECTION_OPTIONS[0].value);
  const [deliveryWindow, setDeliveryWindow] = useState('');

  // Supplier Registration fields (aligned with official Tradevance PDF Form)
  const [supplierOwnership, setSupplierOwnership] = useState(SUPPLIER_OWNERSHIP_TYPES[0].value);
  const [supplierRelation, setSupplierRelation] = useState('');
  const [supplierCategories, setSupplierCategories] = useState<string[]>([]);
  const [supplierOrigin, setSupplierOrigin] = useState('');
  const [supplierCapacity, setSupplierCapacity] = useState('');
  const [supplierPol, setSupplierPol] = useState('');
  const [supplierExportExp, setSupplierExportExp] = useState(EXPORT_EXPERIENCE_OPTIONS[0].value);
  const [supplierMarkets, setSupplierMarkets] = useState('');
  const [supplierCerts, setSupplierCerts] = useState('');

  // Service Partner fields
  const [partnerCategory, setPartnerCategory] = useState(PARTNER_CATEGORIES[0].value);
  const [partnerRegions, setPartnerRegions] = useState('');
  const [partnerLicenses, setPartnerLicenses] = useState('');
  const [partnerSla, setPartnerSla] = useState('');

  // Tradevance OS fields
  const [osInterest, setOsInterest] = useState(OS_INTEREST_OPTIONS[0].value);

  // Document uploads (Fase 1 -> Google Drive via Apps Script)
  const [attachedFiles, setAttachedFiles] = useState<AttachedFileItem[]>([]);
  const [fileError, setFileError] = useState('');

  // Declarations
  const [consentAccuracy, setConsentAccuracy] = useState(false);
  const [consentData, setConsentData] = useState(false);
  const [autoOpenWa, setAutoOpenWa] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{
    payload: TradeInquiryPayload;
    summary: string;
    result: PersistenceResult;
    score: number;
    tierLabel: string;
    uploadedCount: number;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const roleParam = searchParams.get('role');
    const divParam = searchParams.get('division');
    const topicParam = searchParams.get('topic');
    const portParam = searchParams.get('port');
    const polParam = searchParams.get('pol');
    const routeParam = searchParams.get('route');
    const specParam = searchParams.get('spec');
    const volumeParam = searchParams.get('volume');
    const incoParam = searchParams.get('incoterms');
    if (topicParam === 'tradevance-os' || roleParam === 'os') {
      setFreightMode(false);
      setRole('os');
      setDivision('Tradevance OS Early Access');
      return;
    }
    if (roleParam === 'freight' || topicParam === 'freight-desk') {
      setRole('buyer');
      setFreightMode(true);
      setDivision('Freight & Vessel Chartering');
      if (polParam) setFreightPol(polParam);
      if (portParam) setFreightPod(portParam);
    } else if (roleParam === 'buyer' || roleParam === 'supplier' || roleParam === 'partner') {
      setFreightMode(false);
      setRole(roleParam);
    }
    if (portParam) {
      setDestination(portParam);
      setFreightPod((prev) => (prev.trim() ? prev : portParam));
    }
    if (polParam) {
      setSupplierPol(polParam);
      setFreightPol((prev) => (prev.trim() ? prev : polParam));
    }
    if (specParam) {
      setProductSpec(specParam);
      setSupplierOrigin((prev) => (prev.trim() ? prev : specParam));
    }
    if (volumeParam) {
      setVolume(volumeParam);
      setSupplierCapacity((prev) => (prev.trim() ? prev : volumeParam));
    }
    if (incoParam && ['FOB', 'CFR', 'CIF', 'To Be Discussed'].includes(incoParam)) {
      setIncoterms(incoParam);
    }
    if (topicParam === 'freight-desk' || roleParam === 'freight') {
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `Freight & Vessel Coordination request${routeParam ? ` (${routeParam})` : ''}: Please share partner carrier options, space availability, and firm freight quotation subject to cargo specs, schedule, contract & verification.`
      );
    } else if (topicParam === 'custom-sourcing') {
      setMessage((prev) =>
        prev.trim()
          ? prev
          : 'Custom Sourcing Mandate request: Please share availability, target HS classification confirmation, and indicative terms subject to contract & verification.'
      );
    } else if (routeParam) {
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `Inquiry context: ${routeParam}. Please share availability and indicative terms subject to contract & verification.`
      );
    }
    if (roleParam !== 'freight' && topicParam !== 'freight-desk') {
      if (divParam === 'charcoal') {
        setDivision('Charcoal & Carbon Products');
      } else if (divParam) {
        const matched = DIVISIONS.find((d) => d.id === divParam);
        if (matched) setDivision(matched.shortTitle.en);
      }
    }
  }, [searchParams]);

  const partnerGroup = getPartnerGroup(partnerCategory);
  const docSlots = getDocumentSlots(role, partnerCategory);
  const totalBytes = useMemo(
    () => attachedFiles.reduce((acc, f) => acc + f.size, 0),
    [attachedFiles]
  );

  const screening = useMemo(
    () =>
      evaluatePreScreening({
        role,
        fullName,
        jobTitle,
        company,
        email,
        phone,
        country,
        website,
        productSpec,
        volume,
        destination,
        supplierOwnership,
        supplierRelation,
        supplierCategories,
        supplierOrigin,
        supplierCapacity,
        partnerCategory,
        partnerRegions,
        partnerLicenses,
        message,
        attachedFiles,
        consentAccuracy,
        consentData,
      }),
    [
      role,
      fullName,
      jobTitle,
      company,
      email,
      phone,
      country,
      website,
      productSpec,
      volume,
      destination,
      supplierOwnership,
      supplierRelation,
      supplierCategories,
      supplierOrigin,
      supplierCapacity,
      partnerCategory,
      partnerRegions,
      partnerLicenses,
      message,
      attachedFiles,
      consentAccuracy,
      consentData,
    ]
  );

  const toggleSupplierCategory = (cat: string) => {
    setSupplierCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleFileChange = async (
    slotId: string,
    slotLabel: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFileError('');
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setFileError(
        lang === 'en'
          ? `Unsupported format (.${ext}). Allowed: ${ALLOWED_EXTENSIONS.join(', ').toUpperCase()}.`
          : `Format tidak didukung (.${ext}). Gunakan: ${ALLOWED_EXTENSIONS.join(', ').toUpperCase()}.`
      );
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileError(
        lang === 'en'
          ? `File "${file.name}" exceeds 4 MB limit (${formatFileSize(file.size)}).`
          : `File "${file.name}" melebihi batas 4 MB (${formatFileSize(file.size)}).`
      );
      return;
    }

    const existingWithoutSlot = attachedFiles.filter((f) => f.slotId !== slotId);
    const nextTotal = existingWithoutSlot.reduce((a, b) => a + b.size, 0) + file.size;
    if (nextTotal > MAX_TOTAL_BYTES) {
      setFileError(
        lang === 'en'
          ? 'Combined attachment size exceeds 10 MB per submission. Please compress or split files.'
          : 'Total ukuran seluruh lampiran melebihi 10 MB per pengiriman. Mohon perkecil ukuran file.'
      );
      return;
    }

    try {
      const base64 = await fileToBase64(file);
      const item: AttachedFileItem = {
        slotId,
        slotLabel,
        name: file.name,
        type: file.type || 'application/octet-stream',
        size: file.size,
        base64,
      };
      setAttachedFiles([...existingWithoutSlot, item]);
    } catch {
      setFileError(
        lang === 'en' ? 'Could not read the selected file.' : 'Gagal membaca file yang dipilih.'
      );
    }
  };

  const removeFile = (slotId: string) => {
    setAttachedFiles((prev) => prev.filter((f) => f.slotId !== slotId));
    setFileError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setFileError('');

    const fn = fullName.trim();
    const co = company.trim();
    const em = email.trim();
    const ph = phone.trim();
    const ct = country.trim();
    const msg = message.trim();

    if (!fn || !co || !em || !ph || !ct || !msg) {
      setError(
        lang === 'en'
          ? 'Please complete all required corporate contact fields marked with *.'
          : 'Mohon lengkapi seluruh kolom kontak wajib bertanda *.'
      );
      return;
    }
    if (fn.length < 2 || co.length < 2 || ct.length < 2) {
      setError(
        lang === 'en'
          ? 'Full Name, Company, and Country must be at least 2 characters.'
          : 'Nama Lengkap, Perusahaan, dan Negara minimal 2 karakter.'
      );
      return;
    }
    if (ph.length < 5) {
      setError(
        lang === 'en'
          ? 'Please enter a valid phone / WhatsApp number.'
          : 'Mohon masukkan nomor telepon / WhatsApp yang valid.'
      );
      return;
    }
    if (!STRICT_EMAIL_RE.test(em)) {
      setError(
        lang === 'en'
          ? 'Please enter a valid email address.'
          : 'Mohon masukkan alamat email yang valid.'
      );
      return;
    }
    if (role === 'supplier') {
      if (supplierCategories.length === 0) {
        setError(
          lang === 'en'
            ? 'Please select at least one commodity category you can supply.'
            : 'Mohon pilih minimal satu kategori komoditas yang dapat dipasok.'
        );
        return;
      }
      if (supplierRelation.trim().length < 5 || supplierOrigin.trim().length < 3 || supplierCapacity.trim().length < 3) {
        setError(
          lang === 'en'
            ? 'Please complete supplier relationship, origin/products, and supply capacity.'
            : 'Mohon lengkapi hubungan sumber pasokan, produk/asal, dan kapasitas pasokan.'
        );
        return;
      }
    }
    if (role === 'partner' && partnerRegions.trim().length < 3) {
      setError(
        partnerGroup === 'corporate'
          ? lang === 'en'
            ? 'Please specify your service area or delivery coverage.'
            : 'Mohon sebutkan wilayah layanan atau cakupan pengiriman Anda.'
          : lang === 'en'
          ? 'Please specify your operating ports or coverage regions.'
          : 'Mohon sebutkan pelabuhan atau wilayah cakupan layanan Anda.'
      );
      return;
    }
    if (msg.length < 5) {
      setError(
        lang === 'en'
          ? 'Please include at least 5 characters in the notes/details field.'
          : 'Mohon isi catatan / rincian minimal 5 karakter.'
      );
      return;
    }
    if (!consentAccuracy || !consentData) {
      setError(
        lang === 'en'
          ? 'Please check both the accuracy declaration and data processing consent before submitting.'
          : 'Mohon centang pernyataan kebenaran data dan persetujuan pengolahan data terlebih dahulu.'
      );
      return;
    }

    // Build structured role-specific metadata string (fits cleanly inside Firestore 19-field limits & Sheets)
    const roleDetailLines: string[] = [];
    if (jobTitle.trim()) roleDetailLines.push(`PIC Title: ${jobTitle.trim()}`);
    if (officePhone.trim()) roleDetailLines.push(`Office Phone: ${officePhone.trim()}`);
    if (website.trim()) roleDetailLines.push(`Website/LinkedIn: ${website.trim()}`);

    let packedDivision = division;
    let packedProductSpec = productSpec.trim();
    let packedVolume = volume.trim();
    let packedDest = destination.trim();
    let packedPayment = paymentTerm;

    if (role === 'buyer' && freightMode) {
      packedDivision = 'Freight & Vessel Chartering';
      packedDest = [freightPol.trim(), freightPod.trim()].filter(Boolean).join(' → ');
      packedPayment = freightService;
      roleDetailLines.push(`Service: ${freightService}`);
      if (freightPol.trim()) roleDetailLines.push(`POL: ${freightPol.trim()}`);
      if (freightPod.trim()) roleDetailLines.push(`POD: ${freightPod.trim()}`);
      roleDetailLines.push(`DG Status: ${freightDgStatus}`);
      roleDetailLines.push(`Packing/Gear: ${freightPacking}`);
      if (freightLaycan.trim()) roleDetailLines.push(`Target Laycan/ETD: ${freightLaycan.trim()}`);
    } else if (role === 'buyer') {
      roleDetailLines.push(`Entity Type: ${buyerEntity}`);
      roleDetailLines.push(`Frequency: ${buyerFrequency}`);
      roleDetailLines.push(`Inspection: ${inspectionPref}`);
      if (deliveryWindow.trim()) roleDetailLines.push(`Target Delivery: ${deliveryWindow.trim()}`);
    } else if (role === 'supplier') {
      packedDivision = supplierCategories.slice(0, 3).join(', ') || 'Supplier Registration';
      packedProductSpec = supplierOrigin.trim();
      packedVolume = supplierCapacity.trim();
      packedDest = supplierPol.trim();
      packedPayment = supplierExportExp;
      roleDetailLines.push(`Ownership: ${supplierOwnership}`);
      roleDetailLines.push(`Direct Relation: ${supplierRelation.trim()}`);
      roleDetailLines.push(`Categories: ${supplierCategories.join(', ')}`);
      if (supplierMarkets.trim()) roleDetailLines.push(`Served Markets: ${supplierMarkets.trim()}`);
      if (supplierCerts.trim()) roleDetailLines.push(`Certifications: ${supplierCerts.trim()}`);
    } else if (role === 'partner') {
      const groupLabel =
        partnerGroup === 'corporate'
          ? 'Corporate & General Vendor'
          : 'Trade Execution Partner';
      packedDivision = partnerCategory;
      packedProductSpec = partnerLicenses.trim();
      packedVolume = partnerSla.trim();
      packedDest = partnerRegions.trim();
      packedPayment = groupLabel;
      roleDetailLines.push(`Partner Group: ${groupLabel}`);
      roleDetailLines.push(`Category: ${partnerCategory}`);
      if (partnerLicenses.trim()) {
        roleDetailLines.push(
          `${partnerGroup === 'corporate' ? 'Offering Details' : 'Licenses'}: ${partnerLicenses.trim()}`
        );
      }
      if (partnerSla.trim()) {
        roleDetailLines.push(
          `${partnerGroup === 'corporate' ? 'Lead Time / Pricing' : 'SLA / Capacity'}: ${partnerSla.trim()}`
        );
      }
    } else {
      packedDivision = 'Tradevance OS Early Access';
      packedProductSpec = osInterest;
      roleDetailLines.push(`OS Focus: ${osInterest}`);
    }

    const fileNamesSummary = attachedFiles.map((f) => `${f.slotLabel}: ${f.name}`).join('; ');
    const roleDetailsStr = roleDetailLines.join(' | ');
    const tierLabel = lang === 'en' ? screening.tierLabelEn : screening.tierLabelId;

    // Pack concise triage summary into Firestore's `message` field (stays strictly <= 5000 chars)
    const packedMessage = [
      `[PRE-SCREENING: ${screening.score}/100 · ${screening.tier.toUpperCase()} — Initial Triage Only]`,
      roleDetailsStr ? `[DETAILS] ${roleDetailsStr}` : '',
      fileNamesSummary ? `[ATTACHMENTS (${attachedFiles.length})] ${fileNamesSummary}` : '[ATTACHMENTS] None',
      '',
      msg,
    ]
      .filter((line) => line !== undefined)
      .join('\n')
      .slice(0, 4950);

    setSubmitting(true);
    const payload: TradeInquiryPayload = {
      referenceId: generateInquiryRef(),
      role,
      fullName: fn.slice(0, 160),
      company: co.slice(0, 200),
      email: em.slice(0, 320),
      phone: ph.slice(0, 50),
      country: ct.slice(0, 100),
      division: packedDivision.slice(0, 120),
      productSpec: packedProductSpec.slice(0, 400),
      volume: packedVolume.slice(0, 160),
      incoterms: (role === 'os' || role === 'partner' ? 'N/A' : incoterms).slice(0, 60),
      destination: packedDest.slice(0, 200),
      paymentTerm: packedPayment.slice(0, 120),
      message: packedMessage,
      lang,
      createdAtIso: new Date().toISOString(),
    };

    const result = await persistTradeInquiry(payload, {
      jobTitle: jobTitle.trim(),
      website: website.trim(),
      roleDetails: roleDetailsStr,
      screeningScore: screening.score,
      screeningTier: screening.tierLabelEn,
      redFlags: screening.redFlagsEn,
      files: attachedFiles,
    });

    const summary = formatInquirySummary(payload);
    trackEvent('generate_lead', {
      inquiry_role: payload.role,
      division: payload.division,
      country: payload.country,
      lang: payload.lang,
      screening_score: screening.score,
      screening_tier: screening.tier,
      attached_docs: attachedFiles.length,
      firestore_saved: result.storedChannels.includes('firestore'),
      sheets_saved: result.storedChannels.includes('sheets'),
    });

    try {
      const key = 'tvg_recent_inquiries';
      const existing = JSON.parse(window.localStorage.getItem(key) || '[]');
      const nextList = [
        {
          referenceId: payload.referenceId,
          role: payload.role,
          division: payload.division,
          createdAtIso: payload.createdAtIso,
          score: screening.score,
        },
        ...(Array.isArray(existing) ? existing : []),
      ].slice(0, 5);
      window.localStorage.setItem(key, JSON.stringify(nextList));
    } catch {
      // ignore storage errors
    }

    setSubmitted({
      payload,
      summary,
      result,
      score: screening.score,
      tierLabel,
      uploadedCount: attachedFiles.length,
    });
    setSubmitting(false);

    if (autoOpenWa) {
      try {
        window.open(buildWhatsAppUrl(summary), '_blank', 'noopener,noreferrer');
      } catch {
        // Popup blocker safe fallback
      }
    }
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  const handleDownload = () => {
    if (!submitted) return;
    const blob = new Blob([submitted.summary], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${submitted.payload.referenceId}-tradevance-inquiry.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const dbSaved = submitted?.result.storedChannels.includes('firestore');
  const emailSaved = submitted?.result.storedChannels.includes('formspree');
  const sheetSaved = submitted?.result.storedChannels.includes('sheets');
  const cloudStored = Boolean(dbSaved || emailSaved || sheetSaved);

  const roleHeaderDesc: Record<InquiryRole, { en: string; id: string }> = {
    buyer: {
      en: 'Structured RFQ for industrial end-buyers, authorized corporate mandates, and licensed importers.',
      id: 'RFQ terstruktur untuk pembeli industri (end-buyer), mandat resmi, dan importir berizin.',
    },
    supplier: {
      en: 'Direct supplier qualification — manufacturers, resource owners, plantations, authorized distributors (LoA), and direct stockists.',
      id: 'Kualifikasi pemasok langsung — produsen, pemilik tambang/sumber daya, perkebunan, distributor resmi (LoA), & pemilik stok.',
    },
    partner: {
      en: 'Onboarding for both Trade Execution Partners (freight, surveyor, lab, PPJK, finance, legal) and Corporate & General Vendors (accounting/tax, office supplies/ATK, IT, courier, facilities).',
      id: 'Pendaftaran Mitra Eksekusi Perdagangan (logistik, surveyor, lab, PPJK, finance, legal) maupun Vendor & Jasa Umum Korporasi (akuntansi/pajak, ATK/kantor, IT, kurir, fasilitas).',
    },
    os: {
      en: 'Early access waitlist for the upcoming Tradevance OS digital trade workspace (separate layer).',
      id: 'Daftar tunggu akses awal untuk lapisan digital Tradevance OS (platform terpisah).',
    },
  };

  return (
    <div className={styles.formPanel}>
      {!submitted ? (
        <form onSubmit={handleSubmit} noValidate id="trade-inquiry-form">
          <div style={{ marginBottom: '0.85rem' }}>
            <button
              type="button"
              id="contact-back-btn"
              onClick={() => {
                if (typeof window !== 'undefined' && window.history.length > 1) {
                  router.back();
                } else {
                  router.push('/');
                }
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                background: 'transparent',
                border: '1px solid var(--border-strong)',
                borderRadius: '999px',
                padding: '0.32rem 0.78rem',
                color: 'var(--ink-secondary)',
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '0.64rem',
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              <ArrowLeft size={13} />
              {lang === 'en' ? 'Back to Previous View' : 'Kembali ke Tampilan Sebelumnya'}
            </button>
          </div>

          <div className={styles.formHeader}>
            <h2 className={styles.formTitle}>{UI_COPY.contact.formTitle[lang]}</h2>
            <p className={styles.formNote}>
              {freightMode
                ? lang === 'en'
                  ? 'Dedicated desk for container FCL, dry bulk charter, liquid parcel tankers, and port-to-port shipping coordination via verified partner carriers.'
                  : 'Formulir khusus kebutuhan pengiriman kontainer FCL, charter curah kering, tanker parsel cair, dan koordinasi pelayaran melalui jaringan armada mitra.'
                : roleHeaderDesc[role][lang]}
            </p>
          </div>

          <div className={styles.roleRow} role="radiogroup" aria-label="Inquiry role">
            {UI_COPY.contact.roles.map((r) => {
              const active = r.id === 'buyer' ? role === 'buyer' && !freightMode : role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  id={`role-${r.id}`}
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    setFreightMode(false);
                    setRole(r.id);
                    setAttachedFiles([]);
                    setFileError('');
                    setError('');
                    if (r.id === 'os') setDivision('Tradevance OS Early Access');
                  }}
                  className={`${styles.roleBtn} ${active ? styles.roleBtnActive : ''}`}
                >
                  {r.label[lang]}
                </button>
              );
            })}
            <button
              type="button"
              id="role-freight"
              role="radio"
              aria-checked={freightMode}
              onClick={() => {
                setRole('buyer');
                setFreightMode(true);
                setDivision('Freight & Vessel Chartering');
                setAttachedFiles([]);
                setFileError('');
                setError('');
              }}
              className={`${styles.roleBtn} ${freightMode ? styles.roleBtnActive : ''}`}
            >
              {lang === 'en' ? 'Freight & Vessel' : 'Pengiriman & Kapal'}
            </button>
          </div>

          {role === 'supplier' && (
            <div className={styles.policyBanner} id="supplier-policy-banner">
              <strong>
                {lang === 'en'
                  ? 'Direct Supply Policy & Data Safety:'
                  : 'Kebijakan Pemasok Langsung & Keamanan Data:'}
              </strong>{' '}
              {lang === 'en'
                ? 'Tradevance does NOT accept unverified brokers, mediators, or independent traders without direct ownership, control, or written principal authorization. Do not upload passwords or banking credentials; confidential parts of supporting documents may be redacted.'
                : 'Tradevance TIDAK menerima broker, mediator, atau perantara tanpa kepemilikan, penguasaan, atau otorisasi tertulis langsung. Jangan unggah password atau kredensial perbankan; bagian rahasia pada dokumen pendukung boleh disamarkan.'}
            </div>
          )}

          {role === 'buyer' && freightMode && (
            <div className={styles.policyBanner} id="freight-policy-banner">
              <strong>
                {lang === 'en'
                  ? 'Freight Coordination Desk:'
                  : 'Freight Coordination Desk:'}
              </strong>{' '}
              {lang === 'en'
                ? 'Partner carrier identities and firm freight quotations are issued strictly after route, cargo specs, DG/SHT eligibility, and vessel space verification. Vessel owners / NVOCCs wishing to offer tonnage can switch to Partner & Vendor.'
                : 'Identitas penyedia armada & penawaran tarif resmi diberikan setelah verifikasi rute, spesifikasi kargo, status DG/SHT, dan ketersediaan ruang kapal. Pemilik kapal / NVOCC yang ingin menawarkan armada dapat berpindah ke tab Partner & Vendor.'}
            </div>
          )}

          {role === 'buyer' && !freightMode && (
            <div className={styles.policyBanner}>
              <strong>
                {lang === 'en' ? 'Initial Triage Only:' : 'Penyaringan Awal (Tahap 1):'}
              </strong>{' '}
              {lang === 'en'
                ? 'No bank POF or BCL is required at this initial RFQ stage. All pricing, allocation, and shipping terms are issued strictly per transaction under written contract.'
                : 'Tidak perlu melampirkan bukti dana (POF/BCL) pada tahap RFQ awal ini. Harga, alokasi, dan pengapalan hanya diterbitkan per transaksi di bawah kontrak tertulis.'}
            </div>
          )}

          <div className={styles.fieldGrid}>
            {/* Section 1: Corporate Identity */}
            <div className={styles.sectionDivider} style={{ marginTop: 0, paddingTop: '0.2rem', borderTop: 'none' }}>
              <span className={styles.sectionDividerTitle}>
                {lang === 'en' ? '01 / Corporate Identity & PIC' : '01 / Identitas Perusahaan & PIC'}
              </span>
            </div>

            <div className={styles.field}>
              <label htmlFor="inq-fullname" className={styles.label}>
                {UI_COPY.contact.fields.fullName[lang]}
              </label>
              <input
                id="inq-fullname"
                type="text"
                required
                className={styles.input}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={lang === 'en' ? 'Authorized contact person' : 'Nama lengkap penanggung jawab'}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="inq-jobtitle" className={styles.label}>
                {lang === 'en' ? 'Job Title / Position' : 'Jabatan / Posisi'}
              </label>
              <input
                id="inq-jobtitle"
                type="text"
                className={styles.input}
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder={lang === 'en' ? 'e.g., Director / Procurement Manager' : 'mis. Direktur / Manajer Pengadaan'}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="inq-company" className={styles.label}>
                {UI_COPY.contact.fields.company[lang]}
              </label>
              <input
                id="inq-company"
                type="text"
                required
                className={styles.input}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder={lang === 'en' ? 'Registered legal company name' : 'Nama resmi badan usaha'}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="inq-country" className={styles.label}>
                {UI_COPY.contact.fields.country[lang]}
              </label>
              <input
                id="inq-country"
                type="text"
                required
                className={styles.input}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder={lang === 'en' ? 'Country of registration' : 'Negara tempat terdaftar'}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="inq-email" className={styles.label}>
                {UI_COPY.contact.fields.email[lang]}
              </label>
              <input
                id="inq-email"
                type="email"
                required
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="inq-phone" className={styles.label}>
                {UI_COPY.contact.fields.phone[lang]}
              </label>
              <input
                id="inq-phone"
                type="tel"
                required
                className={styles.input}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+62 ..."
              />
            </div>

            {role !== 'os' && (
              <>
                <div className={styles.field}>
                  <label htmlFor="inq-officephone" className={styles.label}>
                    {lang === 'en' ? 'Office Landline (Optional)' : 'Telepon Kantor (Opsional)'}
                  </label>
                  <input
                    id="inq-officephone"
                    type="tel"
                    className={styles.input}
                    value={officePhone}
                    onChange={(e) => setOfficePhone(e.target.value)}
                    placeholder="+62 21-..."
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-website" className={styles.label}>
                    {lang === 'en' ? 'Company Website / LinkedIn' : 'Website / LinkedIn Perusahaan'}
                  </label>
                  <input
                    id="inq-website"
                    type="url"
                    className={styles.input}
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://company.com"
                  />
                </div>
              </>
            )}

            {/* Section 2: FREIGHT & VESSEL COORDINATION */}
            {role === 'buyer' && freightMode && (
              <>
                <div className={styles.sectionDivider} id="freight-section-divider">
                  <span className={styles.sectionDividerTitle}>
                    {lang === 'en'
                      ? '02 / Freight & Vessel Requirement'
                      : '02 / Kebutuhan Pengiriman & Armada Kapal'}
                  </span>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-freight-service" className={styles.label}>
                    {lang === 'en' ? 'Shipping / Vessel Service' : 'Jenis Layanan Kapal'}
                  </label>
                  <select
                    id="inq-freight-service"
                    className={styles.select}
                    value={freightService}
                    onChange={(e) => setFreightService(e.target.value)}
                  >
                    <option value="Container FCL (Port-to-Port)">Container FCL (Port-to-Port)</option>
                    <option value="Dry Bulk Charter (Handysize / Supramax / Panamax)">
                      Dry Bulk Charter (Handysize / Supramax / Panamax)
                    </option>
                    <option value="Liquid / Parcel Tanker">Liquid / Parcel Tanker</option>
                    <option value="Breakbulk / Project Cargo">Breakbulk / Project Cargo</option>
                    <option value="Coastal Barge / Tug Feeder">Coastal Barge / Tug Feeder</option>
                    <option value="Integrated Export / Import Coordination">
                      Integrated Export / Import Coordination
                    </option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-freight-dg" className={styles.label}>
                    {lang === 'en' ? 'Cargo Class / DG Status' : 'Status Kargo / DG'}
                  </label>
                  <select
                    id="inq-freight-dg"
                    className={styles.select}
                    value={freightDgStatus}
                    onChange={(e) => setFreightDgStatus(e.target.value)}
                  >
                    <option value="Non-DG / General Cargo">Non-DG / General Cargo</option>
                    <option value="Charcoal — SHT / UN N.4 Required">
                      Charcoal — SHT / UN N.4 Required
                    </option>
                    <option value="DG / Hazmat (MSDS / IMDG Required)">
                      DG / Hazmat (MSDS / IMDG Required)
                    </option>
                    <option value="To Be Verified">To Be Verified</option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-freight-pol" className={styles.label}>
                    {lang === 'en' ? 'Loading Port (POL)' : 'Pelabuhan Muat (POL)'}
                  </label>
                  <input
                    id="inq-freight-pol"
                    type="text"
                    className={styles.input}
                    value={freightPol}
                    onChange={(e) => setFreightPol(e.target.value)}
                    placeholder="e.g., JAKARTA, Indonesia / ROTTERDAM"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-freight-pod" className={styles.label}>
                    {lang === 'en' ? 'Discharge Port (POD)' : 'Pelabuhan Tujuan (POD)'}
                  </label>
                  <input
                    id="inq-freight-pod"
                    type="text"
                    className={styles.input}
                    value={freightPod}
                    onChange={(e) => setFreightPod(e.target.value)}
                    placeholder="e.g., SINGAPORE / SANTOS / DUBAI"
                  />
                </div>

                <div className={`${styles.field} ${styles.fieldFull}`}>
                  <label htmlFor="inq-freight-cargo" className={styles.label}>
                    {lang === 'en'
                      ? 'Cargo Description & Reference HS Code'
                      : 'Jenis Kargo & Referensi Kode HS'}
                  </label>
                  <input
                    id="inq-freight-cargo"
                    type="text"
                    className={styles.input}
                    value={productSpec}
                    onChange={(e) => setProductSpec(e.target.value)}
                    placeholder="e.g., Coconut shell charcoal briquettes (HS 4402.20) / Thermal Coal / UCO"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-freight-vol" className={styles.label}>
                    {lang === 'en'
                      ? 'Volume / Container Count / MT'
                      : 'Volume / Jumlah Kontainer / MT'}
                  </label>
                  <input
                    id="inq-freight-vol"
                    type="text"
                    className={styles.input}
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    placeholder="e.g., 2 × 40' HC or 25,000 MT"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-freight-laycan" className={styles.label}>
                    {lang === 'en'
                      ? 'Target Laycan / Ready-to-Load Date'
                      : 'Target Laycan / Tanggal Siap Muat'}
                  </label>
                  <input
                    id="inq-freight-laycan"
                    type="text"
                    className={styles.input}
                    value={freightLaycan}
                    onChange={(e) => setFreightLaycan(e.target.value)}
                    placeholder="e.g., 15–25 Jan 2027"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-freight-packing" className={styles.label}>
                    {lang === 'en' ? 'Packing / Vessel Gear' : 'Kemasan / Tipe Muatan'}
                  </label>
                  <select
                    id="inq-freight-packing"
                    className={styles.select}
                    value={freightPacking}
                    onChange={(e) => setFreightPacking(e.target.value)}
                  >
                    <option value="20' / 40' HC Container">20&apos; / 40&apos; HC Container</option>
                    <option value="Flexitank (20' FCL)">Flexitank (20&apos; FCL)</option>
                    <option value="ISO Tank">ISO Tank</option>
                    <option value="FIBC Jumbo Bags">FIBC Jumbo Bags</option>
                    <option value="Bulk (Geared Vessel)">Bulk (Geared Vessel)</option>
                    <option value="Bulk (Gearless Vessel)">Bulk (Gearless Vessel)</option>
                    <option value="Liquid Tanker (Heated / Stainless)">
                      Liquid Tanker (Heated / Stainless)
                    </option>
                    <option value="Drums / Pallets / Breakbulk">Drums / Pallets / Breakbulk</option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-freight-inco" className={styles.label}>
                    {lang === 'en' ? 'Incoterms / Basis' : 'Incoterms / Basis Pengiriman'}
                  </label>
                  <select
                    id="inq-freight-inco"
                    className={styles.select}
                    value={incoterms}
                    onChange={(e) => setIncoterms(e.target.value)}
                  >
                    <option value="To Be Discussed">To Be Discussed</option>
                    <option value="FOB">FOB</option>
                    <option value="CFR">CFR</option>
                    <option value="CIF">CIF</option>
                  </select>
                </div>
              </>
            )}

            {/* Section 2: BUYER RFQ */}
            {role === 'buyer' && !freightMode && (
              <>
                <div className={styles.sectionDivider}>
                  <span className={styles.sectionDividerTitle}>
                    {lang === 'en' ? '02 / Buyer RFQ Specification' : '02 / Spesifikasi RFQ Pembeli'}
                  </span>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-buyer-entity" className={styles.label}>
                    {lang === 'en' ? 'Buyer Role / Entity Type' : 'Peran Pembeli / Tipe Entitas'}
                  </label>
                  <select
                    id="inq-buyer-entity"
                    className={styles.select}
                    value={buyerEntity}
                    onChange={(e) => setBuyerEntity(e.target.value)}
                  >
                    {BUYER_ENTITY_TYPES.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-division" className={styles.label}>
                    {UI_COPY.contact.fields.division[lang]}
                  </label>
                  <select
                    id="inq-division"
                    className={styles.select}
                    value={division}
                    onChange={(e) => setDivision(e.target.value)}
                  >
                    {DIVISIONS.map((d) => (
                      <option key={d.id} value={d.shortTitle.en}>
                        {d.num} · {d.shortTitle[lang]}
                      </option>
                    ))}
                    <option value="Charcoal & Carbon Products">
                      {lang === 'en' ? 'Strategic · Charcoal & Carbon Products' : 'Strategis · Arang & Produk Karbon'}
                    </option>
                    <option value="General Corporate Inquiry">
                      {lang === 'en' ? 'General Procurement Inquiry' : 'Pertanyaan Pengadaan Umum'}
                    </option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-product" className={styles.label}>
                    {lang === 'en' ? 'Product, Grade & HS Code *' : 'Produk, Grade & HS Code *'}
                  </label>
                  <input
                    id="inq-product"
                    type="text"
                    className={styles.input}
                    value={productSpec}
                    onChange={(e) => setProductSpec(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g., Coconut charcoal cube 25mm, EN590 10PPM' : 'mis. Briket kubus 25mm, EN590 10PPM'}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-volume" className={styles.label}>
                    {lang === 'en' ? 'Volume per Shipment *' : 'Volume per Pengiriman *'}
                  </label>
                  <input
                    id="inq-volume"
                    type="text"
                    className={styles.input}
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g., 2 x 20ft FCL / 5,000 MT' : 'mis. 2 x 20ft FCL / 5.000 MT'}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-frequency" className={styles.label}>
                    {lang === 'en' ? 'Purchase Frequency' : 'Frekuensi Pembelian'}
                  </label>
                  <select
                    id="inq-frequency"
                    className={styles.select}
                    value={buyerFrequency}
                    onChange={(e) => setBuyerFrequency(e.target.value)}
                  >
                    {BUYER_FREQUENCIES.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-incoterms" className={styles.label}>
                    {UI_COPY.contact.fields.incoterms[lang]}
                  </label>
                  <select
                    id="inq-incoterms"
                    className={styles.select}
                    value={incoterms}
                    onChange={(e) => setIncoterms(e.target.value)}
                  >
                    <option value="To Be Discussed">{lang === 'en' ? 'To Be Discussed' : 'Akan Dibahas'}</option>
                    <option value="FOB">FOB</option>
                    <option value="CIF">CIF</option>
                    <option value="CFR">CFR</option>
                    <option value="EXW">EXW</option>
                    <option value="DAP">DAP</option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-destination" className={styles.label}>
                    {lang === 'en' ? 'Destination Port (POD)' : 'Pelabuhan Tujuan (POD)'}
                  </label>
                  <input
                    id="inq-destination"
                    type="text"
                    className={styles.input}
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g., Jebel Ali / Rotterdam / Qingdao"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-delivery" className={styles.label}>
                    {lang === 'en' ? 'Target Delivery Window' : 'Target Jadwal Pengiriman'}
                  </label>
                  <input
                    id="inq-delivery"
                    type="text"
                    className={styles.input}
                    value={deliveryWindow}
                    onChange={(e) => setDeliveryWindow(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g., Q1 2027 / Within 45 days' : 'mis. Q1 2027 / 45 hari'}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-payment" className={styles.label}>
                    {UI_COPY.contact.fields.paymentTerm[lang]}
                  </label>
                  <select
                    id="inq-payment"
                    className={styles.select}
                    value={paymentTerm}
                    onChange={(e) => setPaymentTerm(e.target.value)}
                  >
                    <option value="Subject to Contract">
                      {lang === 'en' ? 'Subject to Contract & Verification' : 'Tunduk pada Kontrak & Verifikasi'}
                    </option>
                    <option value="Irrevocable LC at Sight">Irrevocable LC at Sight</option>
                    <option value="Usance LC">Usance LC (Agreed Tenor)</option>
                    <option value="SBLC (Guarantee)">SBLC (Agreed Bank)</option>
                    <option value="TT / Bank Transfer (Agreed Milestones)">
                      {lang === 'en' ? 'Bank Transfer / TT (Milestones)' : 'Transfer Bank / TT (Bertahap)'}
                    </option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-inspection" className={styles.label}>
                    {lang === 'en' ? 'Inspection Preference' : 'Preferensi Inspeksi'}
                  </label>
                  <select
                    id="inq-inspection"
                    className={styles.select}
                    value={inspectionPref}
                    onChange={(e) => setInspectionPref(e.target.value)}
                  >
                    {INSPECTION_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {/* Section 2: SUPPLIER REGISTRATION (Full alignment with official PDF) */}
            {role === 'supplier' && (
              <>
                <div className={styles.sectionDivider}>
                  <span className={styles.sectionDividerTitle}>
                    {lang === 'en' ? '02 / Direct Supplier Qualification' : '02 / Kualifikasi Direct Supplier'}
                  </span>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-sup-owner" className={styles.label}>
                    {lang === 'en' ? 'Supply Chain Position / Ownership *' : 'Posisi Rantai Pasok / Kepemilikan *'}
                  </label>
                  <select
                    id="inq-sup-owner"
                    className={styles.select}
                    value={supplierOwnership}
                    onChange={(e) => setSupplierOwnership(e.target.value)}
                  >
                    {SUPPLIER_OWNERSHIP_TYPES.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-sup-exp" className={styles.label}>
                    {lang === 'en' ? 'Export Experience *' : 'Pengalaman Ekspor *'}
                  </label>
                  <select
                    id="inq-sup-exp"
                    className={styles.select}
                    value={supplierExportExp}
                    onChange={(e) => setSupplierExportExp(e.target.value)}
                  >
                    {EXPORT_EXPERIENCE_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={`${styles.field} ${styles.fieldFull}`}>
                  <label htmlFor="inq-sup-rel" className={styles.label}>
                    {lang === 'en'
                      ? 'Relationship to Producer / Resource Owner / Principal *'
                      : 'Hubungan Langsung dengan Produsen / Pemilik Sumber Daya *'}
                  </label>
                  <textarea
                    id="inq-sup-rel"
                    className={styles.textarea}
                    style={{ minHeight: 82 }}
                    value={supplierRelation}
                    onChange={(e) => setSupplierRelation(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'e.g., Owned factory, active mine/plantation concession, official principal appointment letter (LoA), or direct inventory.'
                        : 'Contoh: fasilitas produksi sendiri, tambang/kebun yang dikelola sendiri, penunjukan resmi principal (LoA), atau stok milik sendiri.'
                    }
                  />
                </div>

                <div className={styles.sectionDivider}>
                  <span className={styles.sectionDividerTitle}>
                    {lang === 'en' ? '03 / Commodities, Capacity & Ports' : '03 / Komoditas, Kapasitas & Pelabuhan'}
                  </span>
                  <span className={styles.sectionDividerHint}>
                    {supplierCategories.length} {lang === 'en' ? 'selected' : 'dipilih'}
                  </span>
                </div>

                <div className={`${styles.field} ${styles.fieldFull}`}>
                  <span className={styles.label}>
                    {lang === 'en' ? 'Commodity Categories (Select all that apply) *' : 'Kategori Komoditas (Pilih yang sesuai) *'}
                  </span>
                  <div className={styles.categoryGrid}>
                    {SUPPLIER_CATEGORIES.map((cat) => {
                      const active = supplierCategories.includes(cat);
                      return (
                        <label
                          key={cat}
                          className={`${styles.categoryChip} ${active ? styles.categoryChipActive : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleSupplierCategory(cat)}
                          />
                          <span>{cat}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className={`${styles.field} ${styles.fieldFull}`}>
                  <label htmlFor="inq-sup-origin" className={styles.label}>
                    {lang === 'en'
                      ? 'Product Names, Grade / Spec & Country/Region of Origin *'
                      : 'Nama Produk, Grade/Spesifikasi & Asal Wilayah/Negara *'}
                  </label>
                  <textarea
                    id="inq-sup-origin"
                    className={styles.textarea}
                    style={{ minHeight: 82 }}
                    value={supplierOrigin}
                    onChange={(e) => setSupplierOrigin(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'e.g., Sulphur — Granular 99.5% (Cilacap, Central Java); Nickel Ore — Ni 1.8% (Morowali, Central Sulawesi)'
                        : 'mis. Sulphur — Granular 99.5% (Cilacap, Jawa Tengah); Nickel Ore — Ni 1.8% (Morowali, Sulawesi Tengah)'
                    }
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-sup-cap" className={styles.label}>
                    {lang === 'en' ? 'Production / Stock / Supply Capacity *' : 'Kapasitas Produksi / Stok / Pasokan *'}
                  </label>
                  <input
                    id="inq-sup-cap"
                    type="text"
                    className={styles.input}
                    value={supplierCapacity}
                    onChange={(e) => setSupplierCapacity(e.target.value)}
                    placeholder="e.g., 5,000 MT/month · MOQ 1 FCL"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-sup-pol" className={styles.label}>
                    {lang === 'en' ? 'Loading Port (POL) & Incoterms' : 'Pelabuhan Muat (POL) & Incoterms'}
                  </label>
                  <input
                    id="inq-sup-pol"
                    type="text"
                    className={styles.input}
                    value={supplierPol}
                    onChange={(e) => setSupplierPol(e.target.value)}
                    placeholder="e.g., Tanjung Perak / Dumai (FOB, CIF)"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-sup-markets" className={styles.label}>
                    {lang === 'en' ? 'Markets / Countries Served' : 'Negara / Pasar yang Dilayani'}
                  </label>
                  <input
                    id="inq-sup-markets"
                    type="text"
                    className={styles.input}
                    value={supplierMarkets}
                    onChange={(e) => setSupplierMarkets(e.target.value)}
                    placeholder="e.g., China, Japan, UAE, EU"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-sup-certs" className={styles.label}>
                    {lang === 'en' ? 'Licenses / Certifications (Optional)' : 'Izin / Sertifikasi (Opsional)'}
                  </label>
                  <input
                    id="inq-sup-certs"
                    type="text"
                    className={styles.input}
                    value={supplierCerts}
                    onChange={(e) => setSupplierCerts(e.target.value)}
                    placeholder="e.g., NIB, IUP, ISCC, ISO, SVLK, Halal"
                  />
                </div>
              </>
            )}

            {/* Section 2: SERVICE PARTNER */}
            {role === 'partner' && (
              <>
                <div className={styles.sectionDivider}>
                  <span className={styles.sectionDividerTitle}>
                    {partnerGroup === 'corporate'
                      ? lang === 'en'
                        ? '02 / General Vendor Offering & Coverage'
                        : '02 / Penawaran Produk / Jasa & Cakupan'
                      : lang === 'en'
                      ? '02 / Service Capability & Accreditation'
                      : '02 / Kapabilitas & Akreditasi Layanan'}
                  </span>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-partner-cat" className={styles.label}>
                    {lang === 'en' ? 'Partner / Vendor Category *' : 'Kategori Partner / Vendor *'}
                  </label>
                  <select
                    id="inq-partner-cat"
                    className={styles.select}
                    value={partnerCategory}
                    onChange={(e) => {
                      const nextVal = e.target.value;
                      if (getPartnerGroup(nextVal) !== partnerGroup) {
                        setAttachedFiles([]);
                        setFileError('');
                      }
                      setPartnerCategory(nextVal);
                    }}
                  >
                    <optgroup
                      label={
                        lang === 'en'
                          ? 'Trade Execution Partners'
                          : 'Mitra Eksekusi Perdagangan'
                      }
                    >
                      {TRADE_EXECUTION_CATEGORIES.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o[lang]}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup
                      label={
                        lang === 'en'
                          ? 'Corporate & General Vendors'
                          : 'Vendor & Jasa Umum Korporasi'
                      }
                    >
                      {CORPORATE_VENDOR_CATEGORIES.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o[lang]}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-partner-reg" className={styles.label}>
                    {partnerGroup === 'corporate'
                      ? lang === 'en'
                        ? 'Service Area / Delivery Model *'
                        : 'Wilayah Layanan / Model Pengiriman *'
                      : lang === 'en'
                      ? 'Operating Ports / Regions *'
                      : 'Pelabuhan / Wilayah Cakupan *'}
                  </label>
                  <input
                    id="inq-partner-reg"
                    type="text"
                    className={styles.input}
                    value={partnerRegions}
                    onChange={(e) => setPartnerRegions(e.target.value)}
                    placeholder={
                      partnerGroup === 'corporate'
                        ? lang === 'en'
                          ? 'e.g., Greater Jakarta (Jabodetabek), National, or Remote'
                          : 'mis. Jabodetabek, Nasional, atau Remote/Online'
                        : 'e.g., All Indonesia POLs, Singapore, Dubai'
                    }
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-partner-lic" className={styles.label}>
                    {partnerGroup === 'corporate'
                      ? lang === 'en'
                        ? 'Products / Services Offered'
                        : 'Rincian Produk / Jasa yang Ditawarkan'
                      : lang === 'en'
                      ? 'Licenses / Accreditations'
                      : 'Lisensi / Akreditasi'}
                  </label>
                  <input
                    id="inq-partner-lic"
                    type="text"
                    className={styles.input}
                    value={partnerLicenses}
                    onChange={(e) => setPartnerLicenses(e.target.value)}
                    placeholder={
                      partnerGroup === 'corporate'
                        ? lang === 'en'
                          ? 'e.g., Monthly tax/accounting retainer, office stationery, web dev'
                          : 'mis. Jasa pajak/akuntansi bulanan, suplai ATK, ERP/IT'
                        : 'e.g., SIUJPT, PPJK, ISO/IEC 17025, KAN'
                    }
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-partner-sla" className={styles.label}>
                    {partnerGroup === 'corporate'
                      ? lang === 'en'
                        ? 'Lead Time / Indicative Pricing Note'
                        : 'Lead Time / Catatan Harga Indikatif'
                      : lang === 'en'
                      ? 'Core Services & Indicative SLA'
                      : 'Layanan Utama & SLA Indikatif'}
                  </label>
                  <input
                    id="inq-partner-sla"
                    type="text"
                    className={styles.input}
                    value={partnerSla}
                    onChange={(e) => setPartnerSla(e.target.value)}
                    placeholder={
                      partnerGroup === 'corporate'
                        ? lang === 'en'
                          ? 'e.g., Delivery 1–3 business days, annual retainer available'
                          : 'mis. Pengiriman 1–3 hari kerja, tersedia paket tahunan'
                        : 'e.g., Vessel chartering, pre-shipment COA 48h'
                    }
                  />
                </div>
              </>
            )}

            {/* Section 2: TRADEVANCE OS */}
            {role === 'os' && (
              <>
                <div className={styles.sectionDivider}>
                  <span className={styles.sectionDividerTitle}>
                    {lang === 'en' ? '02 / Tradevance OS Interest' : '02 / Minat Tradevance OS'}
                  </span>
                </div>
                <div className={`${styles.field} ${styles.fieldFull}`}>
                  <label htmlFor="inq-os-interest" className={styles.label}>
                    {lang === 'en' ? 'Primary Workspace Focus' : 'Fokus Utama Workspace'}
                  </label>
                  <select
                    id="inq-os-interest"
                    className={styles.select}
                    value={osInterest}
                    onChange={(e) => setOsInterest(e.target.value)}
                  >
                    {OS_INTEREST_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {/* Document Upload Section (Role-specific) */}
            {docSlots.length > 0 && (
              <>
                <div className={styles.sectionDivider}>
                  <span className={styles.sectionDividerTitle}>
                    {lang === 'en'
                      ? 'Initial Verification Documents (Private Google Drive)'
                      : 'Dokumen Tahap Awal (Google Drive Privat)'}
                  </span>
                  <span className={styles.sectionDividerHint}>
                    {formatFileSize(totalBytes)} / 10 MB
                  </span>
                </div>

                <div className={`${styles.field} ${styles.fieldFull}`}>
                  <div className={styles.uploadGrid}>
                    {docSlots.map((slot) => {
                      const existing = attachedFiles.find((f) => f.slotId === slot.id);
                      const inputId = `upload-${slot.id}`;
                      const slotLabel = lang === 'en' ? slot.labelEn : slot.labelId;
                      return (
                        <div
                          key={slot.id}
                          className={`${styles.uploadCard} ${existing ? styles.uploadCardFilled : ''}`}
                        >
                          <div className={styles.uploadTitle}>{slotLabel}</div>
                          <div className={styles.uploadHint}>
                            {lang === 'en' ? slot.hintEn : slot.hintId}
                          </div>
                          {existing ? (
                            <div className={styles.filePill}>
                              <span className={styles.fileName}>
                                {existing.name} ({formatFileSize(existing.size)})
                              </span>
                              <button
                                type="button"
                                className={styles.removeFileBtn}
                                onClick={() => removeFile(slot.id)}
                                aria-label={`Remove ${existing.name}`}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ) : (
                            <div className={styles.uploadBtnRow}>
                              <label htmlFor={inputId} className={styles.uploadTrigger}>
                                <Upload size={12} />
                                {lang === 'en' ? 'Choose File' : 'Pilih File'}
                              </label>
                              <input
                                id={inputId}
                                type="file"
                                accept={slot.accept}
                                style={{ display: 'none' }}
                                onChange={(e) => handleFileChange(slot.id, slot.labelEn.replace(' *', ''), e)}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  {fileError && (
                    <div className={styles.errorBanner} role="alert" style={{ marginTop: '0.65rem' }}>
                      {fileError}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Notes / Message */}
            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label htmlFor="inq-message" className={styles.label}>
                {lang === 'en' ? 'Additional Notes / Commercial Context *' : 'Catatan Tambahan / Konteks Komersial *'}
              </label>
              <textarea
                id="inq-message"
                required
                className={styles.textarea}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Include key technical parameters, packaging preferences, inspection timing, or any relevant context.'
                    : 'Tuliskan parameter teknis utama, kemasan, jadwal inspeksi, atau informasi relevan lainnya.'
                }
              />
            </div>
          </div>

          {/* Live Fase 1 Pre-Screening Readiness Score Card */}
          <div className={styles.screeningCard} id="pre-screening-card">
            <div className={styles.screeningTop}>
              <div>
                <div className={styles.sectionDividerTitle}>
                  {lang === 'en'
                    ? 'Pre-Screening / Initial Triage Score'
                    : 'Skor Kesiapan Awal (Pre-Screening)'}
                </div>
                <div className={styles.sectionDividerHint} style={{ marginTop: '0.2rem' }}>
                  {lang === 'en'
                    ? 'Automated initial check only — final verification is conducted by our team.'
                    : 'Validasi kelengkapan awal otomatis (Fase 1) — verifikasi akhir dilakukan oleh tim.'}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <span className={styles.scoreNumber}>{screening.score}/100</span>
                <span className={`${styles.tierBadge} ${styles[`tier_${screening.tier}`]}`}>
                  {lang === 'en' ? screening.tierLabelEn : screening.tierLabelId}
                </span>
              </div>
            </div>

            <div className={styles.scoreTrack} aria-hidden="true">
              <div className={styles.scoreFill} style={{ width: `${screening.score}%` }} />
            </div>

            <div className={styles.checkGrid}>
              {screening.checks.map((c) => (
                <div key={c.id} className={`${styles.checkItem} ${styles[`check_${c.status}`]}`}>
                  {c.status === 'pass' ? (
                    <CheckCircle2 size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : c.status === 'warn' ? (
                    <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <Circle size={13} style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>{lang === 'en' ? c.en : c.idLabel}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dual Declarations (from official Supplier Form + Global KYB Standard) */}
          <label className={styles.consentRow} htmlFor="inq-consent-accuracy">
            <input
              id="inq-consent-accuracy"
              type="checkbox"
              checked={consentAccuracy}
              onChange={(e) => setConsentAccuracy(e.target.checked)}
            />
            <span>
              {lang === 'en'
                ? 'I declare that all submitted information is true, accurate, and accountable, and that I am authorized to represent my company in this initial registration/inquiry.'
                : 'Saya menyatakan bahwa seluruh informasi yang disampaikan benar, akurat, dapat dipertanggungjawabkan, dan saya berwenang mewakili perusahaan dalam proses ini.'}
            </span>
          </label>

          <label className={styles.consentRow} htmlFor="inq-consent-data" style={{ marginTop: '0.75rem' }}>
            <input
              id="inq-consent-data"
              type="checkbox"
              checked={consentData}
              onChange={(e) => setConsentData(e.target.checked)}
            />
            <span>
              {lang === 'en'
                ? 'I consent to PT Tradevance Global Resources collecting, storing, and processing these details and documents for pre-screening, verification, and business communication (subject to contract & verification).'
                : 'Saya menyetujui PT Tradevance Global Resources mengumpulkan, menyimpan, dan memproses informasi serta dokumen untuk pra-seleksi, verifikasi, dan komunikasi bisnis (tunduk pada kontrak & verifikasi).'}
            </span>
          </label>

          <label className={styles.consentRow} htmlFor="inq-auto-wa" style={{ marginTop: '0.75rem' }}>
            <input
              id="inq-auto-wa"
              type="checkbox"
              checked={autoOpenWa}
              onChange={(e) => setAutoOpenWa(e.target.checked)}
            />
            <span>
              {lang === 'en'
                ? 'Automatically open WhatsApp (+62 819-1111-0339) after recording this inquiry.'
                : 'Otomatis buka WhatsApp (+62 819-1111-0339) setelah permintaan tercatat.'}
            </span>
          </label>

          {error && <div className={styles.errorBanner} role="alert">{error}</div>}

          <div className={styles.submitRow}>
            <button
              type="submit"
              id="btn-submit-inquiry"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? UI_COPY.contact.submitting[lang] : UI_COPY.contact.submit[lang]}
            </button>
          </div>
        </form>
      ) : (
        <div className={styles.successBox} id="inquiry-confirmation-panel">
          <div className={styles.successHead}>
            <span className={styles.successIcon}>
              <CheckCircle2 size={24} />
            </span>
            <div>
              <h2 className={styles.formTitle} style={{ marginBottom: '0.15rem' }}>
                {UI_COPY.contact.successTitle[lang]}
              </h2>
              <span className={styles.refBadge}>
                REF: {submitted.payload.referenceId} · {submitted.score}/100
              </span>
            </div>
          </div>

          <div className={styles.storageNote}>
            <strong>{submitted.tierLabel}</strong> —{' '}
            {lang === 'en'
              ? `Initial triage recorded${submitted.uploadedCount > 0 ? ` with ${submitted.uploadedCount} document(s)` : ''}. `
              : `Pra-seleksi awal tercatat${submitted.uploadedCount > 0 ? ` beserta ${submitted.uploadedCount} dokumen` : ''}. `}
            {cloudStored
              ? lang === 'en'
                ? 'Our team will verify all details and respond within business hours.'
                : 'Tim kami akan memverifikasi seluruh data dan menghubungi pada jam kerja.'
              : lang === 'en'
              ? 'Please forward via WhatsApp or Email below to ensure immediate delivery.'
              : 'Mohon teruskan melalui tombol WhatsApp atau Email di bawah agar segera diproses.'}
          </div>

          <div className={styles.channelGrid}>
            <span className={`${styles.channelChip} ${dbSaved ? styles.channelOk : styles.channelWarn}`}>
              {dbSaved ? '✓ CRM Saved' : '• CRM Offline Fallback'}
            </span>
            <span className={`${styles.channelChip} ${sheetSaved ? styles.channelOk : styles.channelWarn}`}>
              {sheetSaved ? '✓ Sheets / Drive / Email Queued' : '• Webhook Offline Fallback'}
            </span>
          </div>

          <pre className={styles.summaryPre}>{submitted.summary}</pre>

          <div className={styles.dispatchGrid}>
            <a
              href={buildWhatsAppUrl(submitted.summary)}
              target="_blank"
              rel="noopener noreferrer"
              id="btn-dispatch-whatsapp"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={17} />
              {UI_COPY.contact.sendWhatsapp[lang]}
              <ExternalLink size={14} />
            </a>
            <a
              href={buildMailtoUrl(submitted.payload, submitted.summary)}
              id="btn-dispatch-email"
              className="btn btn-primary"
            >
              <Mail size={17} />
              {UI_COPY.contact.sendEmail[lang]}
            </a>
          </div>

          <div className={styles.secondaryDispatch}>
            <button type="button" onClick={handleCopy} className="btn btn-secondary">
              <Copy size={15} />
              {copied ? UI_COPY.contact.copied[lang] : UI_COPY.contact.copySummary[lang]}
            </button>
            <button type="button" onClick={handleDownload} className="btn btn-secondary">
              <Download size={15} />
              {UI_COPY.contact.downloadTxt[lang]}
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setAttachedFiles([]);
              }}
              className="btn btn-secondary"
            >
              {UI_COPY.contact.newInquiry[lang]}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function ContactView() {
  const { lang } = usePreferences();

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <img
            src="/images/jakarta-hq.webp"
            alt="Jakarta Kuningan financial district corporate headquarters"
          />
        </div>
        <div className="page-hero-scrim" />
        <div className="container page-hero-content">
          <span className="section-index">{UI_COPY.contact.index[lang]}</span>
          <h1 className="section-title" style={{ maxWidth: '20ch', marginBottom: '1.15rem' }}>
            {UI_COPY.contact.title[lang]}
          </h1>
          <p className="section-lead">{UI_COPY.contact.subtitle[lang]}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.contactGrid}>
            <Suspense fallback={<div className={styles.formPanel}>Loading inquiry form…</div>}>
              <ContactFormInner />
            </Suspense>

            <aside className={styles.sidebar}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoCardTitle}>
                  {lang === 'en' ? 'Direct Channels' : 'Kanal Langsung'}
                </h3>

                <div className={styles.infoRow}>
                  <MapPin size={18} className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>
                      {lang === 'en' ? 'Head Office' : 'Kantor Pusat'}
                    </span>
                    <p className={styles.infoValue}>
                      {lang === 'en'
                        ? SITE_CONFIG.addressLine1
                        : 'Gedung Wirausaha, Lantai 1, Unit 104'}
                      <br />
                      {SITE_CONFIG.addressLine2}
                      <br />
                      {lang === 'en'
                        ? SITE_CONFIG.addressLine3
                        : 'Jakarta Selatan, DKI Jakarta 12920, Indonesia'}
                    </p>
                  </div>
                </div>

                <div className={styles.infoRow}>
                  <Phone size={18} className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>
                      {lang === 'en' ? 'Office Phone' : 'Telepon Kantor'}
                    </span>
                    <a href={SITE_CONFIG.phoneLandlineHref} className={styles.infoLink}>
                      {SITE_CONFIG.phoneLandline}
                    </a>
                  </div>
                </div>

                <div className={styles.infoRow}>
                  <MessageCircle size={18} className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>
                      {lang === 'en' ? 'Mobile / WhatsApp' : 'Seluler / WhatsApp'}
                    </span>
                    <a
                      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.infoLink}
                    >
                      {SITE_CONFIG.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className={styles.infoRow}>
                  <Mail size={18} className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>
                      {lang === 'en' ? 'Email (General · Sales / RFQ)' : 'Email (Umum · Sales / RFQ)'}
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <a href={`mailto:${SITE_CONFIG.email}`} className={styles.infoLink}>
                        {SITE_CONFIG.email}
                      </a>
                      <a href={`mailto:${SITE_CONFIG.salesEmail}`} className={styles.infoLink}>
                        {SITE_CONFIG.salesEmail}
                      </a>
                    </div>
                  </div>
                </div>

                <div className={styles.infoRow}>
                  <Clock size={18} className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>
                      {lang === 'en' ? 'Office Hours' : 'Jam Kerja'}
                    </span>
                    <p className={styles.infoValue}>
                      {lang === 'en' ? SITE_CONFIG.officeHoursEn : SITE_CONFIG.officeHoursId}
                    </p>
                  </div>
                </div>
              </div>

              <div className={styles.infoCard}>
                <h3 className={styles.infoCardTitle}>
                  {lang === 'en' ? 'Official Channels' : 'Kanal Resmi'}
                </h3>
                <div className={styles.socialBtns}>
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact-linkedin"
                    className="btn btn-secondary"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>
                  <a
                    href={SITE_CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact-instagram"
                    className="btn btn-secondary"
                  >
                    <Instagram size={16} /> Instagram
                  </a>
                  <a
                    href={SITE_CONFIG.threads}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact-threads"
                    className="btn btn-secondary"
                    style={{ gridColumn: '1 / -1' }}
                  >
                    <ThreadsIcon size={16} /> Threads (@tradevance.id)
                  </a>
                </div>
              </div>

              <div className={styles.infoCard}>
                <h3 className={styles.infoCardTitle}>
                  {lang === 'en' ? 'Corporate Registration' : 'Legalitas Perusahaan'}
                </h3>
                <div className={styles.infoRow} style={{ borderBottom: 'none', paddingBottom: 0 }}>
                  <ShieldCheck size={18} className={styles.infoIcon} />
                  <div className={styles.infoValue} style={{ fontSize: '0.88rem' }}>
                    <strong>{SITE_CONFIG.legalName}</strong>
                    <br />
                    <span className="font-mono">NIB: {SITE_CONFIG.nib}</span>
                    <br />
                    <span className="font-mono">NPWP: {SITE_CONFIG.npwp}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
