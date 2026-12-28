import { KBLI_CODES, SITE_CONFIG } from './config';
import { CHARCOAL_FAMILIES, DIVISIONS, WORKFLOW_STEPS } from './i18n/content';
import type { Lang } from './i18n/content';

export interface ConciergeAction {
  labelEn: string;
  labelId: string;
  href: string;
  external?: boolean;
}

export interface ConciergeReply {
  text: string;
  actions?: ConciergeAction[];
}

export interface QuickPrompt {
  id: string;
  labelEn: string;
  labelId: string;
  queryEn: string;
  queryId: string;
}

export const QUICK_PROMPTS: QuickPrompt[] = [
  {
    id: 'divisions',
    labelEn: 'Commodity Divisions',
    labelId: 'Divisi Komoditas',
    queryEn: 'What commodities do you trade?',
    queryId: 'Komoditas apa saja yang dilayani?',
  },
  {
    id: 'supplier',
    labelEn: 'Supplier Registration',
    labelId: 'Daftar Jadi Supplier',
    queryEn: 'How do I register as a direct supplier?',
    queryId: 'Bagaimana cara daftar jadi supplier langsung?',
  },
  {
    id: 'buyer',
    labelEn: 'Submit Buyer RFQ',
    labelId: 'Ajukan RFQ Pembeli',
    queryEn: 'How can buyers submit an RFQ?',
    queryId: 'Bagaimana cara pembeli mengajukan RFQ?',
  },
  {
    id: 'charcoal',
    labelEn: 'Charcoal vs Carbon',
    labelId: 'Arang vs Karbon Aktif',
    queryEn: 'Difference between charcoal and activated carbon?',
    queryId: 'Apa beda arang/briket dengan karbon aktif?',
  },
  {
    id: 'legal',
    labelEn: 'NIB, NPWP & KBLI',
    labelId: 'Legalitas & KBLI',
    queryEn: 'What is your legal registration, NIB, and KBLI?',
    queryId: 'Apa saja legalitas, NIB, NPWP, dan KBLI?',
  },
  {
    id: 'process',
    labelEn: '7-Stage Workflow',
    labelId: 'Alur Kerja 01–07',
    queryEn: 'Explain your 7-stage trading workflow',
    queryId: 'Jelaskan alur kerja perdagangan 01–07',
  },
  {
    id: 'contact',
    labelEn: 'Office, PDF & Contact',
    labelId: 'Kontak & PDF Profil',
    queryEn: 'Where is your office and company profile PDF?',
    queryId: 'Dimana kantor dan link PDF Company Profile?',
  },
];

/**
 * Tradevance Smart Concierge (Fase Hemat · Zero Hallucination · Rp 0).
 * Strictly grounded in official website facts — never quotes prices, live stock, or guarantees.
 * Designed with a clean async-friendly interface so Fase 2 can seamlessly swap in Gemini API.
 */
