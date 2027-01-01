'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { UI_COPY } from '@/lib/i18n/content';
import { SITE_CONFIG } from '@/lib/config';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { href: '/', key: 'home' },
  { href: '/about/', key: 'about' },
  { href: '/divisions/', key: 'divisions' },
  { href: '/catalog/', key: 'catalog' },
  { href: '/charcoal/', key: 'charcoal' },
  { href: '/process/', key: 'process' },
  { href: '/tools/', key: 'tools' },
  { href: '/contact/', key: 'contact' },
] as const;

export function Header() {
  const pathname = usePathname() || '/';
  const { theme, toggleTheme, lang, setLang } = usePreferences();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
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
    return pathname.startsWith(href.replace(/\/$/, ''));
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
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.mobileLink} ${isActive(item.href) ? styles.mobileLinkActive : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className={styles.mobileLinkLeft}>
                    <span className={styles.mobileNum}>{String(idx + 1).padStart(2, '0')}</span>
                    <span>{UI_COPY.nav[item.key][lang]}</span>
                  </span>
                  <ArrowUpRight size={16} strokeWidth={1.6} />
                </Link>
              ))}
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
