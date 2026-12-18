'use client';

import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowDown,
  ArrowUp,
  Download,
  ExternalLink,
  Eye,
  ImagePlus,
  Inbox,
  LogOut,
  Phone,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Share2,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import type { LeadRecord } from '@/lib/leads-store';
import {
  DEFAULT_ABOUT_GALLERY,
  DEFAULT_SITE_SETTINGS,
  type SiteSettings,
} from '@/data/site-defaults';
import { cn } from '@/lib/utils';

type AdminTab = 'leads' | 'contact' | 'media' | 'angel-ap';

const FILTER_TYPES = [
  { id: 'all', label: 'All Enquiries' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'sip', label: 'SIP' },
  { id: 'demat', label: 'Demat' },
  { id: 'refer', label: 'Refer & Earn' },
  { id: 'partner', label: 'MFD Partner' },
  { id: 'angel-one-ap', label: 'Angel One AP' },
  { id: 'career', label: 'Careers' },
];

const inputClass =
  'min-h-[44px] w-full rounded-[10px] border border-hairline bg-white px-3.5 py-2 text-[14px] text-ink focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none';

export function AdminDashboardClient({
  initialLeads,
  initialSettings,
  defaultTab = 'leads',
}: {
  initialLeads: LeadRecord[];
  initialSettings: SiteSettings;
  defaultTab?: AdminTab;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>(defaultTab);
  const [notice, setNotice] = useState<{ text: string; isError?: boolean } | null>(null);

  // ── Leads State ───────────────────────────────────────────────────────────
  const [leads, setLeads] = useState<LeadRecord[]>(initialLeads);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);

  // ── Settings State ────────────────────────────────────────────────────────
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [savingSettings, setSavingSettings] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [uploadingFounder, setUploadingFounder] = useState(false);

  function showNotice(text: string, isError = false) {
    setNotice({ text, isError });
    setTimeout(() => {
      setNotice((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  }

  async function handleSignOut() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.refresh();
  }

  // ── Leads Handlers ────────────────────────────────────────────────────────
  async function refreshLeads() {
    setLoadingLeads(true);
    try {
      const res = await fetch('/api/leads', { cache: 'no-store' });
      if (res.status === 401) {
        router.refresh();
        return;
      }
      const data = (await res.json()) as { leads?: LeadRecord[] };
      if (Array.isArray(data.leads)) {
        setLeads(data.leads);
        showNotice(`Refreshed ${data.leads.length} enquiries.`);
      }
    } finally {
      setLoadingLeads(false);
    }
  }

  async function handleDeleteLead(id: string) {
    try {
      const res = await fetch(`/api/leads?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Delete failed');
      setLeads((prev) => prev.filter((item) => item.id !== id));
      if (selectedLead?.id === id) setSelectedLead(null);
      showNotice('Enquiry removed.');
    } catch {
      showNotice('Could not remove enquiry.', true);
    }
  }

  const visibleLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchType = filter === 'all' || lead.formType === filter;
      const matchSearch =
        !q ||
        lead.fullName.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.mobile.toLowerCase().includes(q) ||
        lead.city.toLowerCase().includes(q) ||
        lead.subject.toLowerCase().includes(q);
      return matchType && matchSearch;
    });
  }, [leads, filter, searchQuery]);

  function exportCsv() {
    const headers = ['ID', 'Type', 'Name', 'Mobile', 'Email', 'City', 'Subject/Goal', 'Submitted'];
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = visibleLeads.map((l) =>
      [l.id, l.formType, l.fullName, l.mobile, l.email, l.city, l.subject, l.createdAt]
        .map((c) => esc(String(c || '')))
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nivesh-arambh-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ── Settings Handlers ─────────────────────────────────────────────────────
  async function persistSettings(nextSettings: SiteSettings) {
    setSavingSettings(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextSettings),
      });
      const json = (await res.json()) as {
        success?: boolean;
        message?: string;
        settings?: SiteSettings;
      };
      if (!res.ok || !json.success || !json.settings) {
        throw new Error(json.message || 'Failed to save changes.');
      }
      setSettings(json.settings);
      showNotice(json.message || 'Changes saved and published live.');
      router.refresh();
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Unable to save settings.', true);
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleSaveContactForm(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await persistSettings(settings);
  }

  async function uploadSingleFile(file: File): Promise<string> {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    const json = (await res.json()) as { success?: boolean; url?: string; message?: string };
    if (!res.ok || !json.success || !json.url) {
      throw new Error(json.message || `Failed to upload ${file.name}`);
    }
    return json.url;
  }

  async function handleGalleryUpload(e: ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadingGallery(true);
    try {
      const uploadedItems: { src: string; alt: string }[] = [];
      for (const file of Array.from(files)) {
        const url = await uploadSingleFile(file);
        const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
        uploadedItems.push({
          src: url,
          alt: cleanName || 'Nivesharambh Office Space',
        });
      }
      const next = {
        ...settings,
        aboutGallery: [...settings.aboutGallery, ...uploadedItems].slice(0, 18),
      };
      await persistSettings(next);
      showNotice(`Uploaded ${uploadedItems.length} About gallery image(s).`);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Image upload failed.', true);
    } finally {
      setUploadingGallery(false);
      e.target.value = '';
    }
  }

  async function handleFounderUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingFounder(true);
    try {
      const url = await uploadSingleFile(file);
      const next = { ...settings, founderImage: url };
      await persistSettings(next);
      showNotice('About portrait image updated and saved.');
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Portrait upload failed.', true);
    } finally {
      setUploadingFounder(false);
      e.target.value = '';
    }
  }

  function moveGalleryItem(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= settings.aboutGallery.length) return;
    const copy = [...settings.aboutGallery];
    const [picked] = copy.splice(index, 1);
    copy.splice(target, 0, picked);
    setSettings({ ...settings, aboutGallery: copy });
  }

  function removeGalleryItem(index: number) {
    if (settings.aboutGallery.length <= 1) {
      showNotice('Keep at least one image in the About showcase gallery.', true);
      return;
    }
    const copy = settings.aboutGallery.filter((_, idx) => idx !== index);
    setSettings({ ...settings, aboutGallery: copy });
  }

  const counts = useMemo(() => {
    const c = { total: leads.length, contact: 0, dematSip: 0, partnersRefer: 0, careers: 0 };
    for (const l of leads) {
      if (l.formType === 'contact') c.contact++;
      else if (l.formType === 'demat' || l.formType === 'sip') c.dematSip++;
      else if (l.formType === 'refer' || l.formType === 'partner' || l.formType === 'angel-one-ap')
        c.partnersRefer++;
      else if (l.formType === 'career') c.careers++;
    }
    return c;
  }, [leads]);

  return (
    <div className="space-y-6">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-white p-4 shadow-xs">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'leads'}
            onClick={() => setTab('leads')}
            className={cn(
              'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13.5px] font-bold transition-colors',
              tab === 'leads'
                ? 'bg-ink text-white'
                : 'bg-ivory text-muted-ink hover:bg-soft-orange hover:text-ink'
            )}
          >
            <Inbox className="h-4 w-4" aria-hidden />
            Enquiries &amp; Leads ({leads.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'contact'}
            onClick={() => setTab('contact')}
            className={cn(
              'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13.5px] font-bold transition-colors',
              tab === 'contact'
                ? 'bg-ink text-white'
                : 'bg-ivory text-muted-ink hover:bg-soft-orange hover:text-ink'
            )}
          >
            <Phone className="h-4 w-4" aria-hidden />
            Contact &amp; Social Links
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'media'}
            onClick={() => setTab('media')}
            className={cn(
              'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13.5px] font-bold transition-colors',
              tab === 'media'
                ? 'bg-ink text-white'
                : 'bg-ivory text-muted-ink hover:bg-soft-orange hover:text-ink'
            )}
          >
            <ImagePlus className="h-4 w-4" aria-hidden />
            About Page Images ({settings.aboutGallery.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'angel-ap'}
            onClick={() => setTab('angel-ap')}
            className={cn(
              'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13.5px] font-bold transition-colors',
              tab === 'angel-ap'
                ? 'bg-ink text-white'
                : 'bg-ivory text-muted-ink hover:bg-soft-orange hover:text-ink'
            )}
          >
            <ShieldCheck className="h-4 w-4" aria-hidden />
            Angel One AP &amp; Reg Codes
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/about-nivesh-arambh"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3.5 py-2 text-[13px] font-bold text-ink hover:border-brand hover:text-brand"
          >
            Preview Site <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50/70 px-4 py-2 text-[13px] font-bold text-red-700 transition-colors hover:border-red-300 hover:bg-red-100"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden />
            Logout
          </button>
        </div>
      </div>

      {notice && (
        <div
          role="status"
          className={cn(
            'rounded-xl border px-4 py-3 text-[13.5px] font-semibold',
            notice.isError
              ? 'border-red-200 bg-red-50 text-red-700'
              : 'border-brand/30 bg-soft-orange text-ink'
          )}
        >
          {notice.text}
        </div>
      )}

      {/* TAB 1: ENQUIRIES & LEADS */}
      {tab === 'leads' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { label: 'Total Enquiries', val: counts.total },
              { label: 'Contact Us', val: counts.contact },
              { label: 'Demat & SIP', val: counts.dematSip },
              { label: 'Refer & Partner', val: counts.partnersRefer },
              { label: 'Careers', val: counts.careers },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-border bg-white p-4.5">
                <span className="block text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">
                  {stat.label}
                </span>
                <strong className="mt-1.5 block text-[28px] font-extrabold text-ink">
                  {stat.val}
                </strong>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter leads by type">
              {FILTER_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={cn(
                    'min-h-[40px] rounded-full border px-3.5 text-[12.5px] font-bold transition-all',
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

            <div className="flex flex-wrap items-center gap-2.5">
              <label className="relative block w-60">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-ink" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, phone, city..."
                  className="h-10 w-full rounded-full border border-border bg-white pr-3.5 pl-9.5 text-[13px] text-ink focus:border-brand focus:outline-none"
                />
              </label>

              <button
                type="button"
                onClick={exportCsv}
                disabled={visibleLeads.length === 0}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-white px-4 text-[13px] font-bold text-ink hover:border-brand hover:text-brand disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" aria-hidden />
                Export CSV
              </button>

              <button
                type="button"
                onClick={refreshLeads}
                disabled={loadingLeads}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-ink px-4 text-[13px] font-bold text-white hover:bg-brand disabled:opacity-60"
              >
                <RefreshCw
                  className={cn('h-3.5 w-3.5', loadingLeads && 'animate-spin')}
                  aria-hidden
                />
                {loadingLeads ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-[20px] border border-border bg-white shadow-xs">
            <table className="w-full min-w-[820px] border-collapse text-[13.5px]">
              <thead>
                <tr className="border-b border-border bg-soft-orange text-left text-ink">
                  <th className="px-4 py-3.5">Source</th>
                  <th className="px-4 py-3.5">Name</th>
                  <th className="px-4 py-3.5">Mobile</th>
                  <th className="px-4 py-3.5">Email</th>
                  <th className="px-4 py-3.5">City</th>
                  <th className="px-4 py-3.5">Topic / Goal</th>
                  <th className="px-4 py-3.5">Submitted</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleLeads.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-10 text-center text-muted-ink">
                      No enquiries found for this filter.
                    </td>
                  </tr>
                ) : (
                  visibleLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="border-b border-border transition-colors last:border-b-0 hover:bg-ivory/60"
                    >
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
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedLead(lead)}
                            className="inline-flex items-center gap-1 rounded-lg border border-border bg-white px-2.5 py-1.5 text-[12px] font-bold text-ink hover:border-brand hover:text-brand"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden />
                            View
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteLead(lead.id)}
                            aria-label={`Delete enquiry from ${lead.fullName}`}
                            className="inline-flex items-center rounded-lg border border-border bg-white p-1.5 text-muted-ink hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: CONTACT & SOCIAL LINKS */}
      {tab === 'contact' && (
        <form onSubmit={handleSaveContactForm} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-white p-6.5 sm:p-8">
            <span className="text-[11px] font-extrabold tracking-[0.14em] text-brand uppercase">
              Office &amp; Direct Contact
            </span>
            <h2 className="mt-1 mb-5 text-[22px] font-bold text-ink">
              Address, Phone &amp; Email
            </h2>

            <div className="grid gap-4">
              <div className="grid gap-1.5">
                <label htmlFor="set-address" className="text-[12.5px] font-bold text-ink">
                  Office Address
                </label>
                <textarea
                  id="set-address"
                  rows={3}
                  value={settings.officeAddress}
                  onChange={(e) => setSettings({ ...settings, officeAddress: e.target.value })}
                  className={`${inputClass} min-h-[90px] resize-y`}
                  required
                />
              </div>

              <div className="grid gap-1.5">
                <label htmlFor="set-maps-url" className="text-[12.5px] font-bold text-ink">
                  Google Maps Business Profile URL
                </label>
                <input
                  id="set-maps-url"
                  type="url"
                  value={settings.googleMapsUrl}
                  onChange={(e) => setSettings({ ...settings, googleMapsUrl: e.target.value })}
                  placeholder="https://maps.app.goo.gl/..."
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <label htmlFor="set-phone" className="text-[12.5px] font-bold text-ink">
                    Display Phone Number
                  </label>
                  <input
                    id="set-phone"
                    type="text"
                    value={settings.phone}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        phone: e.target.value,
                        phoneRaw: e.target.value.replace(/[^\d+]/g, ''),
                      })
                    }
                    placeholder="+91 98110 45678"
                    className={inputClass}
                    required
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="set-phone-raw" className="text-[12.5px] font-bold text-ink">
                    Dial Link Number (`tel:`)
                  </label>
                  <input
                    id="set-phone-raw"
                    type="text"
                    value={settings.phoneRaw}
                    onChange={(e) => setSettings({ ...settings, phoneRaw: e.target.value })}
                    placeholder="+919811045678"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <label htmlFor="set-email" className="text-[12.5px] font-bold text-ink">
                    Official Email Address
                  </label>
                  <input
                    id="set-email"
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    placeholder="hello@nivesharambh.com"
                    className={inputClass}
                    required
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="set-hours" className="text-[12.5px] font-bold text-ink">
                    Consultation Hours
                  </label>
                  <input
                    id="set-hours"
                    type="text"
                    value={settings.officeHours}
                    onChange={(e) => setSettings({ ...settings, officeHours: e.target.value })}
                    placeholder="Mon – Sat • 10:00 AM – 6:30 PM IST"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-border pt-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <label htmlFor="set-founder" className="text-[12.5px] font-bold text-ink">
                    Founder Name
                  </label>
                  <input
                    id="set-founder"
                    type="text"
                    value={settings.founderName}
                    onChange={(e) => setSettings({ ...settings, founderName: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="set-arn" className="text-[12.5px] font-bold text-ink">
                    AMFI ARN Label
                  </label>
                  <input
                    id="set-arn"
                    type="text"
                    value={settings.arnNumber}
                    onChange={(e) => setSettings({ ...settings, arnNumber: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-border bg-white p-6.5 sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.14em] text-brand uppercase">
                <Share2 className="h-3.5 w-3.5" aria-hidden />
                Social Media Platforms
              </span>
              <h2 className="mt-1 mb-5 text-[22px] font-bold text-ink">Social Links</h2>

              <div className="grid gap-4">
                <div className="grid gap-1.5">
                  <label htmlFor="soc-wa" className="text-[12.5px] font-bold text-ink">
                    WhatsApp Link
                  </label>
                  <input
                    id="soc-wa"
                    type="url"
                    value={settings.social.whatsapp}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        social: { ...settings.social, whatsapp: e.target.value },
                      })
                    }
                    placeholder="https://wa.me/919811045678"
                    className={inputClass}
                  />
                </div>

                <div className="grid gap-1.5">
                  <label htmlFor="soc-fb" className="text-[12.5px] font-bold text-ink">
                    Facebook Page URL
                  </label>
                  <input
                    id="soc-fb"
                    type="url"
                    value={settings.social.facebook}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        social: { ...settings.social, facebook: e.target.value },
                      })
                    }
                    placeholder="https://www.facebook.com/..."
                    className={inputClass}
                  />
                </div>

                <div className="grid gap-1.5">
                  <label htmlFor="soc-x" className="text-[12.5px] font-bold text-ink">
                    X (Twitter) Profile URL
                  </label>
                  <input
                    id="soc-x"
                    type="url"
                    value={settings.social.x}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        social: { ...settings.social, x: e.target.value },
                      })
                    }
                    placeholder="https://x.com/nivesharambh"
                    className={inputClass}
                  />
                </div>

                <div className="grid gap-1.5">
                  <label htmlFor="soc-li" className="text-[12.5px] font-bold text-ink">
                    LinkedIn URL
                  </label>
                  <input
                    id="soc-li"
                    type="url"
                    value={settings.social.linkedin}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        social: { ...settings.social, linkedin: e.target.value },
                      })
                    }
                    placeholder="https://www.linkedin.com/company/..."
                    className={inputClass}
                  />
                </div>

                <div className="grid gap-1.5">
                  <label htmlFor="soc-ig" className="text-[12.5px] font-bold text-ink">
                    Instagram URL
                  </label>
                  <input
                    id="soc-ig"
                    type="url"
                    value={settings.social.instagram}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        social: { ...settings.social, instagram: e.target.value },
                      })
                    }
                    placeholder="https://www.instagram.com/..."
                    className={inputClass}
                  />
                </div>

                <div className="grid gap-1.5">
                  <label htmlFor="soc-yt" className="text-[12.5px] font-bold text-ink">
                    YouTube URL
                  </label>
                  <input
                    id="soc-yt"
                    type="url"
                    value={settings.social.youtube}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        social: { ...settings.social, youtube: e.target.value },
                      })
                    }
                    placeholder="https://www.youtube.com/@..."
                    className={inputClass}
                  />
                </div>
              </div>
              <p className="mt-3 text-[12px] text-muted-ink">
                Leave any social link blank to hide that icon from the footer automatically.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <button
                type="button"
                onClick={() =>
                  setSettings({
                    ...settings,
                    phone: DEFAULT_SITE_SETTINGS.phone,
                    phoneRaw: DEFAULT_SITE_SETTINGS.phoneRaw,
                    email: DEFAULT_SITE_SETTINGS.email,
                    officeAddress: DEFAULT_SITE_SETTINGS.officeAddress,
                    googleMapsUrl: DEFAULT_SITE_SETTINGS.googleMapsUrl,
                    officeHours: DEFAULT_SITE_SETTINGS.officeHours,
                    social: DEFAULT_SITE_SETTINGS.social,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-border px-4 py-2.5 text-[13px] font-bold text-muted-ink hover:border-ink hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                Restore Defaults
              </button>

              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-brand-hover disabled:opacity-60"
              >
                <Save className="h-4 w-4" aria-hidden />
                {savingSettings ? 'Saving...' : 'Save Contact & Social Links'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* TAB 4: ANGEL ONE AP & REGISTRATION CODES */}
      {tab === 'angel-ap' && (
        <form onSubmit={handleSaveContactForm} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-white p-6.5 sm:p-8">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.14em] text-brand uppercase">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                  Statutory Registration Codes
                </span>
                <h2 className="mt-1 text-[22px] font-bold text-ink">
                  ARN &amp; Exchange AP Codes
                </h2>
              </div>
              <Link
                href="/angel-one-authorised-person"
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-ivory px-3.5 py-2 text-[12.5px] font-bold text-ink hover:border-brand hover:text-brand"
              >
                Preview AP Page <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            <div className="grid gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <label htmlFor="ap-arn" className="text-[12.5px] font-bold text-ink">
                    AMFI ARN Number
                  </label>
                  <input
                    id="ap-arn"
                    type="text"
                    value={settings.arnNumber}
                    onChange={(e) => setSettings({ ...settings, arnNumber: e.target.value })}
                    placeholder="ARN-DIPTESH TIWARI-151993"
                    className={inputClass}
                    required
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="ap-nse" className="text-[12.5px] font-bold text-ink">
                    NSE Registration Code
                  </label>
                  <input
                    id="ap-nse"
                    type="text"
                    value={settings.angelOneAp.nseCode}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        angelOneAp: { ...settings.angelOneAp, nseCode: e.target.value },
                      })
                    }
                    placeholder="AP0397110031"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <label htmlFor="ap-bse" className="text-[12.5px] font-bold text-ink">
                    BSE CM Registration Code
                  </label>
                  <input
                    id="ap-bse"
                    type="text"
                    value={settings.angelOneAp.bseCode}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        angelOneAp: { ...settings.angelOneAp, bseCode: e.target.value },
                      })
                    }
                    placeholder="BSE -AP0106120140460"
                    className={inputClass}
                    required
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="ap-mcx" className="text-[12.5px] font-bold text-ink">
                    MCX Registration Code
                  </label>
                  <input
                    id="ap-mcx"
                    type="text"
                    value={settings.angelOneAp.mcxCode}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        angelOneAp: { ...settings.angelOneAp, mcxCode: e.target.value },
                      })
                    }
                    placeholder="MCX/AP/59808"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-border pt-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <label htmlFor="ap-company" className="text-[12.5px] font-bold text-ink">
                    Header Firm Name (Uppercase)
                  </label>
                  <input
                    id="ap-company"
                    type="text"
                    value={settings.angelOneAp.companyName}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        angelOneAp: { ...settings.angelOneAp, companyName: e.target.value },
                      })
                    }
                    placeholder="NIVESHARAMBH"
                    className={inputClass}
                    required
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="ap-display" className="text-[12.5px] font-bold text-ink">
                    Display Name (Copy &amp; Footer)
                  </label>
                  <input
                    id="ap-display"
                    type="text"
                    value={settings.angelOneAp.displayName}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        angelOneAp: { ...settings.angelOneAp, displayName: e.target.value },
                      })
                    }
                    placeholder="Nivesharambh"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-1.5">
                <label htmlFor="ap-disclosure-note" className="text-[12.5px] font-bold text-ink">
                  Authorised Person Disclosure Note
                </label>
                <textarea
                  id="ap-disclosure-note"
                  rows={3}
                  value={settings.angelOneAp.partnerDisclosure}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      angelOneAp: { ...settings.angelOneAp, partnerDisclosure: e.target.value },
                    })
                  }
                  className={`${inputClass} min-h-[84px] resize-y`}
                  required
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-border bg-white p-6.5 sm:p-8">
            <div className="grid gap-4">
              <div>
                <span className="text-[11px] font-extrabold tracking-[0.14em] text-brand uppercase">
                  Page Copy &amp; CTAs
                </span>
                <h2 className="mt-1 mb-4 text-[22px] font-bold text-ink">
                  Hero &amp; Connect Banner Details
                </h2>
              </div>

              <div className="grid gap-1.5">
                <label htmlFor="ap-kicker" className="text-[12.5px] font-bold text-ink">
                  Hero Kicker Badge
                </label>
                <input
                  id="ap-kicker"
                  type="text"
                  value={settings.angelOneAp.heroKicker}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      angelOneAp: { ...settings.angelOneAp, heroKicker: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <label htmlFor="ap-h1-prefix" className="text-[12.5px] font-bold text-ink">
                    Hero Title (Main Text)
                  </label>
                  <input
                    id="ap-h1-prefix"
                    type="text"
                    value={settings.angelOneAp.heroTitlePrefix}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        angelOneAp: { ...settings.angelOneAp, heroTitlePrefix: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="ap-h1-hi" className="text-[12.5px] font-bold text-ink">
                    Hero Title (Blue Highlight)
                  </label>
                  <input
                    id="ap-h1-hi"
                    type="text"
                    value={settings.angelOneAp.heroTitleHighlight}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        angelOneAp: {
                          ...settings.angelOneAp,
                          heroTitleHighlight: e.target.value,
                        },
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-1.5">
                <label htmlFor="ap-sub" className="text-[12.5px] font-bold text-ink">
                  Hero Subtitle
                </label>
                <textarea
                  id="ap-sub"
                  rows={3}
                  value={settings.angelOneAp.heroSubtitle}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      angelOneAp: { ...settings.angelOneAp, heroSubtitle: e.target.value },
                    })
                  }
                  className={`${inputClass} min-h-[82px] resize-y`}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-border pt-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <label htmlFor="ap-connect-title" className="text-[12.5px] font-bold text-ink">
                    Connect Banner Heading
                  </label>
                  <input
                    id="ap-connect-title"
                    type="text"
                    value={settings.angelOneAp.connectHeadline}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        angelOneAp: { ...settings.angelOneAp, connectHeadline: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div className="grid gap-1.5">
                  <label htmlFor="ap-connect-sub" className="text-[12.5px] font-bold text-ink">
                    Connect Banner Subtext
                  </label>
                  <input
                    id="ap-connect-sub"
                    type="text"
                    value={settings.angelOneAp.connectSubtext}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        angelOneAp: { ...settings.angelOneAp, connectSubtext: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <button
                type="button"
                onClick={() =>
                  setSettings({
                    ...settings,
                    arnNumber: DEFAULT_SITE_SETTINGS.arnNumber,
                    angelOneAp: DEFAULT_SITE_SETTINGS.angelOneAp,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-border px-4 py-2.5 text-[13px] font-bold text-muted-ink hover:border-ink hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                Restore AP Defaults
              </button>

              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-brand-hover disabled:opacity-60"
              >
                <Save className="h-4 w-4" aria-hidden />
                {savingSettings ? 'Saving...' : 'Save AP Details & Codes'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* TAB 3: ABOUT PAGE IMAGES */}
      {tab === 'media' && (
        <div className="space-y-6">
          {/* Founder Portrait Upload */}
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-border bg-white p-6.5 sm:p-8">
            <div className="flex items-center gap-5">
              <img
                src={settings.founderImage}
                alt={settings.founderName}
                className="h-24 w-20 rounded-2xl border border-border object-cover"
              />
              <div>
                <span className="text-[11px] font-extrabold tracking-[0.14em] text-brand uppercase">
                  Editorial Portrait
                </span>
                <h2 className="text-[20px] font-bold text-ink">About &amp; Founder Section Photo</h2>
                <p className="mt-1 max-w-md text-[13px] text-muted-ink">
                  Shown beside the philosophy section on both the Home page and About Us page.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-ink px-4.5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-brand">
                <ImagePlus className="h-4 w-4" aria-hidden />
                {uploadingFounder ? 'Uploading...' : 'Upload Portrait'}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFounderUpload}
                  disabled={uploadingFounder}
                  className="sr-only"
                />
              </label>

              {settings.founderImage !== DEFAULT_SITE_SETTINGS.founderImage && (
                <button
                  type="button"
                  onClick={() =>
                    persistSettings({
                      ...settings,
                      founderImage: DEFAULT_SITE_SETTINGS.founderImage,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border px-4 py-2.5 text-[13px] font-bold text-muted-ink hover:border-ink hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                  Reset Portrait
                </button>
              )}
            </div>
          </div>

          {/* TiltedGridHero About Gallery */}
          <div className="rounded-3xl border border-border bg-white p-6.5 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-extrabold tracking-[0.14em] text-brand uppercase">
                  About Us &bull; &ldquo;A Closer Look Inside&rdquo;
                </span>
                <h2 className="mt-1 text-[22px] font-bold text-ink">
                  About Showcase Gallery ({settings.aboutGallery.length} Photos)
                </h2>
                <p className="mt-1 text-[13.5px] text-muted-ink">
                  Upload photos from your computer—images are automatically resized and optimized
                  for the 3D curved showcase on `/about`.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand px-5 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-brand-hover">
                  <ImagePlus className="h-4 w-4" aria-hidden />
                  {uploadingGallery ? 'Uploading...' : 'Upload Gallery Photos'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handleGalleryUpload}
                    disabled={uploadingGallery}
                    className="sr-only"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => setSettings({ ...settings, aboutGallery: DEFAULT_ABOUT_GALLERY })}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border px-4 py-3 text-[13px] font-bold text-muted-ink hover:border-ink hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                  Defaults
                </button>

                <button
                  type="button"
                  disabled={savingSettings}
                  onClick={() => persistSettings(settings)}
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-brand disabled:opacity-60"
                >
                  <Save className="h-4 w-4" aria-hidden />
                  {savingSettings ? 'Saving...' : 'Save Gallery'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {settings.aboutGallery.map((img, idx) => (
                <div
                  key={`${img.src}-${idx}`}
                  className="flex flex-col overflow-hidden rounded-2xl border border-border bg-ivory"
                >
                  <div className="relative aspect-video overflow-hidden bg-peach">
                    <img src={img.src} alt={img.alt} className="h-full w-full object-cover" />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
                      #{idx + 1}
                    </span>
                  </div>
                  <div className="flex flex-col gap-3 p-4">
                    <input
                      type="text"
                      value={img.alt}
                      onChange={(e) => {
                        const copy = [...settings.aboutGallery];
                        copy[idx] = { ...copy[idx], alt: e.target.value };
                        setSettings({ ...settings, aboutGallery: copy });
                      }}
                      placeholder="Image caption / alt text"
                      aria-label={`Caption for image ${idx + 1}`}
                      className="h-9.5 w-full rounded-lg border border-hairline bg-white px-3 text-[13px] text-ink focus:border-brand focus:outline-none"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => moveGalleryItem(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Move earlier"
                          className="rounded-lg border border-border bg-white p-1.5 text-ink hover:border-brand disabled:opacity-35"
                        >
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveGalleryItem(idx, 1)}
                          disabled={idx === settings.aboutGallery.length - 1}
                          aria-label="Move later"
                          className="rounded-lg border border-border bg-white p-1.5 text-ink hover:border-brand disabled:opacity-35"
                        >
                          <ArrowDown className="h-3.5 w-3.5" aria-hidden />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeGalleryItem(idx)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-white px-2.5 py-1.5 text-[12px] font-bold text-red-700 hover:border-red-300 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* LEAD PAYLOAD INSPECTOR MODAL */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-[1600] flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Enquiry full details"
          onClick={() => setSelectedLead(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-border bg-white p-6.5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="inline-block rounded-full bg-soft-orange px-2.5 py-1 text-[11px] font-extrabold text-brand uppercase">
                  {selectedLead.formType}
                </span>
                <h3 className="mt-2 text-[22px] font-bold text-ink">{selectedLead.fullName}</h3>
                <p className="text-[12.5px] text-muted-ink">
                  Submitted{' '}
                  {new Date(selectedLead.createdAt).toLocaleString('en-IN', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                aria-label="Close modal"
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-ink hover:bg-soft-orange"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <dl className="divide-y divide-border text-[13.5px]">
              <div className="grid grid-cols-[120px_1fr] gap-3 py-2.5">
                <dt className="font-semibold text-muted-ink">Mobile</dt>
                <dd className="font-bold text-ink">{selectedLead.mobile || '\u2014'}</dd>
              </div>
              <div className="grid grid-cols-[120px_1fr] gap-3 py-2.5">
                <dt className="font-semibold text-muted-ink">Email</dt>
                <dd className="font-bold text-ink">{selectedLead.email || '\u2014'}</dd>
              </div>
              <div className="grid grid-cols-[120px_1fr] gap-3 py-2.5">
                <dt className="font-semibold text-muted-ink">City</dt>
                <dd className="text-ink">{selectedLead.city || '\u2014'}</dd>
              </div>
              <div className="grid grid-cols-[120px_1fr] gap-3 py-2.5">
                <dt className="font-semibold text-muted-ink">Topic / Goal</dt>
                <dd className="text-ink">{selectedLead.subject || '\u2014'}</dd>
              </div>
              {Object.entries(selectedLead.payload || {}).map(([key, val]) => (
                <div key={key} className="grid grid-cols-[120px_1fr] gap-3 py-2.5">
                  <dt className="font-semibold text-muted-ink">{key}</dt>
                  <dd className="break-words text-ink">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
