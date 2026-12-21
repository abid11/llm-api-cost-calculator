import { ArrowLeft, ArrowRight, Calculator } from 'lucide-react';
import { ArticleCover } from '../components/ArticleCover';
import { Article, getArticleBySlug } from '../data/articles';
import { Link, usePageMeta, useRouter } from '../lib/router';

interface ArticlePageProps {
  article: Article;
}

export function ArticlePage({ article }: ArticlePageProps) {
  usePageMeta(article.metaTitle, article.description);
  const { navigateToCalculator } = useRouter();

  const related = article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is Article => Boolean(a));

  return (
    <article className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] hover:text-[#0B0F19] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          All articles
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-[#0B0F19]">
            {article.title}
          </h1>
          <p className="mt-5 text-lg text-[#4B5563] leading-relaxed">
            {article.description}
          </p>
        </header>

        <div className="mt-10 overflow-hidden rounded-2xl bg-[#F1F5F9] aspect-[16/9] border border-[#E5E7EB]">
          <ArticleCover
            image={article.image}
            imageAlt={article.imageAlt}
            coverVariant={article.coverVariant}
          />
        </div>

        <div className="mt-10 space-y-6 text-base sm:text-[17px] text-[#374151] leading-[1.75]">
          {article.intro.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          {article.sections.map((section) => (
            <section key={section.heading} className="pt-6 space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19] leading-snug">
                {section.heading}
              </h2>
              {section.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-6 space-y-2 text-[#374151]">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {section.exampleBox && (
                <div className="my-6 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] p-5 sm:p-6">
                  <h3 className="text-sm font-bold text-[#0B0F19]">
                    {section.exampleBox.title}
                  </h3>
                  <div className="mt-3 space-y-1.5 font-mono text-xs sm:text-sm text-[#374151] tabular-nums overflow-x-auto">
                    {section.exampleBox.lines.map((line) => (
                      <p key={line} className="whitespace-pre">
                        {line}
                      </p>
                    ))}
                  </div>
                  {section.exampleBox.total && (
                    <p className="mt-4 pt-3 border-t border-[#E5E7EB] font-mono text-sm font-semibold text-[#1D4ED8] tabular-nums">
                      {section.exampleBox.total}
                    </p>
                  )}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Inline CTA back to calculator */}
        <div className="mt-14 rounded-2xl bg-[#F7F8FA] border border-[#E5E7EB] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h3 className="text-lg font-bold text-[#0B0F19]">Run your own numbers</h3>
            <p className="mt-1 text-sm text-[#4B5563]">
              Plug your daily requests, token averages, and cache hit rate into the calculator.
            </p>
          </div>
          <button
            type="button"
            onClick={navigateToCalculator}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Calculator className="w-4 h-4" aria-hidden="true" />
            Open calculator
          </button>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="mt-14 pt-10 border-t border-[#E5E7EB]">
            <h3 className="text-lg font-bold text-[#0B0F19]">Keep reading</h3>
            <div
              className={`mt-5 grid grid-cols-1 gap-5 ${
                related.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
              }`}
            >
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={rel.path}
                  className="group flex flex-col rounded-xl border border-[#E5E7EB] p-5 hover:border-[#CBD5E1] hover:bg-[#FAFBFD] transition-colors"
                >
                  <p className="text-xs text-[#6B7280]">
                    {rel.category} · {rel.readTime}
                  </p>
                  <p className="mt-2 text-sm font-bold text-[#0B0F19] group-hover:text-[#1D4ED8] transition-colors leading-snug flex-1">
                    {rel.title}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8]">
                    Read guide
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
