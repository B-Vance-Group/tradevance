import type { Metadata } from 'next';
import { CharcoalView } from '@/components/CharcoalView';

export const metadata: Metadata = {
  title: 'Charcoal & Carbon Products',
  description:
    'Strategic sourcing focus for Indonesian coconut shell charcoal briquettes, natural hardwood charcoal, activated carbon, and biochar—with disciplined qualification standards.',
  alternates: {
    canonical: '/charcoal/',
  },
};

export default function CharcoalPage() {
  return <CharcoalView />;
}
