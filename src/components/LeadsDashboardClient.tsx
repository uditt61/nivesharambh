'use client';

import { useState } from 'react';
import type { LeadRecord } from '@/lib/leads-store';
import { cn } from '@/lib/utils';

const FILTER_TYPES = [
  { id: 'all', label: 'All Enquiries' },
  { id: 'contact', label: 'Contact' },
  { id: 'sip', label: 'SIP' },
  { id: 'demat', label: 'Demat' },
  { id: 'refer', label: 'Refer & Earn' },
  { id: 'partner', label: 'MFD Partner' },
  { id: 'angel-one-ap', label: 'Angel One AP' },
  { id: 'career', label: 'Careers' },
];

export function LeadsDashboardClient({ initialLeads }: { initialLeads: LeadRecord[] }) {
  const [leads, setLeads] = useState<LeadRecord[]>(initialLeads);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  async function refresh() {
    setLoading(true);
    try {
      const res = await fetch('/api/leads', { cache: 'no-store' });
      const data = (await res.json()) as { leads?: LeadRecord[] };
      if (Array.isArray(data.leads)) {
        setLeads(data.leads);
      }
    } finally {
      setLoading(false);
    }
  }

  const visibleLeads =
    filter === 'all' ? leads : leads.filter((lead) => lead.formType === filter);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter leads by form type">
          {FILTER_TYPES.map((t) => (
            <button
              key={t.id}
              type="button"
              className={cn(
                'min-h-[42px] rounded-full border px-4 text-[12.5px] font-bold transition-all',
                filter === t.id
                  ? 'border-ink bg-ink text-white'
                  : 'border-border bg-white text-muted-ink hover:border-brand hover:text-ink'
              )}
              onClick={() => setFilter(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-border bg-white px-5 py-3 text-[14px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
          onClick={refresh}
          disabled={loading}
        >
          {loading ? 'Refreshing...' : `Refresh (${visibleLeads.length})`}
        </button>
      </div>

      <div className="overflow-x-auto rounded-[20px] border border-border bg-white shadow-xs">
        <table className="w-full min-w-[760px] border-collapse text-[13.5px]">
          <thead>
            <tr className="border-b border-border bg-soft-orange text-left text-ink">
              <th className="px-4 py-3.5">Type</th>
              <th className="px-4 py-3.5">Name</th>
              <th className="px-4 py-3.5">Mobile</th>
              <th className="px-4 py-3.5">Email</th>
              <th className="px-4 py-3.5">City</th>
              <th className="px-4 py-3.5">Topic / Goal</th>
              <th className="px-4 py-3.5">Submitted</th>
            </tr>
          </thead>
          <tbody>
            {visibleLeads.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-9 text-center text-muted-ink">
                  No enquiries recorded yet for this filter. Submit any form on the site to see it
                  persisted here.
                </td>
              </tr>
            ) : (
              visibleLeads.map((lead) => (
                <tr key={lead.id} className="border-b border-border last:border-b-0">
                  <td className="px-4 py-3.5">
                    <span className="inline-block rounded-full bg-soft-orange px-2.5 py-1 text-[11px] font-extrabold text-brand uppercase">
                      {lead.formType}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-bold text-ink">{lead.fullName}</td>
                  <td className="px-4 py-3.5">{lead.mobile || '\u2014'}</td>
                  <td className="px-4 py-3.5">{lead.email || '\u2014'}</td>
                  <td className="px-4 py-3.5">{lead.city || '\u2014'}</td>
                  <td className="px-4 py-3.5 text-muted-ink">{lead.subject || '\u2014'}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap text-muted-ink">
                    {new Date(lead.createdAt).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
