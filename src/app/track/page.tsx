import type { Metadata } from 'next';
import { TrackView } from '@/components/TrackView';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Track Inquiry Reference ID — PT Tradevance Global Resources',
  description:
    'Check your Tradevance TVG reference ID status privately and review our five-stage inquiry, KYB verification, and commercial workflow.',
  alternates: { canonical: `${SITE_CONFIG.domain}/track/` },
};

export default function TrackPage() {
  return <TrackView />;
}
