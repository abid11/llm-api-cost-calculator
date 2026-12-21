import { ModelPricing, UsageInputs, PRICING_LAST_UPDATED } from '../data/models';

export const DAYS_PER_MONTH = 30;
export const MONTHS_PER_YEAR = 12;

export interface TokenTotals {
  monthlyRequests: number;
  monthlyInputTokens: number;
  uncachedInputTokens: number;
  cachedInputTokens: number;
  monthlyOutputTokens: number;
  totalMonthlyTokens: number;
}

export interface ModelCostResult extends ModelPricing {
  uncachedInputCost: number;
  cachedInputCost: number;
  outputCost: number;
  costPerRequest: number;
  monthlyCost: number;
  yearlyCost: number;
  savingsVsMaxMonthly: number;
  savingsVsMaxPct: number;
  isCheapest: boolean;
}

export function clampNonNegative(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return value;
}

export function computeTokenTotals(inputs: UsageInputs): TokenTotals {
  const requestsPerDay = clampNonNegative(inputs.requestsPerDay);
  const avgInputTokens = clampNonNegative(inputs.avgInputTokens);
  const avgOutputTokens = clampNonNegative(inputs.avgOutputTokens);
  const cachedPct = Math.min(100, Math.max(0, clampNonNegative(inputs.cachedInputPct)));

  const monthlyRequests = requestsPerDay * DAYS_PER_MONTH;
  const monthlyInputTokens = monthlyRequests * avgInputTokens;
  const cachedInputTokens = monthlyInputTokens * (cachedPct / 100);
  const uncachedInputTokens = monthlyInputTokens - cachedInputTokens;
  const monthlyOutputTokens = monthlyRequests * avgOutputTokens;

  return {
    monthlyRequests,
    monthlyInputTokens,
    uncachedInputTokens,
    cachedInputTokens,
    monthlyOutputTokens,
    totalMonthlyTokens: monthlyInputTokens + monthlyOutputTokens,
  };
}

export function calculateRankedCosts(
  models: ModelPricing[],
  inputs: UsageInputs
): { totals: TokenTotals; results: ModelCostResult[]; maxMonthlyCost: number; minMonthlyCost: number } {
  const totals = computeTokenTotals(inputs);

  const raw = models.map((m) => {
    const inputRate = clampNonNegative(m.inputPer1M);
    const cachedRate = clampNonNegative(m.cachedInputPer1M);
    const outputRate = clampNonNegative(m.outputPer1M);

    const uncachedInputCost = (totals.uncachedInputTokens / 1_000_000) * inputRate;
    const cachedInputCost = (totals.cachedInputTokens / 1_000_000) * cachedRate;
    const outputCost = (totals.monthlyOutputTokens / 1_000_000) * outputRate;
    const monthlyCost = uncachedInputCost + cachedInputCost + outputCost;
    const costPerRequest = totals.monthlyRequests > 0 ? monthlyCost / totals.monthlyRequests : 0;
    const yearlyCost = monthlyCost * MONTHS_PER_YEAR;

    return {
      ...m,
      uncachedInputCost,
      cachedInputCost,
      outputCost,
      costPerRequest,
      monthlyCost,
      yearlyCost,
    };
  });

  raw.sort((a, b) => a.monthlyCost - b.monthlyCost || a.model.localeCompare(b.model));

  const maxMonthlyCost = raw.length > 0 ? raw[raw.length - 1].monthlyCost : 0;
  const minMonthlyCost = raw.length > 0 ? raw[0].monthlyCost : 0;

  const results: ModelCostResult[] = raw.map((item) => {
    const savingsVsMaxMonthly = Math.max(0, maxMonthlyCost - item.monthlyCost);
    const savingsVsMaxPct = maxMonthlyCost > 0 ? (savingsVsMaxMonthly / maxMonthlyCost) * 100 : 0;
    const isCheapest = raw.length > 0 && Math.abs(item.monthlyCost - minMonthlyCost) < 1e-12;

    return {
      ...item,
      savingsVsMaxMonthly,
      savingsVsMaxPct,
      isCheapest,
    };
  });

  return { totals, results, maxMonthlyCost, minMonthlyCost };
}

