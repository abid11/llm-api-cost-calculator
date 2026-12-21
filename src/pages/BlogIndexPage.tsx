import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ArticleCover } from '../components/ArticleCover';
import { ARTICLES } from '../data/articles';
import { Link, usePageMeta } from '../lib/router';

export function BlogIndexPage() {
  usePageMeta(
    'Blog — 10 LLM API Cost & Token Pricing Guides | TokenCost',
    'Browse 10 original guides on LLM token pricing, prompt caching, estimating usage, GPT vs Claude vs Gemini costs, open models, RAG spend, batch APIs, and budgeting.'
  );

  const categories = ['All', ...Array.from(new Set(ARTICLES.map((a) => a.category)))];
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredArticles =
    activeCategory === 'All'
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === activeCategory);

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0F19]">
              Blog
            </h1>
            <p className="mt-4 text-lg text-[#4B5563] leading-relaxed">
              {ARTICLES.length} original, practical guides on token billing, prompt caching,
              model selection, and controlling AI inference spend in production.
            </p>
          </div>

          <p className="text-xs font-mono text-[#6B7280] tabular-nums whitespace-nowrap shrink-0">
            Showing {filteredArticles.length} of {ARTICLES.length} articles
          </p>
        </div>

        {/* Interactive Category Filter */}
        <div
          className="mt-8 flex items-center gap-1.5 p-1 rounded-lg bg-[#F1F5F9] overflow-x-auto max-w-full"
          role="group"
          aria-label="Filter articles by topic"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-white text-[#0B0F19] shadow-sm'
                  : 'text-[#4B5563] hover:text-[#0B0F19]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="py-9 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center"
            >
              <Link
                to={article.path}
                className="md:col-span-5 block overflow-hidden rounded-xl aspect-[16/9] bg-[#F1F5F9] border border-[#E5E7EB]/80"
              >
                <ArticleCover
                  image={article.image}
                  imageAlt={article.imageAlt}
                  coverVariant={article.coverVariant}
                  className="transition-transform duration-300 ease-out hover:scale-[1.03]"
                />
              </Link>
              <div className="md:col-span-7">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0B0F19] leading-snug">
                  <Link
                    to={article.path}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
                  {article.description}
                </p>
                <div className="mt-5">
                  <Link
                    to={article.path}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
                  >
                    Read article
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
