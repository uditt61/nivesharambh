'use client';

import { useState } from 'react';
import type { LeadRecord } from '@/lib/leads-store';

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
      <div className="article-toolbar">
        <div className="filter-pills" role="group" aria-label="Filter leads by form type">
          {FILTER_TYPES.map((t) => (
            <button
              key={t.id}
              type="button"
              className={filter === t.id ? 'active' : ''}
              onClick={() => setFilter(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button type="button" className="btn btn-secondary" onClick={refresh} disabled={loading}>
          {loading ? 'Refreshing...' : `Refresh (${visibleLeads.length})`}
        </button>
      </div>

      <div
        style={{
          overflowX: 'auto',
          border: '1px solid var(--border)',
          borderRadius: '20px',
          background: '#fff',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '13.5px',
            minWidth: '760px',
          }}
        >
          <thead>
            <tr
              style={{
                background: 'var(--soft-sage)',
                color: 'var(--deep-green)',
                textAlign: 'left',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <th style={{ padding: '14px 16px' }}>Type</th>
              <th style={{ padding: '14px 16px' }}>Name</th>
              <th style={{ padding: '14px 16px' }}>Mobile</th>
              <th style={{ padding: '14px 16px' }}>Email</th>
              <th style={{ padding: '14px 16px' }}>City</th>
              <th style={{ padding: '14px 16px' }}>Topic / Goal</th>
              <th style={{ padding: '14px 16px' }}>Submitted</th>
            </tr>
          </thead>
          <tbody>
            {visibleLeads.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ padding: '36px 16px', textAlign: 'center', color: 'var(--muted)' }}>
                  No enquiries recorded yet for this filter. Submit any form on the site to see it
                  persisted here.
                </td>
              </tr>
            ) : (
              visibleLeads.map((lead) => (
                <tr key={lead.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '14px 16px' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: 'var(--soft-sage)',
                        color: 'var(--brand-green)',
                        fontSize: '11px',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                      }}
                    >
                      {lead.formType}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--deep-green)' }}>
                    {lead.fullName}
                  </td>
                  <td style={{ padding: '14px 16px' }}>{lead.mobile || '—'}</td>
                  <td style={{ padding: '14px 16px' }}>{lead.email || '—'}</td>
                  <td style={{ padding: '14px 16px' }}>{lead.city || '—'}</td>
                  <td style={{ padding: '14px 16px', color: 'var(--muted)' }}>
                    {lead.subject || '—'}
                  </td>
                  <td style={{ padding: '14px 16px', color: 'var(--muted)', whiteSpace: 'nowrap' }}>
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
