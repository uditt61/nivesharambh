'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '@/data/blog';
import { NaIcon } from '@/components/Icons';
import { cn } from '@/lib/utils';

export function BlogArchiveClient() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const q = searchQuery.trim().toLowerCase();
  const filtered = BLOG_ARTICLES.filter((article) => {
    const matchCategory = activeCategory === 'all' || article.categorySlug === activeCategory;
    const matchQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.categoryName.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
          <button
            type="button"
            className={cn(
              'min-h-[42px] rounded-full border px-4 text-[12.5px] font-bold transition-all',
              activeCategory === 'all'
                ? 'border-ink bg-ink text-white'
                : 'border-border bg-white text-muted-ink hover:border-brand hover:text-ink'
            )}
            onClick={() => setActiveCategory('all')}
          >
            All Guides
          </button>
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              className={cn(
                'min-h-[42px] rounded-full border px-4 text-[12.5px] font-bold transition-all',
                activeCategory === cat.slug
                  ? 'border-ink bg-ink text-white'
                  : 'border-border bg-white text-muted-ink hover:border-brand hover:text-ink'
              )}
              onClick={() => setActiveCategory(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <label className="relative block w-[min(340px,100%)] shrink">
          <NaIcon
            name="search"
            className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-brand"
          />
          <input
            type="search"
            placeholder="Search guides, e.g. SIP, NPS, SWP..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search articles"
            className="h-[46px] w-full rounded-full border border-ink/15 bg-white pr-4.5 pl-11 text-[14px] text-ink focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none"
          />
        </label>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4.5 md:grid-cols-3">
          {filtered.map((art) => (
            <article
              key={art.slug}
              className="group overflow-hidden rounded-[20px] border border-border bg-linear-to-br from-white via-white to-soft-orange transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <Link className="flex h-full flex-col" href={`/blog/${art.slug}`}>
                <div className="relative h-[210px] overflow-hidden bg-peach">
                  <Image
                    src={art.image}
                    alt={art.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5.5">
                  <div className="flex justify-between gap-3 text-[10.5px] font-extrabold tracking-[0.1em] text-brand uppercase">
                    <span>{art.categoryName}</span>
                    <span>{art.date}</span>
                  </div>
                  <h2 className="mt-3.5 mb-2.5 text-[20px] leading-[1.25] font-bold text-ink">
                    {art.title}
                  </h2>
                  <p className="text-[13.5px] leading-[1.65] text-muted-ink">{art.excerpt}</p>
                  <span className="mt-auto inline-flex pt-4.5 text-[12.5px] font-extrabold text-ink">
                    Read Full Guide &rarr;
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="px-5 py-15 text-center text-muted-ink">
          <p>No articles match your current filter or search term.</p>
        </div>
      )}
    </>
  );
}
