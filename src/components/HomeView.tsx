'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { TradeGlobe3D } from './TradeGlobe3D';
import { AmbientParticles } from './AmbientParticles';
import { AnimatedStat } from './AnimatedStat';
import { MarqueeTicker } from './MarqueeTicker';
import { MotionReveal } from './MotionReveal';
import { TiltCard } from './TiltCard';
import { ProcessCarousel } from './ProcessCarousel';
import { FaqAccordion } from './FaqAccordion';
import {
  COMPLIANCE_CHECKS,
  DIVISIONS,
  SOLUTIONS,
  UI_COPY,
} from '@/lib/i18n/content';
import { SITE_CONFIG } from '@/lib/config';
import { trackEvent } from '@/lib/analytics';
import styles from './HomeView.module.css';

export function HomeView() {
  const { lang } = usePreferences();
  const [portCardOpen, setPortCardOpen] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);

  return (
    <>
      {/* Hero — Full-Bleed Maritime Backdrop + Interactive 3D Global Trade Globe */}
      <section ref={heroRef} className={styles.hero} id="hero">
        <motion.div className={styles.heroBg} style={{ y: bgY, scale: bgScale }}>
          <img
            src="/images/bg-gold-logistics.webp"
            alt="Aerial view of an international container shipping terminal illuminated by amber-gold quay lights at blue hour"
          />
        </motion.div>
        <div className={styles.heroScrim} />
        <div className={styles.heroScrimBottom} />
        <div className={styles.heroAmbient} />
        <AmbientParticles />

        <div className="container">
          <div className={styles.heroGrid}>
            <div className={`${styles.heroContent} animate-in`}>
              <span className={styles.heroEyebrow}>{UI_COPY.home.heroEyebrow[lang]}</span>
              <h1 className={styles.heroTitle}>
                {lang === 'en' ? (
                  <>
                    Global Trade.
                    <br />
                    <span className="gold-shimmer-text">Built on Trust.</span>
                  </>
                ) : (
                  <>
                    Perdagangan Global.
                    <br />
                    <span className="gold-shimmer-text">Dibangun di Atas Kepercayaan.</span>
                  </>
                )}
              </h1>
              <p className={styles.heroSubtitle}>{UI_COPY.home.heroSubtitle[lang]}</p>

              <div className={styles.heroCapsule}>
                <Link href="/contact/" id="hero-cta-inquiry" className="btn btn-primary">
                  {UI_COPY.home.heroPrimaryCta[lang]}
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/divisions/"
                  id="hero-cta-divisions"
                  className="btn btn-hero-secondary"
                >
                  {UI_COPY.home.heroSecondaryCta[lang]}
                </Link>
              </div>

              <div>
                <a
                  href={SITE_CONFIG.profilePdfUrl}
                  download="PT-Tradevance-Global-Resources-Company-Profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-btn-pdf"
                  className={styles.heroDeckLink}
                  onClick={() => trackEvent('profile_pdf_download', { location: 'hero' })}
                >
                  <Download size={14} />
                  {lang === 'en'
                    ? 'Download Company Profile PDF · 1.2 MB'
                    : 'Unduh Company Profile PDF · 1,2 MB'}
                  <ArrowRight size={13} />
                </a>
              </div>

              <span className={styles.heroCorridor}>{UI_COPY.home.heroCorridor[lang]}</span>
            </div>

            <div className={styles.globeStage}>
              <Link
                href="/divisions/#energy"
                className={`${styles.floatPill} ${styles.pillTL} ${portCardOpen ? styles.pillHidden : ''}`}
              >
                <span className={styles.floatDot} />
                <span className={styles.floatNum}>01</span>
                <span>{lang === 'en' ? 'Energy & Petroleum' : 'Energi & Minyak'}</span>
              </Link>
              <Link
                href="/divisions/#minerals"
                className={`${styles.floatPill} ${styles.pillTR} ${portCardOpen ? styles.pillHidden : ''}`}
              >
                <span className={styles.floatDot} />
                <span className={styles.floatNum}>02</span>
                <span>{lang === 'en' ? 'Minerals & Metals' : 'Mineral & Logam'}</span>
              </Link>
              <Link
                href="/divisions/#biofuels"
                className={`${styles.floatPill} ${styles.pillBL} ${portCardOpen ? styles.pillHidden : ''}`}
              >
                <span className={styles.floatDot} />
                <span className={styles.floatNum}>03</span>
                <span>{lang === 'en' ? 'Biofuels & UCO' : 'Biofuel & UCO'}</span>
              </Link>
              <Link
                href="/charcoal/"
                className={`${styles.floatPill} ${styles.pillBR} ${portCardOpen ? styles.pillHidden : ''}`}
              >
                <span className={styles.floatDot} />
                <span className={styles.floatNum}>04</span>
                <span>{lang === 'en' ? 'Charcoal & Agri' : 'Arang & Rempah'}</span>
              </Link>

              <TradeGlobe3D onPortOpenChange={setPortCardOpen} />

              <span className={styles.globeHint}>
                {lang === 'en'
                  ? 'Drag to rotate · Click port for details · +/− or Ctrl+Scroll to zoom'
                  : 'Geser putar · Klik port untuk detail · +/− atau Ctrl+Scroll zoom'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Commodity & Trade Terms Marquee Ticker */}
      <MarqueeTicker />

      {/* Snapshot Strip */}
      <div className={styles.statsStrip}>
        <div className="container" style={{ paddingInline: 0 }}>
          <div className={styles.statsGrid}>
            {UI_COPY.home.stats.map((s, idx) => (
              <MotionReveal key={idx} delay={idx * 0.06} className={styles.statCell}>
                <AnimatedStat value={s.value[lang]} className={styles.statValue} />
                <div className={styles.statLabel}>{s.label[lang]}</div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>

      {/* 01 / Company Overview */}
      <section className={`section ${styles.photoBand}`}>
        <img
          src="/images/jakarta-hq.webp"
          alt=""
          aria-hidden="true"
          className={styles.bandImg}
          style={{ objectPosition: 'center 35%' }}
        />
        <div className={styles.bandScrimStrong} />
        <div className={`container ${styles.bandContent}`}>
          <div className={styles.overviewGrid}>
            <MotionReveal className={styles.overviewCopy}>
              <span className="section-index">{UI_COPY.home.overviewIndex[lang]}</span>
              <h2 className="section-title">{UI_COPY.home.overviewTitle[lang]}</h2>
              <p className="section-lead">{UI_COPY.home.overviewBody[lang]}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
                <Link href="/about/" className={styles.textLink} id="home-overview-link">
                  {UI_COPY.home.overviewLink[lang]}
                  <ArrowRight size={15} />
                </Link>
                <a
                  href={SITE_CONFIG.profilePdfUrl}
                  download="PT-Tradevance-Global-Resources-Company-Profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.textLink}
                  onClick={() => trackEvent('profile_pdf_download', { location: 'overview' })}
                >
                  {lang === 'en' ? 'Download Company Profile (PDF)' : 'Unduh Company Profile (PDF)'}
                  <Download size={14} />
                </a>
              </div>
            </MotionReveal>

            <div className={styles.pillarList}>
              {UI_COPY.home.pillars.map((pillar, i) => (
                <MotionReveal key={pillar.num} delay={i * 0.08} className={styles.pillarItem}>
                  <span className={styles.pillarNum}>{pillar.num}</span>
                  <div>
                    <h3 className={styles.pillarTitle}>{pillar.title[lang]}</h3>
                    <p className={styles.pillarDesc}>{pillar.desc[lang]}</p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 / Core Commodity Divisions (3D Tilt + Gold Spotlight) */}
      <section className={`section section-elevated ${styles.photoBand}`}>
        <img
          src="/images/bg-maritime-horizon.webp"
          alt=""
          aria-hidden="true"
          className={styles.bandImg}
          style={{ objectPosition: 'center 25%' }}
        />
        <div className={styles.bandScrimSoft} />
        <div className={`container ${styles.bandContent}`}>
          <MotionReveal className={styles.sectionHeadRow}>
            <div>
              <span className="section-index">{UI_COPY.home.divisionsIndex[lang]}</span>
              <h2 className="section-title" style={{ maxWidth: '18ch' }}>
                {UI_COPY.home.divisionsTitle[lang]}
              </h2>
            </div>
            <Link href="/divisions/" className={styles.textLink} id="home-all-divisions">
              {UI_COPY.home.divisionsCta[lang]}
              <ArrowRight size={15} />
            </Link>
          </MotionReveal>

          <MotionReveal delay={0.06} className={styles.divisionsNoteWrap}>
            <p className="conditional-note">{UI_COPY.home.divisionsNote[lang]}</p>
          </MotionReveal>

          <div className={styles.divisionsGrid}>
            {DIVISIONS.map((div, index) => (
              <TiltCard
                key={div.id}
                className={`${styles.divisionTiltWrap} ${index < 2 ? styles.divisionTiltWide : ''}`}
              >
                <Link
                  href={`/divisions/#${div.id}`}
                  id={`home-division-${div.id}`}
                  className={styles.divisionCard}
                >
                  <img
                    src={div.image}
                    alt={div.title[lang]}
                    className={styles.divisionImg}
                  />
                  <div className={styles.divisionScrim} />
                  <div className={styles.divisionTopBadge}>
                    <span className={styles.divisionNum}>{div.num}</span>
                    <span className={styles.divisionCircleArrow} aria-hidden="true">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                  <div className={styles.divisionBody}>
                    <h3 className={styles.divisionTitle}>{div.title[lang]}</h3>
                    <p className={styles.divisionTagline}>{div.tagline[lang]}</p>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Product Spotlight: Charcoal & Carbon */}
      <section className={styles.charcoalBand}>
        <img
          src="/images/division-charcoal.webp"
          alt="Geometric coconut shell charcoal briquettes and halved coconut shells on volcanic stone"
          className={styles.charcoalBg}
        />
        <div className={styles.charcoalScrim} />
        <div className="container">
          <MotionReveal className={styles.charcoalContent}>
            <span className="section-index" style={{ color: '#f2cf6f' }}>
              {UI_COPY.home.charcoalSpotlightEyebrow[lang]}
            </span>
            <h2 className="section-title">{UI_COPY.home.charcoalSpotlightTitle[lang]}</h2>
            <p className={styles.charcoalBody}>{UI_COPY.home.charcoalSpotlightBody[lang]}</p>
            <Link href="/charcoal/" id="home-charcoal-cta" className="btn btn-primary">
              {UI_COPY.home.charcoalSpotlightCta[lang]}
              <ArrowRight size={16} />
            </Link>
          </MotionReveal>
        </div>
      </section>

      {/* 03 / Procurement Solutions */}
      <section className={`section ${styles.photoBand}`}>
        <img
          src="/images/bg-trade-architecture.webp"
          alt=""
          aria-hidden="true"
          className={styles.bandImg}
        />
        <div className={styles.bandScrimStrong} />
        <div className={`container ${styles.bandContent}`}>
          <MotionReveal>
            <span className="section-index">{UI_COPY.home.solutionsIndex[lang]}</span>
            <h2 className="section-title" style={{ maxWidth: '18ch' }}>
              {UI_COPY.home.solutionsTitle[lang]}
            </h2>
          </MotionReveal>

          <div className={styles.ledger}>
            {SOLUTIONS.map((sol, idx) => (
              <MotionReveal key={sol.num} delay={idx * 0.05} className={styles.ledgerRow}>
                <span className={styles.ledgerNum}>{sol.num}</span>
                <h3 className={styles.ledgerTitle}>{sol.title[lang]}</h3>
                <p className={styles.ledgerDesc}>{sol.desc[lang]}</p>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 / Interactive 01/07 Trading Process Carousel */}
      <section className={`section section-elevated ${styles.photoBand}`}>
        <img
          src="/images/hero-port.webp"
          alt=""
          aria-hidden="true"
          className={styles.bandImg}
          style={{ objectPosition: 'center 60%' }}
        />
        <div className={styles.bandScrimSoft} />
        <div className={`container ${styles.bandContent}`}>
          <MotionReveal>
            <span className="section-index">{UI_COPY.home.workflowIndex[lang]}</span>
            <h2 className="section-title" style={{ maxWidth: '20ch' }}>
              {UI_COPY.home.workflowTitle[lang]}
            </h2>
          </MotionReveal>

          <ProcessCarousel />

          <div className={styles.workflowFooter}>
            <p className="conditional-note">{UI_COPY.home.workflowControl[lang]}</p>
            <Link href="/process/" className={styles.textLink} id="home-process-link">
              {UI_COPY.home.workflowCta[lang]}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 05 / Quality, Compliance & Governance */}
      <section className={`section ${styles.photoBand} ${styles.gridTextureBand}`}>
        <div className={styles.bandGridOverlay} aria-hidden="true" />
        <div className={`container ${styles.bandContent}`}>
          <MotionReveal>
            <span className="section-index">{UI_COPY.home.complianceIndex[lang]}</span>
            <h2 className="section-title">{UI_COPY.home.complianceTitle[lang]}</h2>
          </MotionReveal>

          <div className={styles.complianceGrid}>
            {COMPLIANCE_CHECKS.map((item, idx) => (
              <MotionReveal key={item.num} delay={idx * 0.05} className={styles.complianceItem}>
                <span className={styles.complianceNum}>CHECK {item.num}</span>
                <h3 className={styles.complianceTitle}>{item.title[lang]}</h3>
                <p className={styles.complianceDesc}>{item.desc[lang]}</p>
              </MotionReveal>
            ))}
          </div>

          <p className={styles.complianceMotto}>{UI_COPY.home.complianceTagline[lang]}</p>
        </div>
      </section>

      {/* 06 / B2B Frequently Asked Questions */}
      <section className="section section-elevated" id="faq">
        <div className="container-narrow">
          <MotionReveal>
            <span className="section-index">
              {lang === 'en' ? '06 / Frequently Asked Questions' : '06 / Pertanyaan Umum B2B'}
            </span>
            <h2 className="section-title">
              {lang === 'en'
                ? 'Clarity before every commitment.'
                : 'Kejelasan sebelum setiap komitmen.'}
            </h2>
          </MotionReveal>
          <FaqAccordion />
        </div>
      </section>

      {/* 07 / Discreet Tradevance OS Teaser */}
      <section className="section">
        <div className="container">
          <MotionReveal className={`${styles.osBox} border-beam`}>
            <img
              src="/images/bg-trade-architecture.webp"
              alt=""
              aria-hidden="true"
              className={styles.osBoxBg}
            />
            <div className={styles.osBoxScrim} />
            <div className={styles.bandContent}>
              <span className="section-index">{UI_COPY.home.osIndex[lang]}</span>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>
                {UI_COPY.home.osTitle[lang]}
              </h2>
              <p className="section-lead">{UI_COPY.home.osBody[lang]}</p>
            </div>
            <div className={`${styles.osMeta} ${styles.bandContent}`}>
              <span className={styles.osStatus}>
                {lang === 'en'
                  ? 'In Development · Separate Digital Layer'
                  : 'Dalam Pengembangan · Lapisan Digital Terpisah'}
              </span>
              <div className={styles.osActions}>
                <Link
                  href="/contact/?topic=tradevance-os"
                  id="home-os-access"
                  className="btn btn-primary"
                >
                  {UI_COPY.home.osPrimaryCta[lang]}
                </Link>
                <a
                  href={SITE_CONFIG.tradevanceOsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="home-os-preview"
                  className="btn btn-secondary"
                  onClick={() => trackEvent('os_preview_click', { location: 'home_teaser' })}
                >
                  {UI_COPY.home.osSecondaryCta[lang]}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 08 / Global Partnership CTA */}
      <section className={`section section-elevated ${styles.photoBand}`}>
        <img
          src="/images/bg-maritime-horizon.webp"
          alt=""
          aria-hidden="true"
          className={styles.bandImg}
          style={{ objectPosition: 'center 35%' }}
        />
        <div className={styles.bandScrimCta} />
        <div className={`container ${styles.bandContent}`}>
          <div className={styles.ctaGrid}>
            <MotionReveal>
              <span className="section-index">{UI_COPY.home.ctaEyebrow[lang]}</span>
              <h2 className="section-title" style={{ marginBottom: '1.15rem' }}>
                {UI_COPY.home.ctaTitle[lang]}
              </h2>
              <p className="section-lead">{UI_COPY.home.ctaBody[lang]}</p>
              <div className={styles.ctaButtons}>
                <Link href="/contact/" id="home-footer-cta-form" className="btn btn-primary">
                  {UI_COPY.home.heroPrimaryCta[lang]}
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="home-footer-cta-wa"
                  className="btn btn-whatsapp"
                  onClick={() => trackEvent('whatsapp_click', { location: 'home_cta' })}
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
                <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '0.7rem', width: '100%' }}>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    id="home-footer-cta-info-email"
                    className="btn btn-secondary"
                    style={{
                      textTransform: 'none',
                      letterSpacing: '0.015em',
                      padding: '0.68rem 1.2rem',
                      fontSize: '0.78rem',
                    }}
                    onClick={() => trackEvent('email_click', { location: 'home_cta_info' })}
                  >
                    <Mail size={15} />
                    {SITE_CONFIG.email}
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.salesEmail}`}
                    id="home-footer-cta-email"
                    className="btn btn-secondary"
                    style={{
                      textTransform: 'none',
                      letterSpacing: '0.015em',
                      padding: '0.68rem 1.2rem',
                      fontSize: '0.78rem',
                    }}
                    onClick={() => trackEvent('email_click', { location: 'home_cta_sales' })}
                  >
                    <Mail size={15} />
                    {SITE_CONFIG.salesEmail}
                  </a>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1} className={`${styles.ctaCard} border-beam`}>
              <div className={styles.ctaDetailRow}>
                <span className={styles.ctaDetailLabel}>
                  {lang === 'en' ? 'Legal Entity' : 'Badan Hukum'}
                </span>
                <span className={styles.ctaDetailValue}>{SITE_CONFIG.legalName}</span>
              </div>
              <div className={styles.ctaDetailRow}>
                <span className={styles.ctaDetailLabel}>
                  {lang === 'en' ? 'General · Sales / RFQ Email' : 'Email Umum · Sales / RFQ'}
                </span>
                <span className={styles.ctaDetailValue} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                  <a href={`mailto:${SITE_CONFIG.salesEmail}`}>{SITE_CONFIG.salesEmail}</a>
                </span>
              </div>
              <div className={styles.ctaDetailRow}>
                <span className={styles.ctaDetailLabel}>
                  {lang === 'en' ? 'Head Office' : 'Kantor Pusat'}
                </span>
                <span className={styles.ctaDetailValue}>
                  {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2},{' '}
                  {lang === 'en' ? 'South Jakarta 12920' : 'Jakarta Selatan 12920'}
                </span>
              </div>
              <div className={styles.ctaDetailRow}>
                <span className={styles.ctaDetailLabel}>
                  {lang === 'en' ? 'Office Phone · WhatsApp' : 'Telepon Kantor · WhatsApp'}
                </span>
                <span className={styles.ctaDetailValue}>
                  {SITE_CONFIG.phoneLandline} · {SITE_CONFIG.whatsappDisplay}
                </span>
              </div>
              <div className={styles.ctaDetailRow}>
                <span className={styles.ctaDetailLabel}>
                  {lang === 'en' ? 'Office Hours' : 'Jam Kerja'}
                </span>
                <span className={styles.ctaDetailValue}>
                  {lang === 'en' ? SITE_CONFIG.officeHoursEn : SITE_CONFIG.officeHoursId}
                </span>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>
    </>
  );
}
