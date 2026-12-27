import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';

export const metadata: Metadata = {
  title: 'About & Governance',
  description:
    'Corporate profile, vision, mission, Good Corporate Governance principles, NIB, NPWP, and official KBLI business classifications of PT Tradevance Global Resources.',
  alternates: {
    canonical: '/about/',
  },
};

export default function AboutPage() {
  return <AboutView />;
}
