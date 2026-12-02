import { Suspense } from 'react';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { getLeads } from '@/lib/leads-store';
import { LeadsDashboardClient } from '@/components/LeadsDashboardClient';

export const metadata: Metadata = {
  title: 'Enquiries & Leads Desk',
  description: 'Internal Nivesh Arambh dashboard for reviewing captured website enquiries.',
};

async function LeadsLoader() {
  await connection();
  const leads = await getLeads();
  return <LeadsDashboardClient initialLeads={leads} />;
}

export default function AdminLeadsPage() {
  return (
    <main id="main" className="inner-main">
      <section className="page-hero" style={{ minHeight: 0, padding: '144px 0 54px' }}>
        <div className="container">
          <span className="page-kicker">Team &amp; Operations Desk</span>
          <h1 style={{ maxWidth: 'none', fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}>
            Submitted Enquiries &amp; <span className="serif">Leads.</span>
          </h1>
          <p className="page-hero-copy">
            Unified view of Contact, SIP, Demat, Refer &amp; Earn, MFD Partner, Angel One AP, and
            Career submissions captured via <code>POST /api/leads</code>.
          </p>
        </div>
      </section>

      <section className="inner-section" style={{ paddingTop: '48px' }}>
        <div className="container">
          <Suspense
            fallback={
              <div style={{ padding: '40px', textAlign: 'center', color: 'var(--muted)' }}>
                Loading recent enquiries...
              </div>
            }
          >
            <LeadsLoader />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
