'use client';

import Link from 'next/link';
import Image from 'next/image';
import { SERVICES } from '@/data/services';
import { AOL_REGISTRATION_DETAILS, SITE_CONFIG } from '@/data/site';
import { DEFAULT_SITE_SETTINGS, type SiteSettings } from '@/data/site-defaults';
import { ObfuscatedEmailLink } from '@/components/ObfuscatedEmailLink';

type SocialKind = 'whatsapp' | 'facebook' | 'x' | 'linkedin' | 'instagram' | 'youtube';

function SocialIcon({ kind }: { kind: SocialKind }) {
  switch (kind) {
    case 'whatsapp':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.87 11.87 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.06 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.52-5.26C2.16 6.46 6.6 2.02 12.06 2.02c2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.45-4.44 9.88-9.9 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0Z" />
        </svg>
      );
    case 'x':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'youtube':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.52 3.55 12 3.55 12 3.55s-7.52 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.86.5 9.38.5 9.38.5s7.52 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
        </svg>
      );
  }
}

export function Footer({
  settings = DEFAULT_SITE_SETTINGS,
  emailB64 = 'aGVsbG9Abml2ZXNoYXJhbWJoLmNvbQ==',
}: {
  settings?: SiteSettings;
  emailB64?: string;
}) {
  const socials: { kind: SocialKind; href: string; label: string }[] = (
    [
      { kind: 'whatsapp' as const, href: settings.social.whatsapp, label: 'WhatsApp' },
      { kind: 'facebook' as const, href: settings.social.facebook, label: 'Facebook' },
      { kind: 'x' as const, href: settings.social.x, label: 'X' },
      { kind: 'linkedin' as const, href: settings.social.linkedin, label: 'LinkedIn' },
      { kind: 'instagram' as const, href: settings.social.instagram, label: 'Instagram' },
      { kind: 'youtube' as const, href: settings.social.youtube, label: 'YouTube' },
    ] satisfies { kind: SocialKind; href: string; label: string }[]
  ).filter((item) => Boolean(item.href && item.href.trim()));

  return (
    <footer className="bg-footer-dark pt-[clamp(52px,6vw,78px)] text-white/75">
      <div className="mx-auto w-full max-w-330 px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-9 pb-12 sm:grid-cols-2 lg:grid-cols-[1.55fr_1.1fr_1fr_1.1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label={SITE_CONFIG.brandName}
              className="inline-flex items-center rounded-xl bg-ivory px-3.5 py-2 shadow-xs"
            >
              <Image
                src="/images/nivesh-arambh-logo.png"
                alt={SITE_CONFIG.brandName}
                className="block h-7.5 w-auto object-contain"
                width={140}
                height={44}
              />
            </Link>
            <h3 className="mt-4 text-[18px] font-bold text-white">
              {SITE_CONFIG.legalName}
            </h3>
            <div className="mt-1 mb-4 text-[11px] font-bold tracking-widest text-peach-light uppercase">
              {settings.arnNumber}
            </div>
            <p className="my-3 max-w-[34ch] text-[13px] leading-[1.55]">
              Structured, research-driven financial services in India across mutual funds, SIPs,
              Demat accounts, insurance, lending, and long-term wealth planning.
            </p>
            <div className="mt-4.5 grid gap-2">
              <Link
                href="/about-nivesh-arambh"
                className="text-[13px] transition-colors hover:text-white"
              >
                About Nivesharambh &rarr;
              </Link>
              <Link
                href="/stock-broker-in-indore"
                className="text-[13px] transition-colors hover:text-white"
              >
                Stock Broker in Indore &rarr;
              </Link>
              <Link
                href="/open-demat-account"
                className="text-[13px] transition-colors hover:text-white"
              >
                Open Demat Account Online &rarr;
              </Link>
              <Link
                href="/become-mutual-fund-distributor"
                className="text-[13px] transition-colors hover:text-white"
              >
                Partner / MFD Practice &rarr;
              </Link>
              <Link
                href="/angel-one-authorised-person"
                className="text-[13px] transition-colors hover:text-white"
              >
                Angel One Authorised Person &rarr;
              </Link>
              <Link href="/contact" className="text-[13px] transition-colors hover:text-white">
                Contact Our Team &rarr;
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-4.5 text-[12.5px] font-bold tracking-widest text-white uppercase">
              Investing &amp; Services
            </h4>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 6).map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/${srv.slug}`}
                    className="text-[14px] transition-colors hover:text-white"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4.5 text-[12.5px] font-bold tracking-widest text-white uppercase">
              Planning &amp; Tools
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/financial-planning"
                  className="text-[14px] transition-colors hover:text-white"
                >
                  Financial Planning
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio-review-planning"
                  className="text-[14px] transition-colors hover:text-white"
                >
                  Portfolio Review
                </Link>
              </li>
              <li>
                <Link
                  href="/long-term-wealth-planning"
                  className="text-[14px] transition-colors hover:text-white"
                >
                  Long-Term Wealth
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators"
                  className="text-[14px] transition-colors hover:text-white"
                >
                  Financial Calculators
                </Link>
              </li>
              <li>
                <Link
                  href="/start-your-sip"
                  className="text-[14px] transition-colors hover:text-white"
                >
                  Start Your SIP
                </Link>
              </li>
              <li>
                <Link
                  href="/open-demat-account"
                  className="text-[14px] transition-colors hover:text-white"
                >
                  Open Demat Account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4.5 text-[12.5px] font-bold tracking-widest text-white uppercase">
              Explore &amp; Connect
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/blog" className="text-[14px] transition-colors hover:text-white">
                  Learn &amp; Insights
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-[14px] transition-colors hover:text-white">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-[14px] transition-colors hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <a
                  href={`tel:${settings.phoneRaw}`}
                  className="text-[14px] transition-colors hover:text-white"
                >
                  {settings.phone}
                </a>
              </li>
              <li>
                <ObfuscatedEmailLink
                  encodedEmail={emailB64}
                  className="text-[14px] transition-colors hover:text-white"
                />
              </li>
            </ul>
            {socials.length > 0 && (
              <div className="mt-4 flex gap-2.5" aria-label="Social channels">
                {socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label}
                    title={soc.label}
                    className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink transition-all hover:-translate-y-0.5 hover:bg-peach-light"
                  >
                    <SocialIcon kind={soc.kind} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 border-t border-white/10 pt-9 pb-10.5 md:grid-cols-[1.35fr_1fr]">
          <div className="grid grid-cols-1 items-stretch gap-5 rounded-[14px] bg-white/6 p-6 sm:grid-cols-[minmax(210px,0.8fr)_minmax(240px,1.2fr)]">
            <div className="flex items-start gap-3.5">
              <a
                href={settings.googleMapsUrl || DEFAULT_SITE_SETTINGS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Nivesharambh on Google Maps"
                className="grid h-9.5 w-9.5 shrink-0 place-items-center rounded-full bg-white text-lg text-brand transition-transform hover:scale-105"
              >
                &#x1F4CD;
              </a>
              <div>
                <strong className="text-[16px] text-white">Visit Nivesharambh</strong>
                <a
                  href={settings.googleMapsUrl || DEFAULT_SITE_SETTINGS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open Nivesharambh Google Business Profile on Google Maps"
                  className="my-2 block text-[13px] text-white/80 underline-offset-4 transition-colors hover:text-peach-light hover:underline"
                >
                  {settings.officeAddress}
                </a>
                <Link href="/contact" className="text-[13px] font-semibold text-peach-light">
                  Schedule an Office Visit &rarr;
                </Link>
              </div>
            </div>
          </div>

          <div className="rounded-[14px] bg-white/6 p-6">
            <strong className="text-[16px] text-white">
              <span className="mr-1 text-amber-400">&#9733;&#9733;&#9733;&#9733;&#9733;</span>{' '}
              Client-First Guidance
            </strong>
            <p className="my-2 text-[13px]">
              Have a question about mutual funds, SIPs, NRI investing, or your existing portfolio?
              Speak directly with our client support and distribution desk.
            </p>
            <Link
              className="mt-2.5 inline-block rounded-lg bg-white px-4 py-2.5 text-[12.5px] font-bold text-ink transition-all hover:-translate-y-0.5 hover:bg-peach"
              href="/contact"
            >
              Talk to Our Team &rarr;
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/6 bg-footer-bottom py-5.5">
        <div className="mx-auto w-full max-w-330 px-5 sm:px-8 lg:px-12">
          <div className="mb-3 space-y-2 text-[11.5px] leading-[1.7] text-white/60">
            <p>
              <strong className="text-white/85">Capacity &amp; Registration Details:</strong>{' '}
              {SITE_CONFIG.legalName} operates strictly as an AMFI-Registered Mutual Fund Distributor
              ({settings.arnNumber}) and Authorised Person of Angel One Limited (NSE:{' '}
              {settings.angelOneAp.nseCode} | BSE CM: {settings.angelOneAp.bseCode} | MCX:{' '}
              {settings.angelOneAp.mcxCode}), and does not operate as a SEBI-Registered Investment
              Adviser.
            </p>
            <p>
              <strong className="text-white/85">Mutual Fund Disclaimers:</strong> &ldquo;Mutual Fund
              investments are subject to market risks, read all scheme-related documents
              carefully.&rdquo; &ldquo;Mutual Funds are not Exchange traded products, and the AOL
              (Angel One Limited) is just acting as distributor. Please note that all disputes with
              respect to the distribution activity would not have access to Exchange investor
              redressal forum or Arbitration mechanism.&rdquo;
            </p>
            <p>
              <strong className="text-white/85">Principal Member (AOL) Details:</strong>{' '}
              {AOL_REGISTRATION_DETAILS}
            </p>
          </div>
          <div className="flex flex-wrap justify-between gap-3 text-[13px]">
            <span>
              &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights reserved.
            </span>
            <div className="flex flex-wrap gap-5">
              <Link href="/disclaimer" className="hover:text-white">
                Disclaimer
              </Link>
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="hover:text-white">
                Terms &amp; Conditions
              </Link>
              <Link href="/compliance" className="hover:text-white">
                Compliance
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
