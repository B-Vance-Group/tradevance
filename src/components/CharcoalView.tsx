'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { CHARCOAL_FAMILIES } from '@/lib/i18n/content';
import styles from './InnerPages.module.css';

export function CharcoalView() {
  const { lang } = usePreferences();

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <img
            src="/images/division-charcoal.webp"
            alt="Coconut shell charcoal cube and hexagonal briquettes on dark basalt slate"
          />
        </div>
        <div className="page-hero-scrim" />
        <div className="container page-hero-content">
          <span className="section-index">
            {lang === 'en' ? 'Strategic Product Focus' : 'Fokus Produk Strategis'}
          </span>
          <h1 className="section-title" style={{ maxWidth: '18ch', marginBottom: '1.15rem' }}>
            {lang === 'en'
              ? 'Charcoal & Carbon Products'
              : 'Arang & Produk Karbon'}
          </h1>
          <p className="section-lead">
            {lang === 'en'
              ? 'A focused commercial development line spanning natural charcoal, briquettes, and selected value-added carbon materials—each governed by distinct qualification pathways.'
              : 'Lini pengembangan komersial terfokus yang mencakup arang alami, briket, dan material karbon bernilai tambah—masing-masing melalui jalur kualifikasi teknis tersendiri.'}
          </p>
        </div>
      </section>

      {/* Product Family Matrix */}
      <section className="section">
        <div className="container">
          <span className="section-index">
            {lang === 'en' ? '01 / Qualification Matrix' : '01 / Matriks Kualifikasi'}
          </span>
          <h2 className="section-title">
            {lang === 'en'
              ? 'Four product families, distinct technical standards.'
              : 'Empat rumpun produk, standar teknis berbeda.'}
          </h2>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{lang === 'en' ? 'Product Family' : 'Rumpun Produk'}</th>
                  <th>{lang === 'en' ? 'Priority' : 'Prioritas'}</th>
                  <th>{lang === 'en' ? 'Indicative Examples' : 'Contoh Indikatif'}</th>
                  <th>{lang === 'en' ? 'Qualification Focus' : 'Fokus Kualifikasi'}</th>
                </tr>
              </thead>
              <tbody>
                {CHARCOAL_FAMILIES.map((row, idx) => (
                  <tr key={idx}>
                    <td className={styles.monoStrong}>{row.family[lang]}</td>
                    <td>
                      <span className={styles.stageTag}>{row.stage[lang]}</span>
                    </td>
                    <td>{row.examples[lang]}</td>
                    <td>{row.focus[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.calloutWarn}>
            <p className={styles.calloutTitle}>
              {lang === 'en' ? 'Critical Technical Distinction' : 'Perbedaan Teknis Penting'}
            </p>
            <p className={styles.calloutText}>
              {lang === 'en'
                ? 'Activated carbon and biochar are not interchangeable with ordinary charcoal. Their production processes, technical specifications, laboratory testing, and end markets differ materially. Products are quoted only after qualified producers and supporting test data are verified.'
                : 'Karbon aktif dan biochar tidak dapat disamakan dengan arang biasa. Proses produksi, spesifikasi teknis, pengujian laboratorium, serta pasar tujuannya berbeda secara mendasar. Penawaran hanya diberikan setelah produsen terkualifikasi dan data uji pendukung diverifikasi.'}
            </p>
          </div>
        </div>
      </section>

      {/* Commercial Prioritization */}
      <section className="section section-elevated">
        <div className="container">
          <span className="section-index">
            {lang === 'en' ? '02 / Commercial Roadmap' : '02 / Prioritas Komersial'}
          </span>
          <h2 className="section-title">
            {lang === 'en'
              ? 'Phased sourcing development.'
              : 'Pengembangan pengadaan bertahap.'}
          </h2>

          <div className={styles.cardGrid3}>
            <div className={styles.borderedCell}>
              <span className={styles.cellLabel}>
                {lang === 'en' ? 'Phase 01 · Initial Priority' : 'Tahap 01 · Prioritas Awal'}
              </span>
              <h3 className={styles.cellTitle}>
                {lang === 'en' ? 'Coconut Shell Charcoal & Briquettes' : 'Arang & Briket Tempurung Kelapa'}
              </h3>
              <p className={styles.cellBody}>
                {lang === 'en'
                  ? 'Primary entry category for supplier qualification, export packaging alignment (OEM / private label upon confirmation), and international market validation.'
                  : 'Kategori utama tahap awal untuk kualifikasi pemasok, penyelarasan kemasan ekspor (OEM / private label sesuai konfirmasi), dan validasi pasar internasional.'}
              </p>
            </div>
            <div className={styles.borderedCell}>
              <span className={styles.cellLabel}>
                {lang === 'en' ? 'Phase 02 · Expansion' : 'Tahap 02 · Ekspansi'}
              </span>
              <h3 className={styles.cellTitle}>
                {lang === 'en' ? 'Hardwood & Biomass Charcoal' : 'Arang Kayu Keras & Biomassa'}
              </h3>
              <p className={styles.cellBody}>
                {lang === 'en'
                  ? 'Expansion into broader natural and industrial biomass charcoal grades following origin legality and carbonization consistency checks.'
                  : 'Perluasan ke grade arang alami dan biomassa industri lainnya setelah verifikasi legalitas asal dan konsistensi karbonisasi.'}
              </p>
            </div>
            <div className={styles.borderedCell}>
              <span className={styles.cellLabel}>
                {lang === 'en' ? 'Phase 03 · Value-Added' : 'Tahap 03 · Nilai Tambah'}
              </span>
              <h3 className={styles.cellTitle}>
                {lang === 'en' ? 'Activated Carbon & Biochar' : 'Karbon Aktif & Biochar'}
              </h3>
              <p className={styles.cellBody}>
                {lang === 'en'
                  ? 'Specialized PAC, GAC, pelletized carbon, and biochar categories subject to dedicated activation/pyrolysis process validation and lab reports.'
                  : 'Kategori khusus PAC, GAC, karbon pelet, dan biochar yang tunduk pada validasi proses aktivasi/pirolisis dan laporan uji laboratorium.'}
              </p>
            </div>
          </div>

          <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <Link href="/contact/?division=charcoal" id="charcoal-cta-rfq" className="btn btn-primary">
              {lang === 'en' ? 'Submit Charcoal Inquiry' : 'Ajukan RFQ Arang / Briket'}
              <ArrowRight size={16} />
            </Link>
            <Link href="/tools/?tab=spec&template=coconut-briquette" className="btn btn-secondary">
              {lang === 'en' ? 'Build Charcoal Spec PDF' : 'Buat Draft RFQ PDF'}
            </Link>
            <Link href="/tools/?tab=cost&routeKey=jakarta__dubai" className="btn btn-secondary">
              {lang === 'en' ? 'Load & CIF Calculator' : 'Kalkulator Load & CIF'}
            </Link>
            <Link href="/guides/#charcoal-docs" className="btn btn-secondary">
              {lang === 'en' ? 'MSDS & Export Guide' : 'Panduan MSDS Ekspor'}
            </Link>
            <Link href="/catalog/?sector=charcoal" className="btn btn-secondary">
              {lang === 'en' ? 'HS-Code Matrix' : 'Indeks Kode HS'}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
