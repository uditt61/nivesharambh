import { Suspense } from 'react';
import { connection } from 'next/server';
import { getLeads } from '@/lib/leads-store';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { readSiteSettingsUncached } from '@/lib/site-settings-store';
import { Header } from '@/components/Header';
import { AdminDashboardClient } from '@/components/AdminDashboardClient';
import { AdminLoginCard } from '@/components/AdminLoginCard';

type AdminTab = 'leads' | 'contact' | 'media' | 'angel-ap';

async function AdminGate({ defaultTab }: { defaultTab: AdminTab }) {
  await connection();
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return (
      <main id="main" className="min-h-screen w-full overflow-x-hidden bg-black">
        <AdminLoginCard fullScreen />
      </main>
    );
  }

  const [leads, settings] = await Promise.all([getLeads(), readSiteSettingsUncached()]);

  return (
    <>
      <Header />
      <main id="main" className="min-h-screen bg-[#f5f6fa] pt-[124px] pb-14 text-ink">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <AdminDashboardClient
            initialLeads={leads}
            initialSettings={settings}
            defaultTab={defaultTab}
          />
        </div>
      </main>
    </>
  );
}

export function AdminRouteView({ defaultTab = 'leads' }: { defaultTab?: AdminTab }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen w-full items-center justify-center bg-black text-sm font-medium text-white/60">
          Loading Admin Portal...
        </div>
      }
    >
      <AdminGate defaultTab={defaultTab} />
    </Suspense>
  );
}
