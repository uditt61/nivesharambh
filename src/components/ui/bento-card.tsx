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
import './bento-card.css';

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
    label: 'Advisory',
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
    <div className={cn('bc-outer', className)}>
      <div className="bc-card">
        <div className="bc-head">
          <span className="bc-kicker">Wealth Architecture Desk</span>
          <p className="bc-title">
            High-clarity portfolio tracking, service pillars, and client workflows in one place.
          </p>
        </div>

        <div className="bc-stage">
          <div className="bc-backdrop-card" aria-hidden />

          <div className="bc-window">
            <div className="bc-topbar">
              <div className="bc-dots" aria-hidden>
                <div className="bc-dot" />
                <div className="bc-dot" />
                <div className="bc-dot" />
              </div>
              <span className="bc-topbar-title">Nivesh Desk</span>
            </div>

            <div className="bc-body">
              <div className="bc-sidebar" role="tablist" aria-label="Advisory workspace sections">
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
                        className={cn('bc-tab-btn', isActive && 'is-active')}
                      >
                        <Icon className="bc-tab-icon" aria-hidden />
                        <span className="bc-tab-label">{tab.label}</span>
                        {tab.badge && (
                          <span className={cn('bc-tab-badge', isActive && 'is-active')}>
                            {tab.badge}
                          </span>
                        )}

                        {isActive && (
                          <motion.div
                            layoutId="bc-sidebar-pill"
                            className="bc-tab-pill"
                            transition={{
                              type: 'spring',
                              bounce: 0.2,
                              duration: 0.6,
                            }}
                          />
                        )}
                        {isActive && (
                          <motion.div
                            layoutId="bc-bg-indicator"
                            className="bc-tab-bg"
                            transition={{
                              type: 'spring',
                              bounce: 0.2,
                              duration: 0.6,
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </LayoutGroup>
              </div>

              <div className="bc-panel">
                <header className="bc-panel-head">
                  <h3>{activeTab.header}</h3>
                  <p>{activeTab.description}</p>
                </header>

                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={activeTab.id}
                    initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                    className="bc-panel-motion"
                  >
                    {content}
                  </motion.div>
                </AnimatePresence>

                <div className="bc-bottom-fade" aria-hidden />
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
  <div className="bc-ov-wrap">
    <div className="bc-ov-hero">
      <div className="bc-ov-hero-top">
        <span>Goal Alignment Index</span>
        <ArrowUpRight size={13} color="#FF7A2F" aria-hidden />
      </div>
      <div className="bc-ov-metric">94.2%</div>
      <div className="bc-ov-track">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '94.2%' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="bc-ov-bar"
        />
      </div>
      <span className="bc-ov-sub">Equity, debt &amp; liquidity buckets on track</span>
      <BarChart3 size={56} className="bc-ov-watermark" aria-hidden />
    </div>

    <div className="bc-ov-grid">
      <div className="bc-ov-stat">
        <div>
          <b>40+ AMCs</b>
          <span>Fund Houses</span>
        </div>
        <Search size={14} opacity={0.25} aria-hidden />
      </div>
      <div className="bc-ov-stat">
        <div>
          <b>25,000+</b>
          <span>Clients Served</span>
        </div>
        <Info size={14} opacity={0.25} aria-hidden />
      </div>
    </div>
  </div>
);

const ManagementDashboard = () => (
  <div className="bc-table-card">
    <div className="bc-table-head">
      <span>Active Mandates</span>
      <span className="bc-search-chip">
        <Search size={9} aria-hidden />
        Filter
      </span>
    </div>
    <div className="bc-list">
      {[
        {
          name: 'Mutual Funds & SIP',
          role: 'Core long-term equity compounding',
          dot: 'is-orange',
        },
        {
          name: 'Demat & Trading',
          role: 'Angel One execution & equity desk',
          dot: 'is-green',
        },
        {
          name: 'Protection & NRI Desk',
          role: 'Term shield & FEMA/NRE repatriation',
          dot: 'is-green',
        },
      ].map((item) => (
        <div key={item.name} className="bc-list-row">
          <div className="bc-avatar">
            <User size={11} aria-hidden />
            <span className={cn('bc-status-dot', item.dot)} />
          </div>
          <div className="bc-row-meta">
            <b>{item.name}</b>
            <span>{item.role}</span>
          </div>
          <Settings size={12} className="bc-row-gear" aria-hidden />
        </div>
      ))}
    </div>
  </div>
);

const ThreadsDashboard = () => (
  <div className="bc-actions-wrap">
    <div className="bc-action-grid">
      <div className="bc-action-card">
        <div>
          <b>Start a SIP</b>
          <span>Build a monthly goal roadmap.</span>
        </div>
        <Link href="/start-your-sip" className="bc-action-btn">
          <Plus size={10} strokeWidth={2.75} aria-hidden />
          Launch
        </Link>
      </div>
      <div className="bc-action-card">
        <div>
          <b>Try Calculators</b>
          <span>Model SIP, EMI &amp; SWP returns.</span>
        </div>
        <Link href="/calculators" className="bc-action-btn">
          <Plus size={10} strokeWidth={2.75} aria-hidden />
          Open
        </Link>
      </div>
    </div>

    <Link href="/contact" className="bc-pin-bar">
      <span className="bc-pin-left">
        <span className="bc-pin-icon">
          <Info size={11} aria-hidden />
        </span>
        Schedule portfolio rebalance review
      </span>
      <Plus size={13} opacity={0.6} aria-hidden />
    </Link>
  </div>
);

const ResourcesDashboard = () => (
  <div className="bc-res-card">
    <div className="bc-table-head">
      <span>Statements &amp; Logs</span>
      <Database size={11} opacity={0.35} aria-hidden />
    </div>
    <div className="bc-list">
      {[
        { file: 'capital_gains_fy26.pdf', meta: '2.4 MB • PDF', icon: Mail },
        { file: 'sip_xirr_summary.xls', meta: '1.1 MB • XLS', icon: BarChart3 },
        { file: 'term_health_policies.zip', meta: '4.8 MB • ZIP', icon: Folder },
      ].map((doc) => {
        const DocIcon = doc.icon;
        return (
          <div key={doc.file} className="bc-res-item">
            <div className="bc-res-icon">
              <DocIcon size={12} aria-hidden />
            </div>
            <div className="bc-res-meta">
              <b>{doc.file}</b>
              <span>{doc.meta}</span>
            </div>
            <ArrowUpRight size={11} opacity={0.45} aria-hidden />
          </div>
        );
      })}
    </div>
  </div>
);
