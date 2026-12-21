import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import {
  DEFAULT_MODELS,
  DEFAULT_USAGE,
  ModelPricing,
  PRICING_LAST_UPDATED,
  ProviderCategory,
  UsageInputs,
  WORKLOAD_PRESETS,
} from '../data/models';
import {
  DAYS_PER_MONTH,
  buildCopySummary,
  calculateRankedCosts,
  formatCurrency,
  formatInteger,
  formatTokenCount,
} from '../lib/calculator';
import { SliderInput } from './SliderInput';
import { CostBarChart } from './CostBarChart';

const PROVIDER_FILTERS: ProviderCategory[] = ['All', 'OpenAI', 'Anthropic', 'Google', 'Open models'];

function PriceCell({
  value,
  label,
  onChange,
}: {
  value: number;
  label: string;
  onChange: (next: number) => void;
}) {
  const [draft, setDraft] = useState(String(value));
  const [focused, setFocused] = useState(false);

  const display = focused ? draft : formatRate(value);

  return (
    <div className="relative inline-flex items-center justify-end w-full">
      <span className="pointer-events-none absolute left-2 text-xs font-mono text-[#6B7280]">$</span>
      <input
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
        aria-label={label}
        value={display}
        onFocus={() => {
          setFocused(true);
          setDraft(String(value));
        }}
        onChange={(e) => {
          const raw = e.target.value;
          setDraft(raw);
          if (raw === '') {
            onChange(0);
            return;
          }
          const num = Number(raw);
          if (Number.isFinite(num) && num >= 0) {
            onChange(num);
          }
        }}
        onBlur={() => {
          setFocused(false);
          const num = Number(draft);
          const safe = Number.isFinite(num) && num >= 0 ? num : value;
          onChange(safe);
          setDraft(String(safe));
        }}
        className="tc-no-spin w-24 rounded-md border border-[#E5E7EB] bg-white pl-5 pr-2 py-1.5 text-right font-mono text-sm text-[#0B0F19] tabular-nums transition-colors hover:border-[#CBD5E1] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
      />
    </div>
  );
}

function formatRate(rate: number): string {
  if (rate === 0) return '0.00';
  if (rate < 0.1) return rate.toFixed(4).replace(/0$/, '');
  if (Number.isInteger(rate * 100)) return rate.toFixed(2);
  return String(Number(rate.toFixed(4)));
}