/**
 * Formats USD currency cleanly so small unit costs never collapse to "$0.00".
 */
export function formatCurrency(value: number, mode: 'total' | 'unit' = 'total'): string {
  const safe = Number.isFinite(value) ? value : 0;
  const abs = Math.abs(safe);

  if (abs === 0) return '$0.00';

  if (mode === 'unit') {
    if (abs < 0.0001) {
      return `$${safe.toLocaleString('en-US', { minimumFractionDigits: 6, maximumFractionDigits: 6 })}`;
    }
    if (abs < 0.01) {
      return `$${safe.toLocaleString('en-US', { minimumFractionDigits: 5, maximumFractionDigits: 5 })}`;
    }
    if (abs < 1) {
      return `$${safe.toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 4 })}`;
    }
    return `$${safe.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  // Monthly / Yearly / Savings totals
  if (abs < 0.001) {
    return `$${safe.toLocaleString('en-US', { minimumFractionDigits: 5, maximumFractionDigits: 5 })}`;
  }
  if (abs < 0.01) {
    return `$${safe.toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 4 })}`;
  }
  if (abs < 1) {
    return `$${safe.toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 })}`;
  }
  return `$${safe.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatTokenCount(count: number): string {
  const safe = Math.round(clampNonNegative(count));
  if (safe >= 1_000_000_000) {
    return `${(safe / 1_000_000_000).toFixed(2).replace(/\.?0+$/, '')}B`;
  }
  if (safe >= 1_000_000) {
    return `${(safe / 1_000_000).toFixed(2).replace(/\.?0+$/, '')}M`;
  }
  if (safe >= 10_000) {
    return `${(safe / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return safe.toLocaleString('en-US');
}

export function formatInteger(value: number): string {
  return Math.round(clampNonNegative(value)).toLocaleString('en-US');
}

export function buildCopySummary(
  inputs: UsageInputs,
  totals: TokenTotals,
  results: ModelCostResult[]
): string {
  const lines: string[] = [
    'LLM API Cost Calculator — Estimate Summary',
    `Assumption: ${DAYS_PER_MONTH} days/month (12 months/year) · Prices are editable estimates (${PRICING_LAST_UPDATED})`,
    '',
    'Inputs:',
    `- Requests/day: ${formatInteger(inputs.requestsPerDay)} (${formatInteger(totals.monthlyRequests)}/month)`,
    `- Avg input tokens/request: ${formatInteger(inputs.avgInputTokens)}`,
    `- Avg output tokens/request: ${formatInteger(inputs.avgOutputTokens)}`,
    `- Cached input share: ${inputs.cachedInputPct}%`,
    '',
    'Monthly token volume:',
    `- Input tokens: ${formatInteger(totals.monthlyInputTokens)} (${formatInteger(totals.uncachedInputTokens)} uncached, ${formatInteger(totals.cachedInputTokens)} cached)`,
    `- Output tokens: ${formatInteger(totals.monthlyOutputTokens)}`,
    '',
    'Ranked results (cheapest first):',
  ];

  results.forEach((row, idx) => {
    const tag = row.isCheapest ? ' [Cheapest]' : '';
    lines.push(
      `${idx + 1}. ${row.model} (${row.provider})${tag} — ${formatCurrency(row.costPerRequest, 'unit')}/req | ${formatCurrency(row.monthlyCost)}/mo | ${formatCurrency(row.yearlyCost)}/yr | Saves ${formatCurrency(row.savingsVsMaxMonthly)}/mo`
    );
  });

  lines.push('');
  lines.push('Always verify current pricing directly with each provider.');

  return lines.join('\n');
}
