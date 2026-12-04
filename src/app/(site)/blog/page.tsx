import type { Metadata } from 'next';
import { BlogArchiveClient } from '@/components/BlogArchiveClient';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Share Market & Mutual Fund Insights | Nivesh Arambh Blog',
  description:
    'Plain-English guides on Indian share market investing, opening a Demat account online, top shares evaluation, SIP discipline, and retirement planning from Indore.',
  path: '/blog',
  keywords: [
    'share market blog India',
    'stock market guides Indore',
    'mutual fund SIP articles',
    'top shares analysis guide',
  ],
});

export default function BlogArchivePage() {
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
                Learn &amp; Insights
              </span>
              <h1 className="mt-4.5 mb-5.5 max-w-[14ch] text-[clamp(2.8rem,5.4vw,5.4rem)] leading-[0.96] font-bold tracking-[-0.045em] text-ink">
                Financial clarity, <span className="font-serif font-normal italic">without the noise.</span>
              </h1>
              <p className="max-w-[60ch] text-[clamp(16px,1.45vw,18.5px)] leading-[1.75] text-[#546175]">
                Plain-English guides on mutual funds, SIP discipline, retirement income, tax
                planning, and NRI investing across India.
              </p>
            </div>
            <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-7 text-white shadow-[0_34px_80px_rgba(23,23,23,0.22)]">
              <div className="relative z-10 flex items-start justify-between">
                <span className="text-[11px] font-bold tracking-[0.13em] text-peach-pale uppercase">
                  Research Journal
                </span>
                <span className="font-serif text-[50px] leading-none text-peach-light">NA</span>
              </div>
              <blockquote className="relative z-10 my-5.5 max-w-[15ch] font-serif text-[30px] leading-[1.12] italic">
                Good investing rewards patience, structure, and context over daily noise.
              </blockquote>
              <div className="relative z-10 flex justify-between gap-4 border-t border-white/17 pt-4.5 text-[12px] text-white/75">
                <span>Educational Guides</span>
                <span>Nivesh Arambh Desk</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <BlogArchiveClient />
        </div>
      </section>
    </main>
  );
}
