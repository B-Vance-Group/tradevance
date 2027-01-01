import type { Metadata } from 'next';
import { TradeGuidesView } from '@/components/TradeGuidesView';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Trade Guides — Incoterms FOB/CFR/CIF, Charcoal Export Docs & LC/Inspection',
  description:
    'Practical B2B international trade guides from PT Tradevance Global Resources: Incoterms 2020 responsibility matrix, coconut charcoal MSDS & self-heating rules, and LC at Sight vs TT independent inspection flows.',
  alternates: { canonical: `${SITE_CONFIG.domain}/guides/` },
};

export default function GuidesPage() {
  return <TradeGuidesView />;
}
