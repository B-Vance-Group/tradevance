'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Mail, MessageCircle, Search, ShieldCheck } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { SITE_CONFIG } from '@/lib/config';

interface SavedInquiryRef {
  referenceId: string;
  role: string;
  division: string;
  createdAtIso: string;
  score?: number;
}

const STAGES = [
  { num: '01', en: 'Received', id: 'Diterima', descEn: 'Logged in CRM & sales queue with timestamp.', descId: 'Tercatat di CRM & antrean tim sales.' },
  { num: '02', en: 'Initial Triage', id: 'Pra-Seleksi Awal', descEn: 'Completeness & pre-screening review (1–2 business days).', descId: 'Cek kelengkapan & pra-seleksi awal (1–2 hari kerja).' },
  { num: '03', en: 'Verification', id: 'Verifikasi', descEn: 'KYB, direct source / LoA & lab data validation.', descId: 'Verifikasi KYB, bukti sumber/LoA & data uji.' },
  { num: '04', en: 'Commercial Discussion', id: 'Diskusi Komersial', descEn: 'Indicative specs, Incoterms, inspection & contract alignment.', descId: 'Penyelarasan spesifikasi, Incoterms, inspeksi & kontrak.' },
  { num: '05', en: 'Contract / Closed', id: 'Kontrak / Selesai', descEn: 'Executed agreement or archived with feedback.', descId: 'Kontrak ditandatangani atau ditutup dengan catatan.' },
];

