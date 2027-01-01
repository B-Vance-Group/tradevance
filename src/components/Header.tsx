'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { UI_COPY } from '@/lib/i18n/content';
import { SITE_CONFIG } from '@/lib/config';
import styles from './Header.module.css';

interface MobileSubItem {
  labelEn: string;
  labelId: string;
  href: string;
  external?: boolean;
  hardNav?: boolean;
}

const NAV_ITEMS = [
  { href: '/', key: 'home' },
  { href: '/about/', key: 'about' },
  { href: '/divisions/', key: 'divisions' },
  { href: '/catalog/', key: 'products' },
  { href: '/process/', key: 'process' },
  { href: '/tools/', key: 'tools' },
  { href: '/contact/', key: 'inquiry' },
  { href: '/contact-us/', key: 'contactUs' },
] as const;

const MOBILE_SUBMENUS: Partial<Record<(typeof NAV_ITEMS)[number]['key'], MobileSubItem[]>> = {
  about: [
    { labelEn: 'Company Overview', labelId: 'Profil Perusahaan', href: '/about/' },
    {
      labelEn: 'Company Profile',
      labelId: 'Unduh Company Profile',
      href: SITE_CONFIG.profilePdfUrl,
      external: true,
    },
    {
      labelEn: 'Tradevance OS',
      labelId: 'Tradevance OS',
      href: SITE_CONFIG.tradevanceOsUrl,
      external: true,
    },
  ],
  divisions: [
    { labelEn: 'All Divisions', labelId: 'Semua Divisi', href: '/divisions/' },
    { labelEn: 'Energy & Petroleum', labelId: 'Energi & Minyak', href: '/divisions/#energy' },
    { labelEn: 'Minerals & Metals', labelId: 'Mineral & Logam', href: '/divisions/#minerals' },
    { labelEn: 'Biofuels & Renewables', labelId: 'Biofuel & Terbarukan', href: '/divisions/#biofuels' },
    { labelEn: 'Agriculture & Commodities', labelId: 'Pertanian & Komoditas', href: '/divisions/#agriculture' },
    { labelEn: 'Strategic & Industrial', labelId: 'Strategis & Industri', href: '/divisions/#strategic' },
  ],
  products: [
    { labelEn: 'All Products & HS Index', labelId: 'Semua Produk & Kode HS', href: '/catalog/' },
    { labelEn: 'Charcoal & Carbon (Priority)', labelId: 'Arang & Karbon (Prioritas)', href: '/charcoal/' },
    { labelEn: 'Energy & Petroleum', labelId: 'Energi & Minyak', href: '/catalog/?sector=energy' },
    { labelEn: 'Minerals & Metals', labelId: 'Mineral & Logam', href: '/catalog/?sector=minerals' },
    { labelEn: 'Biofuels & Feedstock', labelId: 'Biofuel & Bahan Baku', href: '/catalog/?sector=biofuels' },
    { labelEn: 'Agri & Food', labelId: 'Agri & Pangan', href: '/catalog/?sector=agriculture' },
    { labelEn: 'Industrial Chemicals', labelId: 'Kimia Industri', href: '/catalog/?sector=chemicals' },
    { labelEn: 'Construction & Metals', labelId: 'Konstruksi & Baja', href: '/catalog/?sector=industrial' },
    { labelEn: 'Packaging & Supplies', labelId: 'Kemasan & Pasokan', href: '/catalog/?sector=packaging' },
  ],
  tools: [
    { labelEn: 'Load & CIF Calculation', labelId: 'Kalkulasi Load & CIF', href: '/tools/?tab=cost', hardNav: true },
    { labelEn: 'RFQ Spec PDF Builder', labelId: 'Pembuat PDF Spec RFQ', href: '/tools/?tab=spec', hardNav: true },
    { labelEn: 'Export Readiness Check', labelId: 'Cek Kesiapan Ekspor', href: '/tools/?tab=readiness', hardNav: true },
    { labelEn: 'FOB Netback Helper', labelId: 'Hitung Harga FOB (Privat)', href: '/tools/?tab=netback', hardNav: true },
    { labelEn: 'Sourcing Mandates', labelId: 'Mandat Sourcing Terbuka', href: '/tools/?tab=mandates', hardNav: true },
    { labelEn: 'Trade Guides (Incoterms)', labelId: 'Panduan Ekspor & Incoterms', href: '/guides/' },
    { labelEn: 'Track Reference ID', labelId: 'Lacak Referensi', href: '/track/' },
  ],
  inquiry: [
    { labelEn: 'Buyer / Importer RFQ', labelId: 'RFQ Pembeli / Importir', href: '/contact/?role=buyer' },
    { labelEn: 'Freight & Vessel Desk', labelId: 'Pengiriman & Kapal', href: '/contact/?role=freight' },
    { labelEn: 'Producer / Supplier', labelId: 'Produsen / Pemasok', href: '/contact/?role=supplier' },
    { labelEn: 'Partner & Vendor', labelId: 'Partner & Vendor', href: '/contact/?role=partner' },
  ],
};

