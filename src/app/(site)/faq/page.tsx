import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FAQS } from '@/data/content';
import { JsonLd } from '@/components/StructuredData';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Share Market, Demat Account & Mutual Fund FAQs | Indore',
  description:
    'Straightforward answers about opening a Demat account online, starting SIPs, stock market investing in Indore, NRI investing, and how Nivesh Arambh works.',
  path: '/faq',
  keywords: [
    'open demat account online FAQ',
    'share market FAQ Indore',
    'mutual fund SIP questions',
    'Nivesh Arambh Indore FAQ',
  ],
});

export default function FaqPage() {
  const siteUrl = getSiteUrl();
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'FAQs', item: `${siteUrl}/faq` },
    ],
  };

  return (
    <main id="main" className="overflow-hidden bg-ivory text-ink">
      <JsonLd data={[faqSchema, breadcrumbSchema]} />
      <section className="relative flex min-h-[420px] items-center bg-[radial-gradient(circle_at_82%_16%,rgba(255,122,47,0.16),transparent_28%),linear-gradient(180deg,#F8F7F3_0%,#FFF4EC_100%)] pt-[110px] pb-[56px] sm:min-h-[480px] sm:pt-[136px] sm:pb-[72px] md:min-h-[540px] md:pt-[154px] md:pb-[84px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(23,23,23,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(23,23,23,0.07)_1px,transparent_1px)] bg-[size:56px_56px] opacity-20 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-[clamp(36px,7vw,104px)] md:grid-cols-[minmax(0,1.12fr)_minmax(320px,0.88fr)]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12px] font-extrabold tracking-[0.16em] text-brand uppercase before:h-px before:w-7 before:bg-current">
                Questions &amp; Answers
              </span>
              <h1 className="mt-4.5 mb-5.5 max-w-[14ch] text-[clamp(2.8rem,5.4vw,5.4rem)] leading-[0.96] font-bold tracking-[-0.045em] text-ink">
                Financial Services FAQs for a{' '}
                <span className="font-serif font-normal italic">clearer first conversation.</span>
              </h1>
              <p className="max-w-[60ch] text-[clamp(16px,1.45vw,18.5px)] leading-[1.75] text-[#546175]">
                Straightforward answers about starting SIPs, opening Demat accounts, portfolio
                reviews, NRI investing, and how our desk works.
              </p>
            </div>
            <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-7 text-white shadow-[0_34px_80px_rgba(23,23,23,0.22)]">
              <div className="relative z-10 flex items-start justify-between">
                <span className="text-[11px] font-bold tracking-[0.13em] text-peach-pale uppercase">
                  Clarity First
                </span>
                <span className="font-serif text-[50px] leading-none text-peach-light">08</span>
              </div>
              <blockquote className="relative z-10 my-5.5 max-w-[15ch] font-serif text-[30px] leading-[1.12] italic">
                Every good financial relationship begins with honest answers to simple questions.
              </blockquote>
              <div className="relative z-10 flex justify-between gap-4 border-t border-white/17 pt-4.5 text-[12px] text-white/75">
                <span>Searchable FAQs</span>
                <span>Nivesh Arambh</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <FaqAccordion />
        </div>
      </section>

      <section className="bg-soft-orange py-[clamp(68px,8.5vw,118px)]">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] bg-linear-to-br from-ink to-ink-soft p-[clamp(46px,7vw,76px)] text-center text-white">
            <h2 className="mx-auto mb-4 max-w-[16ch] text-[clamp(2rem,3.8vw,3.6rem)] leading-[1.04] font-bold text-white">
              Still looking for <span className="font-serif font-medium italic">an answer?</span>
            </h2>
            <p className="mx-auto mb-6.5 max-w-[52ch] text-white/80">
              Send us your question directly and our advisory team will reply clearly.
            </p>
            <Link
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6.5 py-4 text-[15.5px] font-bold text-ink transition-colors hover:bg-peach"
              href="/contact"
            >
              Contact Our Team &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
