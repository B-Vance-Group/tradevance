import type { Metadata } from 'next';
import { DivisionsView } from '@/components/DivisionsView';

export const metadata: Metadata = {
  title: 'Commodity Divisions',
  description:
    'Explore PT Tradevance Global Resources’ five sourcing mandates: Oil & Gas, Minerals & Metals, Biofuels & Renewables, Agricultural Commodities, and Strategic Industrial Resources.',
  alternates: {
    canonical: '/divisions/',
  },
};

export default function DivisionsPage() {
  return <DivisionsView />;
}
