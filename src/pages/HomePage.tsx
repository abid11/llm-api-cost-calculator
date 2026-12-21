import { ArrowDown, ArrowRight } from 'lucide-react';
import { ArticleCover } from '../components/ArticleCover';
import { CalculatorSection } from '../components/CalculatorSection';
import { Reveal } from '../components/Reveal';
import { ARTICLES } from '../data/articles';
import { Link, usePageMeta, useRouter } from '../lib/router';

const FAQS = [
  {
    question: 'Are the model prices guaranteed to be current?',
    answer:
      'No. All default figures are editable estimates last updated in December 2026. Providers adjust API tiers, caching discounts, and hosted open-model rates frequently, so always verify current pricing on the provider’s official pricing page before finalizing a budget.',
  },
  {
    question: 'How does the calculator handle prompt caching?',
    answer:
      'Your cached input percentage splits total monthly input tokens into two parts. The cached share is billed at each model’s cached input rate, while the remaining percentage is billed at the standard input rate. Output tokens are always billed at the output rate.',
  },
  {
    question: 'Why does it assume 30 days per month?',
    answer:
      'Using a consistent 30-day month keeps comparisons clean and predictable across every model: monthly requests equal requests per day multiplied by 30, and yearly cost equals monthly cost multiplied by 12.',
  },
  {
    question: 'Do my inputs or custom prices leave my browser?',
    answer:
      'Never. Every calculation runs locally in your browser using client-side JavaScript. There is no backend server, no login, and no API key required. The tool even continues working offline once loaded.',
  },
];

export function HomePage() {
  usePageMeta(
    'LLM API Cost Calculator — Compare GPT, Claude & Gemini Pricing',
    'Free LLM API cost calculator to estimate and compare monthly and yearly token pricing across OpenAI GPT, Anthropic Claude, Google Gemini, and open models with prompt caching.'
  );

  const { navigateToCalculator } = useRouter();

  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 pb-20 sm:pt-28 sm:pb-28 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="tc-enter text-sm font-medium text-[#1D4ED8] mb-5">
            Client-side estimate tool · OpenAI · Anthropic · Google · Open models
          </p>
          <h1 className="tc-enter tc-enter-delay-1 text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.035em] leading-[1.06] text-[#0B0F19]">
            Know your true LLM API cost before you ship.
          </h1>
          <p className="tc-enter tc-enter-delay-2 mt-6 text-lg sm:text-xl text-[#4B5563] max-w-2xl mx-auto leading-relaxed">
            Compare monthly and yearly token costs across GPT, Claude, Gemini, Llama, DeepSeek,
            and Mistral—with prompt caching, editable rates, and instant rankings.
          </p>
          <div className="tc-enter tc-enter-delay-2 mt-9 flex justify-center">
            <button
              type="button"
              onClick={navigateToCalculator}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-[#1E40AF] active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
            >
              Start calculating
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          <p className="tc-enter tc-enter-delay-2 mt-5 text-xs text-[#6B7280]">
            No signup · No API keys · Runs 100% in your browser
          </p>
        </div>
      </section>

      {/* Core Interactive Calculator */}
      <CalculatorSection />

      {/* How It Works + FAQ */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0F19]">
                How the math works
              </h2>
              <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
                Transparent per-million token arithmetic with no hidden multipliers or black-box estimates.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-[#E5E7EB] pt-10">
              <div>
                <p className="font-mono text-xs font-medium text-[#1D4ED8]">01</p>
                <h3 className="mt-2 text-lg font-bold text-[#0B0F19]">Project monthly volume</h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  Daily requests are multiplied by 30 days to compute total monthly input and output token volume.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-medium text-[#1D4ED8]">02</p>
                <h3 className="mt-2 text-lg font-bold text-[#0B0F19]">Apply prompt caching</h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  The cached input share is priced at the model&apos;s cached rate, and remaining input tokens use the standard rate.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-medium text-[#1D4ED8]">03</p>
                <h3 className="mt-2 text-lg font-bold text-[#0B0F19]">Rank &amp; customize rates</h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  Every model is sorted cheapest first with monthly, yearly, and savings columns. Edit any rate to match your contract.
                </p>
              </div>
            </div>
          </Reveal>

          {/* FAQ */}
          <Reveal delayMs={120}>
            <div className="mt-20 pt-16 border-t border-[#E5E7EB] grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0F19]">
                  Frequently asked questions
                </h2>
                <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">
                  Quick answers on assumptions, pricing updates, and privacy.
                </p>
              </div>
              <dl className="lg:col-span-8 divide-y divide-[#E5E7EB]">
                {FAQS.map((item) => (
                  <div key={item.question} className="py-6 first:pt-0 last:pb-0">
                    <dt className="text-base font-semibold text-[#0B0F19]">{item.question}</dt>
                    <dd className="mt-2 text-sm text-[#4B5563] leading-relaxed">{item.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-20 sm:py-28 bg-[#F7F8FA] border-t border-[#E5E7EB]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0F19]">
                  Guides on LLM pricing
                </h2>
                <p className="mt-2 text-base text-[#4B5563]">
                  Practical notes on token math, caching, and model selection.
                </p>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] whitespace-nowrap shrink-0 transition-colors"
              >
                View all {ARTICLES.length} articles
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ARTICLES.slice(0, 6).map((article, idx) => (
              <Reveal key={article.slug} delayMs={(idx % 3) * 60}>
                <article className="group flex flex-col h-full rounded-2xl bg-white border border-[#E5E7EB] overflow-hidden transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(11,15,25,0.06)]">
                  <Link to={article.path} className="block overflow-hidden aspect-[16/9] bg-[#EFF2F6]">
                    <ArticleCover
                      image={article.image}
                      imageAlt={article.imageAlt}
                      coverVariant={article.coverVariant}
                      className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[#0B0F19] leading-snug">
                      <Link
                        to={article.path}
                        className="hover:text-[#1D4ED8] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-[#4B5563] leading-relaxed flex-1">
                      {article.description}
                    </p>
                    <div className="mt-5">
                      <Link
                        to={article.path}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
                      >
                        Read guide
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
