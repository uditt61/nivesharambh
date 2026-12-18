'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import {
  ArrowUpRight,
  BarChart3,
  Database,
  Folder,
  Info,
  LayoutDashboard,
  Mail,
  MessageSquare,
  Plus,
  Search,
  Settings,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface TabConfig {
  id: 'dashboard' | 'management' | 'threads' | 'resources';
  label: string;
  icon: LucideIcon;
  badge?: string;
  header: string;
  description: string;
}

const TABS: TabConfig[] = [
  {
    id: 'dashboard',
    label: 'Overview',
    icon: LayoutDashboard,
    header: 'Portfolio Health',
    description: 'SIP consistency and goal-alignment summary.',
  },
  {
    id: 'management',
    label: 'Wealth Desk',
    icon: Users,
    header: 'Service Pillars',
    description: 'Coordinated solutions across life stages.',
    badge: '10',
  },
  {
    id: 'threads',
    label: 'Workflows',
    icon: MessageSquare,
    header: 'Client Actions',
    description: 'Quick onboarding and portfolio planning.',
    badge: '12',
  },
  {
    id: 'resources',
    label: 'Vault',
    icon: Folder,
    header: 'Client Statements',
    description: 'Tax reports, SIP mandates & policy logs.',
  },
];

export function BentoCard({ className }: { className?: string }) {
  const [activeTab, setActiveTab] = useState<TabConfig>(TABS[0]);

  const content = useMemo(() => {
    switch (activeTab.id) {
      case 'dashboard':
        return <OverviewDashboard />;
      case 'management':
        return <ManagementDashboard />;
      case 'threads':
        return <ThreadsDashboard />;
      case 'resources':
        return <ResourcesDashboard />;
      default:
        return null;
    }
  }, [activeTab.id]);

  return (
    <div className={cn('flex w-full items-center justify-center antialiased', className)}>
      <div className="group relative m-0 w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-primary/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-primary/15 sm:rounded-4xl">
        <div className="relative z-10 space-y-1.5 p-5 sm:p-6">
          <h2 className="text-[11px] font-extrabold tracking-[0.14em] text-primary uppercase">
            Wealth Architecture Desk
          </h2>
          <p className="max-w-[480px] text-lg leading-snug font-semibold text-foreground sm:text-2xl">
            High-clarity portfolio tracking, service pillars, and client workflows in one place.
          </p>
        </div>

        <div className="relative h-[285px] w-full overflow-hidden rounded-2xl sm:h-[300px] sm:rounded-[2rem]">
          <div className="absolute top-12 left-3 h-full w-full rounded-3xl border border-border/50 bg-muted opacity-85 sm:top-16 sm:left-16" />

          <div className="absolute top-5 left-3 flex h-full w-[calc(100%-0.75rem)] flex-col overflow-hidden rounded-tl-3xl bg-background shadow-xl ring-6 ring-border sm:top-8 sm:left-20 sm:w-full">
            <div className="relative flex items-center rounded-tl-3xl border-b border-border/70 px-4 py-3 backdrop-blur-sm sm:px-5 sm:py-3.5">
              <div className="flex gap-1.5">
                <div className="h-2 w-2 rounded-full bg-muted-foreground/25" />
                <div className="h-2 w-2 rounded-full bg-muted-foreground/25" />
                <div className="h-2 w-2 rounded-full bg-muted-foreground/25" />
              </div>
              <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2">
                <span className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground/60 uppercase">
                  Nivesh Desk
                </span>
              </div>
            </div>

            <div className="flex flex-1 overflow-hidden">
              <div
                className="flex w-24 shrink-0 flex-col gap-1 border-r border-border/40 bg-muted/40 p-1.5 pt-4 sm:w-36 sm:p-2 sm:pt-5"
                role="tablist"
                aria-label="Wealth workspace sections"
              >
                <LayoutGroup>
                  {TABS.map((tab) => {
                    const isActive = activeTab.id === tab.id;
                    const Icon = tab.icon;

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab)}
                        className={cn(
                          'relative flex cursor-pointer items-center gap-1.5 rounded-xl p-2 text-xs transition-colors',
                          isActive
                            ? 'text-foreground'
                            : 'text-muted-foreground hover:text-foreground'
                        )}
                      >
                        <Icon size={14} className="relative z-20 shrink-0" aria-hidden />
                        <span className="relative z-20 truncate font-medium">{tab.label}</span>
                        {tab.badge && (
                          <span
                            className={cn(
                              'relative z-20 ml-auto rounded-md border px-1 py-0.5 text-[8px] leading-none tabular-nums transition-all',
                              isActive
                                ? 'border-primary/25 bg-primary/15 text-primary'
                                : 'border-transparent bg-background text-muted-foreground'
                            )}
                          >
                            {tab.badge}
                          </span>
                        )}

                        {isActive && (
                          <motion.div
                            layoutId="bc-sidebar-pill"
                            className="border-primary/20 bg-primary absolute left-0 z-30 h-4 w-[2.5px] rounded-full border"
                            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                        {isActive && (
                          <motion.div
                            layoutId="bc-bg-indicator"
                            className="bg-card border-border/60 absolute inset-0 rounded-lg border shadow-xs"
                            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </LayoutGroup>
              </div>

              <div className="bg-card relative flex flex-1 flex-col gap-3.5 overflow-hidden p-4 pt-5 sm:p-5">
                <header className="flex flex-col gap-0.5">
                  <h3 className="line-clamp-1 text-xs font-semibold tracking-tight text-foreground uppercase opacity-65">
                    {activeTab.header}
                  </h3>
                  <p className="line-clamp-1 text-[10px] leading-tight font-normal text-muted-foreground">
                    {activeTab.description}
                  </p>
                </header>

                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={activeTab.id}
                    initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                    className="flex-1"
                  >
                    {content}
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-8 bg-linear-to-t from-card to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BentoCard;

const OverviewDashboard = () => (
  <div className="flex h-full flex-col gap-2.5">
    <div className="relative overflow-hidden rounded-xl border border-border/50 bg-linear-to-br from-card to-muted p-3.5">
      <div className="relative z-10 flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-muted-foreground">Goal Alignment Index</span>
          <ArrowUpRight size={13} className="text-primary" aria-hidden />
        </div>
        <div>
          <span className="text-xl font-bold tracking-tight text-foreground">94.2%</span>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-border/60">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '94.2%' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-primary"
            />
          </div>
        </div>
        <span className="text-[9.5px] text-muted-foreground">
          Equity, debt &amp; liquidity buckets on track
        </span>
      </div>
      <BarChart3
        size={56}
        className="pointer-events-none absolute -right-2 -bottom-2 rotate-12 text-foreground opacity-5"
        aria-hidden
      />
    </div>

    <div className="grid grid-cols-2 gap-2">
      <div className="flex items-center justify-between rounded-xl border border-border/50 bg-background p-2.5">
        <div className="flex flex-col">
          <span className="text-xs font-bold text-foreground">10+ Years</span>
          <span className="text-[8.5px] font-semibold text-muted-foreground uppercase">
            Experience (Dec 2026)
          </span>
        </div>
        <Search size={14} className="opacity-25" aria-hidden />
      </div>
      <div className="flex items-center justify-between rounded-xl border border-border/50 bg-background p-2.5">
        <div className="flex flex-col">
          <span className="text-xs font-bold text-foreground">15,000+</span>
          <span className="text-[8.5px] font-semibold text-muted-foreground uppercase">
            Clients (Dec 2026)
          </span>
        </div>
        <Info size={14} className="opacity-25" aria-hidden />
      </div>
    </div>
  </div>
);

const ManagementDashboard = () => (
  <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border/50 bg-background">
    <div className="flex items-center justify-between border-b border-border/50 bg-muted/60 px-3 py-1.5">
      <span className="text-[9px] font-semibold tracking-wider text-muted-foreground uppercase">
        Active Mandates
      </span>
      <div className="flex items-center gap-1 rounded-md border border-border/50 bg-card px-1.5 py-0.5">
        <Search size={9} className="text-muted-foreground/60" aria-hidden />
        <span className="text-[8px] font-medium text-muted-foreground">Filter</span>
      </div>
    </div>
    <div className="flex flex-col gap-0.5 p-1">
      {[
        { name: 'Mutual Funds & SIP', role: 'Core long-term equity compounding', dot: 'bg-brand' },
        { name: 'Demat & Trading', role: 'Angel One execution & equity desk', dot: 'bg-emerald-500' },
        { name: 'Protection & NRI Desk', role: 'Term shield & FEMA repatriation', dot: 'bg-emerald-500' },
      ].map((item) => (
        <div
          key={item.name}
          className="group/row flex items-center gap-2.5 rounded-lg p-2 transition-colors hover:bg-card"
        >
          <div className="relative flex h-6 w-6 items-center justify-center rounded-full border border-border/60 bg-card">
            <User size={11} className="text-muted-foreground" aria-hidden />
            <span
              className={cn(
                'absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full border border-card',
                item.dot
              )}
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-[10.5px] font-semibold text-foreground">{item.name}</span>
            <span className="truncate text-[8.5px] text-muted-foreground">{item.role}</span>
          </div>
          <Settings
            size={12}
            className="text-muted-foreground opacity-0 transition-opacity group-hover/row:opacity-100"
            aria-hidden
          />
        </div>
      ))}
    </div>
  </div>
);

const ThreadsDashboard = () => (
  <div className="flex h-full flex-col gap-2.5">
    <div className="grid grid-cols-2 gap-2.5">
      <div className="group/act flex flex-col justify-between gap-2.5 rounded-xl border border-border/50 bg-background p-3">
        <div>
          <span className="block text-xs leading-tight font-semibold text-foreground">
            Start a SIP
          </span>
          <span className="mt-0.5 block text-[9px] leading-tight text-muted-foreground">
            Build a monthly goal roadmap.
          </span>
        </div>
        <Link
          href="/start-your-sip"
          className="flex w-fit items-center gap-1 rounded-md bg-ink px-2 py-1 text-[9px] font-semibold text-white transition-colors group-hover/act:bg-primary"
        >
          <Plus size={10} strokeWidth={2.75} aria-hidden />
          Launch
        </Link>
      </div>
      <div className="group/act flex flex-col justify-between gap-2.5 rounded-xl border border-border/50 bg-background p-3">
        <div>
          <span className="block text-xs leading-tight font-semibold text-foreground">
            Try Calculators
          </span>
          <span className="mt-0.5 block text-[9px] leading-tight text-muted-foreground">
            Model SIP, EMI &amp; SWP returns.
          </span>
        </div>
        <Link
          href="/calculators"
          className="flex w-fit items-center gap-1 rounded-md bg-ink px-2 py-1 text-[9px] font-semibold text-white transition-colors group-hover/act:bg-primary"
        >
          <Plus size={10} strokeWidth={2.75} aria-hidden />
          Open
        </Link>
      </div>
    </div>

    <Link
      href="/contact"
      className="mt-auto flex items-center justify-between rounded-xl border border-primary/20 bg-muted px-3 py-2 text-[10px] font-semibold text-foreground transition-colors hover:border-primary/40"
    >
      <span className="flex items-center gap-2">
        <span className="rounded-md border border-border/50 bg-card p-1 text-primary">
          <Info size={10} aria-hidden />
        </span>
        Schedule portfolio rebalance review
      </span>
      <Plus size={12} className="text-muted-foreground" aria-hidden />
    </Link>
  </div>
);

const ResourcesDashboard = () => (
  <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border/50 bg-background">
    <div className="flex items-center justify-between border-b border-border/50 bg-muted/60 px-3 py-1.5">
      <span className="text-[9px] font-semibold tracking-wider text-muted-foreground uppercase">
        Statements &amp; Logs
      </span>
      <Database size={11} className="text-muted-foreground/40" aria-hidden />
    </div>
    <div className="flex flex-col gap-0.5 p-1">
      {[
        { file: 'capital_gains_fy26.pdf', meta: '2.4 MB • PDF', icon: Mail },
        { file: 'sip_xirr_summary.xls', meta: '1.1 MB • XLS', icon: BarChart3 },
        { file: 'term_health_policies.zip', meta: '4.8 MB • ZIP', icon: Folder },
      ].map((doc) => {
        const DocIcon = doc.icon;
        return (
          <div
            key={doc.file}
            className="group/doc flex items-center gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-card"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-md border border-border/50 bg-card text-muted-foreground transition-colors group-hover/doc:bg-muted group-hover/doc:text-primary">
              <DocIcon size={12} aria-hidden />
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-[10.5px] font-semibold text-foreground">
                {doc.file}
              </span>
              <span className="text-[8.5px] text-muted-foreground tabular-nums">{doc.meta}</span>
            </div>
            <ArrowUpRight
              size={11}
              className="text-muted-foreground opacity-0 transition-opacity group-hover/doc:opacity-100"
              aria-hidden
            />
          </div>
        );
      })}
    </div>
  </div>
);
