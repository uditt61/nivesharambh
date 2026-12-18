import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG } from '@/data/site';
import { TiltedGridHero } from '@/components/ui/tilted-grid-hero';
import { getCachedSiteSettings } from '@/lib/site-settings-store';

export async function AboutView() {
  const settings = await getCachedSiteSettings();
  const gallery = settings.aboutGallery;
  return (
    <main id="main" className="overflow-hidden bg-ivory text-ink">
      <section className="relative flex min-h-[420px] items-center bg-[radial-gradient(circle_at_82%_16%,rgba(255,122,47,0.16),transparent_28%),linear-gradient(180deg,#F8F7F3_0%,#FFF4EC_100%)] pt-[110px] pb-[56px] sm:min-h-[480px] sm:pt-[136px] sm:pb-[72px] md:min-h-[540px] md:pt-[154px] md:pb-[84px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(23,23,23,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(23,23,23,0.07)_1px,transparent_1px)] bg-[size:56px_56px] opacity-20 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-[clamp(36px,7vw,104px)] md:grid-cols-[minmax(0,1.12fr)_minmax(320px,0.88fr)]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Our Story &amp; Approach
              </span>
              <h1 className="mt-4.5 mb-5.5 max-w-[14ch] text-[clamp(2.8rem,5.4vw,5.4rem)] leading-[0.96] font-bold tracking-[-0.045em] text-ink">
                About {SITE_CONFIG.brandName}. Built for the Long Term.
              </h1>
              <p className="max-w-[60ch] text-[clamp(16px,1.45vw,18.5px)] leading-[1.75] text-[#546175]">
                We combine 10+ years of Indian capital-market experience with a calm,
                research-led mutual fund distribution and execution framework&mdash;helping families,
                professionals, and NRIs pursue clearer financial goals.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-5.5 py-3.5 text-[14.5px] font-bold text-white transition-colors hover:bg-brand"
                  href="/start-your-sip"
                >
                  Start Your SIP &rarr;
                </Link>
                <Link
                  className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-border bg-white px-5.5 py-3.5 text-[14.5px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
                  href="/contact"
                >
                  Meet Our Team
                </Link>
              </div>
            </div>

            <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-7 text-white shadow-[0_34px_80px_rgba(23,23,23,0.22)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-[110px] -right-[120px] h-[340px] w-[340px] rounded-full border border-white/18 shadow-[0_0_0_42px_rgba(255,255,255,0.035),0_0_0_84px_rgba(255,255,255,0.025)]"
              />
              <div className="relative z-10 flex items-start justify-between">
                <span className="text-[11px] font-bold tracking-[0.13em] text-peach-pale uppercase">
                  10+ Years Experience
                </span>
                <span className="text-[42px] leading-none font-bold text-peach-light">10+</span>
              </div>
              <blockquote className="relative z-10 my-5.5 max-w-[16ch] text-[26px] leading-[1.2] font-semibold">
                Clarity before capital. Protection before acceleration. Discipline over time.
              </blockquote>
              <div className="relative z-10 flex flex-wrap justify-between gap-3 border-t border-white/17 pt-4.5 text-[12px] text-white/75">
                <span>{settings.arnNumber}</span>
                <span>NSE: {settings.angelOneAp.nseCode}</span>
                <span>BSE CM: {settings.angelOneAp.bseCode}</span>
                <span>MCX: {settings.angelOneAp.mcxCode}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-[clamp(28px,6vw,80px)] md:grid-cols-2">
            <div className="reveal-item relative min-h-[360px] overflow-hidden rounded-[26px] shadow-elevated sm:min-h-[440px] md:min-h-[480px]">
              <Image
                src={settings.founderImage}
                alt={settings.founderName}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                unoptimized={!settings.founderImage.startsWith('/images/')}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/65 via-transparent to-transparent" />
              <div className="absolute right-6 bottom-6 left-6 z-10 text-white">
                <strong className="block text-[24px] font-bold">
                  {settings.founderName}
                </strong>
                <span>{settings.founderRole}</span>
              </div>
            </div>

            <div className="reveal-item">
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Our Foundation
              </span>
              <h2 className="mt-3.5 mb-5.5 text-[clamp(2.2rem,4vw,4rem)] leading-none font-bold text-ink">
                Built on Experience, Guided by Discipline
              </h2>
              <p className="mb-4 leading-[1.8] text-muted-ink">
                {SITE_CONFIG.brandName} began with a straightforward observation: most households do
                not lack financial products&mdash;they lack a coherent structure connecting those
                products to real life goals.
              </p>
              <p className="mb-4 leading-[1.8] text-muted-ink">
                Over 10+ years of service (as of December 2026), we have supported more than 15,000
                clients across market highs, corrections, tax transitions, and life milestones with
                patient, transparent execution as an AMFI-Registered Mutual Fund Distributor (
                {settings.arnNumber}) and Angel One Authorised Person.
              </p>
              <div className="rounded-r-[14px] border-l-[3px] border-l-brand bg-brand/7 px-5 py-5.5 sm:px-7.5 sm:py-7">
                <p className="m-0 text-[19px] leading-[1.45] font-semibold text-ink sm:text-[22px] sm:leading-[1.4]">
                  &ldquo;Wealth is rarely built by predicting next quarter&rsquo;s market&mdash;it
                  is built by staying disciplined through every cycle.&rdquo;
                </p>
              </div>
              <div className="mt-8.5 grid grid-cols-1 gap-px overflow-hidden rounded-[18px] border border-border bg-border sm:grid-cols-3">
                <div className="bg-white p-5.5">
                  <strong className="block text-[28px] text-ink">&#8377;20 Cr+</strong>
                  <span className="text-[12px] text-muted-ink">Assets Distributed</span>
                </div>
                <div className="bg-white p-5.5">
                  <strong className="block text-[28px] text-ink">10+ Years</strong>
                  <span className="text-[12px] text-muted-ink">Industry Experience</span>
                </div>
                <div className="bg-white p-5.5">
                  <strong className="block text-[28px] text-ink">15,000+</strong>
                  <span className="text-[12px] text-muted-ink">Clients Served</span>
                </div>
              </div>
              <p className="mt-3 text-[11.5px] text-muted-ink">
                Source: Internal Nivesharambh records, as of December 2026. Mutual Fund investments
                are subject to market risks, read all scheme-related documents carefully.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-soft-orange py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-11 grid grid-cols-1 items-end gap-10 md:grid-cols-[0.75fr_1.25fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Our Workspace
              </span>
              <h2 className="mt-3 max-w-[15ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                A closer look inside.
              </h2>
            </div>
            <p className="max-w-[58ch] leading-[1.75] text-muted-ink">
              Thoughtfully designed client spaces for confidential portfolio reviews, goal
              planning sessions, and welcoming client conversations.
            </p>
          </div>
        </div>

        <TiltedGridHero
          images={gallery}
          tileHeight={32}
          axis={53}
          speed={4}
          className="h-[clamp(440px,48vw,600px)] w-full border-y border-border bg-linear-to-b from-[#fffaf6] via-ivory to-soft-orange"
        >
          <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-between px-6 py-[clamp(24px,4vw,44px)] text-center">
            <div className="max-w-[34rem]">
              <span className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-ivory/85 px-3.5 py-1 text-[11px] font-extrabold tracking-[0.14em] text-brand uppercase backdrop-blur-md">
                Inside Nivesharambh
              </span>
              <h3 className="text-[clamp(1.65rem,3.1vw,2.55rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ink">
                Every frame, <span className="text-brand">brought into focus.</span>
              </h3>
            </div>
            <p className="max-w-[30rem] rounded-full border border-ink/8 bg-ivory/80 px-4 py-2 text-[13.5px] leading-[1.6] text-balance text-muted-ink backdrop-blur-md">
              Private portfolio reviews, goal mapping rooms, and long-term wealth planning desks.
            </p>
          </div>
        </TiltedGridHero>
      </section>

      <section className="py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-11 grid grid-cols-1 items-end gap-10 md:grid-cols-[0.75fr_1.25fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Guiding Principles
              </span>
              <h2 className="mt-3 max-w-[15ch] text-[clamp(2.1rem,4vw,3.8rem)] leading-none font-bold tracking-[-0.04em] text-ink">
                Principles that stay constant.
              </h2>
            </div>
            <p className="max-w-[58ch] leading-[1.75] text-muted-ink">
              Markets shift every week; the fundamentals of sound household finance remain remarkably
              consistent.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="reveal-item relative isolate flex min-h-[255px] flex-col overflow-hidden rounded-[20px] bg-linear-to-br from-ink to-ink-soft p-7 text-white shadow-elevated">
              <span className="text-[11px] font-extrabold tracking-[0.12em] text-peach-light uppercase">
                01 / TRANSPARENCY
              </span>
              <h3 className="mt-auto mb-3 text-[22px] font-bold text-white">
                Plain-English Conversations
              </h3>
              <p className="text-[14px] leading-[1.7] text-white/80">
                Every asset class, fee structure, risk horizon, and liquidity constraint is
                explained without jargon.
              </p>
            </div>
            <div className="reveal-item relative isolate flex min-h-[255px] flex-col overflow-hidden rounded-[20px] border border-border bg-linear-to-br from-white via-white to-soft-orange p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-soft">
              <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">
                02 / PROTECTION FIRST
              </span>
              <h3 className="mt-auto mb-3 text-[22px] font-bold text-ink">
                Foundation Before Growth
              </h3>
              <p className="text-[14px] leading-[1.7] text-muted-ink">
                Emergency buffers and right-sized term/health cover come before long-term equity
                compounding.
              </p>
            </div>
            <div className="reveal-item relative isolate flex min-h-[255px] flex-col overflow-hidden rounded-[20px] border border-border bg-linear-to-br from-white via-white to-soft-orange p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-soft">
              <span className="text-[11px] font-extrabold tracking-[0.12em] text-brand uppercase">
                03 / LONG HORIZON
              </span>
              <h3 className="mt-auto mb-3 text-[22px] font-bold text-ink">
                One Relationship. Four Disciplines.
              </h3>
              <p className="text-[14px] leading-[1.7] text-muted-ink">
                Plan, Grow, Protect, and Access working together across decades of your
                family&rsquo;s financial journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-[clamp(46px,7vw,76px)] text-center text-white">
            <h2 className="mx-auto mb-4 max-w-[16ch] text-[clamp(2rem,3.8vw,3.6rem)] leading-[1.04] font-bold text-white">
              Let&rsquo;s make your next decision clearer.
            </h2>
            <p className="mx-auto mb-6.5 max-w-[52ch] text-white/80">
              Schedule an introductory conversation with Nivesharambh to review your goals or
              existing portfolio.
            </p>
            <Link
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6.5 py-4 text-[15.5px] font-bold text-ink transition-colors hover:bg-peach"
              href="/contact"
            >
              Talk to Our Team &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
