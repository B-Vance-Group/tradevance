import type { Metadata } from 'next';
import { ContactUsView } from '@/components/ContactUsView';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Contact Us — Office, Phone, WhatsApp & Official Emails',
  description:
    'Contact PT Tradevance Global Resources in South Jakarta: Office (+62 21-5277639), WhatsApp (+62 819-1111-0339), General Email (info@tradevanceglobal.com), RFQ / Sales Email (sales@tradevanceglobal.com), office hours, and official social channels.',
  alternates: { canonical: `${SITE_CONFIG.domain}/contact-us/` },
  openGraph: {
    title: 'Contact Us | PT Tradevance Global Resources',
    description:
      'Direct phone, WhatsApp, emails, head office address, and verified legal registration details.',
    url: `${SITE_CONFIG.domain}/contact-us/`,
    siteName: SITE_CONFIG.legalName,
    type: 'website',
  },
};

export default function ContactUsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Us — PT Tradevance Global Resources',
    url: `${SITE_CONFIG.domain}/contact-us/`,
    mainEntity: {
      '@type': 'Organization',
      name: SITE_CONFIG.legalName,
      url: SITE_CONFIG.domain,
      telephone: SITE_CONFIG.phoneLandline,
      email: SITE_CONFIG.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${SITE_CONFIG.addressLine1}, ${SITE_CONFIG.addressLine2}`,
        addressLocality: 'South Jakarta',
        addressRegion: 'DKI Jakarta',
        postalCode: '12920',
        addressCountry: 'ID',
      },
      sameAs: [SITE_CONFIG.linkedin, SITE_CONFIG.instagram, SITE_CONFIG.threads],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactUsView />
    </>
  );
}