export function Header() {
  const pathname = usePathname() || '/';
  const { theme, toggleTheme, lang, setLang } = usePreferences();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setExpandedKey(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    document.body.dataset.menuOpen = menuOpen ? 'true' : 'false';
    return () => {
      document.body.style.overflow = '';
      delete document.body.dataset.menuOpen;
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/' || pathname === '';
    const clean = href.replace(/\/$/, '');
    return pathname === clean || pathname === `${clean}/` || pathname.startsWith(`${clean}/`);
  };

  const isHome = pathname === '/' || pathname === '';
  const onBrightHomeHero = !scrolled && !menuOpen && isHome && theme === 'light';
  const onDarkHero = !scrolled && !menuOpen && !onBrightHomeHero;

  const headerStateClass =
    scrolled || menuOpen
      ? styles.headerScrolled
      : onBrightHomeHero
      ? styles.headerOnBrightHero
      : styles.headerOnHero;

  return (
    <>
      <header className={`${styles.header} ${headerStateClass}`}>
        <div className={styles.inner}>
          <Link href="/" className={styles.brand} id="nav-brand-logo" aria-label="Tradevance Home">
            <img
              src="/images/tradevance-emblem.png"
              alt="Tradevance Emblem"
              width={38}
              height={38}
              className={styles.brandMark}
            />
            <span className={styles.brandText}>
              <span className={styles.brandWord}>TRADEVANCE</span>
              <span className={styles.brandSub}>Global Resources</span>
            </span>
          </Link>

          <nav className={styles.nav} aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                id={`nav-link-${item.key}`}
                className={`${styles.navLink} ${isActive(item.href) ? styles.navLinkActive : ''}`}
              >
                {UI_COPY.nav[item.key][lang]}
              </Link>
            ))}
          </nav>

          <div className={styles.controls}>
            <div className={styles.langSwitch} role="group" aria-label="Language switcher">
              <button
                type="button"
                id="btn-lang-en"
                onClick={() => setLang('en')}
                className={`${styles.langBtn} ${lang === 'en' ? styles.langBtnActive : ''}`}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
              <button
                type="button"
                id="btn-lang-id"
                onClick={() => setLang('id')}
                className={`${styles.langBtn} ${lang === 'id' ? styles.langBtnActive : ''}`}
                aria-pressed={lang === 'id'}
              >
                ID
              </button>
            </div>

            <button
              type="button"
              id="btn-theme-toggle"
              onClick={toggleTheme}
              className={styles.iconBtn}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <Link href="/contact/" id="nav-cta-inquire" className={styles.ctaBtn}>
              {UI_COPY.nav.inquireCta[lang]}
            </Link>

            <button
              type="button"
              id="btn-mobile-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={styles.menuBtn}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              style={onDarkHero ? { color: '#f1f2f5' } : undefined}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className={styles.mobileDrawer} role="dialog" aria-modal="true" aria-label="Mobile menu">
          <img
            src="/images/bg-trade-architecture.webp"
            alt=""
            aria-hidden="true"
            className={styles.drawerBgImg}
          />
          <div className={styles.drawerScrim} />

          <div className={styles.drawerInner}>
            <div className={styles.drawerList}>
              {NAV_ITEMS.map((item, idx) => {
                const subItems = MOBILE_SUBMENUS[item.key];
                const isExpanded = expandedKey === item.key;
                const active = isActive(item.href);

                return (
                  <div key={item.href} className={styles.mobileGroup}>
                    <div className={`${styles.mobileLink} ${active ? styles.mobileLinkActive : ''}`}>
                      <Link
                        href={item.href}
                        className={styles.mobileLinkAnchor}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className={styles.mobileNum}>{String(idx + 1).padStart(2, '0')}</span>
                        <span>{UI_COPY.nav[item.key][lang]}</span>
                      </Link>
                      {subItems ? (
                        <button
                          type="button"
                          id={`mobile-expand-${item.key}`}
                          className={`${styles.mobileExpandBtn} ${isExpanded ? styles.mobileExpandBtnOpen : ''}`}
                          onClick={() => setExpandedKey((cur) => (cur === item.key ? null : item.key))}
                          aria-expanded={isExpanded}
                          aria-label={
                            lang === 'en'
                              ? `Toggle ${UI_COPY.nav[item.key].en} submenu`
                              : `Buka submenu ${UI_COPY.nav[item.key].id}`
                          }
                        >
                          <ChevronDown size={17} strokeWidth={1.8} />
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          className={styles.mobileExpandBtn}
                          onClick={() => setMenuOpen(false)}
                          aria-label={UI_COPY.nav[item.key][lang]}
                        >
                          <ArrowUpRight size={15} strokeWidth={1.6} />
                        </Link>
                      )}
                    </div>

                    {subItems && isExpanded && (
                      <div className={styles.mobileSubList} id={`mobile-submenu-${item.key}`}>
                        {subItems.map((sub) =>
                          sub.external ? (
                            <a
                              key={sub.href}
                              href={sub.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.mobileSubLink}
                              onClick={() => setMenuOpen(false)}
                            >
                              <span>{lang === 'en' ? sub.labelEn : sub.labelId}</span>
                              <ArrowUpRight size={12} />
                            </a>
                          ) : sub.hardNav ? (
                            <a
                              key={sub.href}
                              href={sub.href}
                              className={styles.mobileSubLink}
                              onClick={() => setMenuOpen(false)}
                            >
                              <span>{lang === 'en' ? sub.labelEn : sub.labelId}</span>
                            </a>
                          ) : (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={styles.mobileSubLink}
                              onClick={() => setMenuOpen(false)}
                            >
                              <span>{lang === 'en' ? sub.labelEn : sub.labelId}</span>
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className={styles.mobileFooter}>
              <Link
                href="/contact/"
                className={`btn btn-primary ${styles.drawerCta}`}
                onClick={() => setMenuOpen(false)}
              >
                {UI_COPY.home.heroPrimaryCta[lang]}
              </Link>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-secondary ${styles.drawerCta}`}
              >
                WhatsApp · {SITE_CONFIG.whatsappDisplay}
              </a>
              <div className={styles.drawerMeta}>
                <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                <span>{lang === 'en' ? SITE_CONFIG.officeHoursEn : SITE_CONFIG.officeHoursId}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
