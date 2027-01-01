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
    labelEn: 'Office & Contact',
    labelId: 'Kontak & Kantor',
    queryEn: 'Where is your office and company profile?',
    queryId: 'Dimana kantor dan link Company Profile?',
  },
];

/**
 * Tradevance Assistant — grounded strictly in official website facts.
 * Never invents live prices, guaranteed stock, or binding offers.
 */
export function answerConciergeQuery(rawInput: string, lang: Lang): ConciergeReply {
  const q = rawInput.toLowerCase().trim();

  // 1. Legal / NIB / NPWP / KBLI / PMDN (checked BEFORE Partner & Vendor so "legal registration" always matches!)
  if (
    /\b(nib|npwp|kbli|oss|pmdn|legalitas|legal registration|company registration|badan hukum|izin usaha|terdaftar|resmi|akta|siup|registered company)\b/.test(
      q
    )
  ) {
    const kbliList = KBLI_CODES.map((k) => `• ${k.code} — ${lang === 'en' ? k.titleEn : k.titleId}`).join('\n');
    return {
      text:
        lang === 'en'
          ? `**${SITE_CONFIG.legalName}**\n• Status: **${SITE_CONFIG.investmentStatus}**\n• NIB: **${SITE_CONFIG.nib}** (issued ${SITE_CONFIG.nibDateEn})\n• NPWP: **${SITE_CONFIG.npwp}** (registered ${SITE_CONFIG.npwpDateEn})\n\n**Registered OSS KBLI Codes:**\n${kbliList}`
          : `**${SITE_CONFIG.legalName}**\n• Status: **${SITE_CONFIG.investmentStatus}**\n• NIB: **${SITE_CONFIG.nib}** (terbit ${SITE_CONFIG.nibDateId})\n• NPWP: **${SITE_CONFIG.npwp}** (terdaftar ${SITE_CONFIG.npwpDateId})\n\n**Kode KBLI OSS Resmi:**\n${kbliList}`,
      actions: [
        { labelEn: 'About & Governance', labelId: 'Tentang & Legalitas', href: '/about/' },
        {
          labelEn: 'Download Company Profile',
          labelId: 'Unduh Company Profile',
          href: SITE_CONFIG.profilePdfUrl,
          external: true,
        },
      ],
    };
  }

  // 2. Pricing / live stock / allocation guardrails (NEVER hallucinate quotes!)
  if (
    /\b(price|harga|berapa|tariff|tarif|quote|quotation|fob price|cif price|stock|ready stock|stok|alokasi|allocation|discount|diskon|murah)\b/.test(
      q
    )
  ) {
    return {
      text:
        lang === 'en'
          ? 'PT Tradevance Global Resources does not publish binding prices, guaranteed stock, or live allocations online. Every commercial quote is issued per transaction after technical specification review, source verification, and regulatory screening—strictly subject to written contract.\n\nPlease submit a structured RFQ so our team can review your requirement.'
          : 'PT Tradevance Global Resources tidak menampilkan harga mengikat, stok pasti, maupun alokasi langsung secara online. Setiap penawaran komersial hanya diterbitkan per transaksi setelah tinjauan spesifikasi teknis, verifikasi sumber, dan penapisan regulasi—tunduk pada kontrak tertulis.\n\nSilakan ajukan RFQ terstruktur agar tim kami dapat meninjau kebutuhan Anda.',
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

  // 3. Freight & Vessel Booking / Shipping Coordination
  if (
    /\b(freight|vessel|kapal|charter|chartering|armada|shipping line|ocean freight|laycan|booking kapal|kirim barang|ongkos kirim kapal)\b/.test(
      q
    )
  ) {
    return {
      text:
        lang === 'en'
          ? 'Need **container FCL, dry bulk charter, liquid parcel tanker, or breakbulk coordination**? Use our dedicated **Freight & Vessel** tab. Carrier identities and firm freight offers are arranged exclusively through our Freight Coordination Desk after route and cargo verification.'
          : 'Butuh **pengiriman kontainer FCL, charter curah kering, tanker parsel cair, atau breakbulk**? Gunakan tab khusus **Pengiriman & Kapal** (`Freight & Vessel`). Identitas armada mitra dan penawaran tarif resmi dibuka melalui Freight Coordination Desk setelah verifikasi rute dan kargo.',
      actions: [
        {
          labelEn: 'Freight & Vessel Form',
          labelId: 'Form Pengiriman & Kapal',
          href: '/contact/?role=freight',
        },
        {
          labelEn: 'CIF Calculation',
          labelId: 'Kalkulasi CIF',
          href: '/tools/?tab=cost',
        },
      ],
    };
  }

  // 4. Partner & Vendor (avoid ambiguous standalone words "legal" or "it"!)
  if (
    /\b(partner|service partner|mitra|general vendor|vendor umum|forwarder|logistik|pelayaran|surveyor|sgs|sucofindo|intertek|ppjk|customs broker|laboratory|laboratorium|akuntansi|accounting|tax consultant|konsultan pajak|pajak|atk|office supplies|peralatan kantor|it services|jasa it|software vendor|asuransi|insurance|legal advisory|konsultan hukum|jasa hukum|kurir|courier|interior)\b/.test(
      q
    )
  ) {
    return {
      text:
        lang === 'en'
          ? 'Please use the **Partner & Vendor** tab in Trade Inquiry—it supports **two tailored tracks**:\n• **Trade Execution Partners:** Freight Forwarders, Ship Owners/NVOCC, Surveyors (SGS/Sucofindo), ISO/KAN Labs, PPJK, Trade Finance/Insurance & Legal Advisory.\n• **Corporate & General Vendors:** Finance/Accounting/Tax Consultants, Office Supplies & ATK, IT/Software/Digital, Local Couriers & Facility Services.\n\nRequired documents adjust automatically—corporate vendors only need a Company Profile/Catalogue and NIB/NPWP (no export licenses required).'
          : 'Silakan gunakan tab **Partner & Vendor** pada menu Trade Inquiry yang mendukung **2 jalur dinamis**:\n• **Mitra Eksekusi Perdagangan:** Freight Forwarder/Pemilik Kapal/NVOCC, Surveyor, Lab ISO/KAN, PPJK, Trade Finance/Asuransi & Konsultan Hukum.\n• **Vendor & Jasa Umum Korporasi:** Konsultan Keuangan/Akuntansi/Pajak, Peralatan Kantor & ATK, IT/Software/Digital, Kurir Lokal & Fasilitas.\n\nDokumen wajib menyesuaikan otomatis—vendor umum cukup melampirkan Company Profile/Katalog & NIB/NPWP (tanpa lisensi ekspor).',
      actions: [
        {
          labelEn: 'Open Partner & Vendor Form',
          labelId: 'Buka Form Partner & Vendor',
          href: '/contact/?role=partner',
        },
      ],
    };
  }

  // 5. Commodity supplier registration / broker policy
  if (
    /\b(supplier|pemasok|producer|produsen|pabrik|tambang|broker|mediator|perantara|daftar supplier|register supplier|loa|iup)\b/.test(
      q
    )
  ) {
    return {
      text:
        lang === 'en'
          ? 'For **commodity supply** (Charcoal, Energy, Minerals, Biofuels, Agri), Tradevance welcomes **direct manufacturers, producers, mine/resource owners, plantations, authorized distributors (with principal LoA), and direct stockists**. We do **not** accept unverified brokers or mediators.\n\n*Offering general corporate services (tax, ATK, IT)?* Please use the **Partner & Vendor** tab instead.'
          : 'Untuk **pasokan komoditas** (Arang, Energi, Mineral, Biofuel, Agri), Tradevance hanya menerima **produsen/manufaktur langsung, pemilik tambang/sumber daya, perkebunan, distributor resmi (dengan LoA), dan pemilik stok langsung**. Kami **tidak menerima** broker/mediator tanpa otorisasi langsung.\n\n*Menawarkan jasa/produk umum kantor (pajak, ATK, IT)?* Gunakan tab **Partner & Vendor**.',
      actions: [
        {
          labelEn: 'Open Supplier Registration',
          labelId: 'Buka Form Registrasi Supplier',
          href: '/contact/?role=supplier',
        },
        {
          labelEn: 'General Vendor Form',
          labelId: 'Form Vendor Umum',
          href: '/contact/?role=partner',
        },
      ],
    };
  }

  // 6. Charcoal / briquettes vs activated carbon / biochar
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

  // 7. Workflow / Process 01-07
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
          labelEn: 'Download Company Profile',
          labelId: 'Unduh Company Profile',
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

  // 10. Trade Tools / Calculators / Guides / Mandates / Track Status
  if (
    /\b(tool|tools|calculator|kalkulator|hitung|load|container|kontainer|cbm|netback|readiness|kesiapan|mandate|mandat|demand board|guide|panduan|track|lacak|status|reference)\b/.test(
      q
    )
  ) {
    return {
      text:
        lang === 'en'
          ? 'Explore our free **Trade Tools & Guides** suite:\n• **Load & CIF Estimator:** Convert MT to containers/bulk & benchmark FOB/CFR/CIF.\n• **RFQ Spec PDF Builder:** Build technical spec sheets & save printable PDF briefs.\n• **Export Readiness Check (60s):** Score your factory/mine readiness & missing docs.\n• **FOB Netback Helper:** 100% private in-browser export cost calculation.\n• **Sourcing Mandates & Reference Tracker:** Browse open target mandates or check a `TVG-` Reference ID.'
          : 'Gunakan rangkaian **Trade Tools & Panduan** gratis kami:\n• **Kalkulator Load & CIF:** Konversi MT ke kontainer/kapal & estimasi FOB/CFR/CIF.\n• **Pembuat Draft RFQ PDF:** Susun spesifikasi teknis & simpan PDF.\n• **Cek Kesiapan Ekspor (60 detik):** Skor kesiapan pabrik/tambang & checklist dokumen.\n• **Hitung Harga FOB (Privat):** 100% dihitung lokal di browser Anda.\n• **Mandat Sourcing & Lacak Referensi:** Lihat peluang pasokan terbuka atau cek status `TVG-`.',
      actions: [
        { labelEn: 'Open Trade Tools', labelId: 'Buka Trade Tools', href: '/tools/' },
        { labelEn: 'Trade Guides', labelId: 'Panduan Ekspor', href: '/guides/' },
        { labelEn: 'Track Reference ID', labelId: 'Lacak Referensi', href: '/track/' },
      ],
    };
  }

  // 11. Global Commodity & HS-Code Catalog
  if (/\b(hs code|hs-code|hscode|catalog|katalog|index|indeks|commodity list|daftar komoditas|briket|uco|silica|silika|nickel|nikel|coffee|kopi|cocoa|kakao|caustic|cement|semen|steel|baja|bitumen|fibc|flexitank|ppe)\b/.test(q)) {
    return {
      text:
        lang === 'en'
          ? 'Search our **Global Commodity & HS-Code Sourcing Index** (46 commodities across 8 sectors — Charcoal & Carbon, Energy, Minerals, Biofuels, Agri & Food, Chemicals, Industrial Materials, and Packaging). Filter by HS code, technical specs, compliance docs, and global origin/demand hubs, then jump directly to Buyer RFQ, Register Supply, CIF Calculation, or Tradevance OS.'
          : 'Telusuri **Indeks Komoditas & Kode HS Global** kami (46 komoditas di 8 sektor — Arang & Karbon, Energi, Mineral, Biofuel, Agri & Pangan, Kimia, Material Industri, dan Kemasan). Cari berdasarkan kode HS, spesifikasi teknis, dokumen wajib, lalu langsung ajukan RFQ, Daftar Pasok, Kalkulasi CIF, atau buka Tradevance OS.',
      actions: [
        { labelEn: 'Open HS-Code Catalog', labelId: 'Buka Katalog Kode HS', href: '/catalog/' },
        { labelEn: 'Submit Custom RFQ', labelId: 'Ajukan RFQ Khusus', href: '/contact/?role=buyer&topic=custom-sourcing' },
        { labelEn: 'Open Tradevance OS', labelId: 'Buka Tradevance OS', href: SITE_CONFIG.tradevanceOsUrl, external: true },
      ],
    };
  }

  // 12. Buyer RFQ intent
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
        ? 'I am the **Tradevance Assistant**. You can ask about our **products & HS codes**, **charcoal vs activated carbon**, **freight & vessel booking**, **supplier registration**, **buyer RFQ**, **NIB/NPWP/KBLI**, **7-stage workflow**, or **office contact details**.\n\nFor commercial quotations or specific cargo inquiries, please submit a Trade Inquiry or reach us on WhatsApp.'
        : 'Saya **Asisten Tradevance**. Anda dapat menanyakan **produk & kode HS**, **arang vs karbon aktif**, **pengiriman & kapal**, **registrasi supplier**, **RFQ pembeli**, **legalitas NIB/NPWP/KBLI**, **alur kerja 01–07**, atau **kontak kantor**.\n\nUntuk penawaran komersial atau kebutuhan khusus, silakan ajukan Trade Inquiry atau hubungi WhatsApp kami.',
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