export function answerConciergeQuery(rawInput: string, lang: Lang): ConciergeReply {
  const q = rawInput.toLowerCase().trim();

  // 1. Pricing / live stock / allocation guardrails (NEVER hallucinate quotes!)
  if (
    /\b(price|harga|berapa|rate|tariff|quote|quotation|fob price|cif price|stock|ready stock|stok|alokasi|allocation|discount|diskon|murah)\b/.test(
      q
    )
  ) {
    return {
      text:
        lang === 'en'
          ? 'PT Tradevance Global Resources does not publish indicative prices, guaranteed stock, or live allocations online. Every commercial quote is issued per transaction after technical specification review, source verification, and regulatory screening—strictly subject to written contract.\n\nPlease submit a structured RFQ so our team can review your requirement.'
          : 'PT Tradevance Global Resources tidak menampilkan harga, stok pasti, maupun alokasi langsung secara online. Setiap penawaran komersial hanya diterbitkan per transaksi setelah tinjauan spesifikasi teknis, verifikasi sumber, dan penapisan regulasi—tunduk pada kontrak tertulis.\n\nSilakan ajukan RFQ terstruktur agar tim kami dapat meninjau kebutuhan Anda.',
      actions: [
        { labelEn: 'Submit Buyer RFQ', labelId: 'Ajukan RFQ Pembeli', href: '/contact/?role=buyer' },
        {
          labelEn: 'WhatsApp Sales',
          labelId: 'Chat WhatsApp',
          href: `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
          external: true,
        },
      ],
    };
  }

  // 2. Supplier registration / broker policy
  if (
    /\b(supplier|pemasok|vendor|producer|produsen|pabrik|tambang|broker|mediator|perantara|daftar|register|loa|iup)\b/.test(
      q
    )
  ) {
    return {
      text:
        lang === 'en'
          ? 'Tradevance welcomes **direct manufacturers, producers, mine/resource owners, plantation owners, authorized distributors (with principal LoA), and direct stockists**. We do **not** accept unverified brokers, mediators, or mandates without direct ownership or control.\n\nInitial supplier documents: Company Profile, NIB/Business License, Catalogue/TDS/COA/SDS, and Direct Supply Evidence (confidential sections may be redacted). All uploads undergo pre-screening first, followed by human verification.'
          : 'Tradevance hanya menerima **produsen/manufaktur langsung, perusahaan tambang/pemilik sumber daya, perkebunan, distributor resmi (dengan LoA), dan pemilik stok langsung**. Kami **tidak menerima** broker/mediator tanpa penguasaan atau otorisasi langsung.\n\nDokumen tahap awal: Company Profile, NIB/Izin Usaha, Katalog/TDS/COA/SDS, dan Bukti Kepemilikan/Otorisasi Langsung (bagian rahasia boleh disamarkan). Semua pengajuan melalui pra-seleksi awal sebelum verifikasi tim kami.',
      actions: [
        {
          labelEn: 'Open Supplier Registration',
          labelId: 'Buka Form Registrasi Supplier',
          href: '/contact/?role=supplier',
        },
      ],
    };
  }

  // 3. Service Partners (logistics, surveyor, lab, PPJK, trade finance)
  if (
    /\b(service partner|mitra|forwarder|shipping|logistik|pelayaran|surveyor|sgs|sucofindo|intertek|ppjk|customs|lab|laboratory|finance|asuransi|insurance|legal)\b/.test(
      q
    )
  ) {
    return {
      text:
        lang === 'en'
          ? 'We collaborate with qualified independent service partners: Freight Forwarders / Shipping Lines, Surveyors (e.g., SGS/Sucofindo), Accredited Testing Labs (ISO/IEC 17025 / KAN), Customs Brokers (PPJK), Trade Finance / Cargo Insurance, and Legal Advisors.\n\nPlease register through the dedicated **Service Partner** tab with your capability deck and operating license/accreditation.'
          : 'Kami bermitra dengan penyedia jasa independen terkualifikasi: Freight Forwarder/Pelayaran, Surveyor Inspeksi, Laboratorium Uji (ISO/IEC 17025 / KAN), PPJK/Kepabeanan, Trade Finance/Asuransi Kargo, dan Konsultan Legal.\n\nSilakan daftar melalui tab **Service Partner** dengan melampirkan Capability Deck dan lisensi/akreditasi usaha.',
      actions: [
        {
          labelEn: 'Service Partner Form',
          labelId: 'Form Service Partner',
          href: '/contact/?role=partner',
        },
      ],
    };
  }

  // 4. Charcoal / briquettes vs activated carbon / biochar
  if (
    /\b(charcoal|arang|briket|briquette|shisha|hookah|bbq|activated carbon|karbon aktif|biochar|coconut|kelapa)\b/.test(
      q
    )
  ) {
    const fam = CHARCOAL_FAMILIES.map((f) => `• ${f.family[lang]} (${f.stage[lang]})`).join('\n');
    return {
      text:
        lang === 'en'
          ? `Our strategic charcoal & carbon line covers:\n${fam}\n\n**Critical distinction:** Activated carbon and biochar are **not interchangeable** with ordinary charcoal—their production processes, laboratory testing, specifications, and end markets differ materially. Quotes require verified producers and batch lab data.`
          : `Lini strategis arang & karbon kami mencakup:\n${fam}\n\n**Perbedaan teknis penting:** Karbon aktif dan biochar **tidak dapat disamakan** dengan arang biasa—proses produksi, pengujian laboratorium, spesifikasi, dan pasar tujuannya berbeda secara mendasar.`,
      actions: [
        { labelEn: 'Charcoal & Carbon Page', labelId: 'Halaman Arang & Karbon', href: '/charcoal/' },
        {
          labelEn: 'Inquire Charcoal',
          labelId: 'Ajukan RFQ Arang',
          href: '/contact/?division=charcoal&role=buyer',
        },
      ],
    };
  }

  // 5. Legal / NIB / NPWP / KBLI / PMDN
  if (/\b(legal|legalitas|nib|npwp|kbli|oss|pmdn|izin|license|registration|terdaftar|resmi)\b/.test(q)) {
    const kbliList = KBLI_CODES.map((k) => `• ${k.code} — ${lang === 'en' ? k.titleEn : k.titleId}`).join('\n');
    return {
      text:
        lang === 'en'
          ? `**${SITE_CONFIG.legalName}**\n• Status: **${SITE_CONFIG.investmentStatus}**\n• NIB: **${SITE_CONFIG.nib}** (issued ${SITE_CONFIG.nibDateEn})\n• NPWP: **${SITE_CONFIG.npwp}** (registered ${SITE_CONFIG.npwpDateEn})\n\n**Registered OSS KBLI Codes:**\n${kbliList}`
          : `**${SITE_CONFIG.legalName}**\n• Status: **${SITE_CONFIG.investmentStatus}**\n• NIB: **${SITE_CONFIG.nib}** (terbit ${SITE_CONFIG.nibDateId})\n• NPWP: **${SITE_CONFIG.npwp}** (terdaftar ${SITE_CONFIG.npwpDateId})\n\n**Kode KBLI OSS Resmi:**\n${kbliList}`,
      actions: [
        { labelEn: 'About & Governance', labelId: 'Tentang & Legalitas', href: '/about/' },
        {
          labelEn: 'Download PDF Profile',
          labelId: 'Unduh PDF Profil',
          href: SITE_CONFIG.profilePdfUrl,
          external: true,
        },
      ],
    };
  }

  // 6. Workflow / Process 01-07
  if (/\b(process|proses|workflow|alur|tahap|step|incoterm|lc|tt|payment|pembayaran|inspeksi)\b/.test(q)) {
    const steps = WORKFLOW_STEPS.map((s) => `${s.num}. ${s.title[lang]}`).join('\n');
    return {
      text:
        lang === 'en'
          ? `Our 7-stage governed trading workflow:\n${steps}\n\nAll commercial, shipping, inspection, and payment arrangements (e.g., LC at Sight / TT) remain strictly **subject to executed contract, verification, and service-provider acceptance**.`
          : `Alur kerja perdagangan terkendali 7 tahap kami:\n${steps}\n\nSeluruh ketentuan komersial, pengapalan, inspeksi, dan pembayaran (mis. LC at Sight / TT) tunduk pada **kontrak tertulis, verifikasi, dan penerimaan penyedia layanan terkait**.`,
      actions: [{ labelEn: 'View Full Process', labelId: 'Lihat Proses Lengkap', href: '/process/' }],
    };
  }

  // 7. Divisions / Commodities
  if (
    /\b(division|divisi|commodity|komoditas|produk|product|oil|gas|energy|energi|mineral|metal|logam|nickel|nikel|coal|batubara|uco|cpo|biodiesel|biofuel|spice|rempah|coffee|kopi|cocoa|kakao|strategic)\b/.test(
      q
    )
  ) {
    const list = DIVISIONS.map((d) => `${d.num} · ${d.title[lang]}`).join('\n');
    return {
      text:
        lang === 'en'
          ? `Five core sourcing divisions (mandate-based, subject to verification & contract):\n${list}\n\nPlus our dedicated strategic focus line: **Charcoal & Carbon Products**.`
          : `Lima divisi pengadaan inti (berbasis mandat, tunduk pada verifikasi & kontrak):\n${list}\n\nSerta lini fokus strategis: **Arang & Produk Karbon**.`,
      actions: [
        { labelEn: 'Explore Divisions', labelId: 'Jelajahi Divisi', href: '/divisions/' },
        { labelEn: 'Submit Buyer RFQ', labelId: 'Ajukan RFQ', href: '/contact/?role=buyer' },
      ],
    };
  }

  // 8. Tradevance OS
  if (/\b(tradevance os|platform|software|digital|aplikasi|dashboard|saas)\b/.test(q)) {
    return {
      text:
        lang === 'en'
          ? 'Tradevance OS is a **separate upcoming digital trade workspace** (currently in development / private preview) designed to streamline structured inquiry workflows, verification, and cross-border execution. It does not replace direct human accountability at PT Tradevance Global Resources.'
          : 'Tradevance OS adalah **lapisan digital terpisah** yang sedang dikembangkan (*private preview*) untuk mempermudah alur inquiry terstruktur, verifikasi, dan eksekusi lintas batas.',
      actions: [
        { labelEn: 'Request Early Access', labelId: 'Minta Akses Awal', href: '/contact/?topic=tradevance-os' },
        { labelEn: 'Preview Workspace', labelId: 'Pratinjau OS', href: SITE_CONFIG.tradevanceOsUrl, external: true },
      ],
    };
  }

  // 9. Office, PDF, Contact, Hours, Socials
  if (
    /\b(contact|kontak|office|kantor|address|alamat|phone|telepon|whatsapp|wa|email|hours|jam|pdf|profile|download|unduh|brochure|brosur|linkedin|instagram|threads)\b/.test(
      q
    )
  ) {
    return {
      text:
        lang === 'en'
          ? `**Head Office:** ${SITE_CONFIG.addressLine1}, ${SITE_CONFIG.addressLine2}, ${SITE_CONFIG.addressLine3}\n• General Email: **${SITE_CONFIG.email}**\n• RFQ / Sales Email: **${SITE_CONFIG.salesEmail}**\n• Office Phone: **${SITE_CONFIG.phoneLandline}**\n• WhatsApp: **${SITE_CONFIG.whatsappDisplay}**\n• Hours: ${SITE_CONFIG.officeHoursEn}`
          : `**Kantor Pusat:** ${SITE_CONFIG.addressShortId}\n• Email Umum: **${SITE_CONFIG.email}**\n• Email RFQ / Sales: **${SITE_CONFIG.salesEmail}**\n• Telepon Kantor: **${SITE_CONFIG.phoneLandline}**\n• WhatsApp: **${SITE_CONFIG.whatsappDisplay}**\n• Jam Kerja: ${SITE_CONFIG.officeHoursId}`,
      actions: [
        {
          labelEn: 'Download PDF (1.2 MB)',
          labelId: 'Unduh PDF (1,2 MB)',
          href: SITE_CONFIG.profilePdfUrl,
          external: true,
        },
        { labelEn: 'Contact & Inquiry', labelId: 'Kontak & Form Inquiry', href: '/contact/' },
        {
          labelEn: 'WhatsApp',
          labelId: 'WhatsApp',
          href: `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
          external: true,
        },
      ],
    };
  }

  // 10. Buyer RFQ intent
  if (/\b(buyer|beli|buy|import|impor|rfq|loi|order|pesan|need|butuh|cari|pengadaan)\b/.test(q)) {
    return {
      text:
        lang === 'en'
          ? 'To submit a structured Buyer RFQ, open the **Trade Inquiry** form and choose **Buyer / Importer**. Include your product/grade, volume, destination port (POD), Incoterms, and payment instrument preference. Optional LOI/Company Profile uploads speed up our initial review.'
          : 'Untuk mengajukan RFQ pembeli secara terstruktur, buka menu **Trade Inquiry** lalu pilih tab **Buyer / Importer**. Cantumkan produk/spesifikasi, volume, pelabuhan tujuan (POD), Incoterms, dan preferensi pembayaran. Lampiran LOI/Company Profile (opsional) mempercepat tinjauan awal.',
      actions: [
        { labelEn: 'Open Buyer RFQ Form', labelId: 'Buka Form Buyer RFQ', href: '/contact/?role=buyer' },
      ],
    };
  }

  // Default helpful fallback (strictly honest, zero hallucination!)
  return {
    text:
      lang === 'en'
        ? 'I am the **Tradevance Smart Concierge** (official knowledge base assistant—I do not quote live prices or guarantee stock). Try asking about our **divisions**, **charcoal vs activated carbon**, **supplier registration**, **buyer RFQ**, **NIB/KBLI**, **7-stage process**, or **PDF company profile**.\n\nFor custom commercial discussions, please use our structured form or reach us directly on WhatsApp.'
        : 'Saya **Tradevance Smart Concierge** (asisten berbasis knowledge base resmi—tidak membuat estimasi harga atau janji stok). Anda dapat menanyakan **divisi komoditas**, **arang vs karbon aktif**, **registrasi supplier**, **RFQ pembeli**, **legalitas NIB/KBLI**, **alur kerja 01–07**, atau **PDF Company Profile**.\n\nUntuk diskusi komersial khusus, silakan gunakan form Trade Inquiry atau hubungi WhatsApp kami.',
    actions: [
      { labelEn: 'Open Trade Inquiry', labelId: 'Buka Trade Inquiry', href: '/contact/' },
      {
        labelEn: 'Chat on WhatsApp',
        labelId: 'Chat WhatsApp',
        href: `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
        external: true,
      },
    ],
  };
}
