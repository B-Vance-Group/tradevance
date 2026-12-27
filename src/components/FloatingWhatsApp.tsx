'use client';

import { usePathname } from 'next/navigation';
import { usePreferences } from './PreferencesProvider';
import { SITE_CONFIG } from '@/lib/config';
import { trackEvent } from '@/lib/analytics';
import styles from './FloatingWhatsApp.module.css';

function WhatsAppLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.29.6 4.53 1.74 6.51L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.22 29 29.06 23.17 29.06 16S23.22 3 16.04 3Zm0 23.75a10.7 10.7 0 0 1-5.47-1.5l-.39-.23-3.96 1.04 1.06-3.86-.26-.4A10.74 10.74 0 1 1 16.04 26.75Zm5.9-8.04c-.32-.16-1.91-.94-2.21-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.26-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.86-1.61-1.91-1.8-2.23-.19-.32-.02-.5.14-.66.15-.15.32-.38.49-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.56.08-.86.4-.29.32-1.13 1.1-1.13 2.68s1.16 3.11 1.32 3.33c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.48.21 2.04.13.62-.09 1.91-.78 2.18-1.53.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37Z"
      />
    </svg>
  );
}

export function FloatingWhatsApp() {
  const pathname = usePathname() || '/';
  const { lang } = usePreferences();

  if (pathname.startsWith('/admin')) return null;

  const greeting =
    lang === 'en'
      ? 'Hello PT Tradevance Global Resources, I would like to inquire about your commodity procurement & trading services.'
      : 'Halo PT Tradevance Global Resources, saya ingin berkonsultasi mengenai layanan perdagangan & pengadaan komoditas Anda.';

  return (
    <a
      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(greeting)}`}
      target="_blank"
      rel="noopener noreferrer"
      id="floating-whatsapp-btn"
      className={styles.fab}
      aria-label={`Chat on WhatsApp ${SITE_CONFIG.whatsappDisplay}`}
      title={`WhatsApp ${SITE_CONFIG.whatsappDisplay}`}
      onClick={() => trackEvent('whatsapp_click', { location: 'floating_fab' })}
    >
      <span className={styles.pulseOuter} aria-hidden="true" />
      <span className={styles.pulseInner} aria-hidden="true" />
      <span className={styles.tooltip} aria-hidden="true">
        {SITE_CONFIG.whatsappDisplay}
      </span>
      <WhatsAppLogo size={30} />
    </a>
  );
}
