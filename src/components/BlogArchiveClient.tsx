'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '@/data/blog';
import { NaIcon } from '@/components/Icons';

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
      <div className="article-toolbar">
        <div className="filter-pills" role="group" aria-label="Filter articles by category">
          <button
            type="button"
            className={activeCategory === 'all' ? 'active' : ''}
            onClick={() => setActiveCategory('all')}
          >
            All Guides
          </button>
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              className={activeCategory === cat.slug ? 'active' : ''}
              onClick={() => setActiveCategory(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <label className="search-field">
          <NaIcon name="search" />
          <input
            type="search"
            placeholder="Search guides, e.g. SIP, NPS, SWP..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search articles"
          />
        </label>
      </div>

      {filtered.length > 0 ? (
        <div className="article-grid">
          {filtered.map((art) => (
            <article key={art.slug} className="article-card reveal-item in">
              <Link className="article-card-content" href={`/blog/${art.slug}`}>
                <div className="article-image">
                  <img src={art.image} alt={art.title} loading="lazy" />
                </div>
                <div className="article-body">
                  <div className="article-meta">
                    <span>{art.categoryName}</span>
                    <span>{art.date}</span>
                  </div>
                  <h2>{art.title}</h2>
                  <p>{art.excerpt}</p>
                  <span className="article-link">Read Full Guide &rarr;</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-articles">
          <p>No articles match your current filter or search term.</p>
        </div>
      )}
    </>
  );
}
