'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, Printer, X } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { KBLI_CODES, SITE_CONFIG } from '@/lib/config';
import { DIVISIONS } from '@/lib/i18n/content';
import styles from './ProfileDeckModal.module.css';

interface ProfileDeckModalProps {
  open: boolean;
  onClose: () => void;
}

export function ProfileDeckModal({ open, onClose }: ProfileDeckModalProps) {
  const { lang } = usePreferences();
  const [slide, setSlide] = useState(0);
  const total = 5;

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setSlide((s) => (s + 1) % total);
      if (e.key === 'ArrowLeft') setSlide((s) => (s - 1 + total) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Tradevance Corporate Profile Deck"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.topBar}>
              <span className={styles.barBrand}>
                <img src="/images/tradevance-emblem.png" alt="" width={22} height={22} />
                Executive Deck · 0{slide + 1} / 0{total}
              </span>
              <div className={styles.barActions}>
                {SITE_CONFIG.profilePdfUrl ? (
                  <a
                    href={SITE_CONFIG.profilePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ minHeight: 36, padding: '0.4rem 0.95rem', fontSize: '0.7rem' }}
                  >
                    <Download size={14} /> PDF
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="btn btn-hero-secondary"
                    style={{ minHeight: 36, padding: '0.4rem 0.95rem', fontSize: '0.7rem' }}
                  >
                    <Printer size={14} /> {lang === 'en' ? 'Print / Save PDF' : 'Cetak / Simpan PDF'}
                  </button>
                )}
                <button
                  type="button"
                  id="deck-close-btn"
                  onClick={onClose}
                  className={styles.iconBtn}
                  aria-label="Close deck preview"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className={styles.slideViewport}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={styles.slide}
                >
                  {slide === 0 && (
                    <>
                      <span className={styles.slideIndex}>
                        01 / {lang === 'en' ? 'Executive Overview' : 'Ringkasan Eksekutif'}
                      </span>
                      <h2 className={styles.slideTitle}>
                        PT Tradevance Global Resources
                      </h2>
                      <p className={styles.slideBody}>
                        {lang === 'en'
                          ? 'International industrial and commodity procurement and supply—connecting qualified supply sources with genuine buyer demand across Indonesia, Southeast Asia, and global markets.'
                          : 'Pengadaan dan suplai industri serta komoditas internasional—menghubungkan sumber pasokan terkualifikasi dengan kebutuhan pembeli nyata di Indonesia, Asia Tenggara, dan pasar global.'}
                      </p>
                      <div className={styles.grid3}>
                        <div className={styles.miniCard}>
                          <span className={styles.miniLabel}>Source Access</span>
                          <span className={styles.miniText}>
                            {lang === 'en'
                              ? 'Direct producer & manufacturer preference'
                              : 'Prioritas produsen & pabrik langsung'}
                          </span>
                        </div>
                        <div className={styles.miniCard}>
                          <span className={styles.miniLabel}>Discipline</span>
                          <span className={styles.miniText}>
                            {lang === 'en'
                              ? 'Evidence-led qualification & contracts'
                              : 'Kualifikasi berbasis bukti & kontrak'}
                          </span>
                        </div>
                        <div className={styles.miniCard}>
                          <span className={styles.miniLabel}>Corridor</span>
                          <span className={styles.miniText}>Indonesia → Southeast Asia → Global</span>
                        </div>
                      </div>
                    </>
                  )}

                  {slide === 1 && (
                    <>
                      <span className={styles.slideIndex}>
                        02 / {lang === 'en' ? 'Five Core Divisions' : 'Lima Divisi Inti'}
                      </span>
                      <h2 className={styles.slideTitle}>
                        {lang === 'en' ? 'Strategic Sourcing Mandates' : 'Mandat Pengadaan Strategis'}
                      </h2>
                      <div className={styles.grid3}>
                        {DIVISIONS.map((d) => (
                          <div key={d.id} className={styles.miniCard}>
                            <span className={styles.miniLabel}>
                              {d.num} · {d.shortTitle[lang]}
                            </span>
                            <span className={styles.miniText}>{d.tagline[lang]}</span>
                          </div>
                        ))}
                        <div className={styles.miniCard}>
                          <span className={styles.miniLabel}>
                            {lang === 'en' ? 'Spotlight' : 'Fokus Khusus'}
                          </span>
                          <span className={styles.miniText}>
                            {lang === 'en'
                              ? 'Coconut shell charcoal & briquettes (entry priority)'
                              : 'Arang & briket tempurung kelapa (prioritas awal)'}
                          </span>
                        </div>
                      </div>
                    </>
                  )}

                  {slide === 2 && (
                    <>
                      <span className={styles.slideIndex}>
                        03 / {lang === 'en' ? 'Governance & Workflow' : 'Tata Kelola & Alur'}
                      </span>
                      <h2 className={styles.slideTitle}>
                        {lang === 'en' ? 'Evidence Before Assurance' : 'Bukti Sebelum Jaminan'}
                      </h2>
                      <p className={styles.slideBody}>
                        {lang === 'en'
                          ? 'Every commercial transaction follows 7 governed stages: Requirement → Source → Offer → Agree → Verify → Ship → Close. All product availability, pricing, and terms are strictly subject to contract and verification.'
                          : 'Setiap transaksi mengikuti 7 tahap terkendali: Kebutuhan → Sumber → Penawaran → Sepakat → Verifikasi → Kirim → Selesai. Seluruh ketersediaan, harga, dan ketentuan tunduk pada kontrak dan verifikasi.'}
                      </p>
                      <div className={styles.grid2}>
                        <div className={styles.miniCard}>
                          <span className={styles.miniLabel}>Inspection</span>
                          <span className={styles.miniText}>
                            {lang === 'en'
                              ? 'Batch COA, lab test reports & independent surveyor (e.g., SGS or equivalent)'
                              : 'COA batch, uji lab & surveyor independen (mis. SGS atau setara)'}
                          </span>
                        </div>
                        <div className={styles.miniCard}>
                          <span className={styles.miniLabel}>Payment Framework</span>
                          <span className={styles.miniText}>
                            {lang === 'en'
                              ? 'Irrevocable LC or agreed milestone transfers, subject to bank compliance'
                              : 'LC tak dapat dibatalkan atau transfer bertahap sesuai kepatuhan bank'}
                          </span>
                        </div>
                      </div>
                    </>
                  )}

                  {slide === 3 && (
                    <>
                      <span className={styles.slideIndex}>
                        04 / {lang === 'en' ? 'Corporate Registration' : 'Legalitas Perusahaan'}
                      </span>
                      <h2 className={styles.slideTitle}>
                        {lang === 'en' ? 'Verified Legal Standing' : 'Identitas Hukum Terdaftar'}
                      </h2>
                      <div className={styles.grid2}>
                        <div className={styles.miniCard}>
                          <span className={styles.miniLabel}>NIB · PMDN</span>
                          <span className={styles.miniText} style={{ fontFamily: 'var(--font-mono)' }}>
                            {SITE_CONFIG.nib}
                          </span>
                        </div>
                        <div className={styles.miniCard}>
                          <span className={styles.miniLabel}>NPWP</span>
                          <span className={styles.miniText} style={{ fontFamily: 'var(--font-mono)' }}>
                            {SITE_CONFIG.npwp}
                          </span>
                        </div>
                      </div>
                      <div className={styles.grid3}>
                        {KBLI_CODES.map((k) => (
                          <div key={k.code} className={styles.miniCard}>
                            <span className={styles.miniLabel}>KBLI {k.code}</span>
                            <span className={styles.miniText}>
                              {lang === 'en' ? k.titleEn : k.titleId}
                            </span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {slide === 4 && (
                    <>
                      <span className={styles.slideIndex}>
                        05 / {lang === 'en' ? 'Head Office & Contact' : 'Kantor Pusat & Kontak'}
                      </span>
                      <h2 className={styles.slideTitle}>
                        {lang === 'en'
                          ? 'Initiate a Trade Conversation'
                          : 'Mulai Komunikasi Dagang'}
                      </h2>
                      <div className={styles.grid2}>
                        <div className={styles.miniCard}>
                          <span className={styles.miniLabel}>Jakarta Head Office</span>
                          <span className={styles.miniText}>
                            {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2},{' '}
                            {SITE_CONFIG.addressLine3}
                          </span>
                        </div>
                        <div className={styles.miniCard}>
                          <span className={styles.miniLabel}>
                            {lang === 'en' ? 'Direct Channels' : 'Kanal Langsung'}
                          </span>
                          <span className={styles.miniText}>
                            {SITE_CONFIG.phoneLandline} · {SITE_CONFIG.whatsappDisplay}
                            <br />
                            {SITE_CONFIG.email}
                            <br />
                            {SITE_CONFIG.salesEmail}
                            <br />
                            {lang === 'en' ? SITE_CONFIG.officeHoursEn : SITE_CONFIG.officeHoursId}
                          </span>
                        </div>
                      </div>
                      <div style={{ marginTop: '0.6rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                        <Link href="/contact/" className="btn btn-primary" onClick={onClose}>
                          {lang === 'en' ? 'Submit Trade Inquiry' : 'Ajukan Permintaan Dagang'}
                        </Link>
                        <a
                          href={SITE_CONFIG.profilePdfUrl}
                          download="PT-Tradevance-Global-Resources-Company-Profile.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-hero-secondary"
                        >
                          <Download size={14} /> {lang === 'en' ? 'Download PDF' : 'Unduh PDF'}
                        </a>
                        <a
                          href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-whatsapp"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className={styles.bottomBar}>
              <div className={styles.dots} role="tablist" aria-label="Deck slides">
                {Array.from({ length: total }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSlide(i)}
                    aria-label={`Slide ${i + 1}`}
                    className={`${styles.dot} ${slide === i ? styles.dotActive : ''}`}
                  />
                ))}
              </div>
              <div className={styles.navGroup}>
                <button
                  type="button"
                  onClick={() => setSlide((s) => (s - 1 + total) % total)}
                  className={styles.iconBtn}
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  id="deck-next-btn"
                  onClick={() => setSlide((s) => (s + 1) % total)}
                  className={styles.iconBtn}
                  aria-label="Next slide"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
