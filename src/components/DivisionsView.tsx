'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { DIVISIONS } from '@/lib/i18n/content';
import styles from './InnerPages.module.css';

export function DivisionsView() {
  const { lang } = usePreferences();
  const [selected, setSelected] = useState<string>('all');

  const visible = selected === 'all' ? DIVISIONS : DIVISIONS.filter((d) => d.id === selected);

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <img
            src="/images/division-energy.webp"
            alt="Modern petroleum refinery and coastal tank terminal at blue hour"
          />
        </div>
        <div className="page-hero-scrim" />
        <div className="container page-hero-content">
          <span className="section-index">
            {lang === 'en' ? 'Commodity Divisions' : 'Divisi Komoditas'}
          </span>
          <h1 className="section-title" style={{ maxWidth: '20ch', marginBottom: '1.15rem' }}>
            {lang === 'en'
              ? 'Five focused mandates across strategic markets.'
              : 'Lima mandat terfokus di pasar sumber daya strategis.'}
          </h1>
          <p className="section-lead">
            {lang === 'en'
              ? 'Each division outlines Tradevance’s sourcing mandate—not confirmed stock or immediate availability. Product grades, origin, pricing, and compliance are verified per transaction.'
              : 'Setiap divisi merinci mandat pengadaan Tradevance—bukan konfirmasi stok atau ketersediaan segera. Grade produk, asal, harga, dan kepatuhan diverifikasi per transaksi.'}
          </p>
        </div>
      </section>

      <div className={styles.filterBar}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button
            type="button"
            id="filter-div-all"
            onClick={() => setSelected('all')}
            className={`${styles.filterBtn} ${selected === 'all' ? styles.filterBtnActive : ''}`}
          >
            {lang === 'en' ? 'All Divisions (05)' : 'Semua Divisi (05)'}
          </button>
          {DIVISIONS.map((d) => (
            <button
              key={d.id}
              type="button"
              id={`filter-div-${d.id}`}
              onClick={() => setSelected(d.id)}
              className={`${styles.filterBtn} ${selected === d.id ? styles.filterBtnActive : ''}`}
            >
              {d.num} · {d.shortTitle[lang]}
            </button>
          ))}
        </div>
      </div>

      <section style={{ paddingBottom: '3rem' }}>
        <div className="container">
          {visible.map((div, index) => (
            <article
              key={div.id}
              id={div.id}
              className={`${styles.divisionBlock} ${index % 2 === 1 ? styles.divisionBlockAlt : ''}`}
            >
              <div className={styles.divisionVisual}>
                <img src={div.image} alt={div.title[lang]} />
              </div>

              <div className={styles.stack}>
                <span className="section-index" style={{ marginBottom: '0.2rem' }}>
                  {lang === 'en' ? `Division ${div.num}` : `Divisi ${div.num}`}
                </span>
                <h2 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)' }}>
                  {div.title[lang]}
                </h2>
                <p className="section-lead">{div.summary[lang]}</p>

                <div className={styles.subGrid}>
                  <div>
                    <h3 className={styles.subHeading}>
                      {lang === 'en' ? 'Indicative Product Scope' : 'Cakupan Produk Indikatif'}
                    </h3>
                    <ul className={styles.cleanList}>
                      {div.products[lang].map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className={styles.subHeading}>
                      {lang === 'en' ? 'Verification Focus' : 'Fokus Verifikasi'}
                    </h3>
                    <ul className={styles.cleanList}>
                      {div.verification[lang].map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="conditional-note">{div.disclaimer[lang]}</p>

                <div style={{ marginTop: '0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
                  <Link
                    href={`/contact/?division=${div.id}`}
                    id={`inquire-div-${div.id}`}
                    className="btn btn-primary"
                  >
                    {lang === 'en' ? 'Inquire for This Division' : 'Ajukan Permintaan Divisi Ini'}
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    href={`/tools/?tab=spec&template=${
                      div.id === 'energy'
                        ? 'thermal-coal'
                        : div.id === 'minerals'
                        ? 'industrial-minerals'
                        : div.id === 'biofuels'
                        ? 'uco-biofuel'
                        : div.id === 'agriculture'
                        ? 'spices-agri'
                        : 'coconut-briquette'
                    }`}
                    className="btn btn-secondary"
                  >
                    {lang === 'en' ? 'Use Spec Template' : 'Pakai Template Spec'}
                  </Link>
                  <Link
                    href={`/catalog/?sector=${div.id === 'strategic' ? 'packaging' : div.id}`}
                    className="btn btn-secondary"
                  >
                    {lang === 'en' ? 'HS-Code Index' : 'Indeks Kode HS'}
                  </Link>
                </div>
              </div>
            </article>
          ))}

          <div className={styles.calloutWarn}>
            <p className={styles.calloutTitle}>
              {lang === 'en' ? 'Strategic Product Family' : 'Lini Produk Strategis'}
            </p>
            <p className={styles.calloutText} style={{ marginBottom: '1rem' }}>
              {lang === 'en'
                ? 'Looking for coconut shell charcoal briquettes, natural charcoal, activated carbon, or biochar? Visit our dedicated Charcoal & Carbon Products specification page.'
                : 'Mencari briket arang tempurung kelapa, arang alami, karbon aktif, atau biochar? Kunjungi halaman khusus spesifikasi Arang & Produk Karbon kami.'}
            </p>
            <Link href="/charcoal/" className="btn btn-secondary">
              {lang === 'en' ? 'Explore Charcoal & Carbon' : 'Lihat Arang & Karbon'}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
