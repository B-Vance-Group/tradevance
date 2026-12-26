import type { Metadata } from 'next';
import { ContactView } from '@/components/ContactView';

export const metadata: Metadata = {
  title: 'Contact & Trade Inquiry',
  description:
    'Submit a structured B2B commodity trade inquiry or RFQ to PT Tradevance Global Resources in Jakarta. Direct WhatsApp (+62 819-1111-0339), Email (info@tradevance.id), and office contact details.',
};

export default function ContactPage() {
  return <ContactView />;
}