export function CalculatorSection() {
  const [usage, setUsage] = useState<UsageInputs>(DEFAULT_USAGE);
  const [models, setModels] = useState<ModelPricing[]>(DEFAULT_MODELS);
  const [providerFilter, setProviderFilter] = useState<ProviderCategory>('All');
  const [copied, setCopied] = useState(false);

  const visibleModels = useMemo(() => {
    if (providerFilter === 'All') return models;
    return models.filter((m) => m.category === providerFilter);
  }, [models, providerFilter]);

  const { totals, results, maxMonthlyCost } = useMemo(
    () => calculateRankedCosts(visibleModels, usage),
    [visibleModels, usage]
  );

  const cheapest = results[0];

  const pricesModified = useMemo(() => {
    return models.some((m, idx) => {
      const def = DEFAULT_MODELS[idx];
      return (
        m.inputPer1M !== def.inputPer1M ||
        m.cachedInputPer1M !== def.cachedInputPer1M ||
        m.outputPer1M !== def.outputPer1M
      );
    });
  }, [models]);

  const updateModelPrice = (
    id: string,
    field: 'inputPer1M' | 'cachedInputPer1M' | 'outputPer1M',
    value: number
  ) => {
    setModels((prev) => prev.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
  };

  const handleResetPrices = () => {
    setModels(DEFAULT_MODELS.map((m) => ({ ...m })));
  };

  const handleCopyResults = async () => {
    const summary = buildCopySummary(usage, totals, results);
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const isPresetActive = (preset: UsageInputs) =>
    preset.requestsPerDay === usage.requestsPerDay &&
    preset.avgInputTokens === usage.avgInputTokens &&
    preset.avgOutputTokens === usage.avgOutputTokens &&
    preset.cachedInputPct === usage.cachedInputPct;

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="scroll-mt-20 py-16 sm:py-24 bg-[#F7F8FA] border-y border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header + Presets */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2
              id="calculator-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0F19]"
            >
              Interactive Cost Calculator
            </h2>
            <p className="mt-2 text-base text-[#4B5563] max-w-2xl">
              Adjust daily traffic, token averages, and cache hit rate. Rankings and charts update
              instantly using a {DAYS_PER_MONTH}-day month assumption.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EBEEF3] self-start md:self-auto"
            role="group"
            aria-label="Workload presets"
          >
            {WORKLOAD_PRESETS.map((preset) => {
              const active = isPresetActive(preset.inputs);
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setUsage(preset.inputs)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#0B0F19] shadow-sm'
                      : 'text-[#4B5563] hover:text-[#0B0F19]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inputs + Volume Summary */}
        <div className="rounded-2xl bg-white border border-[#E5E7EB] shadow-[0_1px_2px_rgba(11,15,25,0.04)] overflow-hidden">
          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            <SliderInput
              id="requests-per-day"
              label="Requests per day"
              helper="API calls sent every 24 hours"
              value={usage.requestsPerDay}
              onChange={(requestsPerDay) => setUsage((prev) => ({ ...prev, requestsPerDay }))}
              min={10}
              sliderMax={50000}
              max={10000000}
              step={1}
              logarithmic
            />
            <SliderInput
              id="avg-input-tokens"
              label="Average input tokens / request"
              helper="System prompt, context, and user message"
              value={usage.avgInputTokens}
              onChange={(avgInputTokens) => setUsage((prev) => ({ ...prev, avgInputTokens }))}
              min={50}
              sliderMax={64000}
              max={2000000}
              step={10}
              logarithmic
            />
            <SliderInput
              id="avg-output-tokens"
              label="Average output tokens / request"
              helper="Model response and reasoning tokens"
              value={usage.avgOutputTokens}
              onChange={(avgOutputTokens) => setUsage((prev) => ({ ...prev, avgOutputTokens }))}
              min={10}
              sliderMax={16000}
              max={500000}
              step={10}
              logarithmic
            />
            <SliderInput
              id="cached-input-pct"
              label="Cached input %"
              helper="Share of input billed at cached rate"
              value={usage.cachedInputPct}
              onChange={(cachedInputPct) =>
                setUsage((prev) => ({ ...prev, cachedInputPct: Math.min(100, Math.max(0, cachedInputPct)) }))
              }
              min={0}
              sliderMax={100}
              max={100}
              step={1}
              suffix="%"
            />
          </div>

          {/* Monthly Volume Summary Strip */}
          <div className="border-t border-[#E5E7EB] bg-[#FAFBFD] px-6 sm:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-[#6B7280]">Monthly requests ({DAYS_PER_MONTH} days)</p>
              <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#0B0F19] tabular-nums">
                {formatInteger(totals.monthlyRequests)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280]">Monthly input tokens</p>
              <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#0B0F19] tabular-nums">
                {formatTokenCount(totals.monthlyInputTokens)}
              </p>
              <p className="mt-0.5 text-xs text-[#6B7280] font-mono tabular-nums">
                {formatTokenCount(totals.uncachedInputTokens)} fresh · {formatTokenCount(totals.cachedInputTokens)} cached
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280]">Monthly output tokens</p>
              <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#0B0F19] tabular-nums">
                {formatTokenCount(totals.monthlyOutputTokens)}
              </p>
              <p className="mt-0.5 text-xs text-[#6B7280] font-mono tabular-nums">
                {formatTokenCount(totals.totalMonthlyTokens)} total tokens
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280]">Lowest estimated monthly</p>
              <p className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#1D4ED8] tabular-nums">
                {cheapest ? formatCurrency(cheapest.monthlyCost) : '$0.00'}
              </p>
              <p className="mt-0.5 text-xs text-[#4B5563] truncate">
                {cheapest ? cheapest.model : '—'}
              </p>
            </div>
          </div>
        </div>

        {/* Ranked Results Table + Chart */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-bold tracking-tight text-[#0B0F19]">
                Ranked Cost Comparison
              </h3>
              <span className="text-xs text-[#6B7280]">
                Cheapest first · {DAYS_PER_MONTH} days/month
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex items-center gap-1 p-1 rounded-lg bg-[#EBEEF3] overflow-x-auto max-w-full"
                role="group"
                aria-label="Filter providers"
              >
                {PROVIDER_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProviderFilter(cat)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      providerFilter === cat
                        ? 'bg-white text-[#0B0F19] shadow-sm'
                        : 'text-[#4B5563] hover:text-[#0B0F19]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopyResults}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  copied
                    ? 'bg-[#0B0F19] text-white'
                    : 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy results
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Results Table */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E5E7EB] shadow-[0_1px_2px_rgba(11,15,25,0.04)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#FAFBFD] text-xs font-medium text-[#4B5563]">
                      <th className="py-3 pl-5 pr-3">Model</th>
                      <th className="py-3 px-3">Provider</th>
                      <th className="py-3 px-3 text-right">Cost / req</th>
                      <th className="py-3 px-3 text-right">Monthly</th>
                      <th className="py-3 px-3 text-right">Yearly</th>
                      <th className="py-3 pl-3 pr-5 text-right">Savings vs max</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9] text-sm">
                    {results.map((row, index) => (
                      <tr
                        key={row.id}
                        className={
                          row.isCheapest
                            ? 'bg-[#EFF6FF]/65'
                            : 'hover:bg-[#FAFBFD] transition-colors'
                        }
                      >
                        <td className="py-3.5 pl-5 pr-3 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-[#6B7280] tabular-nums w-4">
                              {index + 1}
                            </span>
                            <span className="font-medium text-[#0B0F19]">{row.model}</span>
                            {row.isCheapest && (
                              <span className="inline-flex items-center rounded-md bg-[#1D4ED8] px-1.5 py-0.5 text-[11px] font-semibold text-white whitespace-nowrap shrink-0">
                                Cheapest
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-3 text-[#4B5563] whitespace-nowrap">
                          {row.provider}
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono text-[#0B0F19] tabular-nums whitespace-nowrap">
                          {formatCurrency(row.costPerRequest, 'unit')}
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono font-semibold text-[#0B0F19] tabular-nums whitespace-nowrap">
                          {formatCurrency(row.monthlyCost)}
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono text-[#4B5563] tabular-nums whitespace-nowrap">
                          {formatCurrency(row.yearlyCost)}
                        </td>
                        <td className="py-3.5 pl-3 pr-5 text-right font-mono tabular-nums whitespace-nowrap">
                          {row.savingsVsMaxMonthly > 0 ? (
                            <span className="text-[#1D4ED8]">
                              {formatCurrency(row.savingsVsMaxMonthly)}
                              <span className="text-xs text-[#6B7280] ml-1">
                                ({row.savingsVsMaxPct.toFixed(0)}%)
                              </span>
                            </span>
                          ) : (
                            <span className="text-[#6B7280]">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="border-t border-[#E5E7EB] px-5 py-3 text-xs text-[#6B7280]">
                Savings compare each model&apos;s monthly total against the highest-cost model in the current view.
              </div>
            </div>

            {/* Horizontal Bar Chart */}
            <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E5E7EB] shadow-[0_1px_2px_rgba(11,15,25,0.04)] p-6">
              <div className="flex items-baseline justify-between gap-2 mb-5">
                <h4 className="text-base font-bold text-[#0B0F19]">Monthly Cost Comparison</h4>
                <span className="text-xs text-[#6B7280] whitespace-nowrap">USD / 30 days</span>
              </div>
              <CostBarChart results={results} maxMonthlyCost={maxMonthlyCost} />
            </div>
          </div>
        </div>

        {/* Editable Pricing Table */}
        <div className="rounded-2xl bg-white border border-[#E5E7EB] shadow-[0_1px_2px_rgba(11,15,25,0.04)] overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold tracking-tight text-[#0B0F19]">
                Model Pricing (Editable Estimates)
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#4B5563]">
                All rates are USD per 1M tokens · Last updated {PRICING_LAST_UPDATED} · Always verify current pricing with the provider.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetPrices}
              disabled={!pricesModified}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                pricesModified
                  ? 'border-[#D1D5DB] bg-white text-[#0B0F19] hover:bg-[#F7F8FA] cursor-pointer'
                  : 'border-[#E5E7EB] bg-[#F9FAFB] text-[#9CA3AF] cursor-not-allowed'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset prices
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#FAFBFD] text-xs font-medium text-[#4B5563]">
                  <th className="py-3 pl-6 pr-3">Model</th>
                  <th className="py-3 px-3">Provider</th>
                  <th className="py-3 px-3 text-right">Input $/1M tokens</th>
                  <th className="py-3 px-3 text-right">Cached input $/1M</th>
                  <th className="py-3 pl-3 pr-6 text-right">Output $/1M tokens</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] text-sm">
                {models.map((m) => (
                  <tr key={m.id} className="hover:bg-[#FAFBFD] transition-colors">
                    <td className="py-2.5 pl-6 pr-3 font-medium text-[#0B0F19] whitespace-nowrap">
                      {m.model}
                    </td>
                    <td className="py-2.5 px-3 text-[#4B5563] whitespace-nowrap">
                      {m.provider}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <PriceCell
                        value={m.inputPer1M}
                        label={`${m.model} input price per 1 million tokens`}
                        onChange={(val) => updateModelPrice(m.id, 'inputPer1M', val)}
                      />
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <PriceCell
                        value={m.cachedInputPer1M}
                        label={`${m.model} cached input price per 1 million tokens`}
                        onChange={(val) => updateModelPrice(m.id, 'cachedInputPer1M', val)}
                      />
                    </td>
                    <td className="py-2.5 pl-3 pr-6 text-right">
                      <PriceCell
                        value={m.outputPer1M}
                        label={`${m.model} output price per 1 million tokens`}
                        onChange={(val) => updateModelPrice(m.id, 'outputPer1M', val)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-[#E5E7EB] px-6 py-3 bg-[#FAFBFD] text-xs text-[#6B7280]">
            Click any price cell to enter your negotiated enterprise rate or updated provider list price. Hosted open-model prices vary across inference providers.
          </div>
        </div>
      </div>
    </section>
  );
}
