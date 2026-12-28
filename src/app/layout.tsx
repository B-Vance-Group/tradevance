import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import { PreferencesProvider } from '@/components/PreferencesProvider';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollProgress } from '@/components/ScrollProgress';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { SmartConcierge } from '@/components/SmartConcierge';
import { CursorSpotlight } from '@/components/CursorSpotlight';
import { SITE_CONFIG } from '@/lib/config';
import './globals.css';

const fontDisplay = localFont({
  src: './fonts/cormorant-garamond.woff2',
  weight: '400 700',
  style: 'normal',
  variable: '--font-display',
  display: 'swap',
});

const fontSans = localFont({
  src: './fonts/plus-jakarta-sans.woff2',
  weight: '400 700',
  style: 'normal',
  variable: '--font-sans',
  display: 'swap',
});

const fontMono = localFont({
  src: './fonts/jetbrains-mono.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: 'TRADEVANCE — PT Tradevance Global Resources | Global B2B Trading & Procurement',
    template: '%s | TRADEVANCE Global Resources',
  },
  description:
    'PT Tradevance Global Resources is an Indonesian B2B trading and procurement company specializing in energy, minerals, biofuels, agricultural commodities, charcoal products, and strategic industrial raw materials.',
  keywords: [
    'PT Tradevance Global Resources',
    'Tradevance',
    'Indonesia commodity trading',
    'B2B procurement Indonesia',
    'coconut shell charcoal briquettes export',
    'industrial commodities Jakarta',
    'oil and gas sourcing',
    'minerals and metals procurement',
    'UCO CPO biofuel feedstock',
  ],
  authors: [{ name: SITE_CONFIG.legalName, url: SITE_CONFIG.domain }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    url: SITE_CONFIG.domain,
    siteName: 'TRADEVANCE',
    title: 'TRADEVANCE — Global Trade. Built on Trust.',
    description:
      'International industrial and commodity procurement and supply from Jakarta, Indonesia to Southeast Asia and global markets.',
    images: [
      {
        url: '/images/og-tradevance.jpg',
        width: 1200,
        height: 630,
        alt: 'PT Tradevance Global Resources — Global Commodity Trading & Procurement',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TRADEVANCE — PT Tradevance Global Resources',
    description:
      'International industrial and commodity procurement and supply—connecting qualified sources with genuine global demand.',
    images: ['/images/og-tradevance.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
};

const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('tv_theme');
    document.documentElement.setAttribute('data-theme', (t === 'light' || t === 'dark') ? t : 'dark');
    var l = localStorage.getItem('tv_lang');
    document.documentElement.setAttribute('lang', (l === 'id' || l === 'en') ? l : 'en');
  } catch(e) {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.setAttribute('lang', 'en');
  }
})();
`;

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_CONFIG.legalName,
  alternateName: SITE_CONFIG.brand,
  url: SITE_CONFIG.domain,
  logo: `${SITE_CONFIG.domain}/images/tradevance-emblem.png`,
  email: SITE_CONFIG.email,
  telephone: SITE_CONFIG.phoneLandline,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${SITE_CONFIG.addressLine1}, ${SITE_CONFIG.addressLine2}`,
    addressLocality: 'Jakarta Selatan',
    addressRegion: 'DKI Jakarta',
    postalCode: '12920',
    addressCountry: 'ID',
  },
  sameAs: [SITE_CONFIG.linkedin, SITE_CONFIG.instagram, SITE_CONFIG.threads],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+62-819-1111-0339',
      email: SITE_CONFIG.salesEmail,
      contactType: 'sales',
      areaServed: 'Worldwide',
      availableLanguage: ['English', 'Indonesian'],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        {SITE_CONFIG.gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${SITE_CONFIG.gaMeasurementId}', {
  site_property: 'company_profile',
  send_page_view: true
});`}
            </Script>
          </>
        )}
        <PreferencesProvider>
          <CursorSpotlight />
          <ScrollProgress />
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <SmartConcierge />
          <FloatingWhatsApp />
        </PreferencesProvider>
      </body>
    </html>
  );
}
