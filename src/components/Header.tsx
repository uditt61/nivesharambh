'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import type { IconName } from '@/data/services';
import { SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import { NaIcon } from '@/components/Icons';
import { cn } from '@/lib/utils';

interface LoginMenuLink {
  label: string;
  href: string;
  icon: IconName;
  external?: boolean;
}

const ANGEL_LOGIN_LINKS: LoginMenuLink[] = [
  { label: 'NXT Login', href: 'https://nxt.angelone.in/auth/authorised-partner', icon: 'compass', external: true },
  { label: 'DIY MIS Report', href: 'https://nxt.angelone.in/auth/authorised-partner', icon: 'chart', external: true },
  { label: 'Angel One Web Client', href: 'https://www.angelone.in/login/', icon: 'trending', external: true },
  { label: 'Nova SingleInterface', href: 'https://nova.singleinterface.ai/Login', icon: 'globe', external: true },
  { label: 'Angel One Mutual Fund', href: 'https://www.angelone.in/mutual-funds', icon: 'layers', external: true },
  { label: 'NXT CRM Performance', href: 'https://nxt.angelone.in/auth/authorised-partner', icon: 'clipboard', external: true },
  { label: 'Insurance Login', href: 'https://nxt-insurance.riskcovry.com/partner/signin', icon: 'shield', external: true },
  { label: 'KYC Status', href: 'https://www.camsonline.com/Investors/Transactions/KYC/KYC-Status', icon: 'check', external: true },
];

const EMP_LOGIN_LINKS: LoginMenuLink[] = [
  { label: 'MF Sub Broker Login', href: 'https://wealthelite.in/broker-login', icon: 'users', external: true },
  { label: 'MF Corporate Login', href: 'https://wealthelite.in/arn-login', icon: 'bank', external: true },
  { label: 'Bytepaper CRM', href: 'https://cloud.bytepaper.com/', icon: 'clipboard', external: true },
  { label: 'ICICI Lombard', href: 'https://nysa.icicilombard.com/#/login', icon: 'shield', external: true },
  { label: 'ETime Office Login', href: 'https://www.etimeoffice.com/Login/Logout', icon: 'clock', external: true },
  { label: 'Web Email', href: 'https://mail.hostinger.com/', icon: 'globe', external: true },
  { label: 'Google Sheets Login', href: 'https://docs.google.com/spreadsheets/', icon: 'layers', external: true },
  { label: 'NSE MF Member Desk', href: 'https://www.nseinvest.com/nsemfdesk/login.htm', icon: 'trending', external: true },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [megaOpen, setMegaOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginLocked, setLoginLocked] = useState(false);
  const [activeSub, setActiveSub] = useState<'angel' | 'emp' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileLoginOpen, setMobileLoginOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState<'angel' | 'emp' | null>(null);
  const [megaLeft, setMegaLeft] = useState<number>(0);

  const megaRef = useRef<HTMLDivElement>(null);
  const megaItemRef = useRef<HTMLDivElement>(null);
  const loginRef = useRef<HTMLDivElement>(null);
  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loginTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const investCol = SERVICES.slice(0, 5);
  const planningCol = SERVICES.slice(5, 10);

  const isDesktop = () =>
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1151px)').matches;

  const alignMega = useCallback(() => {
    const mega = megaRef.current;
    const item = megaItemRef.current;
    if (!mega || !item) return;
    const itemRect = item.getBoundingClientRect();
    const width = Math.min(960, window.innerWidth - 40);
    const rightEdge = itemRect.left + width;
    const overflow = rightEdge - (window.innerWidth - 16);
    setMegaLeft(overflow > 0 ? -overflow : 0);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(100, Math.max(0, (y / h) * 100)) : 0);
    };

    handleScroll();
    alignMega();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', alignMega);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', alignMega);
    };
  }, [alignMega]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && !target.closest('[data-mega-wrap]')) {
        setMegaOpen(false);
      }
      if (target && !target.closest('[data-login-wrap]')) {
        setLoginOpen(false);
        setLoginLocked(false);
        setActiveSub(null);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setLoginOpen(false);
        setLoginLocked(false);
        setActiveSub(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const isServiceActive =
    pathname === '/services' || SERVICES.some((s) => pathname === `/${s.slug}`);

  const navLinkClass = (active: boolean) =>
    cn(
      'inline-flex items-center gap-1.5 rounded-full font-semibold whitespace-nowrap transition-all duration-300',
      scrolled ? 'px-2.5 py-2 text-[14px]' : 'px-3.5 py-2.5 text-[15px]',
      active ? 'text-brand' : 'text-ink hover:text-brand focus-visible:text-brand'
    );

  return (
    <>
      <a className="sr-only focus:not-sr-only" href="#main">
        Skip to content
      </a>

      <div
        className="fixed top-0 left-0 z-[2000] h-[2.5px] bg-linear-to-r from-ink via-brand to-brand-hover transition-[width] duration-100"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      <header
        id="top"
        className={cn(
          'fixed inset-x-0 top-0 z-[1000] transition-all duration-300',
          scrolled ? 'py-2 sm:py-2.5' : 'py-2.5 sm:py-3'
        )}
      >
        <div className="mx-auto w-full max-w-[1320px] px-3 sm:px-8 lg:px-12">
          <div
            className={cn(
              'mx-auto flex w-full items-center justify-start rounded-full transition-all duration-400',
              scrolled
                ? 'min-h-[58px] max-w-[min(1140px,100%)] gap-2 border border-white/75 bg-white/75 px-3.5 py-1.5 shadow-[0_22px_54px_-18px_rgba(23,23,23,0.18),inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-2xl backdrop-saturate-180 sm:min-h-[70px] sm:gap-3 sm:px-4 sm:py-2'
                : 'min-h-[62px] max-w-full gap-2 border border-white/65 bg-ivory/75 px-3.5 py-2 shadow-[0_10px_30px_-12px_rgba(23,23,23,0.1),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl backdrop-saturate-165 sm:min-h-[82px] sm:gap-5 sm:px-5 sm:py-2.5'
            )}
          >
            <Link
              className="inline-flex shrink-0 items-center no-underline"
              href="/"
              aria-label={SITE_CONFIG.brandName}
            >
              <Image
                className={cn(
                  'block w-auto object-contain transition-all duration-300 hover:scale-[1.02]',
                  scrolled ? 'h-7 sm:h-8.5' : 'h-7.5 sm:h-9.5 md:h-10.5'
                )}
                src="/images/nivesh-arambh-logo.png"
                alt={SITE_CONFIG.brandName}
                width={170}
                height={53}
                priority
              />
            </Link>

            <nav
              className={cn(
                'hidden items-center transition-all duration-300 min-[1151px]:flex',
                scrolled ? 'ml-1 gap-0.5' : 'ml-2.5 gap-1'
              )}
              aria-label="Primary navigation"
            >
              <div>
                <Link className={navLinkClass(pathname === '/')} href="/">
                  Home
                </Link>
              </div>

              <div>
                <Link
                  className={navLinkClass(
                    pathname === '/about-nivesh-arambh' || pathname === '/about'
                  )}
                  href="/about-nivesh-arambh"
                >
                  About Us
                </Link>
              </div>

              <div
                ref={megaItemRef}
                data-mega-wrap
                className="relative"
                onMouseEnter={() => {
                  if (isDesktop()) {
                    if (megaTimer.current) clearTimeout(megaTimer.current);
                    alignMega();
                    setMegaOpen(true);
                  }
                }}
                onMouseLeave={() => {
                  if (isDesktop()) {
                    megaTimer.current = setTimeout(() => setMegaOpen(false), 150);
                  }
                }}
              >
                <Link
                  className={navLinkClass(isServiceActive)}
                  href="/services"
                  aria-expanded={megaOpen}
                >
                  Trade &amp; Invest{' '}
                  <NaIcon
                    name="chevron"
                    className={cn(
                      'h-3.5 w-3.5 opacity-55 transition-transform duration-300',
                      megaOpen && 'rotate-180'
                    )}
                  />
                </Link>

                <div
                  ref={megaRef}
                  role="region"
                  aria-label="Services menu"
                  style={{ left: `${megaLeft}px` }}
                  className={cn(
                    'absolute top-[calc(100%+14px)] z-[1100] w-[min(960px,calc(100vw-40px))] transition-all duration-200 before:absolute before:-top-4 before:right-0 before:left-0 before:h-4',
                    megaOpen
                      ? 'visible translate-y-0 scale-100 opacity-100'
                      : 'invisible -translate-y-1.5 scale-98 opacity-0'
                  )}
                >
                  <div className="grid grid-cols-[1fr_1fr_300px] gap-x-6 gap-y-2 rounded-[20px] border border-border bg-white p-6.5 shadow-[0_30px_70px_-25px_rgba(23,23,23,0.22)]">
                    <div className="flex flex-col gap-0.5">
                      <div className="px-3 pt-1.5 pb-2.5 text-[11px] font-extrabold tracking-[0.15em] text-muted-ink uppercase">
                        Investing &amp; Accounts
                      </div>
                      {investCol.map((srv) => (
                        <Link
                          key={srv.slug}
                          className="group/mi flex items-center gap-3.5 rounded-[10px] px-3 py-2.5 transition-colors hover:bg-soft-orange"
                          href={`/${srv.slug}`}
                          onClick={() => setMegaOpen(false)}
                        >
                          <span className="grid h-9.5 w-9.5 shrink-0 place-items-center rounded-[10px] bg-soft-orange text-brand [&>svg]:h-4.5 [&>svg]:w-4.5">
                            <NaIcon name={srv.icon} />
                          </span>
                          <span>
                            <b className="block text-[14px] font-bold text-ink">{srv.shortTitle}</b>
                            <span className="block text-[12px] text-muted-ink">{srv.menuDesc}</span>
                          </span>
                          <span className="ml-auto -translate-x-1 text-brand opacity-0 transition-all duration-200 group-hover/mi:translate-x-0 group-hover/mi:opacity-100">
                            &rarr;
                          </span>
                        </Link>
                      ))}
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <div className="px-3 pt-1.5 pb-2.5 text-[11px] font-extrabold tracking-[0.15em] text-muted-ink uppercase">
                        Planning &amp; Insights
                      </div>
                      {planningCol.map((srv) => (
                        <Link
                          key={srv.slug}
                          className="group/mi flex items-center gap-3.5 rounded-[10px] px-3 py-2.5 transition-colors hover:bg-soft-orange"
                          href={`/${srv.slug}`}
                          onClick={() => setMegaOpen(false)}
                        >
                          <span className="grid h-9.5 w-9.5 shrink-0 place-items-center rounded-[10px] bg-soft-orange text-brand [&>svg]:h-4.5 [&>svg]:w-4.5">
                            <NaIcon name={srv.icon} />
                          </span>
                          <span>
                            <b className="block text-[14px] font-bold text-ink">{srv.shortTitle}</b>
                            <span className="block text-[12px] text-muted-ink">{srv.menuDesc}</span>
                          </span>
                          <span className="ml-auto -translate-x-1 text-brand opacity-0 transition-all duration-200 group-hover/mi:translate-x-0 group-hover/mi:opacity-100">
                            &rarr;
                          </span>
                        </Link>
                      ))}
                    </div>

                    <aside className="relative flex min-h-full flex-col justify-end overflow-hidden rounded-2xl bg-linear-to-br from-ink to-ink-soft p-6.5 text-white">
                      {megaOpen && (
                        <Image
                          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[58%] w-full object-cover opacity-40 [mask-image:linear-gradient(to_bottom,#000_0%,#000_55%,transparent_100%)]"
                          src="/images/insight-feature.jpg"
                          alt="Financial Roadmap"
                          fill
                          sizes="300px"
                          loading="lazy"
                        />
                      )}
                      <span className="relative z-10 mb-2.5 text-[11px] font-bold tracking-[0.14em] text-peach-light uppercase">
                        Featured
                      </span>
                      <p className="relative z-10 mb-2.5 text-[22px] leading-[1.15] font-bold text-white">
                        Build Your Financial Roadmap
                      </p>
                      <p className="relative z-10 mb-5 text-[13px] text-white/80">
                        Explore structured solutions across investments, protection, and financial
                        planning.
                      </p>
                      <Link
                        className="relative z-10 inline-flex items-center gap-2 text-[14px] font-bold text-white"
                        href="/services"
                        onClick={() => setMegaOpen(false)}
                      >
                        Explore All Services &rarr;
                      </Link>
                    </aside>
                  </div>
                </div>
              </div>

              <div>
                <Link
                  className={navLinkClass(pathname.startsWith('/careers'))}
                  href="/careers"
                >
                  Careers
                </Link>
              </div>

              <div>
                <Link className={navLinkClass(pathname.startsWith('/blog'))} href="/blog">
                  Learn
                </Link>
              </div>

              <div>
                <Link className={navLinkClass(pathname === '/contact')} href="/contact">
                  Contact
                </Link>
              </div>

              <div>
                <Link
                  className={navLinkClass(pathname === '/refer-and-earn')}
                  href="/refer-and-earn"
                >
                  Refer &amp; Earn
                </Link>
              </div>
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-2.5">
              <div
                ref={loginRef}
                data-login-wrap
                className="relative hidden min-[1151px]:block"
                onMouseEnter={() => {
                  if (isDesktop()) {
                    if (loginTimer.current) clearTimeout(loginTimer.current);
                    setLoginOpen(true);
                  }
                }}
                onMouseLeave={() => {
                  if (isDesktop() && !loginLocked) {
                    loginTimer.current = setTimeout(() => {
                      setLoginOpen(false);
                      setActiveSub(null);
                    }, 160);
                  }
                }}
              >
                <button
                  type="button"
                  aria-expanded={loginOpen}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-border bg-white/65 font-bold text-ink backdrop-blur-md transition-all duration-200 hover:border-brand hover:text-brand',
                    scrolled ? 'px-3.5 py-2 text-[13.5px]' : 'px-4 py-2.5 text-[14px]'
                  )}
                  onClick={() => {
                    if (loginOpen) {
                      setLoginOpen(false);
                      setLoginLocked(false);
                      setActiveSub(null);
                    } else {
                      setLoginOpen(true);
                      setLoginLocked(true);
                    }
                  }}
                >
                  Login{' '}
                  <NaIcon
                    name="chevron"
                    className={cn(
                      'h-3.5 w-3.5 opacity-60 transition-transform duration-200',
                      loginOpen && 'rotate-180'
                    )}
                  />
                </button>

                <div
                  className={cn(
                    'absolute top-[calc(100%+14px)] right-0 z-[1200] w-[min(290px,calc(100vw-32px))] transition-all duration-200 before:absolute before:-top-4 before:right-0 before:left-0 before:h-4',
                    loginOpen
                      ? 'visible translate-y-0 scale-100 opacity-100'
                      : 'invisible -translate-y-1.5 scale-98 opacity-0'
                  )}
                >
                  <div className="rounded-2xl border border-border bg-white p-2.5 shadow-[0_30px_70px_-25px_rgba(23,23,23,0.24)]">
                    {/* Nested Submenu 1: Angel Login */}
                    <div
                      className={cn(
                        'relative flex w-full cursor-pointer items-center gap-3 rounded-[11px] px-3 py-2.5 text-left transition-colors',
                        activeSub === 'angel' ? 'bg-soft-orange' : 'hover:bg-soft-orange'
                      )}
                      onMouseEnter={() => {
                        if (isDesktop()) setActiveSub('angel');
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setLoginLocked(true);
                        setActiveSub((prev) => (prev === 'angel' ? null : 'angel'));
                      }}
                      role="button"
                      tabIndex={0}
                      aria-expanded={activeSub === 'angel'}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveSub((prev) => (prev === 'angel' ? null : 'angel'));
                        }
                      }}
                    >
                      <span className="grid h-8.5 w-8.5 shrink-0 place-items-center rounded-[9px] bg-soft-orange text-brand [&>svg]:h-4 [&>svg]:w-4">
                        <NaIcon name="trending" />
                      </span>
                      <span className="text-[14px] font-semibold text-ink">
                        Angel Login
                        <span className="mt-0.5 block text-[11px] font-medium text-muted-ink">
                          NXT, Web Client, MF &amp; KYC
                        </span>
                      </span>
                      <span className="ml-auto opacity-50">&lsaquo;</span>

                      <div
                        className={cn(
                          'absolute top-0 right-[calc(100%+10px)] z-[1201] w-[270px] transition-all duration-200 before:absolute before:inset-y-0 before:-right-3 before:w-3',
                          activeSub === 'angel'
                            ? 'visible translate-x-0 opacity-100'
                            : 'invisible translate-x-2 opacity-0'
                        )}
                      >
                        <div className="max-h-[75vh] overflow-y-auto rounded-2xl border border-border bg-white p-2.5 shadow-[0_30px_70px_-25px_rgba(23,23,23,0.24)]">
                          <div className="px-3 pt-1.5 pb-1.5 text-[11px] font-bold tracking-[0.13em] text-muted-ink uppercase">
                            Angel One &amp; Partner Portals
                          </div>
                          {ANGEL_LOGIN_LINKS.map((item) => (
                            <a
                              key={item.label}
                              className="flex items-center gap-2.5 rounded-lg px-3 py-2 transition-colors hover:bg-soft-orange"
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                e.stopPropagation();
                                setLoginOpen(false);
                                setActiveSub(null);
                              }}
                            >
                              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-soft-orange text-brand [&>svg]:h-4 [&>svg]:w-4">
                                <NaIcon name={item.icon} />
                              </span>
                              <span className="text-[13.5px] font-semibold text-ink">
                                {item.label}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Direct Link: Angel Authorised Partner */}
                    <a
                      className="flex w-full items-center gap-3 rounded-[11px] px-3 py-2.5 text-left transition-colors hover:bg-soft-orange"
                      href="https://stockbroker.angelone.in/angel-one-ltd-indoyn-branch-stock-broker-laad-colony-indore-480795/Contact-Us"
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => {
                        if (isDesktop()) setActiveSub(null);
                      }}
                      onClick={() => {
                        setLoginOpen(false);
                        setActiveSub(null);
                      }}
                    >
                      <span className="grid h-8.5 w-8.5 shrink-0 place-items-center rounded-[9px] bg-soft-orange text-brand [&>svg]:h-4 [&>svg]:w-4">
                        <NaIcon name="shield" />
                      </span>
                      <span className="text-[14px] font-semibold text-ink">
                        Angel Authorised Partner
                        <span className="mt-0.5 block text-[11px] font-medium text-muted-ink">
                          Indore YN Branch &bull; Contact Desk
                        </span>
                      </span>
                    </a>

                    {/* Direct Link: Client Login */}
                    <a
                      className="flex w-full items-center gap-3 rounded-[11px] px-3 py-2.5 text-left transition-colors hover:bg-soft-orange"
                      href="https://wealthelite.in/client-login"
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => {
                        if (isDesktop()) setActiveSub(null);
                      }}
                      onClick={() => {
                        setLoginOpen(false);
                        setActiveSub(null);
                      }}
                    >
                      <span className="grid h-8.5 w-8.5 shrink-0 place-items-center rounded-[9px] bg-soft-orange text-brand [&>svg]:h-4 [&>svg]:w-4">
                        <NaIcon name="user" />
                      </span>
                      <span className="text-[14px] font-semibold text-ink">
                        Client Login
                        <span className="mt-0.5 block text-[11px] font-medium text-muted-ink">
                          Mutual Funds &amp; Wealth Portfolio
                        </span>
                      </span>
                    </a>

                    {/* Nested Submenu 2: Emp Login */}
                    <div
                      className={cn(
                        'relative flex w-full cursor-pointer items-center gap-3 rounded-[11px] px-3 py-2.5 text-left transition-colors',
                        activeSub === 'emp' ? 'bg-soft-orange' : 'hover:bg-soft-orange'
                      )}
                      onMouseEnter={() => {
                        if (isDesktop()) setActiveSub('emp');
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setLoginLocked(true);
                        setActiveSub((prev) => (prev === 'emp' ? null : 'emp'));
                      }}
                      role="button"
                      tabIndex={0}
                      aria-expanded={activeSub === 'emp'}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveSub((prev) => (prev === 'emp' ? null : 'emp'));
                        }
                      }}
                    >
                      <span className="grid h-8.5 w-8.5 shrink-0 place-items-center rounded-[9px] bg-soft-orange text-brand [&>svg]:h-4 [&>svg]:w-4">
                        <NaIcon name="chart" />
                      </span>
                      <span className="text-[14px] font-semibold text-ink">
                        Emp Login
                        <span className="mt-0.5 block text-[11px] font-medium text-muted-ink">
                          Broker, CRM, Mail &amp; NSE Desk
                        </span>
                      </span>
                      <span className="ml-auto opacity-50">&lsaquo;</span>

                      <div
                        className={cn(
                          'absolute top-0 right-[calc(100%+10px)] z-[1201] w-[270px] transition-all duration-200 before:absolute before:inset-y-0 before:-right-3 before:w-3',
                          activeSub === 'emp'
                            ? 'visible translate-x-0 opacity-100'
                            : 'invisible translate-x-2 opacity-0'
                        )}
                      >
                        <div className="max-h-[75vh] overflow-y-auto rounded-2xl border border-border bg-white p-2.5 shadow-[0_30px_70px_-25px_rgba(23,23,23,0.24)]">
                          <div className="px-3 pt-1.5 pb-1.5 text-[11px] font-bold tracking-[0.13em] text-muted-ink uppercase">
                            Employee &amp; Operations
                          </div>
                          {EMP_LOGIN_LINKS.map((item) => (
                            <a
                              key={item.label}
                              className="flex items-center gap-2.5 rounded-lg px-3 py-2 transition-colors hover:bg-soft-orange"
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                e.stopPropagation();
                                setLoginOpen(false);
                                setActiveSub(null);
                              }}
                            >
                              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-soft-orange text-brand [&>svg]:h-4 [&>svg]:w-4">
                                <NaIcon name={item.icon} />
                              </span>
                              <span className="text-[13.5px] font-semibold text-ink">
                                {item.label}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Direct Link: Internal Nivesharambh Admin */}
                    <Link
                      className="flex w-full items-center gap-3 rounded-[11px] px-3 py-2.5 text-left transition-colors hover:bg-soft-orange"
                      href="/admin"
                      onMouseEnter={() => {
                        if (isDesktop()) setActiveSub(null);
                      }}
                      onClick={() => {
                        setLoginOpen(false);
                        setActiveSub(null);
                      }}
                    >
                      <span className="grid h-8.5 w-8.5 shrink-0 place-items-center rounded-[9px] bg-soft-orange text-brand [&>svg]:h-4 [&>svg]:w-4">
                        <NaIcon name="compass" />
                      </span>
                      <span className="text-[14px] font-semibold text-ink">
                        Team &amp; Admin
                        <span className="mt-0.5 block text-[11px] font-medium text-muted-ink">
                          Enquiries &amp; Site Settings
                        </span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>

              <Link
                className={cn(
                  'hidden items-center gap-1.5 rounded-full bg-ink font-bold whitespace-nowrap text-white transition-all duration-300 hover:bg-brand min-[1151px]:inline-flex',
                  scrolled ? 'px-4 py-2.5 text-[13px]' : 'px-5 py-3 text-[14px]'
                )}
                href="/open-demat-account"
              >
                Open Demat A/C &rarr;
              </Link>

              <Link
                className="hidden items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[12.5px] font-bold whitespace-nowrap text-white transition-colors hover:bg-brand min-[380px]:inline-flex min-[1151px]:hidden sm:px-4 sm:py-2.5 sm:text-[13px]"
                href="/open-demat-account"
              >
                Open Demat
              </Link>

              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-border bg-white/90 text-ink min-[1151px]:hidden [&>svg]:h-5 [&>svg]:w-5"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
              >
                <NaIcon name="menu" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={cn(
          'fixed inset-0 z-[2500] h-dvh',
          mobileOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div
          className={cn(
            'absolute inset-0 bg-ink/45 backdrop-blur-xs transition-opacity duration-300',
            mobileOpen ? 'opacity-100' : 'opacity-0'
          )}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            'absolute top-0 right-0 flex h-full w-[min(390px,88vw)] flex-col bg-ivory shadow-[0_30px_70px_-25px_rgba(23,23,23,0.3)] transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="flex items-center justify-between border-b border-border px-5.5 py-4.5">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <Image
                className="block h-8.5 w-auto object-contain"
                src="/images/nivesh-arambh-logo.png"
                alt={SITE_CONFIG.brandName}
                width={150}
                height={47}
              />
            </Link>
            <button
              type="button"
              className="grid h-10.5 w-10.5 place-items-center rounded-[11px] border-[1.5px] border-border text-ink [&>svg]:h-5 [&>svg]:w-5"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
            >
              <NaIcon name="close" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4.5 pt-3.5 pb-8">
            <div className="border-b border-border/60 py-1">
              <Link
                className="flex w-full items-center justify-between py-3 text-[15px] font-bold text-ink"
                href="/"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>
            </div>
            <div className="border-b border-border/60 py-1">
              <Link
                className="flex w-full items-center justify-between py-3 text-[15px] font-bold text-ink"
                href="/about-nivesh-arambh"
                onClick={() => setMobileOpen(false)}
              >
                About Us
              </Link>
            </div>

            <div className="border-b border-border/60 py-1">
              <button
                type="button"
                className="flex w-full items-center justify-between py-3 text-[15px] font-bold text-ink [&>svg]:h-4 [&>svg]:w-4"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
              >
                Trade &amp; Invest{' '}
                <NaIcon
                  name="chevron"
                  className={cn(
                    'transition-transform duration-200',
                    mobileServicesOpen && 'rotate-180'
                  )}
                />
              </button>
              {mobileServicesOpen && (
                <div className="grid gap-1 pb-3 pl-3">
                  <Link
                    className="rounded-lg px-3 py-2 text-[14px] font-medium text-muted-ink hover:bg-soft-orange hover:text-ink"
                    href="/services"
                    onClick={() => setMobileOpen(false)}
                  >
                    All Financial Services
                  </Link>
                  {SERVICES.map((srv) => (
                    <Link
                      key={srv.slug}
                      className="rounded-lg px-3 py-2 text-[14px] font-medium text-muted-ink hover:bg-soft-orange hover:text-ink"
                      href={`/${srv.slug}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {srv.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="border-b border-border/60 py-1">
              <Link
                className="flex w-full items-center justify-between py-3 text-[15px] font-bold text-ink"
                href="/calculators"
                onClick={() => setMobileOpen(false)}
              >
                Financial Calculators
              </Link>
            </div>
            <div className="border-b border-border/60 py-1">
              <Link
                className="flex w-full items-center justify-between py-3 text-[15px] font-bold text-ink"
                href="/careers"
                onClick={() => setMobileOpen(false)}
              >
                Careers
              </Link>
            </div>
            <div className="border-b border-border/60 py-1">
              <Link
                className="flex w-full items-center justify-between py-3 text-[15px] font-bold text-ink"
                href="/blog"
                onClick={() => setMobileOpen(false)}
              >
                Learn
              </Link>
            </div>
            <div className="border-b border-border/60 py-1">
              <Link
                className="flex w-full items-center justify-between py-3 text-[15px] font-bold text-ink"
                href="/contact"
                onClick={() => setMobileOpen(false)}
              >
                Contact
              </Link>
            </div>
            <div className="border-b border-border/60 py-1">
              <Link
                className="flex w-full items-center justify-between py-3 text-[15px] font-bold text-ink"
                href="/refer-and-earn"
                onClick={() => setMobileOpen(false)}
              >
                Refer &amp; Earn
              </Link>
            </div>

            <div className="border-b border-border/60 py-1">
              <button
                type="button"
                className="flex w-full items-center justify-between py-3 text-[15px] font-bold text-ink [&>svg]:h-4 [&>svg]:w-4"
                aria-expanded={mobileLoginOpen}
                onClick={() => setMobileLoginOpen((prev) => !prev)}
              >
                Login &amp; Portals{' '}
                <NaIcon
                  name="chevron"
                  className={cn('transition-transform duration-200', mobileLoginOpen && 'rotate-180')}
                />
              </button>
              {mobileLoginOpen && (
                <div className="grid gap-1 pb-3 pl-2">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-[14px] font-semibold text-ink hover:bg-soft-orange [&>svg]:h-3.5 [&>svg]:w-3.5"
                    aria-expanded={mobileSubOpen === 'angel'}
                    onClick={() =>
                      setMobileSubOpen((prev) => (prev === 'angel' ? null : 'angel'))
                    }
                  >
                    Angel Login
                    <NaIcon
                      name="chevron"
                      className={cn(
                        'transition-transform duration-200',
                        mobileSubOpen === 'angel' && 'rotate-180'
                      )}
                    />
                  </button>
                  {mobileSubOpen === 'angel' && (
                    <div className="grid gap-0.5 pl-3">
                      {ANGEL_LOGIN_LINKS.map((item) => (
                        <a
                          key={item.label}
                          className="rounded-lg px-3 py-1.5 text-[13.5px] font-medium text-muted-ink hover:bg-soft-orange hover:text-ink"
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}

                  <a
                    className="rounded-lg px-3 py-2 text-[14px] font-semibold text-ink hover:bg-soft-orange"
                    href="https://stockbroker.angelone.in/angel-one-ltd-indoyn-branch-stock-broker-laad-colony-indore-480795/Contact-Us"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                  >
                    Angel Authorised Partner
                  </a>

                  <a
                    className="rounded-lg px-3 py-2 text-[14px] font-semibold text-ink hover:bg-soft-orange"
                    href="https://wealthelite.in/client-login"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                  >
                    Client Login
                  </a>

                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-[14px] font-semibold text-ink hover:bg-soft-orange [&>svg]:h-3.5 [&>svg]:w-3.5"
                    aria-expanded={mobileSubOpen === 'emp'}
                    onClick={() => setMobileSubOpen((prev) => (prev === 'emp' ? null : 'emp'))}
                  >
                    Emp Login
                    <NaIcon
                      name="chevron"
                      className={cn(
                        'transition-transform duration-200',
                        mobileSubOpen === 'emp' && 'rotate-180'
                      )}
                    />
                  </button>
                  {mobileSubOpen === 'emp' && (
                    <div className="grid gap-0.5 pl-3">
                      {EMP_LOGIN_LINKS.map((item) => (
                        <a
                          key={item.label}
                          className="rounded-lg px-3 py-1.5 text-[13.5px] font-medium text-muted-ink hover:bg-soft-orange hover:text-ink"
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}

                  <Link
                    className="rounded-lg px-3 py-2 text-[14px] font-semibold text-ink hover:bg-soft-orange"
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                  >
                    Team &amp; Admin
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-border p-4.5">
            <Link
              className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-brand"
              href="/open-demat-account"
              onClick={() => setMobileOpen(false)}
            >
              Open Demat Account &rarr;
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
