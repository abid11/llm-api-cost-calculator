import { Calculator } from 'lucide-react';
import { PRICING_LAST_UPDATED } from '../data/models';
import { usePageMeta, useRouter } from '../lib/router';

export function AboutPage() {
  usePageMeta(
    'About — TokenCost LLM API Cost Calculator',
    'Learn who TokenCost is built for, how our 30-day token cost methodology works, and why default prices are clearly marked as editable estimates.'
  );
  const { navigateToCalculator } = useRouter();

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0F19]">
            About TokenCost
          </h1>
          <p className="mt-4 text-lg text-[#4B5563] leading-relaxed">
            A straightforward, zero-tracking calculator built to help developers, founders, and
            product teams estimate LLM API bills in seconds.
          </p>
        </header>

        <div className="mt-12 space-y-10 text-base text-[#374151] leading-[1.75]">
          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19]">
              What this tool is
            </h2>
            <p>
              Comparing language model pricing across providers usually means opening half a
              dozen pricing pages, converting per-million token rates into monthly estimates by
              hand, and forgetting to factor in prompt caching. TokenCost brings OpenAI GPT,
              Anthropic Claude, Google Gemini, and popular hosted open models (Llama, DeepSeek,
              and Mistral) into one clean, editable comparison.
            </p>
            <p>
              Everything runs client-side in your browser with no account, no backend database,
              and no API key needed. Once the page loads, every slider, calculation, and chart
              updates instantly—even offline.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19]">
              Who it helps
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Engineers and architects</strong> sizing RAG pipelines, coding assistants,
                and automated workflows before committing to a provider.
              </li>
              <li>
                <strong>Startup founders and product managers</strong> checking unit economics
                and modeling margin impact as daily traffic grows.
              </li>
              <li>
                <strong>Finance and procurement leads</strong> entering negotiated enterprise
                rates directly into the table to compare annual run rates.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19]">
              Calculation methodology
            </h2>
            <p>
              Every estimate assumes a standard <strong>30-day month</strong> (12 months per year):
            </p>
            <div className="rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] p-5 font-mono text-xs sm:text-sm text-[#374151] space-y-1.5 overflow-x-auto">
              <p>monthly_requests   = requests_per_day × 30</p>
              <p>monthly_input      = monthly_requests × avg_input_tokens</p>
              <p>cached_input       = monthly_input × (cached_pct / 100)</p>
              <p>uncached_input     = monthly_input − cached_input</p>
              <p>monthly_output     = monthly_requests × avg_output_tokens</p>
              <p>monthly_cost       = (uncached_input × input_rate + cached_input × cached_rate + monthly_output × output_rate) ÷ 1,000,000</p>
              <p>yearly_cost        = monthly_cost × 12</p>
            </div>
            <p>
              Savings are calculated as the difference between each model&apos;s monthly total and
              the highest-cost model currently shown in the comparison table.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B0F19]">
              Pricing disclaimer
            </h2>
            <p>
              All default model prices are <strong>editable estimates</strong> last updated in{' '}
              {PRICING_LAST_UPDATED}. LLM providers frequently change pricing tiers, introduce
              batch or volume discounts, adjust prompt cache billing rules, and vary rates by
              region or hosting provider. Always verify current pricing directly with the provider
              before making budgeting or contractual decisions.
            </p>
          </section>

          <div className="pt-4">
            <button
              type="button"
              onClick={navigateToCalculator}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors cursor-pointer"
            >
              <Calculator className="w-4 h-4" aria-hidden="true" />
              Open the calculator
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
