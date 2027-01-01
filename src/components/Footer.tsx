'use client';

import Link from 'next/link';
import { ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { ThreadsIcon } from './ThreadsIcon';
import { DIVISIONS, UI_COPY } from '@/lib/i18n/content';
import { SITE_CONFIG } from '@/lib/config';
import styles from './Footer.module.css';

export function Footer() {
  const { lang } = usePreferences();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topGrid}>
          <div className={styles.brandBlock}>
            <Link href="/" className={styles.brandRow} aria-label="Tradevance Home">
              <img
                src="/images/tradevance-emblem.png"
                alt="Tradevance Emblem"
                width={44}
                height={44}
                className={styles.brandMark}
              />
              <span>
                <span className={styles.brandWord}>TRADEVANCE</span>
                <span className={styles.brandSub}>Global Resources</span>
              </span>
            </Link>
            <p className={styles.summary}>{UI_COPY.footer.summary[lang]}</p>
            <div className={styles.legalIds}>
              <span>
                NIB: <strong>{SITE_CONFIG.nib}</strong>
              </span>
              <span>
                NPWP: <strong>{SITE_CONFIG.npwp}</strong>
              </span>
            </div>
            <div className={styles.socials}>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-linkedin"
                className={styles.socialLink}
                aria-label="Tradevance on LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-instagram"
                className={styles.socialLink}
                aria-label="Tradevance on Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href={SITE_CONFIG.threads}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-threads"
                className={styles.socialLink}
                aria-label="Tradevance on Threads"
              >
                <ThreadsIcon size={17} />
              </a>
            </div>
          </div>

          <div>
            <h3 className={styles.colTitle}>{UI_COPY.footer.navigation[lang]}</h3>
            <ul className={styles.linkList}>
              <li>
                <Link href="/" className={styles.footerLink}>
                  {UI_COPY.nav.home[lang]}
                </Link>
              </li>
              <li>
                <Link href="/about/" className={styles.footerLink}>
                  {UI_COPY.nav.about[lang]}
                </Link>
              </li>
              <li>
                <Link href="/divisions/" className={styles.footerLink}>
                  {UI_COPY.nav.divisions[lang]}
                </Link>
              </li>
              <li>
                <Link href="/catalog/" className={styles.footerLink}>
                  {lang === 'en' ? 'HS-Code Catalog' : 'Katalog Kode HS'}
                </Link>
              </li>
              <li>
                <Link href="/charcoal/" className={styles.footerLink}>
                  {UI_COPY.nav.charcoal[lang]}
                </Link>
              </li>
              <li>
                <Link href="/process/" className={styles.footerLink}>
                  {UI_COPY.nav.process[lang]}
                </Link>
              </li>
              <li>
                <Link href="/tools/" className={styles.footerLink}>
                  {UI_COPY.nav.tools[lang]}
                </Link>
              </li>
              <li>
                <Link href="/guides/" className={styles.footerLink}>
                  {lang === 'en' ? 'Trade Guides' : 'Panduan Ekspor'}
                </Link>
              </li>
              <li>
                <Link href="/track/" className={styles.footerLink}>
                  {lang === 'en' ? 'Track Reference ID' : 'Lacak Referensi'}
                </Link>
              </li>
              <li>
                <Link href="/contact/" className={styles.footerLink}>
                  {UI_COPY.nav.contact[lang]}
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.profilePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  {lang === 'en' ? 'Company Profile (PDF)' : 'Company Profile (PDF)'}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>{UI_COPY.footer.portfolios[lang]}</h3>
            <ul className={styles.linkList}>
              {DIVISIONS.map((d) => (
                <li key={d.id}>
                  <Link href={`/divisions/#${d.id}`} className={styles.footerLink}>
                    {d.shortTitle[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>{UI_COPY.footer.contactHeading[lang]}</h3>
            <div className={styles.contactList}>
              <div className={styles.contactRow}>
                <span>
                  {lang === 'en'
                    ? SITE_CONFIG.addressLine1
                    : 'Gedung Wirausaha, Lantai 1, Unit 104'}
                </span>
                <span>{SITE_CONFIG.addressLine2}</span>
                <span>
                  {lang === 'en'
                    ? SITE_CONFIG.addressLine3
                    : 'Jakarta Selatan, DKI Jakarta 12920, Indonesia'}
                </span>
              </div>
              <div className={styles.contactRow}>
                <span className={styles.contactLabel}>
                  {lang === 'en' ? 'Office Phone' : 'Telepon Kantor'}
                </span>
                <a href={SITE_CONFIG.phoneLandlineHref} className={styles.footerLink}>
                  {SITE_CONFIG.phoneLandline}
                </a>
              </div>
              <div className={styles.contactRow}>
                <span className={styles.contactLabel}>
                  {lang === 'en' ? 'WhatsApp / Mobile' : 'WhatsApp / Seluler'}
                </span>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  {SITE_CONFIG.whatsappDisplay}
                </a>
              </div>
              <div className={styles.contactRow}>
                <span className={styles.contactLabel}>Email</span>
                <a href={`mailto:${SITE_CONFIG.email}`} className={styles.footerLink}>
                  {SITE_CONFIG.email}
                </a>
                <a href={`mailto:${SITE_CONFIG.salesEmail}`} className={styles.footerLink}>
                  {SITE_CONFIG.salesEmail}
                </a>
              </div>
              <div className={styles.contactRow}>
                <span className={styles.contactLabel}>
                  {lang === 'en' ? 'Office Hours' : 'Jam Kerja'}
                </span>
                <span>
                  {lang === 'en' ? SITE_CONFIG.officeHoursEn : SITE_CONFIG.officeHoursId}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.osRow}>
          <span className={styles.osLabel}>{UI_COPY.footer.osTeaserLabel[lang]}</span>
          <a
            href={SITE_CONFIG.tradevanceOsUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="footer-tradevance-os-link"
            className={styles.osLink}
          >
            {UI_COPY.footer.osTeaserLink[lang]}
            <ArrowUpRight size={15} />
          </a>
        </div>

        <p className={styles.disclaimer}>{UI_COPY.footer.legalNote[lang]}</p>

        <div className={styles.bottomBar}>
          <span>
            © 2026 {SITE_CONFIG.legalName}. {UI_COPY.footer.rights[lang]}
          </span>
          <span className="font-mono">{SITE_CONFIG.displayDomain}</span>
        </div>
      </div>
    </footer>
  );
}
