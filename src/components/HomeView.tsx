'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import {
  COMPLIANCE_CHECKS,
  DIVISIONS,
  SOLUTIONS,
  UI_COPY,
  WORKFLOW_STEPS,
} from '@/lib/i18n/content';
import { SITE_CONFIG } from '@/lib/config';
import styles from './HomeView.module.css';

export function HomeView() {
  const { lang } = usePreferences();
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = WORKFLOW_STEPS[activeStep];

  return (
    <>
      {/* Hero */}
      <section className={styles.hero} id="hero">
        <div className={styles.heroBg}>
          <img
            src="/images/hero-port.webp"
            alt="International deep-water bulk cargo and maritime energy port at twilight"
          />
        </div>
        <div className={styles.heroScrim} />
        <div className={styles.heroScrimBottom} />

        <div className="container">
          <div className={`${styles.heroContent} animate-in`}>
            <span className={styles.heroEyebrow}>{UI_COPY.home.heroEyebrow[lang]}</span>
            <h1 className={styles.heroTitle}>{UI_COPY.home.heroTitle[lang]}</h1>
            <p className={styles.heroSubtitle}>{UI_COPY.home.heroSubtitle[lang]}</p>
            <div className={styles.heroActions}>
              <Link href="/contact/" id="hero-cta-inquiry" className="btn btn-primary">
                {UI_COPY.home.heroPrimaryCta[lang]}
                <ArrowRight size={16} />
              </Link>
              <Link href="/divisions/" id="hero-cta-divisions" className="btn btn-hero-secondary">
                {UI_COPY.home.heroSecondaryCta[lang]}
              </Link>
            </div>
            <span className={styles.heroCorridor}>{UI_COPY.home.heroCorridor[lang]}</span>
          </div>
        </div>
      </section>

      {/* Snapshot Strip */}
      <div className={styles.statsStrip}>
        <div className="container" style={{ paddingInline: 0 }}>
          <div className={styles.statsGrid}>
            {UI_COPY.home.stats.map((s, idx) => (
              <div key={idx} className={styles.statCell}>
                <div className={styles.statValue}>{s.value[lang]}</div>
                <div className={styles.statLabel}>{s.label[lang]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 01 / Company Overview */}
      <section className="section">
        <div className="container">
          <div className={styles.overviewGrid}>
            <div className={styles.overviewCopy}>
              <span className="section-index">{UI_COPY.home.overviewIndex[lang]}</span>
              <h2 className="section-title">{UI_COPY.home.overviewTitle[lang]}</h2>
              <p className="section-lead">{UI_COPY.home.overviewBody[lang]}</p>
              <Link href="/about/" className={styles.textLink} id="home-overview-link">
                {UI_COPY.home.overviewLink[lang]}
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className={styles.pillarList}>
              {UI_COPY.home.pillars.map((pillar) => (
                <div key={pillar.num} className={styles.pillarItem}>
                  <span className={styles.pillarNum}>{pillar.num}</span>
                  <div>
                    <h3 className={styles.pillarTitle}>{pillar.title[lang]}</h3>
                    <p className={styles.pillarDesc}>{pillar.desc[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 / Core Commodity Divisions */}
      <section className="section section-elevated">
        <div className="container">
          <div className={styles.sectionHeadRow}>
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
          </div>

          <div className={styles.divisionsNoteWrap}>
            <p className="conditional-note">{UI_COPY.home.divisionsNote[lang]}</p>
          </div>

          <div className={styles.divisionsGrid}>
            {DIVISIONS.map((div, index) => (
              <Link
                key={div.id}
                href={`/divisions/#${div.id}`}
                id={`home-division-${div.id}`}
                className={`${styles.divisionCard} ${index < 2 ? styles.divisionCardWide : ''}`}
              >
                <img
                  src={div.image}
                  alt={div.title[lang]}
                  className={styles.divisionImg}
                />
                <div className={styles.divisionScrim} />
                <div className={styles.divisionBody}>
                  <span className={styles.divisionNum}>{div.num}</span>
                  <h3 className={styles.divisionTitle}>{div.title[lang]}</h3>
                  <p className={styles.divisionTagline}>{div.tagline[lang]}</p>
                  <span className={styles.divisionExplore}>
                    {lang === 'en' ? 'Scope & Verification' : 'Cakupan & Verifikasi'}
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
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
          <div className={styles.charcoalContent}>
            <span className="section-index" style={{ color: '#e5b84b' }}>
              {UI_COPY.home.charcoalSpotlightEyebrow[lang]}
            </span>
            <h2 className="section-title">{UI_COPY.home.charcoalSpotlightTitle[lang]}</h2>
            <p className={styles.charcoalBody}>{UI_COPY.home.charcoalSpotlightBody[lang]}</p>
            <Link href="/charcoal/" id="home-charcoal-cta" className="btn btn-primary">
              {UI_COPY.home.charcoalSpotlightCta[lang]}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 03 / Procurement Solutions */}
      <section className="section">
        <div className="container">
          <span className="section-index">{UI_COPY.home.solutionsIndex[lang]}</span>
          <h2 className="section-title" style={{ maxWidth: '18ch' }}>
            {UI_COPY.home.solutionsTitle[lang]}
          </h2>

          <div className={styles.ledger}>
            {SOLUTIONS.map((sol) => (
              <div key={sol.num} className={styles.ledgerRow}>
                <span className={styles.ledgerNum}>{sol.num}</span>
                <h3 className={styles.ledgerTitle}>{sol.title[lang]}</h3>
                <p className={styles.ledgerDesc}>{sol.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 / Interactive Trading Workflow */}
      <section className="section section-elevated">
        <div className="container">
          <span className="section-index">{UI_COPY.home.workflowIndex[lang]}</span>
          <h2 className="section-title" style={{ maxWidth: '20ch' }}>
            {UI_COPY.home.workflowTitle[lang]}
          </h2>

          <div className={styles.workflowTabs} role="tablist" aria-label="Trading workflow stages">
            {WORKFLOW_STEPS.map((step, i) => (
              <button
                key={step.num}
                type="button"
                role="tab"
                id={`workflow-tab-${step.num}`}
                aria-selected={activeStep === i}
                onClick={() => setActiveStep(i)}
                className={`${styles.workflowTab} ${activeStep === i ? styles.workflowTabActive : ''}`}
              >
                <span className={styles.workflowTabNum}>{step.num}</span>
                <span className={styles.workflowTabKey}>{step.key[lang]}</span>
              </button>
            ))}
          </div>

          <div className={styles.workflowPanel} role="tabpanel">
            <div>
              <span className="section-index" style={{ marginBottom: '0.75rem' }}>
                {lang === 'en' ? `Stage ${currentStep.num} of 07` : `Tahap ${currentStep.num} dari 07`}
              </span>
              <h3 className={styles.workflowPanelTitle}>{currentStep.title[lang]}</h3>
              <p className={styles.workflowPanelDesc}>{currentStep.desc[lang]}</p>
            </div>
            <div className={styles.workflowGateBox}>
              <span className={styles.workflowGateLabel}>
                {lang === 'en' ? 'Progression Gate' : 'Gerbang Validasi'}
              </span>
              <span className={styles.workflowGateValue}>{currentStep.gate[lang]}</span>
            </div>
          </div>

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
      <section className="section">
        <div className="container">
          <span className="section-index">{UI_COPY.home.complianceIndex[lang]}</span>
          <h2 className="section-title">{UI_COPY.home.complianceTitle[lang]}</h2>

          <div className={styles.complianceGrid}>
            {COMPLIANCE_CHECKS.map((item) => (
              <div key={item.num} className={styles.complianceItem}>
                <span className={styles.complianceNum}>CHECK {item.num}</span>
                <h3 className={styles.complianceTitle}>{item.title[lang]}</h3>
                <p className={styles.complianceDesc}>{item.desc[lang]}</p>
              </div>
            ))}
          </div>

          <p className={styles.complianceMotto}>{UI_COPY.home.complianceTagline[lang]}</p>
        </div>
      </section>

      {/* 06 / Discreet Tradevance OS Teaser */}
      <section className="section section-elevated">
        <div className="container">
          <div className={styles.osBox}>
            <div>
              <span className="section-index">{UI_COPY.home.osIndex[lang]}</span>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>
                {UI_COPY.home.osTitle[lang]}
              </h2>
              <p className="section-lead">{UI_COPY.home.osBody[lang]}</p>
            </div>
            <div className={styles.osMeta}>
              <span className={styles.osStatus}>
                {lang === 'en' ? 'In Development · Separate Digital Layer' : 'Dalam Pengembangan · Lapisan Digital Terpisah'}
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
                >
                  {UI_COPY.home.osSecondaryCta[lang]}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07 / Global Partnership CTA */}
      <section className="section">
        <div className="container">
          <div className={styles.ctaGrid}>
            <div>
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
                  className="btn btn-secondary"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  id="home-footer-cta-email"
                  className="btn btn-secondary"
                >
                  <Mail size={16} />
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className={styles.ctaCard}>
              <div className={styles.ctaDetailRow}>
                <span className={styles.ctaDetailLabel}>
                  {lang === 'en' ? 'Legal Entity' : 'Badan Hukum'}
                </span>
                <span className={styles.ctaDetailValue}>{SITE_CONFIG.legalName}</span>
              </div>
              <div className={styles.ctaDetailRow}>
                <span className={styles.ctaDetailLabel}>
                  {lang === 'en' ? 'Head Office' : 'Kantor Pusat'}
                </span>
                <span className={styles.ctaDetailValue}>
                  {SITE_CONFIG.addressLine1}, {SITE_CONFIG.addressLine2}, Jakarta Selatan 12920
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
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
