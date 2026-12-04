import type { Metadata } from 'next';
import { AdminRouteView } from '@/components/AdminRouteView';

export const metadata: Metadata = {
  title: 'Admin Login & Operations Desk',
  description:
    'Protected Nivesh Arambh admin workspace for managing enquiries, registration codes, contact details, and media.',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminRouteView defaultTab="leads" />;
}
