export type ProviderCategory = 'All' | 'OpenAI' | 'Anthropic' | 'Google' | 'Open models';

export interface ModelPricing {
  id: string;
  model: string;
  provider: string;
  category: Exclude<ProviderCategory, 'All'>;
  inputPer1M: number;
  cachedInputPer1M: number;
  outputPer1M: number;
  note?: string;
}

export const PRICING_LAST_UPDATED = 'December 2026';

export const DEFAULT_MODELS: ModelPricing[] = [
  {
    id: 'gpt-4-1',
    model: 'GPT-4.1',
    provider: 'OpenAI',
    category: 'OpenAI',
    inputPer1M: 2.0,
    cachedInputPer1M: 0.5,
    outputPer1M: 8.0,
  },
  {
    id: 'gpt-4-1-mini',
    model: 'GPT-4.1 mini',
    provider: 'OpenAI',
    category: 'OpenAI',
    inputPer1M: 0.4,
    cachedInputPer1M: 0.1,
    outputPer1M: 1.6,
  },
  {
    id: 'gpt-4-1-nano',
    model: 'GPT-4.1 nano',
    provider: 'OpenAI',
    category: 'OpenAI',
    inputPer1M: 0.1,
    cachedInputPer1M: 0.025,
    outputPer1M: 0.4,
  },
  {
    id: 'claude-sonnet-4-5',
    model: 'Claude Sonnet 4.5',
    provider: 'Anthropic',
    category: 'Anthropic',
    inputPer1M: 3.0,
    cachedInputPer1M: 0.3,
    outputPer1M: 15.0,
  },
  {
    id: 'claude-haiku-4-5',
    model: 'Claude Haiku 4.5',
    provider: 'Anthropic',
    category: 'Anthropic',
    inputPer1M: 1.0,
    cachedInputPer1M: 0.1,
    outputPer1M: 5.0,
  },
  {
    id: 'gemini-2-5-pro',
    model: 'Gemini 2.5 Pro',
    provider: 'Google',
    category: 'Google',
    inputPer1M: 1.25,
    cachedInputPer1M: 0.3125,
    outputPer1M: 10.0,
  },
  {
    id: 'gemini-2-5-flash',
    model: 'Gemini 2.5 Flash',
    provider: 'Google',
    category: 'Google',
    inputPer1M: 0.3,
    cachedInputPer1M: 0.075,
    outputPer1M: 2.5,
  },
  {
    id: 'deepseek-v3-2',
    model: 'DeepSeek V3.2',
    provider: 'DeepSeek (hosted)',
    category: 'Open models',
    inputPer1M: 0.28,
    cachedInputPer1M: 0.028,
    outputPer1M: 0.42,
  },
  {
    id: 'llama-3-3-70b',
    model: 'Llama 3.3 70B',
    provider: 'Meta (hosted)',
    category: 'Open models',
    inputPer1M: 0.59,
    cachedInputPer1M: 0.59,
    outputPer1M: 0.79,
  },
  {
    id: 'mistral-small-3-1',
    model: 'Mistral Small 3.1',
    provider: 'Mistral (hosted)',
    category: 'Open models',
    inputPer1M: 0.1,
    cachedInputPer1M: 0.1,
    outputPer1M: 0.3,
  },
];

export interface UsageInputs {
  requestsPerDay: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  cachedInputPct: number;
}

export const DEFAULT_USAGE: UsageInputs = {
  requestsPerDay: 1000,
  avgInputTokens: 2000,
  avgOutputTokens: 500,
  cachedInputPct: 20,
};

export interface WorkloadPreset {
  id: string;
  label: string;
  inputs: UsageInputs;
}

export const WORKLOAD_PRESETS: WorkloadPreset[] = [
  {
    id: 'default',
    label: 'Typical app',
    inputs: { requestsPerDay: 1000, avgInputTokens: 2000, avgOutputTokens: 500, cachedInputPct: 20 },
  },
  {
    id: 'support',
    label: 'Support bot',
    inputs: { requestsPerDay: 5000, avgInputTokens: 1500, avgOutputTokens: 350, cachedInputPct: 50 },
  },
  {
    id: 'rag',
    label: 'RAG search',
    inputs: { requestsPerDay: 2500, avgInputTokens: 8000, avgOutputTokens: 450, cachedInputPct: 35 },
  },
  {
    id: 'coding',
    label: 'Coding assistant',
    inputs: { requestsPerDay: 800, avgInputTokens: 16000, avgOutputTokens: 1200, cachedInputPct: 65 },
  },
];
