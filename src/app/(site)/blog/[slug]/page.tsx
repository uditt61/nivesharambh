import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_ARTICLES, getArticleBySlug } from '@/data/blog';
import { SITE_CONFIG } from '@/data/site';
import { BlogReadingProgress, BlogToolActions } from '@/components/BlogArticleClient';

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
    return { title: 'Article Not Found' };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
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

  return (
    <>
      <BlogReadingProgress />

      <main id="main" className="inner-main blog-article-page">
        <section className="blog-post-hero">
          <div className="container">
            <Link className="blog-post-back" href="/blog">
              &larr; Back to All Insights
            </Link>
            <div className="blog-post-head">
              <div className="blog-post-meta">
                <span>{article.categoryName}</span>
                <span>{article.date}</span>
                <span>{article.readTime}</span>
              </div>
              <h1>{article.title}</h1>
              <p className="blog-post-lede">{article.excerpt}</p>
              <div className="blog-post-author">
                <span className="blog-author-mark">N</span>
                <div>
                  <strong>{SITE_CONFIG.brandName} Research Desk</strong>
                  <small>AMFI Registered Mutual Fund Distributor</small>
                </div>
              </div>
            </div>
            <div className="blog-post-cover">
              <img src={article.image} alt={article.title} />
            </div>
          </div>
        </section>

        <section className="blog-post-section">
          <div className="container">
            <div className="blog-post-layout">
              <article className="blog-post-copy" id="na-blog-body">
                <p>{article.lead}</p>
                {article.sections.map((section) => (
                  <div key={section.id}>
                    <h2 id={section.id}>{section.heading}</h2>
                    {section.paragraphs?.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                    {section.bullets && (
                      <ul>
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                <div className="blog-post-disclaimer">
                  <strong>Educational Note:</strong> This article is for investor awareness and
                  educational clarity. Mutual fund investments are subject to market risks; please
                  read all scheme related documents carefully.
                </div>
              </article>

              <aside className="blog-post-aside">
                <div className="blog-post-toc">
                  <span className="blog-tools-label">On This Page</span>
                  <ol>
                    {article.sections.map((section) => (
                      <li key={section.id}>
                        <a href={`#${section.id}`}>{section.heading}</a>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="blog-post-tools">
                  <span className="blog-tools-label">Article Tools</span>
                  <BlogToolActions />
                </div>

                <div className="blog-post-aside-cta">
                  <span>Plan With Us</span>
                  <h2>Put this insight into action.</h2>
                  <p>
                    Explore our financial calculators or speak with our advisory desk for
                    personalised goal mapping.
                  </p>
                  <Link
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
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
