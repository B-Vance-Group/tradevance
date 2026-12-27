'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { KBLI_CODES, SITE_CONFIG } from '@/lib/config';
import styles from './InnerPages.module.css';

export function AboutView() {
  const { lang } = usePreferences();

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <img
            src="/images/jakarta-hq.webp"
            alt="Jakarta Kuningan HR Rasuna Said financial district skyline at twilight"
          />
        </div>
        <div className="page-hero-scrim" />
        <div className="container page-hero-content">
          <span className="section-index">
            {lang === 'en' ? 'About & Governance' : 'Tentang & Tata Kelola'}
          </span>
          <h1 className="section-title" style={{ maxWidth: '20ch', marginBottom: '1.15rem' }}>
            {lang === 'en'
              ? 'Built for disciplined, transparent global trade.'
              : 'Dibangun untuk perdagangan global yang disiplin dan transparan.'}
          </h1>
          <p className="section-lead">
            {lang === 'en'
              ? 'PT Tradevance Global Resources is an Indonesian trading and procurement company connecting verified supply sources with industrial buyers across regional and international markets.'
              : 'PT Tradevance Global Resources adalah perusahaan perdagangan dan pengadaan Indonesia yang menghubungkan sumber pasokan terverifikasi dengan pembeli industri di pasar regional maupun internasional.'}
          </p>
        </div>
      </section>

      {/* Overview & Identity */}
      <section className="section">
        <div className="container">
          <div className={styles.twoColAsym}>
            <div className={styles.stack}>
              <span className="section-index">
                {lang === 'en' ? '01 / Corporate Profile' : '01 / Profil Perusahaan'}
              </span>
              <h2 className="section-title">
                {lang === 'en'
                  ? 'A structured trading partner, not a passive intermediary.'
                  : 'Mitra perdagangan terstruktur, bukan perantara pasif.'}
              </h2>
              <p className="section-lead">
                {lang === 'en'
                  ? 'Our operating approach emphasizes disciplined supplier qualification, transparent commercial alignment, documented evidence, and transaction-specific execution across energy resources, minerals, renewable feedstocks, agricultural products, charcoal, and strategic industrial raw materials.'
                  : 'Pendekatan operasional kami menekankan kualifikasi pemasok yang disiplin, penyelarasan komersial yang transparan, bukti terdokumentasi, serta eksekusi per transaksi pada sumber daya energi, mineral, bahan baku terbarukan, produk pertanian, arang, dan bahan baku industri strategis.'}
              </p>
              <p className="conditional-note">
                {lang === 'en'
                  ? 'Every commercial commitment is governed by Good Corporate Governance (GCG) principles, applicable Indonesian licensing (KBLI), and written contracts.'
                  : 'Setiap komitmen komersial berlandaskan prinsip Tata Kelola Perusahaan yang Baik (GCG), perizinan Indonesia (KBLI) yang berlaku, dan kontrak tertulis.'}
              </p>
            </div>

            <div className={styles.panel}>
              <span className={styles.cellLabel}>
                {lang === 'en' ? 'Brand Identity' : 'Identitas Merek'}
              </span>
              <ul className={styles.cleanList}>
                <li>
                  <strong>{lang === 'en' ? 'Legal Entity:' : 'Badan Hukum:'}</strong>{' '}
                  {SITE_CONFIG.legalName}
                </li>
                <li>
                  <strong>{lang === 'en' ? 'Brand:' : 'Merek:'}</strong> {SITE_CONFIG.brand}
                </li>
                <li>
                  <strong>{lang === 'en' ? 'Positioning:' : 'Posisi Bisnis:'}</strong>{' '}
                  {lang === 'en'
                    ? 'International Industrial & Commodity Procurement and Supply'
                    : 'Pengadaan & Suplai Industri serta Komoditas Internasional'}
                </li>
                <li>
                  <strong>{lang === 'en' ? 'Brand Promise:' : 'Janji Merek:'}</strong>{' '}
                  {lang === 'en'
                    ? 'Connect global trade. Create real value.'
                    : 'Hubungkan perdagangan global. Ciptakan nilai nyata.'}
                </li>
                <li>
                  <strong>{lang === 'en' ? 'Geographic Ambition:' : 'Arah Geografis:'}</strong>{' '}
                  {lang === 'en'
                    ? 'Indonesia → Southeast Asia → Global Markets'
                    : 'Indonesia → Asia Tenggara → Pasar Global'}
                </li>
                <li>
                  <strong>{lang === 'en' ? 'Primary Domain:' : 'Domain Utama:'}</strong>{' '}
                  {SITE_CONFIG.displayDomain}
                </li>
              </ul>
              <a
                href={SITE_CONFIG.profilePdfUrl}
                download="PT-Tradevance-Global-Resources-Company-Profile.pdf"
                target="_blank"
                rel="noopener noreferrer"
                id="about-download-pdf"
                className="btn btn-primary"
                style={{ alignSelf: 'flex-start', marginTop: '0.75rem' }}
              >
                {lang === 'en' ? 'Download Company Profile (PDF)' : 'Unduh Company Profile (PDF)'}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section section-elevated">
        <div className="container">
          <span className="section-index">
            {lang === 'en' ? '02 / Vision & Mission' : '02 / Visi & Misi'}
          </span>
          <h2 className="section-title">
            {lang === 'en'
              ? 'A long-term partner for responsible sourcing.'
              : 'Mitra jangka panjang untuk pengadaan bertanggung jawab.'}
          </h2>

          <div className={styles.cardGrid2}>
            <div className={styles.panel}>
              <span className={styles.cellLabel}>{lang === 'en' ? 'Our Vision' : 'Visi Kami'}</span>
              <h3 className={styles.cellTitle}>
                {lang === 'en'
                  ? 'To become a trusted international partner in responsible industrial commodity sourcing and supply.'
                  : 'Menjadi mitra internasional tepercaya dalam pengadaan dan suplai komoditas industri yang bertanggung jawab.'}
              </h3>
            </div>
            <div className={styles.panel}>
              <span className={styles.cellLabel}>{lang === 'en' ? 'Our Mission' : 'Misi Kami'}</span>
              <ul className={styles.cleanList}>
                <li>
                  {lang === 'en'
                    ? 'Connect qualified supply sources with genuine market demand.'
                    : 'Menghubungkan sumber pasokan terkualifikasi dengan permintaan pasar nyata.'}
                </li>
                <li>
                  {lang === 'en'
                    ? 'Deliver structured, transparent, and efficient procurement support.'
                    : 'Menghadirkan dukungan pengadaan yang terstruktur, transparan, dan efisien.'}
                </li>
                <li>
                  {lang === 'en'
                    ? 'Build long-term partnerships grounded in integrity and accountability.'
                    : 'Membangun kemitraan jangka panjang berlandaskan integritas dan akuntabilitas.'}
                </li>
                <li>
                  {lang === 'en'
                    ? 'Promote responsible, compliant, and sustainable business practices.'
                    : 'Mendorong praktik bisnis yang bertanggung jawab, patuh hukum, dan berkelanjutan.'}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Approach & Partnership Framework */}
      <section className="section">
        <div className="container">
          <span className="section-index">
            {lang === 'en' ? '03 / Operating Model & Partners' : '03 / Model Operasi & Kemitraan'}
          </span>
          <h2 className="section-title">
            {lang === 'en'
              ? 'Four steps from mandate to durable relationship.'
              : 'Empat prinsip dari mandat menuju kemitraan berkelanjutan.'}
          </h2>

          <div className={styles.cardGrid2}>
            {[
              {
                num: '01 SOURCE',
                t: { en: 'Identify Direct Producers', id: 'Identifikasi Produsen Langsung' },
                d: {
                  en: 'Target manufacturers, processors, and supply owners with verifiable operations rather than undisclosed broker chains.',
                  id: 'Memprioritaskan pabrik, pengolah, dan pemilik sumber dengan operasi terverifikasi dibanding rantai perantara tak jelas.',
                },
              },
              {
                num: '02 QUALIFY',
                t: { en: 'Evidence Before Assertion', id: 'Bukti Sebelum Klaim' },
                d: {
                  en: 'Review legal identity, source capability, technical specs, batch COA, permits, and risk exposure before preparing offers.',
                  id: 'Meninjau identitas hukum, kapabilitas sumber, spesifikasi teknis, COA batch, perizinan, dan risiko sebelum penawaran.',
                },
              },
              {
                num: '03 COORDINATE',
                t: { en: 'Align Commercial & Legal Terms', id: 'Selaraskan Ketentuan Komersial' },
                d: {
                  en: 'Normalize pricing, Incoterms, independent inspection, export documentation, and payment security under written contracts.',
                  id: 'Menyelaraskan harga, Incoterms, inspeksi independen, dokumen ekspor, dan keamanan pembayaran dalam kontrak tertulis.',
                },
              },
              {
                num: '04 CONNECT',
                t: { en: 'Build Multi-Shipment Trust', id: 'Bangun Kepercayaan Berkelanjutan' },
                d: {
                  en: 'Focus on long-term, repeatable partnerships across buyers, producers, and institutional service partners.',
                  id: 'Berfokus pada kemitraan jangka panjang yang berulang bagi pembeli, produsen, dan mitra jasa institusional.',
                },
              },
            ].map((item) => (
              <div key={item.num} className={styles.panel}>
                <span className={styles.cellLabel}>{item.num}</span>
                <h3 className={styles.cellTitle}>{item.t[lang]}</h3>
                <p className={styles.cellBody}>{item.d[lang]}</p>
              </div>
            ))}
          </div>

          <div className={styles.cardGrid3}>
            <div className={styles.borderedCell}>
              <span className={styles.cellLabel}>{lang === 'en' ? 'Buyers' : 'Pembeli'}</span>
              <p className={styles.cellBody}>
                {lang === 'en'
                  ? 'Industrial end-users, importers, distributors, and corporate procurement teams with clear, verifiable requirements.'
                  : 'Pengguna industri, importir, distributor, dan tim pengadaan korporasi dengan kebutuhan yang jelas dan terverifikasi.'}
              </p>
            </div>
            <div className={styles.borderedCell}>
              <span className={styles.cellLabel}>
                {lang === 'en' ? 'Supply Partners' : 'Mitra Pasokan'}
              </span>
              <p className={styles.cellBody}>
                {lang === 'en'
                  ? 'Qualified producers, processors, and manufacturers holding demonstrable operational capability and documentation.'
                  : 'Produsen, pengolah, dan pabrik terkualifikasi yang memiliki kapabilitas operasional dan dokumentasi terverifikasi.'}
              </p>
            </div>
            <div className={styles.borderedCell}>
              <span className={styles.cellLabel}>
                {lang === 'en' ? 'Service Partners' : 'Mitra Jasa Strategis'}
              </span>
              <p className={styles.cellBody}>
                {lang === 'en'
                  ? 'Independent inspection, laboratory testing, freight forwarding, logistics, and financial institutions engaged under clear scopes.'
                  : 'Lembaga inspeksi independen, laboratorium uji, logistik, pengapalan, dan institusi keuangan dengan ruang lingkup jelas.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Legal & Registration */}
      <section className="section section-elevated" id="legal">
        <div className="container">
          <span className="section-index">
            {lang === 'en' ? '04 / Corporate Registration' : '04 / Legalitas & Registrasi'}
          </span>
          <h2 className="section-title">
            {lang === 'en' ? 'Verified corporate identifiers.' : 'Identitas hukum perusahaan.'}
          </h2>
          <p className="section-lead" style={{ marginTop: '0.9rem' }}>
            {lang === 'en'
              ? 'Publicly disclosed registration numbers for counterparty KYC reference. Underlying certificates may be furnished under mutual confidentiality and transaction qualification.'
              : 'Nomor registrasi perusahaan yang ditampilkan untuk referensi awal KYC mitra bisnis. Dokumen sertifikat asli dapat disampaikan berdasarkan kerahasiaan bersama dan kualifikasi transaksi.'}
          </p>

          <div className={styles.kvGrid}>
            <div className={styles.kvItem}>
              <span className={styles.kvKey}>{lang === 'en' ? 'Legal Entity' : 'Badan Hukum'}</span>
              <span className={styles.kvVal}>{SITE_CONFIG.legalName}</span>
            </div>
            <div className={styles.kvItem}>
              <span className={styles.kvKey}>
                {lang === 'en' ? 'Investment Status' : 'Status Penanaman Modal'}
              </span>
              <span className={styles.kvVal}>{SITE_CONFIG.investmentStatus}</span>
            </div>
            <div className={styles.kvItem}>
              <span className={styles.kvKey}>
                {lang === 'en' ? 'Business Registration Number (NIB)' : 'Nomor Induk Berusaha (NIB)'}
              </span>
              <span className={`${styles.kvVal} font-mono`}>
                {SITE_CONFIG.nib} ·{' '}
                {lang === 'en' ? `Issued ${SITE_CONFIG.nibDateEn}` : `Terbit ${SITE_CONFIG.nibDateId}`}
              </span>
            </div>
            <div className={styles.kvItem}>
              <span className={styles.kvKey}>
                {lang === 'en' ? 'Tax Identification Number (NPWP)' : 'Nomor Pokok Wajib Pajak (NPWP)'}
              </span>
              <span className={`${styles.kvVal} font-mono`}>
                {SITE_CONFIG.npwp} ·{' '}
                {lang === 'en' ? `Reg. ${SITE_CONFIG.npwpDateEn}` : `Terdaftar ${SITE_CONFIG.npwpDateId}`}
              </span>
            </div>
          </div>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{lang === 'en' ? 'KBLI Code' : 'Kode KBLI'}</th>
                  <th>{lang === 'en' ? 'Official Classification' : 'Klasifikasi Resmi OSS'}</th>
                  <th>{lang === 'en' ? 'Licensed Scope Note' : 'Ruang Lingkup'}</th>
                </tr>
              </thead>
              <tbody>
                {KBLI_CODES.map((row) => (
                  <tr key={row.code}>
                    <td className={styles.monoStrong}>{row.code}</td>
                    <td>{lang === 'en' ? row.titleEn : row.titleId}</td>
                    <td>{lang === 'en' ? row.scopeEn : row.scopeId}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="conditional-note" style={{ marginTop: '1.5rem' }}>
            {lang === 'en'
              ? 'Activities strictly remain within applicable KBLI classifications and regulatory requirements. Please contact our desk to confirm current document validity for transaction onboarding.'
              : 'Seluruh kegiatan usaha tetap berada dalam ruang lingkup klasifikasi KBLI dan ketentuan regulasi yang berlaku. Hubungi tim kami untuk konfirmasi validitas dokumen terkini saat onboarding transaksi.'}
          </p>

          <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <Link href="/contact/" className="btn btn-primary">
              {lang === 'en' ? 'Contact Corporate Desk' : 'Hubungi Kantor Kami'}
              <ArrowRight size={16} />
            </Link>
            <a
              href={SITE_CONFIG.tradevanceOsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              {lang === 'en' ? 'Preview Tradevance OS' : 'Pratinjau Tradevance OS'}
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
