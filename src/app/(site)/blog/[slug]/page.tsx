import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { BLOG_ARTICLES, getArticleBySlug } from '@/data/blog';
import { SITE_CONFIG } from '@/data/site';
import { BlogReadingProgress, BlogToolActions } from '@/components/BlogArticleClient';
import { JsonLd } from '@/components/StructuredData';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: 'Article Not Found', robots: { index: false, follow: false } };
  }
  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    type: 'article',
    image: article.image,
    keywords: [article.categoryName, 'share market India', 'Nivesharambh Indore'],
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const articleUrl = `${siteUrl}/blog/${article.slug}`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.image.startsWith('http') ? article.image : `${siteUrl}${article.image}`,
    mainEntityOfPage: articleUrl,
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.legalName,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/nivesh-arambh-logo.png`,
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: `${siteUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl },
    ],
  };

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />
      <BlogReadingProgress />

      <main id="main" className="overflow-hidden bg-ivory text-ink">
        <section className="bg-linear-to-br from-ivory via-ivory to-soft-orange pt-[150px] pb-[70px]">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <Link
              className="mb-6 inline-flex items-center gap-2 text-[12.5px] font-extrabold text-brand"
              href="/blog"
            >
              &larr; Back to All Insights
            </Link>
            <div>
              <div className="mb-4.5 flex items-center gap-3 text-[11px] font-extrabold tracking-[0.11em] text-brand uppercase">
                <span>{article.categoryName}</span>
                <span>{article.date}</span>
                <span>{article.readTime}</span>
              </div>
              <h1 className="max-w-[15ch] text-[clamp(2.6rem,5vw,4.8rem)] leading-none font-bold tracking-[-0.045em] text-ink">
                {article.title}
              </h1>
              <p className="mt-5 max-w-[680px] text-[clamp(1rem,1.4vw,1.2rem)] leading-[1.7] text-[#57534E]">
                {article.excerpt}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-10.5 w-10.5 place-items-center rounded-full bg-ink text-[20px] font-bold text-white">
                  N
                </span>
                <div>
                  <strong className="block text-[14px] text-ink">
                    {SITE_CONFIG.brandName} Insights Desk
                  </strong>
                  <small className="text-[12px] text-muted-ink">
                    AMFI Registered Mutual Fund Distributor
                  </small>
                </div>
              </div>
            </div>
            <div className="relative mt-9.5 aspect-[16/7] overflow-hidden rounded-[26px] shadow-[0_30px_80px_rgba(23,23,23,0.14)]">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="bg-white py-[clamp(56px,7vw,96px)]">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-start gap-[clamp(36px,7vw,84px)] md:grid-cols-[minmax(0,1fr)_290px]">
              <article
                className="na-dropcap max-w-[720px] text-[16px] leading-[1.85] text-[#44403C]"
                id="na-blog-body"
              >
                <p className="text-[20px] leading-[1.65] text-ink">{article.lead}</p>
                {article.sections.map((section) => (
                  <div key={section.id}>
                    <h2
                      id={section.id}
                      className="mt-10 mb-3.5 scroll-mt-[120px] text-[clamp(1.6rem,2.3vw,2.2rem)] leading-[1.15] font-bold text-ink"
                    >
                      {section.heading}
                    </h2>
                    {section.paragraphs?.map((para) => (
                      <p key={para} className="mt-4.5 first:mt-0">
                        {para}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="my-5 grid list-disc gap-2.5 pl-5">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                <div className="mt-9 rounded-[14px] border border-border bg-[#FFF8F3] px-5.5 py-4.5 text-[12.5px] leading-[1.65] text-muted-ink">
                  <strong>Educational Note:</strong> This article is for investor awareness and
                  educational clarity. Mutual fund investments are subject to market risks; please
                  read all scheme related documents carefully.
                </div>
                {article.relatedLinks && article.relatedLinks.length > 0 && (
                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <span className="mr-1 text-[12px] font-bold tracking-[0.06em] text-muted-ink uppercase">
                      Explore Related:
                    </span>
                    {article.relatedLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-4 py-2 text-[12.5px] font-bold text-ink transition-colors hover:border-brand hover:text-brand"
                      >
                        {item.label} &rarr;
                      </Link>
                    ))}
                  </div>
                )}
              </article>

              <aside className="grid gap-3.5 md:sticky md:top-[120px]">
                <div className="rounded-[20px] border border-border bg-[#FFF8F3] p-5.5">
                  <span className="mb-3 block text-[10px] font-extrabold tracking-[0.13em] text-brand uppercase">
                    On This Page
                  </span>
                  <ol className="grid gap-1">
                    {article.sections.map((section, idx) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="grid grid-cols-[24px_1fr] gap-1.5 border-b border-ink/8 py-2 text-[12.5px] leading-[1.4] text-muted-ink hover:text-ink"
                        >
                          <span className="text-[10px] font-extrabold text-[#A8A29E]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{section.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-[20px] border border-border bg-[#FFF8F3] p-5.5">
                  <span className="mb-3 block text-[10px] font-extrabold tracking-[0.13em] text-brand uppercase">
                    Article Tools
                  </span>
                  <BlogToolActions />
                </div>

                <div className="rounded-[20px] border border-border bg-[#FFF8F3] p-5.5">
                  <span className="mb-2 block text-[10.5px] font-extrabold tracking-[0.12em] text-brand uppercase">
                    Plan With Us
                  </span>
                  <h2 className="mb-2 text-[20px] font-bold text-ink">
                    Put this insight into action.
                  </h2>
                  <p className="mb-4 text-[13px] leading-[1.6] text-muted-ink">
                    Explore our financial calculators or speak with our client support desk for
                    personalised goal mapping.
                  </p>
                  <Link
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-[14.5px] font-bold text-white transition-colors hover:bg-brand"
                    href="/start-your-sip"
                  >
                    Start Your SIP &rarr;
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
