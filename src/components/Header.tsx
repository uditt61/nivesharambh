'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import { NaIcon } from '@/components/Icons';

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [megaOpen, setMegaOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginLocked, setLoginLocked] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileLoginOpen, setMobileLoginOpen] = useState(false);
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
      if (target && !target.closest('.nav-item.has-mega')) {
        setMegaOpen(false);
      }
      if (target && !target.closest('.login-wrap')) {
        setLoginOpen(false);
        setLoginLocked(false);
        setSubOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setLoginOpen(false);
        setLoginLocked(false);
        setSubOpen(false);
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

  return (
    <>
      <a className="skip-link sr-only" href="#main">
        Skip to content
      </a>

      <div
        className="scroll-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      <header className={`site-header${scrolled ? ' scrolled' : ''}`} id="top">
        <div className="container">
          <div className="header-inner">
            <Link className="logo" href="/" aria-label={SITE_CONFIG.brandName}>
              <span className="na-brand-wordmark">
                <img
                  className="na-brand-logo-img"
                  src="/images/nivesh-arambh-logo.png"
                  alt={SITE_CONFIG.brandName}
                  width={54}
                  height={54}
                />
              </span>
            </Link>

            <nav className="main-nav" aria-label="Primary navigation">
              <div className="nav-item">
                <Link className={`nav-link${pathname === '/' ? ' active' : ''}`} href="/">
                  Home
                </Link>
              </div>

              <div className="nav-item">
                <Link
                  className={`nav-link${
                    pathname === '/about-nivesh-arambh' || pathname === '/about' ? ' active' : ''
                  }`}
                  href="/about-nivesh-arambh"
                >
                  About Us
                </Link>
              </div>

              <div
                ref={megaItemRef}
                className={`nav-item has-mega${megaOpen ? ' open' : ''}`}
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
                  className={`nav-link${isServiceActive ? ' active' : ''}`}
                  href="/services"
                  aria-expanded={megaOpen}
                >
                  Trade &amp; Invest <NaIcon name="chevron" />
                </Link>
                <div
                  ref={megaRef}
                  className="mega"
                  role="region"
                  aria-label="Services menu"
                  style={{ left: `${megaLeft}px` }}
                >
                  <div className="mega-inner">
                    <div className="mega-col">
                      <div className="mega-col-title">Investing &amp; Accounts</div>
                      {investCol.map((srv) => (
                        <Link
                          key={srv.slug}
                          className="mega-item"
                          href={`/${srv.slug}`}
                          onClick={() => setMegaOpen(false)}
                        >
                          <span className="mi-icon">
                            <NaIcon name={srv.icon} />
                          </span>
                          <span className="mi-text">
                            <b>{srv.shortTitle}</b>
                            <span>{srv.menuDesc}</span>
                          </span>
                          <span className="mi-arrow">&rarr;</span>
                        </Link>
                      ))}
                    </div>

                    <div className="mega-col">
                      <div className="mega-col-title">Planning &amp; Insights</div>
                      {planningCol.map((srv) => (
                        <Link
                          key={srv.slug}
                          className="mega-item"
                          href={`/${srv.slug}`}
                          onClick={() => setMegaOpen(false)}
                        >
                          <span className="mi-icon">
                            <NaIcon name={srv.icon} />
                          </span>
                          <span className="mi-text">
                            <b>{srv.shortTitle}</b>
                            <span>{srv.menuDesc}</span>
                          </span>
                          <span className="mi-arrow">&rarr;</span>
                        </Link>
                      ))}
                    </div>

                    <aside className="mega-feature">
                      <img
                        className="mega-feature-bg"
                        src="/images/insight-feature.jpg"
                        alt="Financial Roadmap"
                      />
                      <span className="mf-tag">Featured</span>
                      <h4>Build Your Financial Roadmap</h4>
                      <p>
                        Explore structured solutions across investments, protection, and financial
                        planning.
                      </p>
                      <Link
                        className="mf-cta"
                        href="/services"
                        onClick={() => setMegaOpen(false)}
                      >
                        Explore All Services <span className="arrow">&rarr;</span>
                      </Link>
                    </aside>
                  </div>
                </div>
              </div>

              <div className="nav-item">
                <Link
                  className={`nav-link${pathname.startsWith('/careers') ? ' active' : ''}`}
                  href="/careers"
                >
                  Careers
                </Link>
              </div>

              <div className="nav-item">
                <Link
                  className={`nav-link${pathname.startsWith('/blog') ? ' active' : ''}`}
                  href="/blog"
                >
                  Learn
                </Link>
              </div>

              <div className="nav-item">
                <Link
                  className={`nav-link${pathname === '/contact' ? ' active' : ''}`}
                  href="/contact"
                >
                  Contact
                </Link>
              </div>

              <div className="nav-item">
                <Link
                  className={`nav-link${pathname === '/refer-and-earn' ? ' active' : ''}`}
                  href="/refer-and-earn"
                >
                  Refer &amp; Earn
                </Link>
              </div>
            </nav>

            <div className="header-actions">
              <div
                ref={loginRef}
                className={`login-wrap${loginOpen ? ' open' : ''}`}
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
                      setSubOpen(false);
                    }, 160);
                  }
                }}
              >
                <button
                  type="button"
                  className="login-btn"
                  aria-expanded={loginOpen}
                  onClick={() => {
                    if (loginOpen) {
                      setLoginOpen(false);
                      setLoginLocked(false);
                      setSubOpen(false);
                    } else {
                      setLoginOpen(true);
                      setLoginLocked(true);
                    }
                  }}
                >
                  Login <NaIcon name="chevron" />
                </button>

                <div className="login-panel">
                  <div className="login-card">
                    <Link
                      className="login-item"
                      href="/start-your-sip"
                      onClick={() => setLoginOpen(false)}
                    >
                      <span className="li-icon">
                        <NaIcon name="user" />
                      </span>
                      <span className="li-text">
                        Client Portfolio Desk
                        <span className="li-note">Mutual Funds &amp; SIP Access</span>
                      </span>
                    </Link>

                    <div
                      className={`login-item has-sub${subOpen ? ' active' : ''}`}
                      onMouseEnter={() => {
                        if (isDesktop()) setSubOpen(true);
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setLoginLocked(true);
                        setSubOpen((prev) => !prev);
                      }}
                      role="button"
                      tabIndex={0}
                      aria-expanded={subOpen}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSubOpen((prev) => !prev);
                        }
                      }}
                    >
                      <span className="li-icon">
                        <NaIcon name="chart" />
                      </span>
                      <span className="li-text">
                        Trading &amp; Partner
                        <span className="li-note">Demat, MFD &amp; KYC Portals</span>
                      </span>
                      <span className="li-chev">&lsaquo;</span>

                      <div className={`login-sub${subOpen ? ' open' : ''}`}>
                        <div className="login-card">
                          <div className="sub-title">Trading &amp; KYC Tools</div>
                          <Link
                            className="login-item"
                            href="/open-demat-account"
                            onClick={() => setLoginOpen(false)}
                          >
                            <span className="li-icon">
                              <NaIcon name="trending" />
                            </span>
                            <span className="li-text">Demat Account Access</span>
                          </Link>
                          <a
                            className="login-item"
                            href="https://www.camsonline.com/Investors/Transactions/KYC/KYC-Status"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setLoginOpen(false)}
                          >
                            <span className="li-icon">
                              <NaIcon name="check" />
                            </span>
                            <span className="li-text">Check KYC Status</span>
                          </a>
                          <Link
                            className="login-item"
                            href="/become-mutual-fund-distributor"
                            onClick={() => setLoginOpen(false)}
                          >
                            <span className="li-icon">
                              <NaIcon name="users" />
                            </span>
                            <span className="li-text">MFD Partner Desk</span>
                          </Link>
                          <Link
                            className="login-item"
                            href="/angel-one-authorised-person"
                            onClick={() => setLoginOpen(false)}
                          >
                            <span className="li-icon">
                              <NaIcon name="compass" />
                            </span>
                            <span className="li-text">Angel One Authorised Person</span>
                          </Link>
                        </div>
                      </div>
                    </div>

                    <Link
                      className="login-item"
                      href="/admin/leads"
                      onClick={() => setLoginOpen(false)}
                    >
                      <span className="li-icon">
                        <NaIcon name="compass" />
                      </span>
                      <span className="li-text">
                        Team &amp; Admin
                        <span className="li-note">Enquiries &amp; Leads Desk</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>

              <Link className="btn btn-primary" href="/open-demat-account">
                Open Demat A/C <span className="arrow">&rarr;</span>
              </Link>

              <Link className="btn btn-primary btn-demat-mobile" href="/open-demat-account">
                Open Demat
              </Link>

              <button
                type="button"
                className="mobile-toggle"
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
        className={`mobile-drawer${mobileOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="md-backdrop" onClick={() => setMobileOpen(false)} />
        <div className="md-panel">
          <div className="md-head">
            <Link href="/" className="logo" onClick={() => setMobileOpen(false)}>
              <span className="na-brand-wordmark">
                <img
                  className="na-brand-logo-img"
                  src="/images/nivesh-arambh-logo.png"
                  alt={SITE_CONFIG.brandName}
                  width={46}
                  height={46}
                />
              </span>
            </Link>
            <button
              type="button"
              className="md-close"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
            >
              <NaIcon name="close" />
            </button>
          </div>
          <div className="md-body">
            <div className="md-item">
              <Link className="md-link" href="/" onClick={() => setMobileOpen(false)}>
                Home
              </Link>
            </div>
            <div className="md-item">
              <Link
                className="md-link"
                href="/about-nivesh-arambh"
                onClick={() => setMobileOpen(false)}
              >
                About Us
              </Link>
            </div>
            <div className={`md-item${mobileServicesOpen ? ' open' : ''}`}>
              <button
                type="button"
                className="md-link"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
              >
                Trade &amp; Invest <NaIcon name="chevron" />
              </button>
              <div className="md-sub">
                <Link href="/services" onClick={() => setMobileOpen(false)}>
                  All Financial Services
                </Link>
                {SERVICES.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/${srv.slug}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {srv.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
            <div className="md-item">
              <Link className="md-link" href="/calculators" onClick={() => setMobileOpen(false)}>
                Financial Calculators
              </Link>
            </div>
            <div className="md-item">
              <Link className="md-link" href="/careers" onClick={() => setMobileOpen(false)}>
                Careers
              </Link>
            </div>
            <div className="md-item">
              <Link className="md-link" href="/blog" onClick={() => setMobileOpen(false)}>
                Learn
              </Link>
            </div>
            <div className="md-item">
              <Link className="md-link" href="/contact" onClick={() => setMobileOpen(false)}>
                Contact
              </Link>
            </div>
            <div className="md-item">
              <Link
                className="md-link"
                href="/refer-and-earn"
                onClick={() => setMobileOpen(false)}
              >
                Refer &amp; Earn
              </Link>
            </div>
            <div className={`md-item${mobileLoginOpen ? ' open' : ''}`}>
              <button
                type="button"
                className="md-link"
                aria-expanded={mobileLoginOpen}
                onClick={() => setMobileLoginOpen((prev) => !prev)}
              >
                Portals &amp; Partners <NaIcon name="chevron" />
              </button>
              <div className="md-sub">
                <Link href="/start-your-sip" onClick={() => setMobileOpen(false)}>
                  Client Portfolio Desk
                </Link>
                <Link href="/open-demat-account" onClick={() => setMobileOpen(false)}>
                  Demat Account Access
                </Link>
                <a
                  href="https://www.camsonline.com/Investors/Transactions/KYC/KYC-Status"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Check KYC Status
                </a>
                <Link
                  href="/become-mutual-fund-distributor"
                  onClick={() => setMobileOpen(false)}
                >
                  MFD Partner Desk
                </Link>
                <Link
                  href="/angel-one-authorised-person"
                  onClick={() => setMobileOpen(false)}
                >
                  Angel One Authorised Person
                </Link>
                <Link href="/admin/leads" onClick={() => setMobileOpen(false)}>
                  Team &amp; Admin
                </Link>
              </div>
            </div>
          </div>
          <div className="md-foot">
            <Link
              className="btn btn-primary"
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
