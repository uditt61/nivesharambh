'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';

export function Footer() {
  const pathname = usePathname();
  const [showPill, setShowPill] = useState(false);

  const isReferPage = pathname === '/refer-and-earn';
  const pillVisible = showPill && !isReferPage;

  useEffect(() => {
    if (isReferPage) {
      return;
    }

    const onScroll = () => {
      if (window.scrollY > 180) {
        setShowPill(true);
      } else if (window.scrollY < 40) {
        setShowPill(false);
      }
    };

    const timer = setTimeout(() => {
      if (window.scrollY > 40) setShowPill(true);
    }, 1200);

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [isReferPage]);

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link href="/" aria-label={SITE_CONFIG.brandName}>
                <span className="na-brand-wordmark na-brand-wordmark--footer">
                  <span className="na-brand-title">
                    <b>Nivesh</b>
                    <span>Arambh</span>
                  </span>
                </span>
              </Link>
              <h3>{SITE_CONFIG.legalName}</h3>
              <div className="tag">{SITE_CONFIG.arnNumber}</div>
              <p>
                Structured, research-driven financial services in India across mutual funds, SIPs,
                Demat accounts, insurance, lending, and long-term wealth planning.
              </p>
              <div className="footer-brand-links">
                <Link href="/about-nivesh-arambh">About Nivesh Arambh &rarr;</Link>
                <Link href="/become-mutual-fund-distributor">Partner / MFD Practice &rarr;</Link>
                <Link href="/angel-one-authorised-person">Angel One Authorised Person &rarr;</Link>
                <Link href="/contact">Contact Our Team &rarr;</Link>
              </div>
            </div>

            <div>
              <h5>Investing &amp; Services</h5>
              <ul>
                {SERVICES.slice(0, 6).map((srv) => (
                  <li key={srv.slug}>
                    <Link href={`/${srv.slug}`}>{srv.title}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5>Planning &amp; Tools</h5>
              <ul>
                <li>
                  <Link href="/financial-planning">Financial Planning</Link>
                </li>
                <li>
                  <Link href="/portfolio-review-planning">Portfolio Review</Link>
                </li>
                <li>
                  <Link href="/long-term-wealth-planning">Long-Term Wealth</Link>
                </li>
                <li>
                  <Link href="/calculators">Financial Calculators</Link>
                </li>
                <li>
                  <Link href="/start-your-sip">Start Your SIP</Link>
                </li>
                <li>
                  <Link href="/open-demat-account">Open Demat Account</Link>
                </li>
              </ul>
            </div>

            <div className="footer-contact">
              <h5>Explore &amp; Connect</h5>
              <ul>
                <li>
                  <Link href="/blog">Learn &amp; Insights</Link>
                </li>
                <li>
                  <Link href="/faq">FAQs</Link>
                </li>
                <li>
                  <Link href="/careers">Careers</Link>
                </li>
                <li>
                  <Link href="/refer-and-earn">Refer &amp; Earn</Link>
                </li>
                <li>
                  <a href={`tel:${SITE_CONFIG.phoneRaw}`}>{SITE_CONFIG.phone}</a>
                </li>
                <li>
                  <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                </li>
              </ul>
              <div className="footer-socials" aria-label="Social channels">
                <a
                  href={SITE_CONFIG.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  WA
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  in
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  IG
                </a>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  YT
                </a>
              </div>
            </div>
          </div>

          <div className="footer-location-row">
            <div className="footer-location-card">
              <div className="footer-location-copy">
                <span className="location-pin" aria-hidden="true">
                  &#x1F4CD;
                </span>
                <div>
                  <strong>Visit Nivesh Arambh</strong>
                  <p>{SITE_CONFIG.officeAddress}</p>
                  <Link href="/contact">Schedule an Office Visit &rarr;</Link>
                </div>
              </div>
              <div className="footer-map-card">
                <span>PAN India Advisory Desk</span>
                <b>In-Person &amp; Video Consultations</b>
                <p style={{ margin: '6px 0 0', fontSize: '12px', color: 'rgba(255,255,255,.7)' }}>
                  Mon – Sat &bull; 10:00 AM – 6:30 PM IST
                </p>
              </div>
            </div>

            <div className="footer-review-card">
              <strong>
                <span className="review-star">&#9733;&#9733;&#9733;&#9733;&#9733;</span> Client-First
                Guidance
              </strong>
              <p>
                Have a question about mutual funds, SIPs, NRI investing, or your existing portfolio?
                Speak directly with our research-led advisory team.
              </p>
              <Link className="footer-review-btn" href="/contact">
                Talk to Our Team &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <p className="footer-legal">
              <strong>Regulatory Disclosure:</strong> Mutual Fund investments are subject to market
              risks, read all scheme related documents carefully. Past performance is not an
              indicator of future returns. {SITE_CONFIG.legalName} operates as an AMFI-Registered
              Mutual Fund Distributor ({SITE_CONFIG.arnNumber}). Information on this website is for
              educational and planning clarity and does not constitute a solicitation or guaranteed
              return commitment.
            </p>
            <div className="footer-bar">
              <span>
                &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights reserved.
              </span>
              <div className="fb-links">
                <Link href="/disclaimer">Disclaimer</Link>
                <Link href="/privacy-policy">Privacy Policy</Link>
                <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
                <Link href="/compliance">Compliance</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {!isReferPage && (
        <Link
          id="na-refer-float"
          className={`na-refer-pill${pillVisible ? ' is-visible' : ''}`}
          href="/refer-and-earn"
          aria-label="Refer and Earn with Nivesh Arambh"
          style={pillVisible ? undefined : { pointerEvents: 'none' }}
        >
          <span className="na-refer-dot" aria-hidden="true" />
          <span>Refer &amp; Earn</span>
          <span className="arrow">&rarr;</span>
        </Link>
      )}
    </>
  );
}
