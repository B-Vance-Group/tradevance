'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Copy,
  FileSpreadsheet,
  Globe2,
  Lock,
  Megaphone,
  Printer,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { PORT_MAP, ROUTES, type RouteDivision } from '@/lib/tradeRoutes';
import {
  COMMODITY_SPEC_TEMPLATES,
  EXPORT_READINESS_QUESTIONS,
  SOURCING_MANDATES,
  TRANSPORT_MODES,
  type TransportModeId,
} from '@/lib/tradeToolsData';
import { SITE_CONFIG } from '@/lib/config';
import styles from './TradeToolsView.module.css';

type ToolTab = 'cost' | 'spec' | 'readiness' | 'netback' | 'mandates';

function parseMidFreight(rangeStr: string): { low: number; high: number; mid: number } {
  const nums = rangeStr.match(/\d+/g)?.map(Number) || [30, 50];
  const low = nums[0] ?? 30;
  const high = nums[1] ?? low;
  return { low, high, mid: (low + high) / 2 };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function openPrintableDocument(title: string, subtitle: string, rows: [string, string][], docs: string[], disclaimer: string) {
  const win = window.open('', '_blank', 'width=860,height=900');
  if (!win) return;
  const rowsHtml = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #d1d5db;background:#f9fafb;font-weight:600;width:36%;font-size:13px;">${escapeHtml(k)}</td><td style="padding:8px 12px;border:1px solid #d1d5db;font-size:13px;">${escapeHtml(v)}</td></tr>`
    )
    .join('');
  const docsHtml = docs.map((d) => `<li style="margin:4px 0;font-size:13px;">${escapeHtml(d)}</li>`).join('');
  win.document.write(`<!doctype html><html><head><title>${escapeHtml(title)}</title>
    <style>body{font-family:system-ui,-apple-system,sans-serif;color:#111827;padding:36px;max-width:780px;margin:auto;line-height:1.5;}
    @media print{body{padding:18px;}button{display:none!important;}}</style></head><body>
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #9b6c11;padding-bottom:14px;margin-bottom:22px;">
      <div><div style="font-size:11px;letter-spacing:0.14em;color:#9b6c11;font-weight:700;text-transform:uppercase;">PT Tradevance Global Resources</div>
      <h1 style="margin:4px 0 0;font-size:22px;">${escapeHtml(title)}</h1>
      <div style="font-size:12px;color:#4b5563;margin-top:2px;">${escapeHtml(subtitle)}</div></div>
      <button onclick="window.print()" style="padding:8px 16px;background:#9b6c11;color:#fff;border:none;border-radius:999px;font-weight:600;cursor:pointer;">Save PDF / Print</button>
    </div>
    <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">${rowsHtml}</table>
    ${docs.length > 0 ? `<h3 style="font-size:14px;margin:16px 0 8px;color:#1f2937;">Checklist / Supporting Documents</h3><ul style="padding-left:18px;margin:0 0 20px;">${docsHtml}</ul>` : ''}
    <div style="padding:12px 14px;background:#f9fafb;border-left:3px solid #9b6c11;font-size:11px;color:#4b5563;font-style:italic;">${escapeHtml(disclaimer)}</div>
    <div style="margin-top:22px;font-size:11px;color:#6b7280;display:flex;justify-content:space-between;">
      <span>${SITE_CONFIG.displayDomain} · ${SITE_CONFIG.salesEmail}</span>
      <span>WA: ${SITE_CONFIG.whatsappDisplay}</span>
    </div></body></html>`);
  win.document.close();
}

