import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CatalogView } from '@/components/CatalogView';
import { SITE_CONFIG } from '@/lib/config';
import { CATALOG_FAQS, COMMODITY_CATALOG } from '@/lib/commodityCatalog';

export const metadata: Metadata = {
  title: 'Global Commodity & HS-Code Sourcing Index — B2B Export-Import Catalog',
  description:
    'Search 46 B2B industrial commodities across 8 global sectors by HS code, technical specifications, origin/demand hubs, and compliance docs. Submit RFQs, register supply, estimate CIF freight, or bridge into Tradevance OS.',
  keywords: [
    'HS code commodity catalog',
    'global B2B sourcing index',
    'Indonesian export commodities',
    'coconut charcoal briquettes HS 4402',
    'used cooking oil HS 1518 UCO',
    'thermal coal HS 2701 exporter',
    'silica sand HS 2505 supplier',
    'nickel MHP ferronickel HS 7202',
    'activated carbon HS 3802',
    'Tradevance Global Resources',
    'Tradevance OS',
  ],
  alternates: { canonical: `${SITE_CONFIG.domain}/catalog/` },
  openGraph: {
    title: 'Global Commodity & HS-Code Sourcing Index | Tradevance',
    description:
      '46 HS-indexed commodities across Energy, Minerals, Biofuels, Charcoal & Carbon, Agri, Chemicals, Industrial Materials, and Packaging.',
    url: `${SITE_CONFIG.domain}/catalog/`,
    siteName: SITE_CONFIG.legalName,
    type: 'website',
  },
};

export default function CatalogPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_CONFIG.domain}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Global Commodity & HS-Code Index',
            item: `${SITE_CONFIG.domain}/catalog/`,
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'Global Commodity & HS-Code Sourcing Index',
        url: `${SITE_CONFIG.domain}/catalog/`,
        description:
          'Structured B2B export-import sourcing directory indexed by HS code, indicative technical specs, required documentation, and global shipping corridors.',
        provider: {
          '@type': 'Organization',
          name: SITE_CONFIG.legalName,
          url: SITE_CONFIG.domain,
        },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: COMMODITY_CATALOG.length,
          itemListElement: COMMODITY_CATALOG.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${item.name.en} (HS ${item.hsCode})`,
            url: `${SITE_CONFIG.domain}/catalog/?item=${item.id}`,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: CATALOG_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q.en,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a.en,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<div style={{ minHeight: '70vh' }} />}>
        <CatalogView />
      </Suspense>
    </>
  );
}
