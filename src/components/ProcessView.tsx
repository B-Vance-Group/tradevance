'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { COMPLIANCE_CHECKS, SOLUTIONS, WORKFLOW_STEPS } from '@/lib/i18n/content';
import styles from './InnerPages.module.css';

export function ProcessView() {
  const { lang } = usePreferences();

  const commercialTerms = [
    {
      term: { en: 'Product Origin', id: 'Asal Produk' },
      detail: {
        en: 'Indonesia or other approved, verifiable origins, subject to transaction qualification.',
        id: 'Indonesia atau negara asal lain yang disetujui dan dapat diverifikasi sesuai transaksi.',
      },
    },
    {
      term: { en: 'Quality & Quantity Inspection', id: 'Inspeksi Mutu & Kuantitas' },
      detail: {
        en: 'Verified against agreed specifications via batch COA and/or independent surveyor (e.g., SGS or equivalent) at loading port where contracted.',
        id: 'Diverifikasi terhadap spesifikasi yang disepakati melalui COA batch dan/atau surveyor independen (mis. SGS atau setara) di pelabuhan muat bila dikontrakkan.',
      },
    },
    {
      term: { en: 'Shipment Terms (Incoterms)', id: 'Ketentuan Pengiriman (Incoterms)' },
      detail: {
        en: 'Indicatively FOB / CIF or other mutually agreed Incoterms® rules, subject to port and carrier acceptance.',
        id: 'Secara indikatif FOB / CIF atau aturan Incoterms® lain yang disepakati bersama, tunduk pada penerimaan pelabuhan dan pengangkut.',
      },
    },
    {
      term: { en: 'Payment Framework', id: 'Kerangka Pembayaran' },
      detail: {
        en: 'Subject to contract & bank compliance. Structured banking instruments (e.g., irrevocable Letter of Credit from a reputable bank) may be agreed per transaction.',
        id: 'Tunduk pada kontrak & kepatuhan bank. Instrumen perbankan terstruktur (mis. Letter of Credit yang tidak dapat dibatalkan dari bank bereputasi) dapat disepakati per transaksi.',
      },
    },
    {
      term: { en: 'Contract Structure', id: 'Struktur Kontrak' },
      detail: {
        en: 'Spot trial shipment followed by optional term supply contracts (e.g., 12-month framework with roll-over/extension) where mutually agreed.',
        id: 'Pengapalan uji coba (trial shipment) dilanjutkan opsi kontrak jangka panjang (mis. 12 bulan dengan opsi perpanjangan) bila disepakati kedua pihak.',
      },
    },
  ];

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <img
            src="/images/division-strategic.webp"
            alt="Modern global bulk freight logistics warehouse and intermodal export terminal"
          />
        </div>
        <div className="page-hero-scrim" />
        <div className="container page-hero-content">
          <span className="section-index">
            {lang === 'en' ? 'Procurement & Compliance' : 'Pengadaan & Kepatuhan'}
          </span>
          <h1 className="section-title" style={{ maxWidth: '20ch', marginBottom: '1.15rem' }}>
            {lang === 'en'
              ? 'Structured execution from inquiry to settlement.'
              : 'Eksekusi terstruktur dari permintaan hingga penyelesaian.'}
          </h1>
          <p className="section-lead">
            {lang === 'en'
              ? 'Every stage advances only when documented evidence, counterparty qualification, regulatory screening, and written commercial approvals are aligned.'
              : 'Setiap tahap berjalan hanya ketika bukti terdokumentasi, kualifikasi pihak, pemeriksaan regulasi, dan persetujuan komersial tertulis telah terpenuhi.'}
          </p>
        </div>
      </section>

      {/* 7-Stage Workflow */}
      <section className="section">
        <div className="container">
          <span className="section-index">
            {lang === 'en' ? '01 / 7-Stage Workflow' : '01 / Alur Kerja 7 Tahap'}
          </span>
          <h2 className="section-title" style={{ marginBottom: '2rem' }}>
            {lang === 'en'
              ? 'Transaction progression gates.'
              : 'Tahapan dan gerbang kendali transaksi.'}
          </h2>

          <div style={{ borderTop: '1px solid var(--border-strong)' }}>
            {WORKFLOW_STEPS.map((s) => (
              <div key={s.num} className={styles.timelineRow}>
                <span className={styles.timelineNum}>{s.num}</span>
                <div>
                  <h3 className={styles.timelineTitle}>{s.title[lang]}</h3>
                  <p className={styles.timelineDesc}>{s.desc[lang]}</p>
                </div>
                <span className={styles.timelineGate}>{s.gate[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Procurement Solutions */}
      <section className="section section-elevated">
        <div className="container">
          <span className="section-index">
            {lang === 'en' ? '02 / Procurement Solutions' : '02 / Solusi Pengadaan'}
          </span>
          <h2 className="section-title">
            {lang === 'en'
              ? 'Tailored commercial coordination.'
              : 'Koordinasi komersial sesuai kebutuhan.'}
          </h2>

          <div className={styles.cardGrid2}>
            {SOLUTIONS.map((sol) => (
              <div key={sol.num} className={styles.panel}>
                <span className={styles.cellLabel}>{sol.num}</span>
                <h3 className={styles.cellTitle}>{sol.title[lang]}</h3>
                <p className={styles.cellBody}>{sol.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Indicative Commercial Terms */}
      <section className="section">
        <div className="container">
          <span className="section-index">
            {lang === 'en' ? '03 / Commercial Framework' : '03 / Kerangka Komersial'}
          </span>
          <h2 className="section-title">
            {lang === 'en'
              ? 'Indicative terms — subject to contract & verification.'
              : 'Ketentuan indikatif — tunduk pada kontrak & verifikasi.'}
          </h2>
          <p className="section-lead" style={{ marginTop: '0.9rem' }}>
            {lang === 'en'
              ? 'The parameters below illustrate how transactions are typically structured. None constitute a binding offer, financing commitment, or fixed commercial guarantee.'
              : 'Parameter di bawah menggambarkan kerangka umum penyusunan transaksi. Tidak satu pun merupakan penawaran mengikat, komitmen pembiayaan, atau jaminan komersial tetap.'}
          </p>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{lang === 'en' ? 'Parameter' : 'Parameter'}</th>
                  <th>{lang === 'en' ? 'Conditional Basis' : 'Ketentuan Kondisional'}</th>
                </tr>
              </thead>
              <tbody>
                {commercialTerms.map((row, idx) => (
                  <tr key={idx}>
                    <td className={styles.monoStrong} style={{ width: '32%' }}>
                      {row.term[lang]}
                    </td>
                    <td>{row.detail[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Quality & Risk Controls */}
      <section className="section section-elevated">
        <div className="container">
          <span className="section-index">
            {lang === 'en' ? '04 / Quality, Compliance & Risk' : '04 / Mutu, Kepatuhan & Risiko'}
          </span>
          <h2 className="section-title">
            {lang === 'en' ? 'Six verification controls.' : 'Enam kontrol verifikasi.'}
          </h2>

          <div className={styles.cardGrid3}>
            {COMPLIANCE_CHECKS.map((item) => (
              <div key={item.num} className={styles.borderedCell}>
                <span className={styles.cellLabel}>CHECK {item.num}</span>
                <h3 className={styles.cellTitle} style={{ fontSize: '1.4rem' }}>
                  {item.title[lang]}
                </h3>
                <p className={styles.cellBody}>{item.desc[lang]}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/contact/" className="btn btn-primary">
              {lang === 'en' ? 'Start a Qualified Inquiry' : 'Mulai Permintaan Terkualifikasi'}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
