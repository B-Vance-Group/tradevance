import type { Metadata } from 'next';
import { TradeToolsView } from '@/components/TradeToolsView';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Trade Tools — Load Calculator, CIF Estimator, RFQ Builder & Readiness Check',
  description:
    'Free B2B international trade tools by PT Tradevance Global Resources: Container & bulk load calculator, FOB/CFR/CIF cost estimator, printable Draft RFQ spec builder, supplier export readiness check, private FOB netback helper, and sourcing mandates.',
  alternates: { canonical: `${SITE_CONFIG.domain}/tools/` },
};

export default function ToolsPage() {
  return <TradeToolsView />;
}