function TradeToolsInner() {
  const { lang } = usePreferences();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<ToolTab>('cost');

  // --- Tab 1: Load & FOB/CFR/CIF Cost Estimator ---
  const [routeKey, setRouteKey] = useState('jakarta__dubai');
  const [modeId, setModeId] = useState<TransportModeId>('fcl40hc');
  const [targetMt, setTargetMt] = useState<number>(52);
  const [assumedFob, setAssumedFob] = useState<number>(950);
  const [boxKg, setBoxKg] = useState<number>(10);
  const [includeSurveyor, setIncludeSurveyor] = useState<boolean>(true);

  // --- Tab 2: Smart RFQ Spec Sheet Builder ---
  const [specTemplateId, setSpecTemplateId] = useState<string>('coconut-briquette');
  const [specValues, setSpecValues] = useState<Record<string, string>>({});
  const [specVolume, setSpecVolume] = useState<string>("2 × 40' HC / month (52 MT)");
  const [specPod, setSpecPod] = useState<string>('Jebel Ali, Dubai (UAE)');
  const [specIncoterms, setSpecIncoterms] = useState<string>('CIF');
  const [specInspection, setSpecInspection] = useState<string>('SGS');
  const [specCompany, setSpecCompany] = useState<string>('');
  const [copiedSpec, setCopiedSpec] = useState(false);

  // --- Tab 3: Supplier Export Readiness Check ---
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({
    legal: true,
  });

  // --- Tab 4: Private FOB Netback Helper ---
  const [currency, setCurrency] = useState<'IDR' | 'USD'>('IDR');
  const [fxRate, setFxRate] = useState<number>(16200);
  const [exFactory, setExFactory] = useState<number>(12500000);
  const [inlandTruck, setInlandTruck] = useState<number>(650000);
  const [thcHandling, setThcHandling] = useState<number>(380000);
  const [clearanceDocs, setClearanceDocs] = useState<number>(220000);
  const [labFumigation, setLabFumigation] = useState<number>(180000);
  const [packagingCost, setPackagingCost] = useState<number>(450000);

  // --- Tab 5: Sourcing Mandates Filter ---
  const [mandateFilter, setMandateFilter] = useState<'all' | RouteDivision>('all');

  const routeOptions = useMemo(
    () =>
      ROUTES.map((r) => {
        const from = PORT_MAP.get(r.fromId);
        const to = PORT_MAP.get(r.toId);
        if (!from || !to) return null;
        return { key: `${r.fromId}__${r.toId}`, route: r, from, to };
      }).filter((x): x is NonNullable<typeof x> => x !== null),
    []
  );

  // Sync URL params (?tab=cost|spec|readiness|netback|mandates & ?routeKey= & ?template=)
  useEffect(() => {
    const t = searchParams.get('tab');
    const rk = searchParams.get('routeKey');
    const tpl = searchParams.get('template');
    if (t === 'cost' || t === 'spec' || t === 'readiness' || t === 'netback' || t === 'mandates') {
      setActiveTab(t);
    }
    if (rk && routeOptions.some((o) => o.key === rk)) {
      setRouteKey(rk);
    }
    if (tpl && COMMODITY_SPEC_TEMPLATES.some((c) => c.id === tpl)) {
      setSpecTemplateId(tpl);
    }
  }, [searchParams, routeOptions]);

  // Populate defaults when spec template changes
  const activeTemplate = useMemo(
    () =>
      COMMODITY_SPEC_TEMPLATES.find((t) => t.id === specTemplateId) ||
      COMMODITY_SPEC_TEMPLATES[0],
    [specTemplateId]
  );

  useEffect(() => {
    const init: Record<string, string> = {};
    activeTemplate.params.forEach((p) => {
      init[p.key] = p.defaultValue;
    });
    setSpecValues(init);
    setSpecIncoterms(activeTemplate.defaultIncoterms);
    setSpecInspection(activeTemplate.defaultInspection);
    setSpecVolume(
      activeTemplate.recommendedMode === 'fcl40hc'
        ? `1–2 × 40' HC (${activeTemplate.typicalBulkMt}–${activeTemplate.typicalBulkMt * 2} MT)`
        : `${activeTemplate.typicalBulkMt.toLocaleString('en-US')} MT`
    );
  }, [activeTemplate]);

  // Calculations — Tab 1
  const selectedRouteObj =
    routeOptions.find((o) => o.key === routeKey) || routeOptions[0];
  const selectedMode =
    TRANSPORT_MODES.find((m) => m.id === modeId) || TRANSPORT_MODES[1];

  const loadCalc = useMemo(() => {
    const safeMt = Math.max(1, Number(targetMt) || 1);
    const safeFob = Math.max(0, Number(assumedFob) || 0);
    const units = Math.ceil(safeMt / selectedMode.payloadMt);
    const approxCbm = Math.round((safeMt / selectedMode.payloadMt) * selectedMode.cbm);
    const safeBox = Math.max(1, Number(boxKg) || 10);
    const estBoxes = Math.round((safeMt * 1000) / safeBox);

    const parsedFr = parseMidFreight(selectedRouteObj.route.freightUsdMt);
    const estFreightMt = Math.round(parsedFr.mid * selectedMode.freightFactor);
    const estFreightLow = Math.round(parsedFr.low * selectedMode.freightFactor);
    const estFreightHigh = Math.round(parsedFr.high * selectedMode.freightFactor);

    const estCfrMt = safeFob + estFreightMt;
    const estInsMt = Math.round(estCfrMt * 0.0038 * 10) / 10; // ~0.38% indicative marine cover
    const estDocsMt = includeSurveyor ? Math.max(1.2, Math.min(4.5, Math.round((280 / safeMt) * 10) / 10 + 1.0)) : 0;
    const estCifMt = safeFob + estFreightMt + estInsMt + estDocsMt;

    const totalFob = Math.round(safeFob * safeMt);
    const totalCif = Math.round(estCifMt * safeMt);

    return {
      safeMt,
      safeFob,
      units,
      approxCbm,
      estBoxes,
      estFreightMt,
      estFreightLow,
      estFreightHigh,
      estCfrMt,
      estInsMt,
      estDocsMt,
      estCifMt,
      totalFob,
      totalCif,
    };
  }, [targetMt, assumedFob, selectedMode, selectedRouteObj, boxKg, includeSurveyor]);

  const rfqFromLoadHref = `/contact/?role=buyer&port=${encodeURIComponent(
    `${selectedRouteObj.to.name}, ${selectedRouteObj.to.country}`
  )}&pol=${encodeURIComponent(
    `${selectedRouteObj.from.name}, ${selectedRouteObj.from.country}`
  )}&division=${selectedRouteObj.route.divisions[0]}&volume=${encodeURIComponent(
    `${loadCalc.safeMt} MT (~${loadCalc.units} × ${selectedMode.unitEn})`
  )}&incoterms=CIF&route=${encodeURIComponent(
    `${selectedRouteObj.from.name} → ${selectedRouteObj.to.name} (${loadCalc.safeMt} MT, est. CIF ~$${Math.round(loadCalc.estCifMt)}/MT benchmark, freight ~$${loadCalc.estFreightLow}–${loadCalc.estFreightHigh}/MT)`
  )}`;

  // Calculations — Tab 2 Spec Summary
  const specSummaryText = useMemo(() => {
    const lines = [
      `DRAFT RFQ BRIEF — ${activeTemplate.nameEn.toUpperCase()}`,
      specCompany ? `Buyer Company: ${specCompany}` : '',
      `Target Volume: ${specVolume}`,
      `Incoterms / POD: ${specIncoterms} · ${specPod}`,
      `Inspection Preference: ${specInspection}`,
      '--- Technical Specifications ---',
      ...activeTemplate.params.map(
        (p) => `${p.labelEn}: ${specValues[p.key] || p.defaultValue}`
      ),
      '--- Required Docs Reference ---',
      activeTemplate.docsEn.join(', '),
      'Note: Draft exploratory RFQ — final pricing & terms subject to contract & verification.',
    ];
    return lines.filter(Boolean).join('\n');
  }, [activeTemplate, specCompany, specVolume, specIncoterms, specPod, specInspection, specValues]);

  const rfqFromSpecHref = `/contact/?role=buyer&division=${activeTemplate.divisionQuery}&spec=${encodeURIComponent(
    activeTemplate.nameEn
  )}&volume=${encodeURIComponent(specVolume)}&port=${encodeURIComponent(
    specPod
  )}&incoterms=${encodeURIComponent(specIncoterms)}&route=${encodeURIComponent(
    specSummaryText.replace(/\n/g, ' | ').slice(0, 600)
  )}`;

  const handleCopySpec = async () => {
    try {
      await navigator.clipboard.writeText(specSummaryText);
      setCopiedSpec(true);
      setTimeout(() => setCopiedSpec(false), 2000);
    } catch {
      // ignore
    }
  };

  const handlePrintSpecPdf = () => {
    openPrintableDocument(
      `Draft RFQ Brief: ${activeTemplate.nameEn}`,
      `Prepared via Tradevance Trade Tools · ${new Date().toLocaleDateString('en-GB')}`,
      [
        ['Buyer / Organization', specCompany || '(To be filled)'],
        ['Commodity', activeTemplate.nameEn],
        ['Target Volume', specVolume],
        ['Incoterms', specIncoterms],
        ['Destination Port (POD)', specPod],
        ['Inspection Preference', specInspection],
        ...activeTemplate.params.map((p): [string, string] => [
          p.labelEn,
          specValues[p.key] || p.defaultValue,
        ]),
      ],
      lang === 'en' ? activeTemplate.docsEn : activeTemplate.docsId,
      lang === 'en'
        ? 'Exploratory Draft RFQ Brief generated for internal review. Not a binding offer or confirmed supply allocation. Final commercial terms are subject to executed contract and independent verification.'
        : 'Draft RFQ indikatif untuk tinjauan internal. Bukan penawaran mengikat atau alokasi stok pasti. Ketentuan akhir tunduk pada kontrak tertulis dan verifikasi independen.'
    );
  };

  // Calculations — Tab 3 Export Readiness
  const readiness = useMemo(() => {
    const score = EXPORT_READINESS_QUESTIONS.reduce(
      (sum, q) => sum + (checkedIds[q.id] ? q.weight : 0),
      0
    );
    const missing = EXPORT_READINESS_QUESTIONS.filter((q) => !checkedIds[q.id]);
    const tier =
      score >= 85
        ? {
            en: 'Export Ready · Priority Review',
            id: 'Siap Ekspor · Prioritas Tinjauan',
          }
        : score >= 55
        ? {
            en: 'Almost Ready · Prepare Missing Docs',
            id: 'Hampir Siap · Lengkapi Dokumen Kurang',
          }
        : {
            en: 'Preparation Stage · Build Core Docs First',
            id: 'Tahap Persiapan · Siapkan Dokumen Dasar',
          };
    return { score, missing, tier };
  }, [checkedIds]);

  const handlePrintReadiness = () => {
    openPrintableDocument(
      'Supplier Export Readiness Checklist',
      `Self-Check Score: ${readiness.score}/100 · ${readiness.tier.en}`,
      EXPORT_READINESS_QUESTIONS.map((q): [string, string] => [
        `${q.labelEn} (${q.weight} pts)`,
        checkedIds[q.id] ? 'READY' : `NEEDED — ${q.docFixEn}`,
      ]),
      [
        'Company Profile / Facility Presentation',
        'NIB / OSS Business License (confidential parts may be redacted)',
        'Catalogue / TDS / COA / SDS (MSDS)',
        'Direct Supply Evidence (Factory / Mine / IUP / Principal LoA / Stock)',
      ],
      'Self-check generated locally in your browser (Rp 0, zero API storage). Final supplier qualification requires direct verification by PT Tradevance Global Resources.'
    );
  };

  // Calculations — Tab 4 FOB Netback Helper
  const netback = useMemo(() => {
    const safeFx = Math.max(1000, Number(fxRate) || 16200);
    const totalLocal =
      (Number(exFactory) || 0) +
      (Number(inlandTruck) || 0) +
      (Number(thcHandling) || 0) +
      (Number(clearanceDocs) || 0) +
      (Number(labFumigation) || 0) +
      (Number(packagingCost) || 0);
    const totalUsd = currency === 'USD' ? totalLocal : totalLocal / safeFx;
    const totalIdr = currency === 'IDR' ? totalLocal : totalLocal * safeFx;
    return { totalLocal, totalUsd, totalIdr, safeFx };
  }, [currency, fxRate, exFactory, inlandTruck, thcHandling, clearanceDocs, labFumigation, packagingCost]);

  const filteredMandates = useMemo(
    () =>
      mandateFilter === 'all'
        ? SOURCING_MANDATES
        : SOURCING_MANDATES.filter((m) => m.division === mandateFilter),
    [mandateFilter]
  );

  const tabs: { id: ToolTab; labelEn: string; labelId: string; roleTag: string; icon: React.ReactNode }[] = [
    { id: 'cost', labelEn: 'Load & CIF Estimator', labelId: 'Kalkulator Load & CIF', roleTag: 'Buyer', icon: <Calculator size={14} /> },
    { id: 'spec', labelEn: 'RFQ Spec PDF Builder', labelId: 'Pembuat Draft RFQ PDF', roleTag: 'Buyer', icon: <FileSpreadsheet size={14} /> },
    { id: 'readiness', labelEn: 'Export Readiness Check', labelId: 'Cek Kesiapan Ekspor', roleTag: 'Seller', icon: <ClipboardCheck size={14} /> },
    { id: 'netback', labelEn: 'FOB Netback Helper', labelId: 'Hitung Harga FOB', roleTag: 'Seller', icon: <Wallet size={14} /> },
    { id: 'mandates', labelEn: 'Sourcing Mandates', labelId: 'Mandat Sourcing', roleTag: 'Supply', icon: <Megaphone size={14} /> },
  ];

  const totalBarSum = Math.max(1, loadCalc.estCifMt);

  return (
    <div className={styles.toolsWrap}>
      {/* Sticky Interactive Tool Switcher */}
      <div className={styles.tabBar}>
        <div className="container">
          <div className={styles.tabRow} role="tablist" aria-label="Trade tools navigation">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                id={`tools-tab-${t.id}`}
                role="tab"
                aria-selected={activeTab === t.id}
                onClick={() => setActiveTab(t.id)}
                className={`${styles.tabBtn} ${activeTab === t.id ? styles.tabBtnActive : ''}`}
              >
                {t.icon}
                <span>{lang === 'en' ? t.labelEn : t.labelId}</span>
                <span className={styles.roleTag}>{t.roleTag}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container panelContainer">
        {/* ================= TAB 1: LOAD & FOB/CFR/CIF ESTIMATOR ================= */}
        {activeTab === 'cost' && (
          <section className={styles.panelSection} id="tool-panel-cost">
            <div className={styles.grid2}>
              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.cardEyebrow}>
                    {lang === 'en' ? '01 / Buyer Planning Tool' : '01 / Alat Perencanaan Pembeli'}
                  </span>
                  <h2 className={styles.cardTitle}>
                    {lang === 'en'
                      ? 'Container / Bulk Load & Landed Cost'
                      : 'Kalkulator Muatan & Estimasi FOB / CFR / CIF'}
                  </h2>
                  <p className={styles.cardSub}>
                    {lang === 'en'
                      ? 'Convert target tonnage into containers or bulk vessels, paired with indicative ocean freight benchmarks from our 3D Earth routes.'
                      : 'Hitung kebutuhan kontainer atau kapal curah dari target tonase, lengkap dengan referensi freight laut dari 3D Earth.'}
                  </p>
                </div>

                <div className={styles.fieldGrid}>
                  <div className={`${styles.field} ${styles.fieldFull}`}>
                    <label htmlFor="tool-route" className={styles.label}>
                      {lang === 'en'
                        ? `Shipping Corridor (${routeOptions.length} Global Routes)`
                        : `Rute Pengiriman (${routeOptions.length} Koridor Global)`}
                    </label>
                    <select
                      id="tool-route"
                      className={styles.select}
                      value={routeKey}
                      onChange={(e) => setRouteKey(e.target.value)}
                    >
                      {routeOptions.map((o) => (
                        <option key={o.key} value={o.key}>
                          {o.from.name} → {o.to.name} ({o.route.freightUsdMt}/MT · {o.route.transitDays})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="tool-mode" className={styles.label}>
                      {lang === 'en' ? 'Transport / Vessel Mode' : 'Moda / Ukuran Armada'}
                    </label>
                    <select
                      id="tool-mode"
                      className={styles.select}
                      value={modeId}
                      onChange={(e) => setModeId(e.target.value as TransportModeId)}
                    >
                      {TRANSPORT_MODES.map((m) => (
                        <option key={m.id} value={m.id}>
                          {lang === 'en' ? m.labelEn : m.labelId} (~{m.payloadMt.toLocaleString('en-US')} MT)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="tool-mt" className={styles.label}>
                      {lang === 'en' ? 'Target Volume (MT)' : 'Target Volume (MT)'}
                    </label>
                    <input
                      id="tool-mt"
                      type="number"
                      min={1}
                      className={styles.input}
                      value={targetMt}
                      onChange={(e) => setTargetMt(Number(e.target.value))}
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="tool-fob" className={styles.label}>
                      {lang === 'en' ? 'Your Assumed FOB (USD / MT)' : 'Asumsi Harga FOB Anda (USD / MT)'}
                    </label>
                    <input
                      id="tool-fob"
                      type="number"
                      min={0}
                      className={styles.input}
                      value={assumedFob}
                      onChange={(e) => setAssumedFob(Number(e.target.value))}
                    />
                  </div>

                  {(modeId === 'fcl20' || modeId === 'fcl40hc') && (
                    <div className={styles.field}>
                      <label htmlFor="tool-box" className={styles.label}>
                        {lang === 'en' ? 'Master Carton / Bag (kg)' : 'Berat Karton / Karung (kg)'}
                      </label>
                      <input
                        id="tool-box"
                        type="number"
                        min={1}
                        className={styles.input}
                        value={boxKg}
                        onChange={(e) => setBoxKg(Number(e.target.value))}
                      />
                    </div>
                  )}

                  <div className={`${styles.field} ${styles.fieldFull}`}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.82rem', color: 'var(--ink-secondary)', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={includeSurveyor}
                        onChange={(e) => setIncludeSurveyor(e.target.checked)}
                      />
                      {lang === 'en'
                        ? 'Include indicative independent inspection / export docs allowance (SGS / Sucofindo)'
                        : 'Sertakan estimasi biaya inspeksi independen & dokumen (SGS / Sucofindo)'}
                    </label>
                  </div>
                </div>

                <p className={styles.disclaimer}>
                  {lang === 'en'
                    ? 'Illustrative benchmark only — not a live Tradevance price quote or carrier commitment. Ocean freight, bunker (BAF), insurance & inspection depend on cargo specs, space, contract & verification.'
                    : 'Estimasi indikatif saja — bukan penawaran harga mengikat dari Tradevance atau pelayaran. Freight, BAF, asuransi & inspeksi mengikuti spesifikasi kargo, ruang kapal, kontrak & verifikasi.'}
                </p>
              </div>

              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.cardEyebrow}>
                    {lang === 'en' ? 'Live Estimate Summary' : 'Ringkasan Estimasi'}
                  </span>
                  <h3 className={styles.cardTitle}>
                    {selectedRouteObj.from.name.replace(/\s*\(.*?\)/, '')} →{' '}
                    {selectedRouteObj.to.name.replace(/\s*\(.*?\)/, '')}
                  </h3>
                  <p className={styles.cardSub}>
                    {lang === 'en' ? selectedMode.bestForEn : selectedMode.bestForId} · Transit{' '}
                    <strong>{selectedRouteObj.route.transitDays}</strong>
                  </p>
                </div>

                <div className={styles.kpiGrid}>
                  <div className={`${styles.kpiTile} ${styles.kpiTileGold}`}>
                    <div className={styles.kpiLabel}>
                      {lang === 'en' ? 'Est. CIF / MT' : 'Est. CIF / MT'}
                    </div>
                    <div className={styles.kpiValue}>
                      ~${loadCalc.estCifMt.toLocaleString('en-US', { maximumFractionDigits: 1 })}
                    </div>
                    <div className={styles.kpiHint}>
                      CFR: ~${loadCalc.estCfrMt.toLocaleString('en-US', { maximumFractionDigits: 1 })}/MT
                    </div>
                  </div>
                  <div className={styles.kpiTile}>
                    <div className={styles.kpiLabel}>
                      {lang === 'en' ? 'Units Required' : 'Kebutuhan Unit'}
                    </div>
                    <div className={styles.kpiValue}>
                      {loadCalc.units} ×
                    </div>
                    <div className={styles.kpiHint}>
                      {lang === 'en' ? selectedMode.unitEn : selectedMode.unitId}
                    </div>
                  </div>
                  <div className={styles.kpiTile}>
                    <div className={styles.kpiLabel}>
                      {lang === 'en' ? 'Est. Ocean Freight' : 'Est. Freight Laut'}
                    </div>
                    <div className={styles.kpiValue}>
                      ~${loadCalc.estFreightLow}–{loadCalc.estFreightHigh}
                    </div>
                    <div className={styles.kpiHint}>USD / MT (est.)</div>
                  </div>
                  <div className={styles.kpiTile}>
                    <div className={styles.kpiLabel}>
                      {(modeId === 'fcl20' || modeId === 'fcl40hc')
                        ? lang === 'en' ? 'Est. Cartons / Bags' : 'Est. Karton / Karung'
                        : lang === 'en' ? 'Approx. Volume' : 'Perkiraan Kubikasi'}
                    </div>
                    <div className={styles.kpiValue}>
                      {(modeId === 'fcl20' || modeId === 'fcl40hc')
                        ? loadCalc.estBoxes.toLocaleString('en-US')
                        : `~${loadCalc.approxCbm.toLocaleString('en-US')} CBM`}
                    </div>
                    <div className={styles.kpiHint}>
                      {(modeId === 'fcl20' || modeId === 'fcl40hc') ? `@ ${boxKg} kg/unit` : `${loadCalc.safeMt.toLocaleString('en-US')} MT`}
                    </div>
                  </div>
                </div>

                {/* Stacked Cost Bar */}
                <div className={styles.barWrap}>
                  <div className={styles.stackedBar} aria-hidden="true">
                    <div className={styles.segFob} style={{ width: `${(loadCalc.safeFob / totalBarSum) * 100}%` }} />
                    <div className={styles.segFreight} style={{ width: `${(loadCalc.estFreightMt / totalBarSum) * 100}%` }} />
                    <div className={styles.segIns} style={{ width: `${(loadCalc.estInsMt / totalBarSum) * 100}%` }} />
                    <div className={styles.segDocs} style={{ width: `${(loadCalc.estDocsMt / totalBarSum) * 100}%` }} />
                  </div>
                  <div className={styles.breakdownList}>
                    <div className={styles.breakdownRow}>
                      <span><span className={styles.dotLegend} style={{ background: '#d8a537' }} />{lang === 'en' ? 'Product FOB (your input)' : 'FOB Produk (asumsi Anda)'}</span>
                      <strong>${loadCalc.safeFob.toLocaleString('en-US')}/MT</strong>
                    </div>
                    <div className={styles.breakdownRow}>
                      <span><span className={styles.dotLegend} style={{ background: '#38bdf8' }} />{lang === 'en' ? 'Est. Ocean Freight' : 'Est. Ocean Freight'}</span>
                      <strong>~${loadCalc.estFreightMt}/MT</strong>
                    </div>
                    <div className={styles.breakdownRow}>
                      <span><span className={styles.dotLegend} style={{ background: '#4ade80' }} />{lang === 'en' ? 'Est. Marine Insurance (~0.38%)' : 'Est. Asuransi Kargo (~0,38%)'}</span>
                      <strong>~${loadCalc.estInsMt}/MT</strong>
                    </div>
                    {includeSurveyor && (
                      <div className={styles.breakdownRow}>
                        <span><span className={styles.dotLegend} style={{ background: '#a78bfa' }} />{lang === 'en' ? 'Inspection & Export Docs (est.)' : 'Inspeksi & Dokumen (est.)'}</span>
                        <strong>~${loadCalc.estDocsMt}/MT</strong>
                      </div>
                    )}
                    <div className={`${styles.breakdownRow} ${styles.breakdownTotal}`}>
                      <span>{lang === 'en' ? `Total Est. CIF Budget (${loadCalc.safeMt} MT)` : `Total Est. Budget CIF (${loadCalc.safeMt} MT)`}</span>
                      <span>~${loadCalc.totalCif.toLocaleString('en-US')}</span>
                    </div>
                  </div>
                </div>

                <div className={styles.actionRow}>
                  <Link href={rfqFromLoadHref} id="tools-cost-send-rfq" className="btn btn-primary" style={{ flex: 1 }}>
                    {lang === 'en' ? 'Request RFQ for This Load' : 'Ajukan RFQ Muatan Ini'}
                    <ArrowRight size={15} />
                  </Link>
                  <Link href="/" className="btn btn-secondary">
                    <Globe2 size={14} />
                    {lang === 'en' ? '3D Map' : 'Peta 3D'}
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= TAB 2: SMART SPEC SHEET & DRAFT RFQ PDF ================= */}
        {activeTab === 'spec' && (
          <section className={styles.panelSection} id="tool-panel-spec">
            <div className={styles.grid2}>
              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.cardEyebrow}>
                    {lang === 'en' ? '02 / Buyer RFQ Builder' : '02 / Pembuat Draft RFQ'}
                  </span>
                  <h2 className={styles.cardTitle}>
                    {lang === 'en' ? 'Smart RFQ Spec Sheet Builder' : 'Buat Spesifikasi RFQ & Unduh PDF'}
                  </h2>
                  <p className={styles.cardSub}>
                    {lang === 'en'
                      ? 'Pick a commodity template, adjust target technical parameters, save a polished Draft RFQ PDF for internal approval, or send directly to our desk.'
                      : 'Pilih template komoditas, sesuaikan parameter teknis, unduh Draft RFQ PDF rapi untuk persetujuan internal, atau langsung kirim ke tim kami.'}
                  </p>
                </div>

                <div className={styles.fieldGrid}>
                  <div className={`${styles.field} ${styles.fieldFull}`}>
                    <label htmlFor="spec-template" className={styles.label}>
                      {lang === 'en' ? 'Commodity Template' : 'Template Komoditas'}
                    </label>
                    <select
                      id="spec-template"
                      className={styles.select}
                      value={specTemplateId}
                      onChange={(e) => setSpecTemplateId(e.target.value)}
                    >
                      {COMMODITY_SPEC_TEMPLATES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {lang === 'en' ? t.nameEn : t.nameId}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="spec-company" className={styles.label}>
                      {lang === 'en' ? 'Your Company (optional)' : 'Nama Perusahaan (opsional)'}
                    </label>
                    <input id="spec-company" className={styles.input} value={specCompany} onChange={(e) => setSpecCompany(e.target.value)} placeholder="PT / Ltd / LLC" />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="spec-volume" className={styles.label}>
                      {lang === 'en' ? 'Target Volume' : 'Target Volume'}
                    </label>
                    <input id="spec-volume" className={styles.input} value={specVolume} onChange={(e) => setSpecVolume(e.target.value)} />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="spec-pod" className={styles.label}>
                      {lang === 'en' ? 'Destination Port (POD)' : 'Pelabuhan Tujuan (POD)'}
                    </label>
                    <input id="spec-pod" className={styles.input} value={specPod} onChange={(e) => setSpecPod(e.target.value)} />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="spec-inco" className={styles.label}>Incoterms</label>
                    <select id="spec-inco" className={styles.select} value={specIncoterms} onChange={(e) => setSpecIncoterms(e.target.value)}>
                      <option value="FOB">FOB</option>
                      <option value="CFR">CFR</option>
                      <option value="CIF">CIF</option>
                      <option value="To Be Discussed">To Be Discussed</option>
                    </select>
                  </div>

                  {activeTemplate.params.map((p) => (
                    <div key={p.key} className={styles.field}>
                      <label htmlFor={`param-${p.key}`} className={styles.label}>
                        {lang === 'en' ? p.labelEn : p.labelId}
                      </label>
                      <input
                        id={`param-${p.key}`}
                        className={styles.input}
                        value={specValues[p.key] ?? p.defaultValue}
                        onChange={(e) => setSpecValues((prev) => ({ ...prev, [p.key]: e.target.value }))}
                        placeholder={p.placeholder}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.cardEyebrow}>
                    {lang === 'en' ? 'Live RFQ Brief Preview' : 'Pratinjau Draft RFQ'}
                  </span>
                  <h3 className={styles.cardTitle}>
                    {lang === 'en' ? activeTemplate.nameEn : activeTemplate.nameId}
                  </h3>
                </div>

                <div className={styles.specPreview}>
                  <div className={styles.specPreviewRow}>
                    <span className={styles.specPreviewKey}>VOLUME</span>
                    <span className={styles.specPreviewVal}>{specVolume}</span>
                  </div>
                  <div className={styles.specPreviewRow}>
                    <span className={styles.specPreviewKey}>TERMS / POD</span>
                    <span className={styles.specPreviewVal}>{specIncoterms} · {specPod}</span>
                  </div>
                  <div className={styles.specPreviewRow}>
                    <span className={styles.specPreviewKey}>INSPECTION</span>
                    <span className={styles.specPreviewVal}>{specInspection}</span>
                  </div>
                  {activeTemplate.params.map((p) => (
                    <div key={p.key} className={styles.specPreviewRow}>
                      <span className={styles.specPreviewKey}>{lang === 'en' ? p.labelEn : p.labelId}</span>
                      <span className={styles.specPreviewVal}>{specValues[p.key] || p.defaultValue}</span>
                    </div>
                  ))}
                </div>

                <div>
                  <div className={styles.label} style={{ marginBottom: '0.4rem' }}>
                    {lang === 'en' ? 'Typical Supporting Documents' : 'Dokumen Standar Komoditas Ini'}
                  </div>
                  <div className={styles.docChips}>
                    {(lang === 'en' ? activeTemplate.docsEn : activeTemplate.docsId).map((doc) => (
                      <span key={doc} className={styles.docChip}>{doc}</span>
                    ))}
                  </div>
                </div>

                <div className={styles.actionRow}>
                  <Link href={rfqFromSpecHref} id="tools-spec-submit-rfq" className="btn btn-primary" style={{ flex: 1 }}>
                    {lang === 'en' ? 'Submit This RFQ' : 'Kirim RFQ Ini'}
                    <ArrowRight size={15} />
                  </Link>
                  <button type="button" onClick={handlePrintSpecPdf} className="btn btn-secondary">
                    <Printer size={14} />
                    {lang === 'en' ? 'Save PDF' : 'Cetak PDF'}
                  </button>
                  <button type="button" onClick={handleCopySpec} className="btn btn-secondary">
                    <Copy size={14} />
                    {copiedSpec ? (lang === 'en' ? 'Copied' : 'Disalin') : (lang === 'en' ? 'Copy' : 'Salin')}
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= TAB 3: EXPORT READINESS SELF-CHECK (SELLER) ================= */}
        {activeTab === 'readiness' && (
          <section className={styles.panelSection} id="tool-panel-readiness">
            <div className={styles.grid2}>
              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.cardEyebrow}>
                    {lang === 'en' ? '03 / Direct Supplier Diagnostic' : '03 / Diagnosa Pemasok Langsung'}
                  </span>
                  <h2 className={styles.cardTitle}>
                    {lang === 'en' ? '60-Second Export Readiness Check' : 'Cek Kesiapan Ekspor (60 Detik)'}
                  </h2>
                  <p className={styles.cardSub}>
                    {lang === 'en'
                      ? 'Tick the items your factory, mine, plantation, or direct inventory already has ready before applying.'
                      : 'Centang poin yang sudah dimiliki pabrik, tambang, perkebunan, atau stok langsung Anda sebelum mendaftar.'}
                  </p>
                </div>

                <div className={styles.quizList}>
                  {EXPORT_READINESS_QUESTIONS.map((q) => {
                    const active = Boolean(checkedIds[q.id]);
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCheckedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                        className={`${styles.quizItem} ${active ? styles.quizItemActive : ''}`}
                      >
                        {active ? (
                          <CheckCircle2 size={18} className={styles.quizCheck} />
                        ) : (
                          <Circle size={18} className={styles.quizCheck} />
                        )}
                        <div>
                          <div className={styles.quizTitle}>
                            <span>{lang === 'en' ? q.labelEn : q.labelId}</span>
                            <span className={styles.quizWeight}>+{q.weight} pts</span>
                          </div>
                          <div className={styles.quizDesc}>
                            {lang === 'en' ? q.descEn : q.descId}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.cardEyebrow}>
                    {lang === 'en' ? 'Readiness Score' : 'Skor Kesiapan Awal'}
                  </span>
                  <h3 className={styles.cardTitle} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span>{lang === 'en' ? readiness.tier.en : readiness.tier.id}</span>
                    <span className="font-mono" style={{ color: 'var(--gold)' }}>{readiness.score}/100</span>
                  </h3>
                </div>

                <div className={styles.scoreTrack}>
                  <div className={styles.scoreFill} style={{ width: `${readiness.score}%` }} />
                </div>

                <div className={styles.privacyBadge}>
                  <ShieldCheck size={15} />
                  {lang === 'en'
                    ? 'Zero-Broker Policy: Redact confidential sections on initial uploads.'
                    : 'Kebijakan Anti-Broker: Bagian sensitif boleh disamarkan saat unggah awal.'}
                </div>

                {readiness.missing.length > 0 ? (
                  <div className={styles.fixList}>
                    <div className={styles.label}>
                      {lang === 'en'
                        ? `Recommended Before Onboarding (${readiness.missing.length})`
                        : `Checklist yang Perlu Disiapkan (${readiness.missing.length})`}
                    </div>
                    {readiness.missing.map((m) => (
                      <div key={m.id} className={styles.fixItem}>
                        <strong>{lang === 'en' ? m.labelEn : m.labelId}:</strong>{' '}
                        {lang === 'en' ? m.docFixEn : m.docFixId}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className={styles.privacyBadge}>
                    <CheckCircle2 size={15} />
                    {lang === 'en'
                      ? 'All 6 readiness checks complete — ready for direct supplier registration!'
                      : 'Seluruh 6 poin siap — pabrik/sumber Anda siap daftar jadi Supplier Langsung!'}
                  </div>
                )}

                <div className={styles.actionRow}>
                  <Link
                    href={`/contact/?role=supplier&route=${encodeURIComponent(`Export Readiness Self-Check Score: ${readiness.score}/100 (${readiness.tier.en})`)}`}
                    id="tools-readiness-register"
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                  >
                    {lang === 'en' ? 'Register as Direct Supplier' : 'Daftar Jadi Supplier Langsung'}
                    <ArrowRight size={15} />
                  </Link>
                  <button type="button" onClick={handlePrintReadiness} className="btn btn-secondary">
                    <Printer size={14} />
                    {lang === 'en' ? 'Checklist PDF' : 'PDF Checklist'}
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= TAB 4: PRIVATE FOB NETBACK HELPER (SELLER) ================= */}
        {activeTab === 'netback' && (
          <section className={styles.panelSection} id="tool-panel-netback">
            <div className={styles.grid2}>
              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.cardEyebrow}>
                    {lang === 'en' ? '04 / Supplier Pricing Helper' : '04 / Kalkulator Harga Ekspor'}
                  </span>
                  <h2 className={styles.cardTitle}>
                    {lang === 'en' ? 'FOB Export Cost & Netback Helper' : 'Hitung Estimasi Harga FOB (Privat)'}
                  </h2>
                  <p className={styles.cardSub}>
                    {lang === 'en'
                      ? 'Build your realistic FOB indication starting from ex-factory cost plus inland trucking, THC, PPJK, lab, and packaging.'
                      : 'Susun estimasi harga FOB dari harga pabrik + trucking ke POL + THC + PPJK + uji lab + kemasan ekspor.'}
                  </p>
                </div>

                <div className={styles.privacyBadge}>
                  <Lock size={14} />
                  {lang === 'en'
                    ? '100% Private: Calculated in your browser. Zero cost data is sent or stored.'
                    : '100% Privat: Dihitung di browser Anda. Data biaya tidak dikirim/disimpan ke server.'}
                </div>

                <div className={styles.fieldGrid}>
                  <div className={styles.field}>
                    <label htmlFor="nb-currency" className={styles.label}>
                      {lang === 'en' ? 'Input Currency' : 'Mata Uang Input'}
                    </label>
                    <select id="nb-currency" className={styles.select} value={currency} onChange={(e) => setCurrency(e.target.value as 'IDR' | 'USD')}>
                      <option value="IDR">IDR (Rupiah / MT)</option>
                      <option value="USD">USD (Dollar / MT)</option>
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="nb-fx" className={styles.label}>
                      {lang === 'en' ? 'FX Assumption (IDR / USD)' : 'Asumsi Kurs (IDR / USD)'}
                    </label>
                    <input id="nb-fx" type="number" className={styles.input} value={fxRate} onChange={(e) => setFxRate(Number(e.target.value))} />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="nb-exf" className={styles.label}>{lang === 'en' ? 'Ex-Factory / Mine Cost / MT' : 'Harga Pabrik / Tambang / MT'}</label>
                    <input id="nb-exf" type="number" className={styles.input} value={exFactory} onChange={(e) => setExFactory(Number(e.target.value))} />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="nb-truck" className={styles.label}>{lang === 'en' ? 'Inland Trucking to POL / MT' : 'Trucking ke POL / MT'}</label>
                    <input id="nb-truck" type="number" className={styles.input} value={inlandTruck} onChange={(e) => setInlandTruck(Number(e.target.value))} />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="nb-thc" className={styles.label}>{lang === 'en' ? 'THC / Port Handling / MT' : 'THC / Handling Pelabuhan / MT'}</label>
                    <input id="nb-thc" type="number" className={styles.input} value={thcHandling} onChange={(e) => setThcHandling(Number(e.target.value))} />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="nb-clr" className={styles.label}>{lang === 'en' ? 'Export Clearance / PPJK / MT' : 'Clearance Ekspor / PPJK / MT'}</label>
                    <input id="nb-clr" type="number" className={styles.input} value={clearanceDocs} onChange={(e) => setClearanceDocs(Number(e.target.value))} />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="nb-lab" className={styles.label}>{lang === 'en' ? 'Lab COA / Fumigation / MT' : 'Uji Lab COA / Fumigasi / MT'}</label>
                    <input id="nb-lab" type="number" className={styles.input} value={labFumigation} onChange={(e) => setLabFumigation(Number(e.target.value))} />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="nb-pkg" className={styles.label}>{lang === 'en' ? 'Export Packaging / Pallet / MT' : 'Kemasan Ekspor / Palet / MT'}</label>
                    <input id="nb-pkg" type="number" className={styles.input} value={packagingCost} onChange={(e) => setPackagingCost(Number(e.target.value))} />
                  </div>
                </div>
              </div>

              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.cardEyebrow}>
                    {lang === 'en' ? 'Indicative FOB Baseline' : 'Hasil Estimasi FOB'}
                  </span>
                  <h3 className={styles.cardTitle}>
                    ${netback.totalUsd.toLocaleString('en-US', { maximumFractionDigits: 1 })} / MT
                  </h3>
                  <p className={styles.cardSub}>
                    Rp {Math.round(netback.totalIdr).toLocaleString('id-ID')} / MT (FX {netback.safeFx.toLocaleString('id-ID')})
                  </p>
                </div>

                <div className={styles.breakdownList}>
                  <div className={styles.breakdownRow}>
                    <span>{lang === 'en' ? 'Ex-Factory / Source' : 'Biaya Pabrik / Sumber'}</span>
                    <strong>{currency === 'USD' ? '$' : 'Rp '}{Number(exFactory || 0).toLocaleString(currency === 'USD' ? 'en-US' : 'id-ID')}</strong>
                  </div>
                  <div className={styles.breakdownRow}>
                    <span>{lang === 'en' ? 'Logistics & POL Handling' : 'Trucking & Handling POL'}</span>
                    <strong>{currency === 'USD' ? '$' : 'Rp '}{(Number(inlandTruck || 0) + Number(thcHandling || 0)).toLocaleString(currency === 'USD' ? 'en-US' : 'id-ID')}</strong>
                  </div>
                  <div className={styles.breakdownRow}>
                    <span>{lang === 'en' ? 'Clearance, Lab & Packaging' : 'Clearance, Lab & Kemasan'}</span>
                    <strong>{currency === 'USD' ? '$' : 'Rp '}{(Number(clearanceDocs || 0) + Number(labFumigation || 0) + Number(packagingCost || 0)).toLocaleString(currency === 'USD' ? 'en-US' : 'id-ID')}</strong>
                  </div>
                  <div className={`${styles.breakdownRow} ${styles.breakdownTotal}`}>
                    <span>{lang === 'en' ? 'Total FOB Baseline (before margin)' : 'Total Dasar FOB (sebelum margin)'}</span>
                    <span>${netback.totalUsd.toLocaleString('en-US', { maximumFractionDigits: 1 })}/MT</span>
                  </div>
                </div>

                <p className={styles.disclaimer}>
                  {lang === 'en'
                    ? 'Internal cost planning helper only — remember to add your realistic supplier margin, bank LC fees, and contingency before quoting.'
                    : 'Alat bantu perhitungan internal saja — jangan lupa menambahkan margin usaha, biaya bank/LC, dan cadangan risiko sebelum memberi penawaran.'}
                </p>

                <Link href="/contact/?role=supplier" className="btn btn-primary">
                  {lang === 'en' ? 'Register Supply Capacity (Private Costs Excluded)' : 'Daftar Kapasitas Pasokan (Tanpa Kirim Data Biaya)'}
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* ================= TAB 5: HONEST SOURCING MANDATES (DEMAND BOARD) ================= */}
        {activeTab === 'mandates' && (
          <section className={styles.panelSection} id="tool-panel-mandates">
            <div className={styles.cardHead} style={{ marginBottom: '1rem' }}>
              <span className={styles.cardEyebrow}>
                {lang === 'en' ? '05 / Direct Supply Board' : '05 / Papan Mandat Pengadaan'}
              </span>
              <h2 className={styles.cardTitle}>
                {lang === 'en' ? 'Target Sourcing Mandates Open for Qualification' : 'Mandat Sourcing Terbuka untuk Produsen Langsung'}
              </h2>
              <p className={styles.cardSub} style={{ maxWidth: '72ch' }}>
                {lang === 'en'
                  ? 'Honest priority categories where PT Tradevance Global Resources actively qualifies direct producers, mines, plantations, and principal LoA holders. Specific buyer identities remain confidential under NDA/verification.'
                  : 'Kategori prioritas resmi tempat PT Tradevance Global Resources aktif melakukan kualifikasi produsen langsung, tambang, perkebunan, dan pemegang LoA. Identitas pembeli dijaga rahasia hingga tahap verifikasi.'}
              </p>
            </div>

            <div className={styles.filterRow}>
              {(['all', 'charcoal', 'biofuels', 'energy', 'minerals'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setMandateFilter(f)}
                  className={`${styles.filterPill} ${mandateFilter === f ? styles.filterPillActive : ''}`}
                >
                  {f === 'all' ? (lang === 'en' ? 'All Mandates' : 'Semua') : f}
                </button>
              ))}
            </div>

            <div className={styles.mandateGrid}>
              {filteredMandates.map((m) => (
                <article key={m.id} className={styles.mandateCard}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    <span className={styles.mandateBadge}>
                      {lang === 'en' ? m.statusEn : m.statusId}
                    </span>
                    <h3 className={styles.mandateTitle}>
                      {lang === 'en' ? m.titleEn : m.titleId}
                    </h3>
                    <div className={styles.mandateMeta}>
                      <span><strong>{lang === 'en' ? 'Target Market:' : 'Pasar Tujuan:'}</strong> {lang === 'en' ? m.targetMarketEn : m.targetMarketId}</span>
                      <span><strong>{lang === 'en' ? 'Indicative Lot:' : 'Skala Indikatif:'}</strong> {lang === 'en' ? m.indicativeVolumeEn : m.indicativeVolumeId}</span>
                      <span><strong>{lang === 'en' ? 'Specs:' : 'Spesifikasi:'}</strong> {lang === 'en' ? m.specSummaryEn : m.specSummaryId}</span>
                      <span><strong>Incoterms:</strong> {m.incoterms}</span>
                      <span><strong>{lang === 'en' ? 'Required Docs:' : 'Dokumen Wajib:'}</strong> {lang === 'en' ? m.docsNoteEn : m.docsNoteId}</span>
                    </div>
                  </div>
                  <Link
                    href={`/contact/?role=supplier&division=${m.divisionQuery}&spec=${encodeURIComponent(m.titleEn)}&route=${encodeURIComponent(`Applying for Mandate: ${m.titleEn} (${m.targetMarketEn})`)}`}
                    className="btn btn-primary"
                    style={{ marginTop: '0.4rem' }}
                  >
                    {lang === 'en' ? 'I Can Supply This' : 'Saya Bisa Pasok Ini'}
                    <ArrowRight size={14} />
                  </Link>
                </article>
              ))}
            </div>

            <div style={{ marginTop: '1.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
              <p className={styles.disclaimer} style={{ flex: 1, minWidth: '240px' }}>
                {lang === 'en'
                  ? 'Note: Mandates reflect Tradevance sourcing priorities and exploratory buyer discussions—not guaranteed purchase orders. Verified live inquiries are shared individually upon NDA and KYB screening.'
                  : 'Catatan: Mandat di atas mencerminkan prioritas sourcing & diskusi pembeli indikatif—bukan PO mengikat. Inquiry terverifikasi dibagikan secara tertutup setelah NDA & penyaringan KYB.'}
              </p>
              <Link href="/guides/" className="btn btn-secondary">
                {lang === 'en' ? 'Read Trade Guides' : 'Baca Panduan Ekspor'}
              </Link>
              <Link href="/track/" className="btn btn-secondary">
                {lang === 'en' ? 'Track Reference ID' : 'Cek Status Referensi'}
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export function TradeToolsView() {
  const { lang } = usePreferences();

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <img
            src="/images/bg-gold-logistics.webp"
            alt="Global maritime container terminal at twilight"
          />
        </div>
        <div className="page-hero-scrim" />
        <div className="container page-hero-content">
          <span className="section-index">
            {lang === 'en' ? 'B2B Trade Tools · Free Utility' : 'Alat Dagang B2B · Gratis'}
          </span>
          <h1 className="section-title" style={{ maxWidth: '20ch', marginBottom: '1rem' }}>
            {lang === 'en'
              ? 'Calculate, prepare specs & qualify before you commit.'
              : 'Hitung muatan, siapkan spesifikasi & cek kesiapan ekspor.'}
          </h1>
          <p className="section-lead">
            {lang === 'en'
              ? 'Practical calculators, printable Draft RFQ PDFs, export readiness checks, and sourcing mandates—engineered for real international trading workflows.'
              : 'Kalkulator kontainer/CIF, pembuat Draft RFQ PDF, cek kesiapan ekspor, kalkulator FOB privat, serta mandat sourcing terbuka untuk perdagangan nyata.'}
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="container" style={{ paddingBlock: '4rem' }}>Loading Trade Tools…</div>}>
        <TradeToolsInner />
      </Suspense>
    </>
  );
}
