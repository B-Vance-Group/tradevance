import type { Metadata } from 'next';
import { AdminDashboardView } from '@/components/AdminDashboardView';

export const metadata: Metadata = {
  title: 'Internal Inquiry CRM',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminDashboardView />;
}
