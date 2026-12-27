import type { Metadata } from 'next';
import { ProcessView } from '@/components/ProcessView';

export const metadata: Metadata = {
  title: 'Procurement, Process & Compliance',
  description:
    'Explore PT Tradevance Global Resources’ 7-stage trading workflow, procurement solutions, supplier qualification controls, and conditional commercial framework.',
  alternates: {
    canonical: '/process/',
  },
};

export default function ProcessPage() {
  return <ProcessView />;
}
