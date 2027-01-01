'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { ThreadsIcon } from './ThreadsIcon';
import { SITE_CONFIG } from '@/lib/config';
import { trackEvent } from '@/lib/analytics';
import styles from './ContactUsView.module.css';

export function ContactUsView() {
  const { lang } = usePreferences();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 1800);
    } catch {
      // ignore restricted clipboard contexts
    }
  };

  return (
    <div className={styles.wrap}>
      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg">
          <img
            src="/images/jakarta-corporate.webp"
            alt="South Jakarta business district skyline at blue hour"
          />
        </div>
        <div className="page-hero-scrim" />
        <div className="container page-hero-content">
          <span className="section-index">
            {lang === 'en' ? 'Contact Us · Official Channels' : 'Hubungi Kami · Kanal Resmi'}
          </span>
          <h1 className="section-title" style={{ maxWidth: '18ch', marginBottom: '1.05rem' }}>
            {lang === 'en'
              ? 'Direct lines to our Jakarta trade desk.'
              : 'Kontak langsung ke kantor pusat kami di Jakarta.'}
          </h1>
          <p className="section-lead" style={{ maxWidth: '60ch' }}>
            {lang === 'en'
              ? 'Reach PT Tradevance Global Resources through verified corporate phone, WhatsApp, email, or official social channels. For formal RFQs, supplier onboarding, or freight requests, use our structured Trade Inquiry form.'
              : 'Hubungi PT Tradevance Global Resources melalui telepon kantor, WhatsApp, email resmi, atau media sosial kami. Untuk pengajuan RFQ formal, registrasi supplier, atau kebutuhan kapal, gunakan formulir Trade Inquiry.'}
          </p>
        </div>
      </section>

      <section className={`container ${styles.content}`}>
        {/* Primary Contact Cards */}
        <div className={styles.grid}>
          {/* Emails Card */}
          <article className={styles.card} id="contact-us-emails">
            <div className={styles.cardHead}>
              <span className={styles.iconWrap}>
                <Mail size={18} />
              </span>
              <div>
                <span className={styles.eyebrow}>
                  {lang === 'en' ? 'Corporate Emails' : 'Email Resmi'}
                </span>
                <h2 className={styles.cardTitle}>
                  {lang === 'en' ? 'General & RFQ Desks' : 'Umum & Tim RFQ / Sales'}
                </h2>
              </div>
            </div>

            <div className={styles.itemBlock}>
              <span className={styles.itemLabel}>
                {lang === 'en' ? 'General Inquiries & Partnerships' : 'Informasi Umum & Kemitraan'}
              </span>
              <div className={styles.itemRow}>
                <a href={`mailto:${SITE_CONFIG.email}`} className={styles.primaryValue}>
                  {SITE_CONFIG.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('info', SITE_CONFIG.email)}
                  className={styles.copyBtn}
                  aria-label="Copy general email"
                >
                  {copiedKey === 'info' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedKey === 'info' ? (lang === 'en' ? 'Copied' : 'Tersalin') : (lang === 'en' ? 'Copy' : 'Salin')}</span>
                </button>
              </div>
            </div>

            <div className={styles.itemBlock}>
              <span className={styles.itemLabel}>
                {lang === 'en' ? 'RFQ, Sourcing & Freight Desk' : 'RFQ, Pengadaan & Logistik'}
              </span>
              <div className={styles.itemRow}>
                <a href={`mailto:${SITE_CONFIG.salesEmail}`} className={styles.primaryValue}>
                  {SITE_CONFIG.salesEmail}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('sales', SITE_CONFIG.salesEmail)}
                  className={styles.copyBtn}
                  aria-label="Copy sales email"
                >
                  {copiedKey === 'sales' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedKey === 'sales' ? (lang === 'en' ? 'Copied' : 'Tersalin') : (lang === 'en' ? 'Copy' : 'Salin')}</span>
                </button>
              </div>
            </div>
          </article>

          {/* Phone & WhatsApp Card */}
          <article className={styles.card} id="contact-us-phones">
            <div className={styles.cardHead}>
              <span className={styles.iconWrap}>
                <Phone size={18} />
              </span>
              <div>
                <span className={styles.eyebrow}>
                  {lang === 'en' ? 'Phone & Messaging' : 'Telepon & WhatsApp'}
                </span>
                <h2 className={styles.cardTitle}>
                  {lang === 'en' ? 'Voice & Instant Chat' : 'Telepon Kantor & Pesan Cepat'}
                </h2>
              </div>
            </div>

            <div className={styles.itemBlock}>
              <span className={styles.itemLabel}>
                {lang === 'en' ? 'Office Landline' : 'Telepon Kantor'}
              </span>
              <div className={styles.itemRow}>
                <a href={SITE_CONFIG.phoneLandlineHref} className={styles.primaryValue}>
                  {SITE_CONFIG.phoneLandline}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', SITE_CONFIG.phoneLandline)}
                  className={styles.copyBtn}
                  aria-label="Copy office phone"
                >
                  {copiedKey === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedKey === 'phone' ? (lang === 'en' ? 'Copied' : 'Tersalin') : (lang === 'en' ? 'Copy' : 'Salin')}</span>
                </button>
              </div>
            </div>

            <div className={styles.itemBlock}>
              <span className={styles.itemLabel}>WhatsApp / Mobile</span>
              <div className={styles.itemRow}>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryValue}
                  onClick={() => trackEvent('whatsapp_click', { location: 'contact_us' })}
                >
                  {SITE_CONFIG.whatsappDisplay}
                </a>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.waBtn}
                  onClick={() => trackEvent('whatsapp_click', { location: 'contact_us_btn' })}
                >
                  <MessageCircle size={13} />
                  <span>Chat</span>
                </a>
              </div>
            </div>
          </article>

          {/* Head Office Card */}
          <article className={styles.card} id="contact-us-office">
            <div className={styles.cardHead}>
              <span className={styles.iconWrap}>
                <MapPin size={18} />
              </span>
              <div>
                <span className={styles.eyebrow}>
                  {lang === 'en' ? 'Head Office' : 'Kantor Pusat'}
                </span>
                <h2 className={styles.cardTitle}>South Jakarta, Indonesia</h2>
              </div>
            </div>

            <p className={styles.addressText}>
              {lang === 'en'
                ? SITE_CONFIG.addressLine1
                : 'Gedung Wirausaha, Lantai 1, Unit 104'}
              <br />
              {SITE_CONFIG.addressLine2}
              <br />
              {lang === 'en'
                ? SITE_CONFIG.addressLine3
                : 'Jakarta Selatan, DKI Jakarta 12920, Indonesia'}
            </p>

            <div className={styles.hoursRow}>
              <Clock size={14} style={{ color: 'var(--gold)', flexShrink: 0 }} />
              <span>{lang === 'en' ? SITE_CONFIG.officeHoursEn : SITE_CONFIG.officeHoursId}</span>
            </div>

            <div className={styles.cardBtnRow}>
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                {lang === 'en' ? 'Open in Google Maps' : 'Buka di Google Maps'}
                <ArrowUpRight size={14} />
              </a>
            </div>
          </article>

          {/* Socials & Legal Card */}
          <article className={styles.card} id="contact-us-legal">
            <div className={styles.cardHead}>
              <span className={styles.iconWrap}>
                <ShieldCheck size={18} />
              </span>
              <div>
                <span className={styles.eyebrow}>
                  {lang === 'en' ? 'Verification & Socials' : 'Legalitas & Media Sosial'}
                </span>
                <h2 className={styles.cardTitle}>{SITE_CONFIG.legalName}</h2>
              </div>
            </div>

            <div className={styles.legalGrid}>
              <div className={styles.legalItem}>
                <span className={styles.itemLabel}>NIB</span>
                <span className={styles.monoVal}>{SITE_CONFIG.nib}</span>
              </div>
              <div className={styles.legalItem}>
                <span className={styles.itemLabel}>NPWP</span>
                <span className={styles.monoVal}>{SITE_CONFIG.npwp}</span>
              </div>
              <div className={styles.legalItem}>
                <span className={styles.itemLabel}>{lang === 'en' ? 'Status' : 'Status Usaha'}</span>
                <span className={styles.monoVal}>{SITE_CONFIG.investmentStatus}</span>
              </div>
              <div className={styles.legalItem}>
                <span className={styles.itemLabel}>Website</span>
                <span className={styles.monoVal}>{SITE_CONFIG.displayDomain}</span>
              </div>
            </div>

            <div className={styles.socialRow}>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Tradevance on LinkedIn"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Tradevance on Instagram"
              >
                <Instagram size={15} />
                <span>Instagram</span>
              </a>
              <a
                href={SITE_CONFIG.threads}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Tradevance on Threads"
              >
                <ThreadsIcon size={15} />
                <span>Threads</span>
              </a>
            </div>
          </article>
        </div>

        {/* Bottom Bridge to Trade Inquiry Form */}
        <div className={styles.inquiryBridge}>
          <div style={{ flex: '1 1 320px', minWidth: 0 }}>
            <span className="section-index" style={{ marginBottom: '0.35rem' }}>
              {lang === 'en' ? 'Structured Submissions' : 'Pengajuan Terstruktur'}
            </span>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.45rem, 2.5vw, 2rem)' }}>
              {lang === 'en'
                ? 'Ready to send an RFQ, freight request, or supplier profile?'
                : 'Siap mengirim RFQ, kebutuhan kapal, atau profil supplier?'}
            </h2>
            <p className="section-lead" style={{ fontSize: '0.9rem', marginTop: '0.45rem' }}>
              {lang === 'en'
                ? 'Use our dedicated Trade Inquiry form for Buyer RFQs, Freight & Vessel Coordination, Direct Supplier Registration, and Partner & Vendor onboarding.'
                : 'Gunakan halaman Formulir Inquiry khusus kami untuk RFQ Pembeli, Pengiriman & Kapal, Registrasi Pemasok Langsung, serta Partner & Vendor.'}
            </p>
          </div>
          <div className={styles.bridgeActions}>
            <Link href="/contact/" className="btn btn-primary" id="contact-us-to-inquiry">
              {lang === 'en' ? 'Open Trade Inquiry' : 'Buka Formulir Inquiry'}
              <ArrowRight size={15} />
            </Link>
            <a
              href={SITE_CONFIG.profilePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <Download size={14} />
              {lang === 'en' ? 'Download Company Profile' : 'Unduh Company Profile'}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
