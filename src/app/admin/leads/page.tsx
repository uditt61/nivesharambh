import type { Metadata } from 'next';
import { AdminRouteView } from '@/components/AdminRouteView';

export const metadata: Metadata = {
  title: 'Enquiries & Leads Desk',
  description: 'Protected admin dashboard for reviewing captured enquiries and site settings.',
};

export default function AdminLeadsPage() {
  return <AdminRouteView defaultTab="leads" />;
}
