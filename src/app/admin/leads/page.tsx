import type { Metadata } from 'next';
import { AdminRouteView } from '@/components/AdminRouteView';

export const metadata: Metadata = {
  title: 'Enquiries & Leads Desk',
  description: 'Protected admin dashboard for reviewing captured enquiries and site settings.',
  robots: { index: false, follow: false },
};

export default function AdminLeadsPage() {
  return <AdminRouteView defaultTab="leads" />;
}
