'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { INCOTERMS_MATRIX, TRADE_GUIDES } from '@/lib/tradeGuides';
import styles from './InnerPages.module.css';

export function TradeGuidesView() {
  const { lang } = usePreferences();

  const ownerBadge = (who: 'seller' | 'buyer' | 'split') => {
    if (who === 'seller') {
      return (
        <span style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.76rem' }}>
          {lang === 'en' ? 'Seller' : 'Penjual'}
        </span>
      );
    }
    if (who === 'buyer') {
      return (
        <span style={{ color: 'var(--ink-secondary)', fontSize: '0.76rem' }}>
          {lang === 'en' ? 'Buyer' : 'Pembeli'}
        </span>
      );
    }
    return <span style={{ color: 'var(--ink-muted)', fontSize: '0.76rem' }}>Split</span>;
  };

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <img
            src="/images/bg-trade-architecture.webp"
            alt="Global trade advisory and financial district architecture"
          />
        </div>
        <div className="page-hero-scrim" />
        <div className="container page-hero-content">
          <span className="section-index">
            {lang === 'en' ? 'Trade Resource & Compliance Hub' : 'Pusat Panduan Ekspor & Kepatuhan'}
          </span>
          <h1 className="section-title" style={{ maxWidth: '20ch', marginBottom: '1rem' }}>
            {lang === 'en'
              ? 'Practical guides before you ship or quote.'
              : 'Panduan praktis sebelum kirim barang atau buka penawaran.'}
          </h1>
          <p className="section-lead">
            {lang === 'en'
              ? 'Clear B2B reference guides on Incoterms® 2020 (FOB/CFR/CIF), charcoal export documentation (MSDS & self-heating), and governed payment/inspection workflows.'
              : 'Referensi ringkas B2B mengenai Incoterms® 2020 (FOB/CFR/CIF), dokumen ekspor arang (MSDS & self-heating), serta alur pembayaran dan inspeksi independen.'}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="section-index">
            {lang === 'en' ? 'Comparison Matrix' : 'Matriks Perbandingan'}
          </span>
          <h2 className="section-title">
            {lang === 'en' ? 'FOB vs CFR vs CIF Responsibility' : 'Tanggung Jawab FOB vs CFR vs CIF'}
          </h2>

          <div className={styles.tableWrap} style={{ marginTop: '1.5rem' }}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{lang === 'en' ? 'Cost / Responsibility Stage' : 'Tahap Biaya / Tanggung Jawab'}</th>
                  <th>FOB</th>
                  <th>CFR</th>
                  <th>CIF</th>
                </tr>
              </thead>
              <tbody>
                {INCOTERMS_MATRIX.map((r, i) => (
                  <tr key={i}>
                    <td className={styles.monoStrong}>{lang === 'en' ? r.stepEn : r.stepId}</td>
                    <td>{ownerBadge(r.fob)}</td>
                    <td>{ownerBadge(r.cfr)}</td>
                    <td>{ownerBadge(r.cif)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="conditional-note" style={{ marginTop: '1rem' }}>
            {lang === 'en'
              ? 'Reference summary only — always confirm exact named ports, insurance clause (ICC C vs ICC A), demurrage, and contractual Incoterms® 2020 clauses inside your executed agreement.'
              : 'Ringkasan referensi saja — selalu pastikan nama pelabuhan, klausul asuransi (ICC C vs ICC A), demurrage, dan ketentuan Incoterms® 2020 di dalam kontrak tertulis.'}
          </p>
        </div>
      </section>

      <section className="section section-elevated">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {TRADE_GUIDES.map((g) => (
            <article
              key={g.id}
              id={g.id}
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-strong)',
                borderRadius: '14px',
                padding: 'clamp(1.4rem, 3vw, 2.25rem)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.12em' }}>
                  GUIDE {g.num}
                </span>
                <span className={styles.stageTag}>{lang === 'en' ? g.tagEn : g.tagId}</span>
              </div>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.45rem, 2.8vw, 2.1rem)' }}>
                {lang === 'en' ? g.titleEn : g.titleId}
              </h2>
              <p className="section-lead">{lang === 'en' ? g.summaryEn : g.summaryId}</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', padding: 0 }}>
                {(lang === 'en' ? g.bulletsEn : g.bulletsId).map((b, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', fontSize: '0.9rem', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                    <CheckCircle2 size={16} style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '3px' }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.4rem' }}>
                <Link href={g.ctaHref} className="btn btn-primary">
                  {lang === 'en' ? g.ctaLabelEn : g.ctaLabelId}
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}

          <div className={styles.calloutWarn}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <ShieldAlert size={16} style={{ color: 'var(--gold)' }} />
              <p className={styles.calloutTitle} style={{ margin: 0 }}>
                {lang === 'en' ? 'Zero-Broker & Redaction Policy' : 'Kebijakan Anti-Broker & Redaksi Data'}
              </p>
            </div>
            <p className={styles.calloutText}>
              {lang === 'en'
                ? 'When submitting initial supplier documents for pre-screening, you may redact confidential pricing or customer names as long as entity registration and direct supply authority remain verifiable.'
                : 'Saat mengunggah dokumen tahap awal untuk pra-seleksi, Anda boleh menyamarkan harga sensitif atau nama klien selama legalitas usaha dan bukti otorisasi langsung tetap terbaca.'}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
