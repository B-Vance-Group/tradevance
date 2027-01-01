'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  ChevronDown,
  Copy,
  FileCheck2,
  Globe2,
  LayoutGrid,
  List,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { SITE_CONFIG } from '@/lib/config';
import { PORTS, ROUTES } from '@/lib/tradeRoutes';
import {
  CATALOG_FAQS,
  CATALOG_SECTORS,
  COMMODITY_CATALOG,
  PRIORITY_META,
  SECTOR_MAP,
  type CatalogPriority,
  type CatalogSector,
  type CommodityItem,
} from '@/lib/commodityCatalog';
import styles from './CatalogView.module.css';

function buildBuyerHref(item: CommodityItem): string {
  const params = new URLSearchParams({
    role: 'buyer',
    division: item.contactDivision,
    spec: `${item.name.en} (Ref. HS ${item.hsCode})`,
    volume: item.typicalMoq.en,
  });
  return `/contact/?${params.toString()}`;
}

function buildSupplierHref(item: CommodityItem): string {
  const params = new URLSearchParams({
    role: 'supplier',
    division: item.contactDivision,
    spec: `${item.name.en} (Ref. HS ${item.hsCode})`,
  });
  return `/contact/?${params.toString()}`;
}

export function CatalogView() {
  const { lang } = usePreferences();
  const searchParams = useSearchParams();

  const [sector, setSector] = useState<'all' | CatalogSector>('all');
  const [tier, setTier] = useState<'all' | CatalogPriority>('all');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [activeItem, setActiveItem] = useState<CommodityItem | null>(null);
  const [copiedHs, setCopiedHs] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Sync URL params (?sector= & ?q= & ?item=)
  useEffect(() => {
    const s = searchParams.get('sector') as CatalogSector | null;
    const q = searchParams.get('q');
    const itemId = searchParams.get('item');
    if (s && CATALOG_SECTORS.some((sec) => sec.id === s)) {
      setSector(s);
    }
    if (q) {
      setQuery(q);
    }
    if (itemId) {
      const found = COMMODITY_CATALOG.find((c) => c.id === itemId);
      if (found) setActiveItem(found);
    }
  }, [searchParams]);

  // Close modal with Escape key & lock body scroll when modal open
  useEffect(() => {
    if (!activeItem) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeItem]);

  const sectorCounts = useMemo(() => {
    const map = new Map<CatalogSector, number>();
    for (const item of COMMODITY_CATALOG) {
      map.set(item.sector, (map.get(item.sector) || 0) + 1);
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return COMMODITY_CATALOG.filter((item) => {
      if (sector !== 'all' && item.sector !== sector) return false;
      if (tier !== 'all' && item.priority !== tier) return false;
      if (!term) return true;
      const haystack = [
        item.hsCode,
        `hs ${item.hsCode}`,
        item.hsChapter,
        item.name.en,
        item.name.id,
        item.shortDesc.en,
        item.shortDesc.id,
        ...item.specs.en,
        ...item.specs.id,
        ...item.originHubs,
        ...item.demandHubs,
        ...item.inspectionStandards,
        ...item.primaryDocs.en,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [sector, tier, query]);

  const handleCopyHs = async (hs: string) => {
    try {
      await navigator.clipboard.writeText(hs);
      setCopiedHs(hs);
      window.setTimeout(() => setCopiedHs((cur) => (cur === hs ? null : cur)), 1800);
    } catch {
      // Fallback ignored in restricted contexts
    }
  };

  const resetFilters = () => {
    setSector('all');
    setTier('all');
    setQuery('');
  };

  return (
    <div className={styles.catalogWrap}>
      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg">
          <img
            src="/images/bg-maritime-horizon.webp"
            alt="Global maritime container shipping corridor at twilight"
          />
        </div>
        <div className="page-hero-scrim" />
        <div className="container page-hero-content">
          <span className="section-index">
            {lang === 'en'
              ? 'Products · Global Commodity & HS-Code Index'
              : 'Produk · Indeks Komoditas & Kode HS Global'}
          </span>
          <h1 className="section-title" style={{ maxWidth: '22ch', marginBottom: '1.05rem' }}>
            {lang === 'en'
              ? 'One structured index for global B2B sourcing.'
              : 'Satu indeks terstruktur untuk pengadaan B2B global.'}
          </h1>
          <p className="section-lead" style={{ maxWidth: '66ch' }}>
            {lang === 'en'
              ? 'Search export-import commodities by HS code, specification, origin hub, or compliance requirement. Submit a Buyer RFQ, register verified supply, or jump straight into CIF cost estimation—and unlock live matching inside Tradevance OS.'
              : 'Cari komoditas ekspor-impor berdasarkan kode HS, spesifikasi teknis, negara/pelabuhan asal, atau syarat kepatuhan. Ajukan RFQ Buyer, daftarkan pasokan terverifikasi, hitung estimasi CIF—atau lanjut ke pencocokan langsung di Tradevance OS.'}
          </p>

          <div className={styles.statStrip}>
            <div className={styles.statCell}>
              <span className={styles.statVal}>{COMMODITY_CATALOG.length}</span>
              <span className={styles.statLbl}>
                {lang === 'en' ? 'HS-Indexed Items' : 'Item Kode HS'}
              </span>
            </div>
            <div className={styles.statCell}>
              <span className={styles.statVal}>{CATALOG_SECTORS.length}</span>
              <span className={styles.statLbl}>
                {lang === 'en' ? 'Global Sectors' : 'Sektor Global'}
              </span>
            </div>
            <div className={styles.statCell}>
              <span className={styles.statVal}>{PORTS.length}</span>
              <span className={styles.statLbl}>
                {lang === 'en' ? 'Strategic Hubs' : 'Hub Strategis'}
              </span>
            </div>
            <div className={styles.statCell}>
              <span className={styles.statVal}>{ROUTES.length}</span>
              <span className={styles.statLbl}>
                {lang === 'en' ? 'Sea Corridors' : 'Koridor Laut'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Search & Filter Bar */}
      <div className={styles.filterBar}>
        <div className="container">
          <div className={styles.filterTopRow}>
            <div className={styles.searchWrap}>
              <Search size={15} className={styles.searchIcon} />
              <input
                type="text"
                id="catalog-search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Search commodity, HS code (e.g. 4402, 2701, 1518), spec, SGS, Rotterdam...'
                    : 'Cari komoditas, kode HS (mis. 4402, 2701, 1518), spek, SGS, Rotterdam...'
                }
                className={styles.searchInput}
                aria-label="Search commodity catalog"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className={styles.clearBtn}
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <select
              id="catalog-tier-select"
              value={tier}
              onChange={(e) => setTier(e.target.value as 'all' | CatalogPriority)}
              className={styles.tierSelect}
              aria-label="Filter by mandate tier"
            >
              <option value="all">{lang === 'en' ? 'All Tiers' : 'Semua Prioritas'}</option>
              <option value="core">{lang === 'en' ? 'Core Mandate' : 'Mandat Inti'}</option>
              <option value="expansion">{lang === 'en' ? 'Expansion Scope' : 'Skala Ekspansi'}</option>
              <option value="specialist">{lang === 'en' ? 'Verification-Led' : 'Berbasis Verifikasi'}</option>
            </select>

            <div className={styles.viewSwitch} role="group" aria-label="Catalog view mode">
              <button
                type="button"
                id="catalog-view-grid"
                onClick={() => setViewMode('grid')}
                className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.viewBtnActive : ''}`}
              >
                <LayoutGrid size={13} />
                <span className={styles.viewBtnLabel}>{lang === 'en' ? 'Cards' : 'Kartu'}</span>
              </button>
              <button
                type="button"
                id="catalog-view-table"
                onClick={() => setViewMode('table')}
                className={`${styles.viewBtn} ${viewMode === 'table' ? styles.viewBtnActive : ''}`}
              >
                <List size={13} />
                <span className={styles.viewBtnLabel}>{lang === 'en' ? 'HS Matrix' : 'Tabel HS'}</span>
              </button>
            </div>
          </div>

          <div className={styles.sectorRow} role="tablist" aria-label="Sector filter">
            <button
              type="button"
              id="catalog-sector-all"
              onClick={() => setSector('all')}
              className={`${styles.sectorChip} ${sector === 'all' ? styles.sectorChipActive : ''}`}
            >
              <span>{lang === 'en' ? 'All Sectors' : 'Semua Sektor'}</span>
              <span className={styles.chipCount}>{COMMODITY_CATALOG.length}</span>
            </button>
            {CATALOG_SECTORS.map((s) => (
              <button
                key={s.id}
                type="button"
                id={`catalog-sector-${s.id}`}
                onClick={() => setSector(s.id)}
                className={`${styles.sectorChip} ${sector === s.id ? styles.sectorChipActive : ''}`}
              >
                <span className={styles.sectorDot} style={{ background: s.accent }} />
                <span>{s.shortLabel[lang]}</span>
                <span className={styles.chipCount}>{sectorCounts.get(s.id) || 0}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="container">
        <div className={styles.metaRow}>
          <span className={styles.metaText} id="catalog-result-count">
            {lang === 'en'
              ? `Showing ${filtered.length} of ${COMMODITY_CATALOG.length} indexed commodities`
              : `Menampilkan ${filtered.length} dari ${COMMODITY_CATALOG.length} komoditas terindeks`}
          </span>
          <span className={styles.metaNote}>
            {lang === 'en'
              ? 'Indicative references only — subject to contract, verification & customs broker confirmation.'
              : 'Referensi indikatif — tunduk pada kontrak, verifikasi & konfirmasi PPJK/customs broker.'}
          </span>
        </div>

        {(sector === 'all' || sector === 'charcoal') && !query.trim() && (
          <div
            id="catalog-charcoal-spotlight"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.85rem',
              padding: '0.95rem 1.2rem',
              marginBottom: '1.15rem',
              borderRadius: '14px',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              background:
                'linear-gradient(125deg, rgba(245, 158, 11, 0.12), rgba(216, 165, 55, 0.04))',
            }}
          >
            <div style={{ flex: '1 1 280px', minWidth: 0 }}>
              <span
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: '0.6rem',
                  letterSpacing: '0.13em',
                  textTransform: 'uppercase',
                  color: '#f59e0b',
                  marginBottom: '0.2rem',
                }}
              >
                {lang === 'en'
                  ? 'Phase 01 Strategic Priority'
                  : 'Prioritas Strategis Tahap 01'}
              </span>
              <strong style={{ display: 'block', fontSize: '0.95rem', color: 'var(--ink)' }}>
                {lang === 'en'
                  ? 'Charcoal & Carbon Products — Shown First'
                  : 'Arang & Produk Karbon — Ditampilkan Pertama'}
              </strong>
              <span style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                {lang === 'en'
                  ? 'Separate qualification pathways for Coconut Shell Briquettes (HS 4402.20), Hardwood Lump, Activated Carbon (HS 3802.10), and Biochar.'
                  : 'Jalur kualifikasi terpisah untuk Briket Tempurung Kelapa (HS 4402.20), Arang Kayu Keras, Karbon Aktif (HS 3802.10), dan Biochar.'}
              </span>
            </div>
            <Link
              href="/charcoal/"
              className="btn btn-secondary"
              style={{ flexShrink: 0, fontSize: '0.74rem' }}
            >
              {lang === 'en' ? 'Full Charcoal Specs' : 'Detail Teknis Arang'}
              <ArrowRight size={14} />
            </Link>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className={styles.emptyBox}>
            <p className="section-lead" style={{ maxWidth: '48ch' }}>
              {lang === 'en'
                ? 'No indexed commodity matched your filter—but Tradevance reviews custom global sourcing mandates across any eligible HS code.'
                : 'Tidak ada komoditas yang cocok—namun Tradevance melayani pengajuan Mandat Pengadaan Khusus untuk berbagai kode HS yang memenuhi syarat.'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', justifyContent: 'center' }}>
              <button type="button" onClick={resetFilters} className="btn btn-secondary">
                {lang === 'en' ? 'Reset Filters' : 'Reset Filter'}
              </button>
              <Link
                href={`/contact/?role=buyer&topic=custom-sourcing&spec=${encodeURIComponent(query || 'Custom Commodity')}`}
                className="btn btn-primary"
              >
                {lang === 'en' ? 'Request Custom Sourcing' : 'Ajukan Sourcing Khusus'}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          <div className={styles.cardsGrid} id="catalog-cards-grid">
            {filtered.map((item) => {
              const secMeta = SECTOR_MAP.get(item.sector);
              const prioMeta = PRIORITY_META[item.priority];
              return (
                <article key={item.id} className={styles.card} id={`catalog-card-${item.id}`}>
                  <div className={styles.cardTop}>
                    <span className={styles.sectorTag}>
                      <span
                        className={styles.sectorDot}
                        style={{ background: secMeta?.accent || '#e5b84b' }}
                      />
                      {secMeta?.shortLabel[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyHs(item.hsCode)}
                      className={styles.hsBtn}
                      title={lang === 'en' ? 'Copy HS code' : 'Salin kode HS'}
                    >
                      {copiedHs === item.hsCode ? <Check size={11} /> : <Copy size={11} />}
                      HS {item.hsCode}
                    </button>
                  </div>

                  <h2 className={styles.cardTitle} onClick={() => setActiveItem(item)}>
                    {item.name[lang]}
                  </h2>
                  <p className={styles.cardDesc}>{item.shortDesc[lang]}</p>

                  <div className={styles.specPreview}>
                    {item.specs[lang].slice(0, 2).map((sp, i) => (
                      <div key={i} className={styles.specItem}>
                        <span className={styles.specBullet} />
                        <span>{sp}</span>
                      </div>
                    ))}
                  </div>

                  <div className={styles.metaChips}>
                    <span
                      className={`${styles.miniBadge} ${
                        prioMeta.tone === 'gold'
                          ? styles.badgeGold
                          : prioMeta.tone === 'cyan'
                          ? styles.badgeCyan
                          : ''
                      }`}
                    >
                      {prioMeta.label[lang]}
                    </span>
                    <span className={styles.miniBadge}>
                      {item.primaryDocs[lang].length} {lang === 'en' ? 'Docs' : 'Dok.'}
                    </span>
                    <span className={styles.miniBadge}>{item.incoterms.join(' / ')}</span>
                  </div>

                  <p className={styles.cardHubLine}>
                    <strong>{lang === 'en' ? 'Origins:' : 'Asal:'}</strong>{' '}
                    {item.originHubs.slice(0, 3).join(', ')}
                    <br />
                    <strong>{lang === 'en' ? 'Demand:' : 'Tujuan:'}</strong>{' '}
                    {item.demandHubs.slice(0, 3).join(', ')}
                  </p>

                  <div className={styles.cardActions}>
                    <button
                      type="button"
                      id={`catalog-detail-${item.id}`}
                      onClick={() => setActiveItem(item)}
                      className={styles.actPrimary}
                    >
                      {lang === 'en' ? 'Specs & Actions' : 'Detail & Aksi'}
                      <ArrowRight size={12} />
                    </button>
                    <Link href={buildBuyerHref(item)} className={styles.actGhost}>
                      RFQ
                    </Link>
                    <Link href={buildSupplierHref(item)} className={styles.actGhost}>
                      {lang === 'en' ? 'Supply' : 'Pasok'}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className={styles.tableWrap} id="catalog-matrix-table">
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>HS Code</th>
                  <th>{lang === 'en' ? 'Commodity' : 'Komoditas'}</th>
                  <th>{lang === 'en' ? 'Sector' : 'Sektor'}</th>
                  <th>{lang === 'en' ? 'Indicative Specs' : 'Spesifikasi Indikatif'}</th>
                  <th>{lang === 'en' ? 'Packing / Scale' : 'Kemasan / Skala'}</th>
                  <th>{lang === 'en' ? 'Actions' : 'Aksi'}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => {
                  const secMeta = SECTOR_MAP.get(item.sector);
                  return (
                    <tr key={item.id}>
                      <td>
                        <button
                          type="button"
                          onClick={() => handleCopyHs(item.hsCode)}
                          className={styles.hsBtn}
                        >
                          {copiedHs === item.hsCode ? <Check size={11} /> : <Copy size={11} />}
                          {item.hsCode}
                        </button>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => setActiveItem(item)}
                          className={styles.tableNameBtn}
                        >
                          {item.name[lang]}
                        </button>
                      </td>
                      <td>{secMeta?.shortLabel[lang]}</td>
                      <td>{item.specs[lang][0]}</td>
                      <td>{item.typicalMoq[lang]}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'nowrap' }}>
                          <button
                            type="button"
                            onClick={() => setActiveItem(item)}
                            className={styles.actGhost}
                          >
                            {lang === 'en' ? 'Open' : 'Buka'}
                          </button>
                          <Link href={buildBuyerHref(item)} className={styles.actPrimary}>
                            RFQ
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Custom Sourcing + Tradevance OS Bridge */}
        <div className={styles.bridgeGrid}>
          <div className={styles.bridgeCard}>
            <span className="section-index" style={{ marginBottom: 0 }}>
              {lang === 'en' ? 'Custom Mandate & Ecosystem' : 'Mandat Khusus & Ekosistem'}
            </span>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.95rem)' }}>
              {lang === 'en'
                ? 'Need a product, HS code, or partner outside this list?'
                : 'Butuh produk, kode HS, atau mitra di luar daftar ini?'}
            </h2>
            <p className="section-lead" style={{ fontSize: '0.9rem' }}>
              {lang === 'en'
                ? 'Our procurement desk evaluates custom industrial sourcing requests, qualified producers, logistics carriers, independent surveyors (SGS/Intertek/BV), and corporate service vendors.'
                : 'Tim pengadaan kami meninjau permintaan sourcing industri khusus, produsen terkualifikasi, operator logistik/kapal, surveyor independen (SGS/Intertek/BV), serta vendor korporat.'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '0.4rem' }}>
              <Link
                href="/contact/?role=buyer&topic=custom-sourcing"
                className="btn btn-primary"
                id="catalog-custom-rfq-btn"
              >
                {lang === 'en' ? 'Submit Custom RFQ' : 'Ajukan RFQ Khusus'}
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/contact/?role=supplier"
                className="btn btn-secondary"
              >
                {lang === 'en' ? 'Register as Supplier' : 'Daftar sebagai Pemasok'}
              </Link>
              <Link
                href="/contact/?role=partner"
                className="btn btn-secondary"
              >
                {lang === 'en' ? 'Partner & Vendor Desk' : 'Mitra & Vendor'}
              </Link>
            </div>
          </div>

          <div className={`${styles.bridgeCard} ${styles.bridgeCardOs}`}>
            <span
              className="section-index"
              style={{ marginBottom: 0, color: '#f3d277', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Sparkles size={13} />
              {lang === 'en' ? 'Public Index vs Tradevance OS' : 'Indeks Publik vs Tradevance OS'}
            </span>
            <h2
              className="section-title"
              style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.95rem)', color: '#f8fafc' }}
            >
              {lang === 'en'
                ? 'Ready for live bilateral matching & private deal rooms?'
                : 'Siap masuk ke matching bilateral langsung & deal room privat?'}
            </h2>
            <div className={styles.compareList}>
              <div className={styles.compareRow} style={{ color: 'rgba(226, 232, 240, 0.88)' }}>
                <Check size={15} style={{ color: '#4ade80', flexShrink: 0, marginTop: 2 }} />
                <span>
                  {lang === 'en'
                    ? 'Here (tradevanceglobal.com): Free HS-code index, indicative specs, CIF calculator & RFQ intake—no login needed.'
                    : 'Di sini (tradevanceglobal.com): Indeks HS-code gratis, spesifikasi indikatif, kalkulator CIF & formulir RFQ tanpa login.'}
                </span>
              </div>
              <div className={styles.compareRow} style={{ color: 'rgba(243, 210, 119, 0.96)' }}>
                <Globe2 size={15} style={{ color: '#f3d277', flexShrink: 0, marginTop: 2 }} />
                <span>
                  {lang === 'en'
                    ? 'Tradevance OS (os.tradevanceglobal.com): Authenticated live RFQ/Offer matching, KYB document vaults, NDA deal rooms & LC/BL milestone workflows.'
                    : 'Tradevance OS (os.tradevanceglobal.com): Pencocokan RFQ/Penawaran berbasis akun, vault dokumen KYB, ruang negosiasi NDA privat & milestone LC/BL.'}
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '0.4rem' }}>
              <a
                href={SITE_CONFIG.tradevanceOsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                id="catalog-open-os-btn"
              >
                {lang === 'en' ? 'Open Tradevance OS' : 'Buka Tradevance OS'}
                <ArrowUpRight size={15} />
              </a>
              <Link
                href="/contact/?topic=tradevance-os"
                className="btn btn-secondary"
                style={{ color: '#f8fafc', borderColor: 'rgba(255,255,255,0.28)' }}
              >
                {lang === 'en' ? 'Request Early Access' : 'Minta Akses Awal'}
              </Link>
            </div>
          </div>
        </div>

        {/* SEO FAQ Section */}
        <section className={styles.faqSection} aria-labelledby="catalog-faq-heading">
          <span className="section-index">
            {lang === 'en' ? 'Trade Compliance & FAQ' : 'Kepatuhan Dagang & FAQ'}
          </span>
          <h2 id="catalog-faq-heading" className="section-title" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
            {lang === 'en'
              ? 'Frequently asked sourcing questions.'
              : 'Pertanyaan umum pengadaan & kode HS.'}
          </h2>
          <div className={styles.faqList}>
            {CATALOG_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className={styles.faqItem}>
                  <button
                    type="button"
                    className={styles.faqBtn}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q[lang]}</span>
                    <ChevronDown
                      size={16}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  {isOpen && <p className={styles.faqAns}>{faq.a[lang]}</p>}
                </div>
              );
            })}
          </div>
        </section>
      </section>

      {/* Commodity Detail & Conversion Modal */}
      {activeItem && (
        <div
          className={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalog-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveItem(null);
          }}
        >
          <div className={styles.modalCard} id="catalog-detail-modal">
            <div className={styles.modalHead}>
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                  <span className={styles.sectorTag}>
                    <span
                      className={styles.sectorDot}
                      style={{ background: SECTOR_MAP.get(activeItem.sector)?.accent || '#e5b84b' }}
                    />
                    {SECTOR_MAP.get(activeItem.sector)?.label[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyHs(activeItem.hsCode)}
                    className={styles.hsBtn}
                  >
                    {copiedHs === activeItem.hsCode ? <Check size={11} /> : <Copy size={11} />}
                    HS {activeItem.hsCode} ({lang === 'en' ? `Ch. ${activeItem.hsChapter}` : `Bab ${activeItem.hsChapter}`})
                  </button>
                  <span className={`${styles.miniBadge} ${styles.badgeGold}`}>
                    {PRIORITY_META[activeItem.priority].label[lang]}
                  </span>
                </div>
                <h2 id="catalog-modal-title" className={styles.modalTitle}>
                  {activeItem.name[lang]}
                </h2>
                <p className={styles.cardDesc} style={{ marginTop: '0.45rem' }}>
                  {activeItem.shortDesc[lang]}
                </p>
              </div>
              <button
                type="button"
                id="catalog-modal-close"
                onClick={() => setActiveItem(null)}
                className={styles.modalClose}
                aria-label="Close specification modal"
              >
                <X size={16} />
              </button>
            </div>

            {activeItem.complianceNote && (
              <p className="conditional-note">{activeItem.complianceNote[lang]}</p>
            )}

            <div className={styles.modalGrid}>
              <div className={styles.modalBox}>
                <h3 className={styles.modalBoxTitle}>
                  {lang === 'en' ? 'Indicative Key Specifications' : 'Spesifikasi Kunci Indikatif'}
                </h3>
                <ul className={styles.modalList}>
                  {activeItem.specs[lang].map((sp, i) => (
                    <li key={i}>
                      <span className={styles.specBullet} />
                      <span>{sp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.modalBox}>
                <h3 className={styles.modalBoxTitle}>
                  {lang === 'en' ? 'Typical Export/Import Docs' : 'Dokumen Wajib Ekspor/Impor'}
                </h3>
                <ul className={styles.modalList}>
                  {activeItem.primaryDocs[lang].map((doc, i) => (
                    <li key={i}>
                      <FileCheck2 size={13} style={{ color: 'var(--gold)', flexShrink: 0, marginTop: 2 }} />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.modalBox}>
                <h3 className={styles.modalBoxTitle}>
                  {lang === 'en' ? 'Packing, Scale & Incoterms' : 'Kemasan, Skala & Incoterms'}
                </h3>
                <ul className={styles.modalList}>
                  <li>
                    <strong style={{ color: 'var(--ink)' }}>{lang === 'en' ? 'Mode:' : 'Moda:'}</strong>{' '}
                    {activeItem.packingModes[lang]}
                  </li>
                  <li>
                    <strong style={{ color: 'var(--ink)' }}>{lang === 'en' ? 'Scale:' : 'Skala:'}</strong>{' '}
                    {activeItem.typicalMoq[lang]}
                  </li>
                  <li>
                    <strong style={{ color: 'var(--ink)' }}>Incoterms:</strong>{' '}
                    {activeItem.incoterms.join(' / ')}
                  </li>
                  <li>
                    <strong style={{ color: 'var(--ink)' }}>{lang === 'en' ? 'Surveyors:' : 'Surveyor:'}</strong>{' '}
                    {activeItem.inspectionStandards.join(', ')}
                  </li>
                </ul>
              </div>

              <div className={styles.modalBox}>
                <h3 className={styles.modalBoxTitle}>
                  {lang === 'en' ? 'Key Global Trade Hubs' : 'Hub Perdagangan Global Utama'}
                </h3>
                <ul className={styles.modalList}>
                  <li>
                    <strong style={{ color: 'var(--ink)' }}>{lang === 'en' ? 'Origins:' : 'Asal:'}</strong>{' '}
                    {activeItem.originHubs.join(' · ')}
                  </li>
                  <li>
                    <strong style={{ color: 'var(--ink)' }}>{lang === 'en' ? 'Demand:' : 'Tujuan:'}</strong>{' '}
                    {activeItem.demandHubs.join(' · ')}
                  </li>
                </ul>
              </div>
            </div>

            <div className={styles.osNoteBox}>
              <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start', flex: '1 1 260px' }}>
                <ShieldCheck size={17} style={{ color: '#38bdf8', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong style={{ display: 'block', fontSize: '0.78rem', color: 'var(--ink)' }}>
                    {lang === 'en' ? 'Tradevance OS Workflow' : 'Alur di Tradevance OS'}
                  </strong>
                  <span style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)' }}>
                    {activeItem.osCapability[lang]}
                  </span>
                </div>
              </div>
              <a
                href={SITE_CONFIG.tradevanceOsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.actGhost}
                id="catalog-modal-os-cta"
              >
                {lang === 'en' ? 'Open OS' : 'Buka OS'}
                <ArrowUpRight size={13} />
              </a>
            </div>

            <p className="conditional-note" style={{ fontSize: '0.74rem', margin: 0 }}>
              {lang === 'en'
                ? 'Subject to contract, laboratory/assay verification, sanctions screening, and customs broker HS classification.'
                : 'Tunduk pada kontrak, verifikasi laboratorium/assay, skrining kepatuhan, serta konfirmasi kode HS oleh PPJK/customs broker.'}
            </p>

            <div className={styles.modalCtas}>
              <Link
                href={buildBuyerHref(activeItem)}
                className="btn btn-primary"
                id="catalog-modal-rfq-cta"
              >
                {lang === 'en' ? 'Submit Buyer RFQ' : 'Ajukan RFQ Buyer'}
                <ArrowRight size={14} />
              </Link>
              <Link
                href={buildSupplierHref(activeItem)}
                className="btn btn-secondary"
                id="catalog-modal-supply-cta"
              >
                {lang === 'en' ? 'Register Supply' : 'Daftarkan Pasokan'}
              </Link>
              <a
                href={`/tools/?tab=cost&routeKey=${activeItem.defaultRouteKey}`}
                className="btn btn-secondary"
                id="catalog-modal-cif-cta"
              >
                <Calculator size={14} />
                {lang === 'en' ? 'CIF Calculation' : 'Kalkulasi CIF'}
              </a>
              {activeItem.specTemplateId && (
                <Link
                  href={`/tools/?tab=spec&template=${activeItem.specTemplateId}`}
                  className="btn btn-secondary"
                >
                  {lang === 'en' ? 'Build Spec PDF' : 'Buat PDF Spec'}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
