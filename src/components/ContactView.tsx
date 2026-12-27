'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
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
import { DIVISIONS, UI_COPY } from '@/lib/i18n/content';
import { SITE_CONFIG } from '@/lib/config';
import { trackEvent } from '@/lib/analytics';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatInquirySummary,
  generateInquiryRef,
  persistTradeInquiry,
  type InquiryRole,
  type PersistenceResult,
  type TradeInquiryPayload,
} from '@/lib/inquiry';
import styles from './ContactView.module.css';

const STRICT_EMAIL_RE =
  /^[a-zA-Z0-9_%+-]+([.][a-zA-Z0-9_%+-]+)*@[a-zA-Z0-9-]+([.][a-zA-Z0-9-]+)*[.][a-zA-Z]{2,}$/;

function ContactFormInner() {
  const { lang } = usePreferences();
  const searchParams = useSearchParams();

  const [role, setRole] = useState<InquiryRole>('buyer');
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [division, setDivision] = useState('Energy & Petroleum');
  const [productSpec, setProductSpec] = useState('');
  const [volume, setVolume] = useState('');
  const [incoterms, setIncoterms] = useState('To Be Discussed');
  const [destination, setDestination] = useState('');
  const [paymentTerm, setPaymentTerm] = useState('Subject to Contract');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [autoOpenWa, setAutoOpenWa] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{
    payload: TradeInquiryPayload;
    summary: string;
    result: PersistenceResult;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const divParam = searchParams.get('division');
    const topicParam = searchParams.get('topic');
    if (topicParam === 'tradevance-os') {
      setRole('os');
      setDivision('Tradevance OS Early Access');
      return;
    }
    if (divParam === 'charcoal') {
      setDivision('Charcoal & Carbon Products');
    } else if (divParam) {
      const matched = DIVISIONS.find((d) => d.id === divParam);
      if (matched) setDivision(matched.shortTitle.en);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const fn = fullName.trim();
    const co = company.trim();
    const em = email.trim();
    const ph = phone.trim();
    const ct = country.trim();
    const msg = message.trim();

    if (!fn || !co || !em || !ph || !ct || !msg) {
      setError(
        lang === 'en'
          ? 'Please complete all required fields marked with *.'
          : 'Mohon lengkapi seluruh kolom wajib yang bertanda *.'
      );
      return;
    }
    if (fn.length < 2 || co.length < 2 || ct.length < 2) {
      setError(
        lang === 'en'
          ? 'Full Name, Company, and Country must be at least 2 characters.'
          : 'Nama Lengkap, Perusahaan, dan Negara minimal 2 karakter.'
      );
      return;
    }
    if (ph.length < 5) {
      setError(
        lang === 'en'
          ? 'Please enter a valid phone / WhatsApp number (at least 5 characters).'
          : 'Mohon masukkan nomor telepon / WhatsApp yang valid (minimal 5 karakter).'
      );
      return;
    }
    if (!STRICT_EMAIL_RE.test(em)) {
      setError(
        lang === 'en'
          ? 'Please enter a valid corporate email address.'
          : 'Mohon masukkan alamat email perusahaan yang valid.'
      );
      return;
    }
    if (msg.length < 5) {
      setError(
        lang === 'en'
          ? 'Please include at least 5 characters in the details field.'
          : 'Mohon tulis detail tambahan minimal 5 karakter.'
      );
      return;
    }
    if (!consent) {
      setError(
        lang === 'en'
          ? 'Please acknowledge the conditional verification notice before continuing.'
          : 'Mohon centang pernyataan pemahaman verifikasi dan kontrak tertulis terlebih dahulu.'
      );
      return;
    }

    setSubmitting(true);
    const payload: TradeInquiryPayload = {
      referenceId: generateInquiryRef(),
      role,
      fullName: fn.slice(0, 160),
      company: co.slice(0, 200),
      email: em.slice(0, 320),
      phone: ph.slice(0, 50),
      country: ct.slice(0, 100),
      division: division.slice(0, 120),
      productSpec: productSpec.trim().slice(0, 400),
      volume: volume.trim().slice(0, 160),
      incoterms: incoterms.slice(0, 60),
      destination: destination.trim().slice(0, 200),
      paymentTerm: paymentTerm.slice(0, 120),
      message: msg.slice(0, 5000),
      lang,
      createdAtIso: new Date().toISOString(),
    };

    const result = await persistTradeInquiry(payload);
    const summary = formatInquirySummary(payload);
    trackEvent('generate_lead', {
      inquiry_role: payload.role,
      division: payload.division,
      country: payload.country,
      lang: payload.lang,
      firestore_saved: result.storedChannels.includes('firestore'),
      formspree_saved: result.storedChannels.includes('formspree'),
      sheets_saved: result.storedChannels.includes('sheets'),
    });
    setSubmitted({ payload, summary, result });
    setSubmitting(false);

    if (autoOpenWa) {
      try {
        window.open(buildWhatsAppUrl(summary), '_blank', 'noopener,noreferrer');
      } catch {
        // Popup blocker may intercept async open; prominent button remains visible below
      }
    }
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleDownload = () => {
    if (!submitted) return;
    const blob = new Blob([submitted.summary], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${submitted.payload.referenceId}-tradevance-inquiry.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const dbSaved = submitted?.result.storedChannels.includes('firestore');
  const emailSaved = submitted?.result.storedChannels.includes('formspree');
  const sheetSaved = submitted?.result.storedChannels.includes('sheets');
  const cloudStored = Boolean(dbSaved || emailSaved || sheetSaved);

  return (
    <div className={styles.formPanel}>
      {!submitted ? (
        <form onSubmit={handleSubmit} noValidate id="trade-inquiry-form">
          <div className={styles.formHeader}>
            <h2 className={styles.formTitle}>{UI_COPY.contact.formTitle[lang]}</h2>
            <p className={styles.formNote}>{UI_COPY.contact.formNote[lang]}</p>
          </div>

          <div className={styles.roleRow} role="radiogroup" aria-label="Inquiry role">
            {UI_COPY.contact.roles.map((r) => (
              <button
                key={r.id}
                type="button"
                id={`role-${r.id}`}
                role="radio"
                aria-checked={role === r.id}
                onClick={() => {
                  setRole(r.id);
                  if (r.id === 'os') setDivision('Tradevance OS Early Access');
                }}
                className={`${styles.roleBtn} ${role === r.id ? styles.roleBtnActive : ''}`}
              >
                {r.label[lang]}
              </button>
            ))}
          </div>

          <div className={styles.fieldGrid}>
            <div className={styles.field}>
              <label htmlFor="inq-fullname" className={styles.label}>
                {UI_COPY.contact.fields.fullName[lang]}
              </label>
              <input
                id="inq-fullname"
                type="text"
                required
                className={styles.input}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={lang === 'en' ? 'Your full name' : 'Nama lengkap Anda'}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="inq-company" className={styles.label}>
                {UI_COPY.contact.fields.company[lang]}
              </label>
              <input
                id="inq-company"
                type="text"
                required
                className={styles.input}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder={lang === 'en' ? 'Registered company name' : 'Nama badan usaha'}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="inq-email" className={styles.label}>
                {UI_COPY.contact.fields.email[lang]}
              </label>
              <input
                id="inq-email"
                type="email"
                required
                className={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="inq-phone" className={styles.label}>
                {UI_COPY.contact.fields.phone[lang]}
              </label>
              <input
                id="inq-phone"
                type="tel"
                required
                className={styles.input}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+62 ..."
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="inq-country" className={styles.label}>
                {UI_COPY.contact.fields.country[lang]}
              </label>
              <input
                id="inq-country"
                type="text"
                required
                className={styles.input}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder={lang === 'en' ? 'e.g., Singapore / Indonesia / UAE' : 'mis. Indonesia / Singapura / UEA'}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="inq-division" className={styles.label}>
                {UI_COPY.contact.fields.division[lang]}
              </label>
              <select
                id="inq-division"
                className={styles.select}
                value={division}
                onChange={(e) => setDivision(e.target.value)}
              >
                {DIVISIONS.map((d) => (
                  <option key={d.id} value={d.shortTitle.en}>
                    {d.num} · {d.shortTitle[lang]}
                  </option>
                ))}
                <option value="Charcoal & Carbon Products">
                  {lang === 'en' ? 'Strategic · Charcoal & Carbon Products' : 'Strategis · Arang & Produk Karbon'}
                </option>
                <option value="Tradevance OS Early Access">
                  {lang === 'en' ? 'Platform · Tradevance OS Early Access' : 'Platform · Akses Awal Tradevance OS'}
                </option>
                <option value="General Corporate Inquiry">
                  {lang === 'en' ? 'General Corporate Inquiry' : 'Pertanyaan Korporasi Umum'}
                </option>
              </select>
            </div>

            {role !== 'os' && (
              <>
                <div className={styles.field}>
                  <label htmlFor="inq-product" className={styles.label}>
                    {UI_COPY.contact.fields.productSpec[lang]}
                  </label>
                  <input
                    id="inq-product"
                    type="text"
                    className={styles.input}
                    value={productSpec}
                    onChange={(e) => setProductSpec(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'e.g., Coconut shell cube 25mm, EN590, UCO'
                        : 'mis. Briket kubus 25mm, EN590, UCO'
                    }
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-volume" className={styles.label}>
                    {UI_COPY.contact.fields.volume[lang]}
                  </label>
                  <input
                    id="inq-volume"
                    type="text"
                    className={styles.input}
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g., 1 x 20ft FCL / 5,000 MT' : 'mis. 1 x 20ft FCL / 5.000 MT'}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-incoterms" className={styles.label}>
                    {UI_COPY.contact.fields.incoterms[lang]}
                  </label>
                  <select
                    id="inq-incoterms"
                    className={styles.select}
                    value={incoterms}
                    onChange={(e) => setIncoterms(e.target.value)}
                  >
                    <option value="To Be Discussed">{lang === 'en' ? 'To Be Discussed' : 'Akan Dibahas'}</option>
                    <option value="FOB">FOB</option>
                    <option value="CIF">CIF</option>
                    <option value="CFR">CFR</option>
                    <option value="EXW">EXW</option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inq-destination" className={styles.label}>
                    {UI_COPY.contact.fields.destination[lang]}
                  </label>
                  <input
                    id="inq-destination"
                    type="text"
                    className={styles.input}
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g., Port of Tanjung Priok / Jebel Ali' : 'mis. Tanjung Priok / Jebel Ali'}
                  />
                </div>

                <div className={`${styles.field} ${styles.fieldFull}`}>
                  <label htmlFor="inq-payment" className={styles.label}>
                    {UI_COPY.contact.fields.paymentTerm[lang]}
                  </label>
                  <select
                    id="inq-payment"
                    className={styles.select}
                    value={paymentTerm}
                    onChange={(e) => setPaymentTerm(e.target.value)}
                  >
                    <option value="Subject to Contract">
                      {lang === 'en' ? 'Subject to Contract & Verification' : 'Tunduk pada Kontrak & Verifikasi'}
                    </option>
                    <option value="Irrevocable LC at Sight">Irrevocable LC at Sight</option>
                    <option value="TT / Bank Transfer (Agreed Milestones)">
                      {lang === 'en' ? 'Bank Transfer / TT (Agreed Milestones)' : 'Transfer Bank / TT (Sesuai Kesepakatan)'}
                    </option>
                    <option value="Other Negotiable Instrument">
                      {lang === 'en' ? 'Other Negotiable Instrument' : 'Instrumen Lain yang Dinegosiasikan'}
                    </option>
                  </select>
                </div>
              </>
            )}

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label htmlFor="inq-message" className={styles.label}>
                {UI_COPY.contact.fields.message[lang]}
              </label>
              <textarea
                id="inq-message"
                required
                className={styles.textarea}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Share required specs, target delivery window, inspection requirements, or partnership details.'
                    : 'Tuliskan spesifikasi yang diinginkan, target jadwal pengiriman, kebutuhan inspeksi, atau rincian kemitraan.'
                }
              />
            </div>
          </div>

          <label className={styles.consentRow} htmlFor="inq-consent">
            <input
              id="inq-consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>{UI_COPY.contact.fields.consent[lang]}</span>
          </label>

          <label className={styles.consentRow} htmlFor="inq-auto-wa" style={{ marginTop: '0.85rem' }}>
            <input
              id="inq-auto-wa"
              type="checkbox"
              checked={autoOpenWa}
              onChange={(e) => setAutoOpenWa(e.target.checked)}
            />
            <span>
              {lang === 'en'
                ? 'Automatically open WhatsApp (+62 819-1111-0339) after saving my inquiry.'
                : 'Otomatis buka WhatsApp (+62 819-1111-0339) setelah permintaan tersimpan.'}
            </span>
          </label>

          {error && <div className={styles.errorBanner} role="alert">{error}</div>}

          <div className={styles.submitRow}>
            <button
              type="submit"
              id="btn-submit-inquiry"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? UI_COPY.contact.submitting[lang] : UI_COPY.contact.submit[lang]}
            </button>
          </div>
        </form>
      ) : (
        <div className={styles.successBox} id="inquiry-confirmation-panel">
          <div className={styles.successHead}>
            <span className={styles.successIcon}>
              <CheckCircle2 size={24} />
            </span>
            <div>
              <h2 className={styles.formTitle} style={{ marginBottom: '0.15rem' }}>
                {UI_COPY.contact.successTitle[lang]}
              </h2>
              <p className={styles.formNote}>{UI_COPY.contact.successLead[lang]}</p>
            </div>
          </div>

          <span className={styles.refBadge}>
            {lang === 'en' ? 'Reference ID:' : 'Kode Referensi:'} {submitted.payload.referenceId}
          </span>

          <div className={styles.channelGrid} aria-label="Delivery channels status">
            <span className={`${styles.channelChip} ${dbSaved ? styles.channelOk : styles.channelWarn}`}>
              {dbSaved ? '✓ CRM Database' : '• CRM Pending / Local'}
            </span>
            {SITE_CONFIG.formspreeEndpoint && (
              <span className={`${styles.channelChip} ${emailSaved ? styles.channelOk : styles.channelWarn}`}>
                {emailSaved ? '✓ Auto-Email Sent' : '• Auto-Email Fallback'}
              </span>
            )}
            {SITE_CONFIG.sheetsWebhookUrl && (
              <span className={`${styles.channelChip} ${sheetSaved ? styles.channelOk : styles.channelWarn}`}>
                {sheetSaved ? '✓ Google Sheet Logged' : '• Sheet Pending'}
              </span>
            )}
            <span className={`${styles.channelChip} ${styles.channelOk}`}>
              ✓ Local Backup
            </span>
          </div>

          <div className={styles.storageNote}>
            {cloudStored
              ? lang === 'en'
                ? 'Your inquiry has been logged in our system. For the fastest commercial desk response, click Send via WhatsApp (+62 819-1111-0339) below.'
                : 'Permintaan Anda telah tercatat di sistem kami. Untuk tindak lanjut tercepat dari tim komersial, klik Kirim via WhatsApp (+62 819-1111-0339) di bawah.'
              : lang === 'en'
                ? 'A formatted RFQ record is saved in this browser session. To deliver it directly to our team, click Send via WhatsApp or Send via Email below.'
                : 'Ringkasan RFQ telah tersimpan pada sesi browser ini. Untuk meneruskannya langsung ke tim kami, silakan klik Kirim via WhatsApp atau Kirim via Email di bawah.'}
          </div>

          <div className={styles.dispatchGrid}>
            <a
              href={buildWhatsAppUrl(submitted.summary)}
              target="_blank"
              rel="noopener noreferrer"
              id="dispatch-whatsapp-btn"
              className="btn btn-whatsapp"
              onClick={() => trackEvent('whatsapp_click', { location: 'inquiry_confirmation', ref: submitted.payload.referenceId })}
            >
              <MessageCircle size={17} />
              {UI_COPY.contact.sendWhatsapp[lang]}
            </a>
            <a
              href={buildMailtoUrl(submitted.payload, submitted.summary)}
              id="dispatch-email-btn"
              className="btn btn-primary"
              onClick={() => trackEvent('email_click', { location: 'inquiry_confirmation', ref: submitted.payload.referenceId })}
            >
              <Mail size={17} />
              {UI_COPY.contact.sendEmail[lang]}
            </a>
          </div>

          <pre className={styles.summaryPre}>{submitted.summary}</pre>

          <div className={styles.secondaryDispatch}>
            <button type="button" onClick={handleCopy} className="btn btn-secondary">
              <Copy size={15} />
              {copied ? UI_COPY.contact.copied[lang] : UI_COPY.contact.copySummary[lang]}
            </button>
            <button type="button" onClick={handleDownload} className="btn btn-secondary">
              <Download size={15} />
              {UI_COPY.contact.downloadTxt[lang]}
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmitted(null);
                setMessage('');
                setConsent(false);
              }}
              className="btn btn-secondary"
            >
              {UI_COPY.contact.newInquiry[lang]}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function ContactView() {
  const { lang } = usePreferences();

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <img
            src="/images/jakarta-hq.webp"
            alt="Jakarta HR Rasuna Said financial district at blue hour"
          />
        </div>
        <div className="page-hero-scrim" />
        <div className="container page-hero-content">
          <span className="section-index">{UI_COPY.contact.index[lang]}</span>
          <h1 className="section-title" style={{ maxWidth: '20ch', marginBottom: '1.15rem' }}>
            {UI_COPY.contact.title[lang]}
          </h1>
          <p className="section-lead">{UI_COPY.contact.subtitle[lang]}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.contactGrid}>
            <Suspense fallback={<div className={styles.formPanel}>Loading form…</div>}>
              <ContactFormInner />
            </Suspense>

            <aside className={styles.sidebar}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoCardTitle}>
                  {lang === 'en' ? 'Direct Channels' : 'Saluran Langsung'}
                </h3>

                <div className={styles.infoRow}>
                  <MapPin size={18} className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>
                      {lang === 'en' ? 'Head Office' : 'Kantor Pusat'}
                    </span>
                    <p className={styles.infoValue}>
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
                    <a
                      href={SITE_CONFIG.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.infoLink}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.4rem', fontSize: '0.82rem' }}
                    >
                      Google Maps <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div className={styles.infoRow}>
                  <Phone size={18} className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>
                      {lang === 'en' ? 'Office Phone' : 'Telepon Kantor'}
                    </span>
                    <a href={SITE_CONFIG.phoneLandlineHref} className={styles.infoLink}>
                      {SITE_CONFIG.phoneLandline}
                    </a>
                  </div>
                </div>

                <div className={styles.infoRow}>
                  <MessageCircle size={18} className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>
                      {lang === 'en' ? 'Mobile / WhatsApp' : 'Seluler / WhatsApp'}
                    </span>
                    <a
                      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.infoLink}
                    >
                      {SITE_CONFIG.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className={styles.infoRow}>
                  <Mail size={18} className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>
                      {lang === 'en' ? 'Email (General · Sales / RFQ)' : 'Email (Umum · Sales / RFQ)'}
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <a href={`mailto:${SITE_CONFIG.email}`} className={styles.infoLink}>
                        {SITE_CONFIG.email}
                      </a>
                      <a href={`mailto:${SITE_CONFIG.salesEmail}`} className={styles.infoLink}>
                        {SITE_CONFIG.salesEmail}
                      </a>
                    </div>
                  </div>
                </div>

                <div className={styles.infoRow}>
                  <Clock size={18} className={styles.infoIcon} />
                  <div>
                    <span className={styles.infoLabel}>
                      {lang === 'en' ? 'Office Hours' : 'Jam Kerja'}
                    </span>
                    <p className={styles.infoValue}>
                      {lang === 'en' ? SITE_CONFIG.officeHoursEn : SITE_CONFIG.officeHoursId}
                    </p>
                  </div>
                </div>
              </div>

              <div className={styles.infoCard}>
                <h3 className={styles.infoCardTitle}>
                  {lang === 'en' ? 'Official Channels' : 'Kanal Resmi'}
                </h3>
                <div className={styles.socialBtns}>
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact-linkedin"
                    className="btn btn-secondary"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>
                  <a
                    href={SITE_CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact-instagram"
                    className="btn btn-secondary"
                  >
                    <Instagram size={16} /> Instagram
                  </a>
                  <a
                    href={SITE_CONFIG.threads}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact-threads"
                    className="btn btn-secondary"
                    style={{ gridColumn: '1 / -1' }}
                  >
                    <ThreadsIcon size={16} /> Threads (@tradevance.id)
                  </a>
                </div>
              </div>

              <div className={styles.infoCard}>
                <h3 className={styles.infoCardTitle}>
                  {lang === 'en' ? 'Corporate Registration' : 'Legalitas Perusahaan'}
                </h3>
                <div className={styles.infoRow} style={{ borderBottom: 'none', paddingBottom: 0 }}>
                  <ShieldCheck size={18} className={styles.infoIcon} />
                  <div className={styles.infoValue} style={{ fontSize: '0.88rem' }}>
                    <strong>{SITE_CONFIG.legalName}</strong>
                    <br />
                    <span className="font-mono">NIB: {SITE_CONFIG.nib}</span>
                    <br />
                    <span className="font-mono">NPWP: {SITE_CONFIG.npwp}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
