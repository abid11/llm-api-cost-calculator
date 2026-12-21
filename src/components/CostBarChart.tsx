import { ModelCostResult, formatCurrency } from '../lib/calculator';

interface CostBarChartProps {
  results: ModelCostResult[];
  maxMonthlyCost: number;
}

export function CostBarChart({ results, maxMonthlyCost }: CostBarChartProps) {
  return (
    <div className="space-y-3" role="img" aria-label="Horizontal bar chart comparing estimated monthly API costs across models">
      {results.map((item) => {
        const pct = maxMonthlyCost > 0 ? Math.max(2, (item.monthlyCost / maxMonthlyCost) * 100) : 0;
        const barScale = Math.min(1, Math.max(0.012, pct / 100));

        return (
          <div key={item.id} className="group">
            <div className="flex items-baseline justify-between gap-3 mb-1.5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm font-medium text-[#0B0F19] truncate">
                  {item.model}
                </span>
                <span className="hidden sm:inline text-xs text-[#6B7280] whitespace-nowrap shrink-0">
                  {item.provider}
                </span>
                {item.isCheapest && (
                  <span className="inline-flex items-center rounded-md bg-[#EFF6FF] px-1.5 py-0.5 text-[11px] font-semibold text-[#1D4ED8] whitespace-nowrap shrink-0">
                    Cheapest
                  </span>
                )}
              </div>
              <span className="font-mono text-sm font-medium text-[#0B0F19] tabular-nums whitespace-nowrap shrink-0">
                {formatCurrency(item.monthlyCost)}
                <span className="text-xs font-normal text-[#6B7280]">/mo</span>
              </span>
            </div>

            <div className="h-3 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
              <div
                className={`h-full w-full origin-left rounded-full transition-transform duration-300 ease-out ${
                  item.isCheapest
                    ? 'bg-[#1D4ED8]'
                    : 'bg-[#CBD5E1] group-hover:bg-[#94A3B8]'
                }`}
                style={{
                  transform: `scaleX(${item.monthlyCost > 0 ? barScale : 0})`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
