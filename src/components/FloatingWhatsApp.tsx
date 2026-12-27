'use client';

import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { usePreferences } from './PreferencesProvider';
import { SITE_CONFIG } from '@/lib/config';
import { trackEvent } from '@/lib/analytics';
import styles from './FloatingWhatsApp.module.css';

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
      onClick={() => trackEvent('whatsapp_click', { location: 'floating_fab' })}
    >
      <span className={styles.iconCircle}>
        <span className={styles.pulse} aria-hidden="true" />
        <MessageCircle size={17} />
      </span>
      <span className={styles.label}>
        {lang === 'en' ? 'WhatsApp Desk' : 'Chat WhatsApp'}
      </span>
    </a>
  );
}