export function TrackView() {
  const { lang } = usePreferences();
  const [refInput, setRefInput] = useState('');
  const [checkedRef, setCheckedRef] = useState('');
  const [recentRefs, setRecentRefs] = useState<SavedInquiryRef[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('tvg_recent_inquiries');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setRecentRefs(parsed.slice(0, 5));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckedRef(refInput.trim().toUpperCase());
  };

  const validFormat = /^TVG-[A-Z0-9-]+$/i.test(checkedRef);
  const waHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    lang === 'en'
      ? `Hello Tradevance, I would like to check the status of Reference ID: ${checkedRef}`
      : `Halo Tradevance, saya ingin mengecek status pengajuan dengan Reference ID: ${checkedRef}`
  )}`;
  const mailHref = `mailto:${SITE_CONFIG.salesEmail}?subject=${encodeURIComponent(
    `Status Check [${checkedRef}]`
  )}&body=${encodeURIComponent(
    lang === 'en'
      ? `Dear Tradevance Sales Desk,\n\nPlease share the latest review status for Reference ID: ${checkedRef}.\n\nThank you.`
      : `Tim Tradevance,\n\nMohon informasi status terbaru untuk Reference ID: ${checkedRef}.\n\nTerima kasih.`
  )}`;

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <img src="/images/bg-maritime-horizon.webp" alt="Calm maritime horizon at dusk" />
        </div>
        <div className="page-hero-scrim" />
        <div className="container page-hero-content">
          <span className="section-index">
            {lang === 'en' ? 'Inquiry Status & Lifecycle' : 'Lacak Referensi Inquiry'}
          </span>
          <h1 className="section-title" style={{ maxWidth: '18ch', marginBottom: '1rem' }}>
            {lang === 'en' ? 'Track your Reference ID.' : 'Cek status Reference ID Anda.'}
          </h1>
          <p className="section-lead">
            {lang === 'en'
              ? 'For counterparty privacy, detailed commercial records are never exposed publicly. Enter your TVG reference code to request an instant status update from our desk.'
              : 'Demi kerahasiaan data, rincian komersial tidak ditampilkan ke publik. Masukkan kode referensi TVG Anda untuk meminta update status resmi dari tim kami.'}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <form
            onSubmit={handleCheck}
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-strong)',
              borderRadius: '14px',
              padding: 'clamp(1.3rem, 3vw, 2rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <label htmlFor="track-ref-input" className="font-mono" style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: 'var(--gold)', textTransform: 'uppercase' }}>
              {lang === 'en' ? 'Enter Tradevance Reference ID' : 'Masukkan Nomor Referensi Tradevance'}
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
              <input
                id="track-ref-input"
                type="text"
                value={refInput}
                onChange={(e) => setRefInput(e.target.value)}
                placeholder="e.g., TVG-20261231-ABCD"
                style={{
                  flex: '1 1 240px',
                  height: '46px',
                  padding: '0 1rem',
                  borderRadius: '999px',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-elevated)',
                  color: 'var(--ink)',
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: '0.88rem',
                }}
              />
              <button type="submit" id="track-submit-btn" className="btn btn-primary">
                <Search size={15} />
                {lang === 'en' ? 'Check Reference' : 'Cek Status'}
              </button>
            </div>

            {recentRefs.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
                <span className="font-mono" style={{ fontSize: '0.6rem', color: 'var(--ink-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {lang === 'en' ? 'Recent submissions from this browser:' : 'Pengajuan terbaru dari browser ini:'}
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {recentRefs.map((r) => (
                    <button
                      key={r.referenceId}
                      type="button"
                      onClick={() => {
                        setRefInput(r.referenceId);
                        setCheckedRef(r.referenceId);
                      }}
                      style={{
                        padding: '0.32rem 0.72rem',
                        borderRadius: '999px',
                        border: '1px solid var(--gold-line)',
                        background: 'var(--gold-soft)',
                        color: 'var(--gold)',
                        fontFamily: 'var(--font-mono), monospace',
                        fontSize: '0.68rem',
                        cursor: 'pointer',
                      }}
                    >
                      {r.referenceId} · {r.role}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {checkedRef && (
              <div
                style={{
                  marginTop: '0.4rem',
                  padding: '1rem 1.1rem',
                  borderRadius: '10px',
                  background: validFormat ? 'var(--status-ok-bg)' : 'var(--status-warn-bg)',
                  border: validFormat ? '1px solid rgba(74,222,128,0.32)' : '1px solid rgba(245,158,11,0.32)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--ink)' }}>
                  {validFormat ? (
                    <CheckCircle2 size={17} style={{ color: 'var(--status-ok)' }} />
                  ) : (
                    <Clock size={17} style={{ color: 'var(--status-warn)' }} />
                  )}
                  <span>
                    {validFormat
                      ? lang === 'en'
                        ? `Reference ${checkedRef} format valid — ready for private status verification.`
                        : `Format ${checkedRef} valid — silakan minta update status privat ke tim kami.`
                      : lang === 'en'
                      ? 'Reference IDs typically start with "TVG-" (check your submission confirmation email).'
                      : 'Nomor referensi umumnya diawali "TVG-" (cek email konfirmasi pengajuan Anda).'}
                  </span>
                </div>
                {validFormat && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                      <MessageCircle size={15} />
                      {lang === 'en' ? 'Check via WhatsApp' : 'Cek via WhatsApp'}
                    </a>
                    <a href={mailHref} className="btn btn-secondary" style={{ textTransform: 'none' }}>
                      <Mail size={15} />
                      {SITE_CONFIG.salesEmail}
                    </a>
                  </div>
                )}
              </div>
            )}
          </form>

          {/* 5-Stage Lifecycle */}
          <div>
            <span className="section-index">
              {lang === 'en' ? 'Review Lifecycle' : 'Alur Status Pengajuan'}
            </span>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', marginBottom: '1.25rem' }}>
              {lang === 'en' ? 'Five governed verification stages.' : 'Lima tahapan verifikasi terkendali.'}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.85rem' }}>
              {STAGES.map((s) => (
                <div
                  key={s.num}
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border)',
                    borderRadius: '10px',
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem',
                  }}
                >
                  <span className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--gold)', letterSpacing: '0.12em' }}>
                    STAGE {s.num}
                  </span>
                  <strong style={{ color: 'var(--ink)', fontSize: '0.92rem' }}>
                    {lang === 'en' ? s.en : s.id}
                  </strong>
                  <span style={{ color: 'var(--ink-muted)', fontSize: '0.78rem', lineHeight: 1.45 }}>
                    {lang === 'en' ? s.descEn : s.descId}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.25rem', borderRadius: '10px', background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              <ShieldCheck size={16} style={{ color: 'var(--gold)' }} />
              {lang === 'en'
                ? 'Typical initial response: 1–2 business days (Mon–Fri, 09.00–17.00 WIB).'
                : 'Estimasi respons awal: 1–2 hari kerja (Sen–Jum, 09.00–17.00 WIB).'}
            </span>
            <Link href="/contact/" className="btn btn-primary">
              {lang === 'en' ? 'New Trade Inquiry' : 'Ajukan Inquiry Baru'}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
