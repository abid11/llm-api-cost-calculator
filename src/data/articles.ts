import { CoverVariant } from '../components/ArticleCover';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  exampleBox?: {
    title: string;
    lines: string[];
    total?: string;
  };
}

export interface Article {
  slug: string;
  path: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  publishedDate: string;
  readTime: string;
  image?: string;
  coverVariant?: CoverVariant;
  imageAlt: string;
  intro: string[];
  sections: ArticleSection[];
  relatedSlugs: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'how-token-pricing-works',
    path: '/blog/how-token-pricing-works',
    title: 'How LLM Token Pricing Works: Input, Output, and Cached Tokens',
    metaTitle: 'How LLM Token Pricing Works — TokenCost',
    description:
      'Learn how large language model APIs bill for input tokens, output tokens, and prompt caching, complete with a step-by-step monthly cost calculation.',
    category: 'Pricing Guide',
    publishedDate: 'December 2026',
    readTime: '6 min read',
    image: '/src/assets/images/blog_token_pricing_1797884577733.jpg',
    imageAlt: 'Minimalist white cubes and cobalt glass prisms arranged in orderly rows',
    intro: [
      'Most large language model providers charge by usage rather than flat monthly seats, and the fundamental unit of billing is the token. For English prose, one token roughly equals four characters or about three-quarters of a word. A 1,000-word article is typically around 1,300 to 1,400 tokens.',
      'Code, JSON payloads, non-Latin scripts, and heavily punctuated text tokenize differently—often consuming more tokens per word than plain English. Because providers bill per million tokens, small differences in prompt structure compound quickly once an application serves thousands of requests a day.',
    ],
    sections: [
      {
        heading: 'Why input and output tokens are priced differently',
        paragraphs: [
          'Every API call has two main token buckets: input tokens (everything you send to the model, including system instructions, tool schemas, retrieved documents, and chat history) and output tokens (everything the model generates back, including hidden reasoning tokens on models that support extended thinking).',
          'Generating output tokens is substantially more compute-intensive than reading input tokens because decoding happens sequentially—one token at a time—while prompt ingestion can be parallelized across GPU cores. As a result, providers commonly price output tokens anywhere from 3× to 8× higher than uncached input tokens. If your app produces long essays, code files, or verbose JSON responses, output pricing will often dominate your invoice even when prompts look large.',
        ],
      },
      {
        heading: 'How prompt caching changes the math',
        paragraphs: [
          'Many real-world applications resend the same prefix on every request: a 2,000-token system prompt, a fixed set of tool definitions, or a shared reference document. Prompt caching lets the provider reuse the internal key-value state computed for that repeated prefix instead of recomputing it from scratch.',
          'Cached input tokens are typically discounted by 50% to 90% compared to standard input rates. The cache hit rate—the percentage of your input tokens that qualify as cached—therefore acts as a direct lever on monthly spend. Note that caches have expiration windows and minimum prefix lengths, and some providers charge a small write fee when populating a new cache entry. When modeling your workload, use a conservative hit rate until you measure it in production logs.',
        ],
      },
      {
        heading: 'Understanding per-1M token pricing',
        paragraphs: [
          'Early API pricing was listed per 1,000 tokens, which led to awkward fractions like $0.0005. Today, nearly all major providers quote rates per 1,000,000 (1M) tokens so unit prices remain easy to compare across model tiers.',
          'To convert a per-1M rate into the actual cost for your traffic, divide your monthly token count by 1,000,000 and multiply by the corresponding rate. Doing this separately for uncached input tokens, cached input tokens, and output tokens gives you a transparent monthly estimate you can audit against real invoices.',
        ],
        bullets: [
          'Monthly requests = requests per day × 30 days',
          'Monthly input tokens = monthly requests × average input tokens per request',
          'Cached input tokens = monthly input tokens × (cached % ÷ 100)',
          'Uncached input tokens = monthly input tokens − cached input tokens',
          'Monthly output tokens = monthly requests × average output tokens per request',
        ],
      },
      {
        heading: 'Worked monthly cost example',
        paragraphs: [
          'Suppose your product sends 1,000 requests per day with an average of 2,000 input tokens, 500 output tokens, and a 20% cached input rate. Over a standard 30-day month, that equals 30,000 requests, 60 million total input tokens, and 15 million output tokens.',
          'With 20% caching, 12 million input tokens are billed at the cached rate and 48 million at the standard input rate. Using an illustrative mid-tier rate of $2.00 per 1M input tokens, $0.50 per 1M cached input tokens, and $8.00 per 1M output tokens, the monthly breakdown is straightforward:',
        ],
        exampleBox: {
          title: '30-day calculation breakdown (illustrative rates)',
          lines: [
            'Uncached input:  48M ÷ 1M × $2.00 = $96.00',
            'Cached input:    12M ÷ 1M × $0.50 = $6.00',
            'Output tokens:   15M ÷ 1M × $8.00 = $120.00',
          ],
          total: 'Total estimated monthly cost: $222.00 ($2,664.00/year · $0.0074/request)',
        },
      },
      {
        heading: 'What per-token tables do not always include',
        paragraphs: [
          'Per-token pricing captures the core inference charge, but production systems sometimes incur secondary line items. Reasoning models may bill internal thinking tokens at the output rate even when you only display the final answer. Batch APIs often offer 40% to 50% discounts for asynchronous workloads. Multimodal inputs such as images, audio clips, and PDFs convert into token equivalents that can vary widely by resolution or duration.',
          'Because rates evolve frequently, treat published numbers as starting points. Plug your exact traffic profile and any negotiated rates into our calculator on the home page to see how sensitive your budget is to output length and caching.',
        ],
      },
    ],
    relatedSlugs: ['prompt-caching-explained', 'how-to-estimate-token-usage', 'cutting-llm-api-costs'],
  },
  {
    slug: 'cutting-llm-api-costs',
    path: '/blog/cutting-llm-api-costs',
    title: 'Five Practical Ways to Cut Your LLM API Costs Without Hurting Quality',
    metaTitle: 'How to Cut LLM API Costs — TokenCost',
    description:
      'Reduce monthly GPT, Claude, Gemini, and open-model API bills using prompt caching, model routing, prompt trimming, batch processing, and right-sized models.',
    category: 'Cost Optimization',
    publishedDate: 'December 2026',
    readTime: '7 min read',
    image: '/src/assets/images/blog_cutting_costs_1797884577757.jpg',
    imageAlt: 'Stepped white architectural fins converging into a single streamlined cobalt blue channel',
    intro: [
      'When an AI feature moves from prototype to steady traffic, inference spend often grows faster than user growth. Teams add longer context, chain extra agent steps, and leave a flagship model handling every request—even trivial classification tasks.',
      'The good news is that API bills rarely require a rewrite to shrink. In most production systems, combining a few straightforward engineering changes cuts monthly spend by 40% to 80% while preserving—or even improving—response speed and accuracy.',
    ],
    sections: [
      {
        heading: '1. Maximize prompt caching with stable prefixes',
        paragraphs: [
          'Prompt caching rewards consistency. Place static content—system instructions, policy rules, few-shot examples, and unchanging tool definitions—at the very beginning of every prompt. Push dynamic content like timestamps, user IDs, session variables, and retrieved snippets to the end.',
          'Even a single dynamic date string at line one can invalidate a cache prefix across every user request. Once the prefix is stable, you can routinely push cached input share from 10% up to 60% or higher on multi-turn chat and RAG workloads. Test the effect directly in the calculator by sliding the cached input percentage upward.',
        ],
      },
      {
        heading: '2. Route simple tasks to smaller models',
        paragraphs: [
          'Not every request needs a frontier model. In a typical SaaS application, the majority of calls involve intent routing, keyword extraction, tone checks, formatting, or summarizing short snippets. A small fast model or hosted open model handles those tasks at a tenth—or even a twentieth—of the cost of a flagship model.',
          'A reliable pattern is tiered routing: run a fast, inexpensive model first, validate its structured output against your schema or confidence threshold, and escalate only ambiguous or high-value requests to a larger model. Even shifting 70% of traffic to a smaller tier dramatically lowers your blended cost per request.',
        ],
      },
      {
        heading: '3. Trim prompts and constrain output length',
        paragraphs: [
          'Verbose system prompts often accumulate redundant rules over months of debugging. Auditing your prompt for duplicated instructions, oversized JSON schemas, and unnecessary conversational filler regularly trims 20% to 40% of input tokens with zero loss in behavior.',
          'Because output tokens cost several times more than input tokens, controlling response verbosity delivers even larger savings. Ask for concise answers, return compact JSON keys or enumerations instead of prose explanations, and cap max_tokens sensibly so runaway loops cannot inflate bills.',
        ],
        bullets: [
          'Return short IDs or enum codes instead of restating full source paragraphs.',
          'Retrieve fewer, better-ranked chunks in RAG pipelines instead of stuffing 15 documents into context.',
          'Summarize older conversation turns after a fixed message window instead of replaying entire transcripts.',
        ],
      },
      {
        heading: '4. Use batch APIs for non-urgent workloads',
        paragraphs: [
          'If a job does not need a live response while a user waits—such as nightly document enrichment, catalog tagging, sentiment analysis, eval runs, or generating summaries—check whether your provider offers an asynchronous batch endpoint. Batch queues typically accept jobs with a 24-hour completion window in exchange for substantial discounts, often around 40% to 50% off standard token rates.',
          'You can simulate batch pricing in our calculator by editing the input and output rates directly inside the pricing table to reflect your discounted tier.',
        ],
      },
      {
        heading: '5. Cache identical outputs and measure before optimizing',
        paragraphs: [
          'Beyond prefix caching inside the provider, application-level caching eliminates duplicate calls altogether. Hash normalized queries or cache generated FAQs, translations, and classification labels for repeated inputs. For deterministic extraction tasks, a simple database lookup is both faster and free.',
          'Finally, instrument token usage by feature endpoint rather than staring at one blended monthly invoice. Once you know which single endpoint generates 60% of your output tokens, every optimization effort pays back immediately.',
        ],
      },
    ],
    relatedSlugs: ['prompt-caching-explained', 'batch-api-savings', 'rag-cost-guide'],
  },
  {
    slug: 'choosing-the-right-model',
    path: '/blog/choosing-the-right-model',
    title: 'Choosing the Right LLM for Your Workload: Cost, Latency, and Capability',
    metaTitle: 'Choosing the Right LLM API Model — TokenCost',
    description:
      'A practical framework for picking between GPT, Claude, Gemini, and hosted open models by balancing output quality, latency, context window, and unit economics.',
    category: 'Model Selection',
    publishedDate: 'December 2026',
    readTime: '6 min read',
    image: '/src/assets/images/blog_choosing_model_1797884577487.jpg',
    imageAlt: 'Three geometric sculptures side by side representing small, balanced, and flagship models',
    intro: [
      'Picking a language model from a leaderboard score alone is a common trap. General benchmarks rarely reflect your real prompts, your latency budget, or what you can afford per customer at scale.',
      'A better approach treats model selection like any other infrastructure decision: start with clear requirements for quality, speed, context size, and total cost of ownership, then let real test cases decide the winner.',
    ],
    sections: [
      {
        heading: 'Balance capability against unit economics',
        paragraphs: [
          'Calculate the maximum amount your business can reasonably spend per completed user task. A coding assistant that saves an engineer thirty minutes can justify a higher-cost frontier model. A high-volume support widget processing 50,000 messages a day—or a free-tier consumer feature—usually needs a lean model costing fractions of a cent per request.',
          'Remember that a slightly weaker model paired with clean retrieval, clear examples, and schema validation often outperforms an expensive model fed messy context.',
        ],
      },
      {
        heading: 'Evaluate latency and time to first token',
        paragraphs: [
          'Cost per million tokens does not tell you how responsive a model feels. For interactive chat, autocomplete, or voice workflows, time to first token (TTFT) and streaming speed heavily affect user satisfaction. A slower model can force users to abandon a flow even if it scores two points higher on a reasoning benchmark.',
          'For background pipelines, email digests, or overnight analysis, latency barely matters—which opens the door to higher-throughput open models and discounted batch endpoints.',
        ],
      },
      {
        heading: 'Right-size the context window',
        paragraphs: [
          'Large context windows (hundreds of thousands to over a million tokens) are genuinely useful for ingesting entire codebases, long contracts, or multi-document research packets. However, paying to pass huge raw inputs on every call adds up fast and can introduce subtle recall issues when irrelevant details crowd out the key facts.',
          'Before assuming you need a massive window, compare the monthly bill of a long-context prompt against a focused retrieval pipeline that passes only the top 3,000 to 6,000 relevant tokens.',
        ],
      },
      {
        heading: 'Proprietary APIs vs hosted open models',
        paragraphs: [
          'Hosted open-weight models—such as Llama, DeepSeek, and Mistral deployments—frequently offer very aggressive per-token pricing, predictable behavior across third-party hosts, and the option to self-host later if regulatory or volume requirements shift.',
          'Frontier proprietary APIs often lead on nuanced reasoning, complex multi-step tool calling, and native prompt caching discounts. Running both side by side behind a thin internal wrapper lets you compare real-world output and switch providers without refactoring application logic.',
        ],
      },
      {
        heading: 'Run a lightweight eval on your own workload',
        paragraphs: [
          'Gather 50 to 100 representative examples from your actual product—including tricky edge cases, messy user phrasing, and expected output formats. Send that exact set to three candidate models: a fast budget tier, a balanced mid-tier, and a frontier option.',
          'Grade each model on task completion, format reliability, and latency, then enter the observed average input and output tokens into our calculator. When a model passes 95% of your test cases at one-fifth the monthly cost, the right choice becomes obvious.',
        ],
      },
    ],
    relatedSlugs: ['gpt-vs-claude-vs-gemini-cost', 'open-models-vs-proprietary-apis', 'forecasting-llm-api-spend'],
  },
  {
    slug: 'prompt-caching-explained',
    path: '/blog/prompt-caching-explained',
    title: 'Prompt Caching Explained: How to Cut Input Token Bills by Up to 90%',
    metaTitle: 'Prompt Caching Explained — Save on Input Tokens | TokenCost',
    description:
      'Understand how cached input tokens work, when prompt caching actually pays off, how to restructure prompts for high cache hit rates, and how to measure savings.',
    category: 'Cost Optimization',
    publishedDate: 'December 2026',
    readTime: '7 min read',
    coverVariant: 'caching',
    imageAlt: 'Layered white horizontal slabs sharing an aligned cobalt cached prefix',
    intro: [
      'Prompt caching is one of the highest-leverage cost reductions available to teams using modern LLM APIs. When your application repeatedly sends the same instructions, tool schemas, or background documents, providers can store the intermediate computation for that prefix and bill subsequent reads at a steep discount.',
      'Yet many teams enable caching—or assume automatic caching is working—only to see a disappointing 5% or 10% hit rate on their invoice. Understanding the exact prefix mechanics turns caching from a buzzword into predictable monthly savings.',
    ],
    sections: [
      {
        heading: 'How cached input tokens actually work',
        paragraphs: [
          'When a transformer model reads your prompt, it computes attention keys and values (the KV cache) for every token from start to finish before generating the first output token. On a standard API request, that KV state is discarded as soon as the response finishes.',
          'With prompt caching, the provider saves the KV state for the leading prefix of your prompt in fast memory for a short time-to-live (commonly 5 minutes to 1 hour, depending on the provider and tier). The next request that begins with the exact same byte-for-byte prefix skips recomputing those tokens and pays the discounted cached input rate—often 10% to 25% of the normal input price.',
        ],
      },
      {
        heading: 'When prompt caching helps (and when it does not)',
        paragraphs: [
          'Caching shines whenever the static part of your prompt is large relative to the changing user turn and requests arrive frequently enough to keep the cache warm. Multi-turn conversations, agent loops with large tool definitions, Q&A over a shared policy manual, and coding assistants working inside one repository are ideal candidates.',
          'Conversely, caching delivers minimal benefit for single-shot, low-volume endpoints where every prompt is unique, where the repeated prefix falls below the provider’s minimum token threshold, or where requests arrive hours apart after cache entries expire. Remember that some providers also charge a slightly higher rate on the initial cache write; you break even after only one or two cache hits.',
        ],
      },
      {
        heading: 'Restructure prompts so the stable prefix stays identical',
        paragraphs: [
          'Prefix caching is strictly positional: the moment a single token differs near the start of your prompt, every token after it misses the cache. Auditing token ordering is usually the quickest win.',
        ],
        bullets: [
          'Place static system instructions, formatting rules, and persona definitions first.',
          'Follow immediately with fixed tool/function JSON definitions in a deterministic sorted order.',
          'Place shared reference documents or few-shot examples next.',
          'Move all dynamic values—current date/time, user name, session ID, retrieved query-specific snippets, and latest user message—to the very end.',
          'Serialize JSON consistently so dictionary key ordering never shifts between requests.',
        ],
      },
      {
        heading: 'Worked example: 0% vs 75% cache hit rate',
        paragraphs: [
          'Consider an internal assistant handling 2,000 requests per day (60,000 per month) with an average of 4,000 input tokens and 400 output tokens. Total monthly volume is 240M input tokens and 24M output tokens. Using an illustrative flagship rate of $3.00/1M input, $0.30/1M cached input, and $15.00/1M output (matching Claude Sonnet 4.5 default estimates):',
        ],
        exampleBox: {
          title: '30-day caching impact (60,000 requests/mo)',
          lines: [
            'At 0% cached:   240M × $3.00 + 24M × $15.00 = $720.00 + $360.00 = $1,080.00/mo',
            'At 75% cached:   60M × $3.00 + 180M × $0.30 + 24M × $15.00',
            '                = $180.00 + $54.00 + $360.00 = $594.00/mo',
          ],
          total: 'Net monthly savings: $486.00/mo ($5,832.00/year · 45.0% lower total bill)',
        },
      },
      {
        heading: 'Measuring real cache hit rates with the calculator',
        paragraphs: [
          'Log the cached_tokens (or cache_read_input_tokens) field returned inside your API response metadata alongside total prompt tokens. Divide total cached tokens by total input tokens across a full week of production traffic—not a single benchmark loop—to find your real hit rate.',
          'Enter that exact percentage into the Cached input % slider on our home page calculator. Compare how much more savings caching delivers on models with 90% cache discounts versus hosted open models that may not offer prefix caching discounts at all.',
        ],
      },
    ],
    relatedSlugs: ['how-token-pricing-works', 'cutting-llm-api-costs', 'rag-cost-guide'],
  },
  {
    slug: 'how-to-estimate-token-usage',
    path: '/blog/how-to-estimate-token-usage',
    title: 'How to Estimate LLM Token Usage Before You Launch',
    metaTitle: 'How to Estimate LLM Token Usage Before Launch | TokenCost',
    description:
      'Step-by-step guide to counting tokens in prompts and outputs, sampling real conversations, understanding averages vs p95 tails, and building a realistic forecast.',
    category: 'Pricing Guide',
    publishedDate: 'December 2026',
    readTime: '6 min read',
    coverVariant: 'usage',
    imageAlt: 'Minimalist distribution histogram highlighting average and tail token counts',
    intro: [
      'Guessing "maybe 500 tokens per request" is the fastest way to blow past an early AI budget. Before launching a feature to paying users, spending an hour measuring realistic token counts prevents unpleasant surprises on your first monthly bill.',
      'Fortunately, you do not need millions of live requests to build a dependable forecast. A small, honest sample of realistic inputs and outputs will get you within 10% to 20% of real production volume.',
    ],
    sections: [
      {
        heading: 'Count tokens directly—do not rely only on word count',
        paragraphs: [
          'The classic rule of thumb ("1 token ≈ 0.75 English words" or "≈ 4 characters") works reasonably well for plain prose drafts, but it breaks down on structured payloads. Minified JSON, HTML markup, SQL queries, stack traces, URLs, and non-English languages frequently consume 1.5× to 3× more tokens than you expect from character length alone.',
          'Always measure your system prompt, tool definitions, and sample user inputs using a real tokenizer library or the token usage object returned by a test API call. Do not forget hidden overhead: message role wrappers, JSON schemas for function calling, and internal reasoning tokens all count toward billed totals.',
        ],
      },
      {
        heading: 'Sample realistic conversations and edge cases',
        paragraphs: [
          'A clean single-turn prototype rarely matches how real users behave. If you are building a chat interface, remember that multi-turn conversations resend prior history on every turn—meaning turn 10 carries far more input tokens than turn 1.',
          'Assemble a small representative sample of 30 to 50 prompts covering normal usage, short one-line questions, and heavy power-user inputs (long pasted logs, uploaded documents, or extended back-and-forth threads). Run them through your actual prompt assembly pipeline and record the exact prompt_tokens and completion_tokens returned.',
        ],
      },
      {
        heading: 'Averages drive bills, but percentiles reveal risk',
        paragraphs: [
          'For total monthly billing, the arithmetic mean (average) across requests is what multiplies out against your per-1M rate. However, token usage distributions are heavily right-skewed: a handful of extreme requests pasting massive documents can pull the average far above the median (p50).',
          'Track three numbers during testing so your forecast reflects reality:',
        ],
        bullets: [
          'Median (p50): represents a typical user request and keeps prompt design honest.',
          'Mean (average): the exact figure to enter into the LLM API cost calculator for total monthly spend.',
          '95th / 99th percentile (p95 / p99): reveals worst-case context spikes so you can set input truncation limits and max_tokens caps.',
        ],
      },
      {
        heading: 'Account for multi-step calls and retries',
        paragraphs: [
          'One user action often triggers more than one API call behind the scenes. An agent might call the model once to plan, once to run a tool, and once to summarize—tripling your billed requests per day. Automated evaluation scripts, retry loops on timeout, and background moderation checks add extra calls too.',
          'Count every model invocation per user action as its own request in your estimate. A quick way to sanity-check is to multiply expected daily user actions by your average LLM calls per action.',
        ],
      },
      {
        heading: 'Build a three-case usage forecast',
        paragraphs: [
          'Instead of locking onto a single number, plug three scenarios into the calculator: conservative (expected launch traffic), base (steady growth with realistic multi-turn context), and stress (3× traffic or 2× longer outputs). Note the monthly and yearly delta using the Copy results button so stakeholders can see the range clearly.',
        ],
        exampleBox: {
          title: 'Pre-launch measurement checklist',
          lines: [
            '[ ] Measure fixed prefix (system prompt + tool schemas) in real tokens',
            '[ ] Sample 30–50 realistic user requests including heavy edge cases',
            '[ ] Record mean input tokens, mean output tokens, and p95 spikes',
            '[ ] Count retries, agent loops, and auxiliary calls per user action',
            '[ ] Model launch, expected, and 3× stress scenarios in the calculator',
          ],
        },
      },
    ],
    relatedSlugs: ['how-token-pricing-works', 'forecasting-llm-api-spend', 'rag-cost-guide'],
  },
  {
    slug: 'gpt-vs-claude-vs-gemini-cost',
    path: '/blog/gpt-vs-claude-vs-gemini-cost',
    title: 'GPT vs Claude vs Gemini on Cost: Comparing Flagship and Small Tiers',
    metaTitle: 'GPT vs Claude vs Gemini API Cost Comparison | TokenCost',
    description:
      'Side-by-side monthly cost comparison of OpenAI GPT, Anthropic Claude, and Google Gemini flagship and lightweight models, including output price asymmetry.',
    category: 'Model Comparison',
    publishedDate: 'December 2026',
    readTime: '7 min read',
    coverVariant: 'compare',
    imageAlt: 'Three minimalist architectural columns comparing flagship, balanced, and compact model tiers',
    intro: [
      'OpenAI, Anthropic, and Google each maintain a clear ladder of model tiers: high-capability flagships for demanding reasoning and coding, balanced mid-tiers for everyday production tasks, and ultra-lean models built for speed and scale.',
      'Looking at sticker prices alone can be misleading because input, cached input, and output rates scale differently across providers. Running the exact same workload through every tier exposes where the real cost gaps live.',
    ],
    sections: [
      {
        heading: 'Comparing flagship and small tiers side by side',
        paragraphs: [
          'Below is a direct monthly cost comparison using the default editable estimates on TokenCost for a standard production workload: 1,000 requests/day (30,000/month), 2,000 average input tokens (60M total: 48M fresh, 12M cached at 20%), and 500 average output tokens (15M total).',
        ],
        exampleBox: {
          title: 'Default workload comparison (30 days · 20% cached input)',
          lines: [
            'GPT-4.1 nano       ($0.10 / $0.025 / $0.40):    $11.10/mo  ($133.20/yr)',
            'GPT-4.1 mini       ($0.40 / $0.10  / $1.60):    $44.40/mo  ($532.80/yr)',
            'Gemini 2.5 Flash   ($0.30 / $0.075 / $2.50):    $52.80/mo  ($633.60/yr)',
            'Claude Haiku 4.5   ($1.00 / $0.10  / $5.00):   $124.20/mo  ($1,490.40/yr)',
            'Gemini 2.5 Pro     ($1.25 / $0.3125/ $10.00):  $213.75/mo  ($2,565.00/yr)',
            'GPT-4.1            ($2.00 / $0.50  / $8.00):   $222.00/mo  ($2,664.00/yr)',
            'Claude Sonnet 4.5  ($3.00 / $0.30  / $15.00):  $372.60/mo  ($4,471.20/yr)',
          ],
          total: 'Rates are editable estimates (Dec 2026). Always verify current provider pricing.',
        },
      },
      {
        heading: 'Watch the input-to-output price asymmetry',
        paragraphs: [
          'Notice how input pricing does not tell the whole story. On the example above, Gemini 2.5 Pro charges less per input token ($1.25) than GPT-4.1 ($2.00), yet charges more per output token ($10.00 vs $8.00). On an input-heavy RAG workflow with tiny 100-token answers, Gemini 2.5 Pro pulls comfortably ahead on price. On a code-generation or long-form drafting workflow producing 2,500 output tokens per call, GPT-4.1 becomes cheaper.',
          'The same pattern holds in the lightweight tier: Gemini 2.5 Flash has a lower input rate than GPT-4.1 mini ($0.30 vs $0.40), while GPT-4.1 mini has a lower output rate ($1.60 vs $2.50). Always compare ratios against your own input-to-output token split.',
        ],
      },
      {
        heading: 'How aggressive caching flips the ranking',
        paragraphs: [
          'Anthropic’s cached input discount is particularly steep—dropping input from $3.00 down to $0.30 (90% off) on Claude Sonnet 4.5 and $1.00 to $0.10 on Haiku 4.5. If your application runs long-prefix coding agents or multi-turn customer support with 75% to 85% cached input, the gap between providers narrows dramatically compared to a 0%-cached workload.',
          'Drag the Cached input % slider in our calculator from 0% to 80% to watch the rankings shift in real time.',
        ],
      },
      {
        heading: 'Match model tier to the task—do not standardize blindly',
        paragraphs: [
          'The most cost-effective teams rarely pick a single vendor or model for every endpoint. They match capability to consequence:',
        ],
        bullets: [
          'Classification, routing, tagging, and moderation: use the smallest tier (GPT-4.1 nano, Gemini 2.5 Flash, or hosted small open models).',
          'Everyday chat, extraction, summarization, and structured JSON: balanced workhorses (GPT-4.1 mini, Gemini 2.5 Flash, Claude Haiku 4.5).',
          'Complex architecture reviews, multi-step agents, and nuanced writing: flagship models (Claude Sonnet 4.5, GPT-4.1, Gemini 2.5 Pro).',
        ],
      },
      {
        heading: 'Keep your evaluation portable',
        paragraphs: [
          'Provider pricing drops frequently and new versions launch every few months. Avoid hardcoding vendor-specific assumptions throughout business logic. Put your LLM calls behind a thin adapter interface and periodically rerun your eval suite with updated rates entered in the calculator table.',
        ],
      },
    ],
    relatedSlugs: ['choosing-the-right-model', 'open-models-vs-proprietary-apis', 'prompt-caching-explained'],
  },
  {
    slug: 'open-models-vs-proprietary-apis',
    path: '/blog/open-models-vs-proprietary-apis',
    title: 'Open Models vs Proprietary APIs: Comparing Cost, Control, and Trade-Offs',
    metaTitle: 'Open Models vs Proprietary LLM APIs Cost Guide | TokenCost',
    description:
      'Compare hosted open-weight models like Llama, DeepSeek, and Mistral against proprietary APIs—covering pricing, self-hosting trade-offs, latency, and operations.',
    category: 'Model Comparison',
    publishedDate: 'December 2026',
    readTime: '7 min read',
    coverVariant: 'open',
    imageAlt: 'Modular blue open lattice beside a dense proprietary monolith',
    intro: [
      'Open-weight models have narrowed the quality gap sharply while offering some of the lowest per-token prices on the market. For high-volume extraction, summarization, and straightforward chat, hosted deployments of Llama, DeepSeek, and Mistral routinely cost a fraction of flagship proprietary APIs.',
      'Still, open models are not automatically cheaper end to end—especially once teams start considering self-hosting GPU servers. Here is how to evaluate the real trade-offs.',
    ],
    sections: [
      {
        heading: 'Hosted open-model pricing vs flagship APIs',
        paragraphs: [
          'You do not need to manage GPUs to use open-weight models. Dedicated inference hosts serve Llama, DeepSeek, and Mistral through OpenAI-compatible HTTP APIs billed per million tokens. Because multiple providers compete to host the exact same model weights, margins stay tight and prices drop aggressively.',
          'At 1,000 requests/day (2,000 input, 500 output, 20% cached), illustrative hosted rates put Mistral Small 3.1 ($0.10 / $0.30) at $10.50/month, DeepSeek V3.2 ($0.28 / $0.028 cached / $0.42) at $20.08/month, and Llama 3.3 70B ($0.59 / $0.79) at $47.25/month—well below flagship proprietary tiers ranging from $213 to $373/month.',
        ],
      },
      {
        heading: 'The real economics of self-hosting',
        paragraphs: [
          'Self-hosting open weights on rented cloud GPUs only beats serverless per-token billing when your GPU utilization stays consistently high around the clock. An idle H100 instance still bills every second at 3 a.m. when traffic drops.',
          'Beyond raw GPU rent, self-hosting introduces real engineering costs: autoscaling during spikes, quantization testing, vLLM or TensorRT-LLM tuning, zero-downtime weight rollouts, on-call monitoring, and security patching. For most startups and mid-size teams spending under $10,000 to $20,000 per month on inference, serverless hosted APIs win decisively on total cost of ownership.',
        ],
      },
      {
        heading: 'Quality, reliability, and caching differences',
        paragraphs: [
          'When comparing hosted open models against proprietary APIs, inspect three practical details beyond raw $/1M pricing:',
        ],
        bullets: [
          'Prompt caching support: some third-party open-model hosts bill cached input at full input price, which can eliminate part of their advantage on long-prefix agent workloads.',
          'Structured output & tool calling: frontier proprietary models often have higher first-try compliance on deeply nested JSON schemas and multi-tool workflows.',
          'Throughput & rate limits: latency, cold starts, and uptime vary meaningfully across inference hosts—benchmark your actual chosen host, not just the base model.',
        ],
      },
      {
        heading: 'When open models win vs when proprietary wins',
        paragraphs: [
          'Open models shine for high-volume classification, translation, metadata tagging, batch pipelines, privacy-sensitive deployments requiring VPC isolation or custom data residency, and fine-tuned domain specialists.',
          'Proprietary APIs tend to win for ambiguous multi-step reasoning, complex code refactoring, brand-critical customer writing, multimodal document understanding, and early-stage teams that want zero infrastructure overhead while iterating fast on product-market fit.',
        ],
      },
      {
        heading: 'Adopt a hybrid routing strategy',
        paragraphs: [
          'The best answer is often both. Run a hosted open model or nano proprietary tier for the 70%–80% of predictable, high-volume calls and reserve a flagship proprietary model for complex escalations. Edit the rates in our calculator’s open-model rows to match your specific inference host before deciding.',
        ],
      },
    ],
    relatedSlugs: ['gpt-vs-claude-vs-gemini-cost', 'choosing-the-right-model', 'batch-api-savings'],
  },
  {
    slug: 'rag-cost-guide',
    path: '/blog/rag-cost-guide',
    title: 'What a RAG App Really Costs: Context Bloat, Reranking, and Embeddings',
    metaTitle: 'RAG App Cost Guide — Token & Retrieval Spend | TokenCost',
    description:
      'Break down the real monthly cost of Retrieval-Augmented Generation apps including retrieved chunk inflation, embeddings, reranking, and practical levers to cut spend.',
    category: 'Architecture',
    publishedDate: 'December 2026',
    readTime: '7 min read',
    coverVariant: 'rag',
    imageAlt: 'Multiple document chunks filtering cleanly into a compact context block',
    intro: [
      'Retrieval-Augmented Generation (RAG) is designed to ground LLM responses in private or up-to-date data—but it silently multiplies input token volume. A question that takes 25 tokens to ask routinely turns into an 8,000-token API call once retrieved chunks, citations, and instructions are stitched together.',
      'To budget a RAG feature accurately, look past the embedding fee and focus on the full per-query token pipeline.',
    ],
    sections: [
      {
        heading: 'Why retrieval context dominates the bill',
        paragraphs: [
          'In a standard RAG architecture, you embed the user query, pull the top K document chunks from a vector or hybrid index, concatenate them into the prompt, and ask the LLM to answer using only those sources. If each chunk is 600 tokens and you retrieve K = 12 chunks, that is 7,200 input tokens added to every single request before counting the system prompt or chat history.',
          'Worse, passing too many loosely relevant chunks does not just raise bills—it increases latency and makes the model more likely to cite noisy or contradictory paragraphs.',
        ],
      },
      {
        heading: 'Embeddings and reranking: small line items with big leverage',
        paragraphs: [
          'Teams often worry about embedding costs first, yet embeddings are usually the cheapest component in the stack. Indexing 100 million tokens once with a standard embedding model costs only a few dollars, and embedding short user queries at runtime costs fractions of a cent per thousand queries.',
          'Reranking (using a cross-encoder or dedicated rerank API to score the top 30 retrieved chunks and forward only the best 4 or 5 to the LLM) adds a tiny per-query fee—and frequently pays for itself many times over by cutting LLM input tokens in half while boosting answer accuracy.',
        ],
      },
      {
        heading: 'Worked example: K = 12 chunks vs K = 5 reranked chunks',
        paragraphs: [
          'Suppose a knowledge-base assistant answers 2,500 questions/day (75,000/month) with 450 output tokens and 35% cached input (system rules and static framing). Compare sending 8,000 average input tokens versus trimming to 4,000 input tokens using better chunking and reranking, modeled on GPT-4.1 estimates ($2.00 / $0.50 cached / $8.00):',
        ],
        exampleBox: {
          title: '30-day RAG LLM spend (75,000 requests/mo)',
          lines: [
            '8,000 input tokens (35% cached):',
            '  390M × $2.00 + 210M × $0.50 + 33.75M × $8.00 = $1,155.00/mo',
            '4,000 input tokens (35% cached):',
            '  195M × $2.00 + 105M × $0.50 + 33.75M × $8.00 = $712.50/mo',
          ],
          total: 'Monthly LLM savings: $442.50/mo ($5,310.00/year · 38.3% reduction)',
        },
      },
      {
        heading: 'Five levers to cut RAG spend right away',
        paragraphs: [
          'Before downgrading to a weaker generator model, tighten what you retrieve and pass into the prompt:',
        ],
        bullets: [
          'Reduce K and add a lightweight reranker so only high-confidence passages enter the LLM context.',
          'Tune chunk size (often 300–500 tokens with minimal overlap) instead of passing giant multi-page blobs.',
          'Use hybrid search (BM25 keyword + vector similarity) and metadata filters to eliminate irrelevant documents before ranking.',
          'Keep static RAG instructions and tool schemas at the start of the prompt to maximize prefix caching.',
          'Cache final answers for frequent, unchanged internal questions and deduplicate identical retrieved chunks.',
        ],
      },
      {
        heading: 'Model your RAG workload in the calculator',
        paragraphs: [
          'Try the RAG search preset at the top of our home page calculator, then lower Average input tokens per request to see exactly how much headroom a reranker or tighter chunking budget buys your product before factoring in the tiny rerank fee.',
        ],
      },
    ],
    relatedSlugs: ['prompt-caching-explained', 'cutting-llm-api-costs', 'how-to-estimate-token-usage'],
  },
  {
    slug: 'batch-api-savings',
    path: '/blog/batch-api-savings',
    title: 'Batch APIs and Async Workloads: How to Save 40%–50% on Jobs That Can Wait',
    metaTitle: 'LLM Batch API Savings & Async Workloads | TokenCost',
    description:
      'Learn which LLM tasks qualify for asynchronous batch APIs, typical 40%–50% discounts, queue and retry architecture, and a worked monthly savings calculation.',
    category: 'Cost Optimization',
    publishedDate: 'December 2026',
    readTime: '6 min read',
    coverVariant: 'batch',
    imageAlt: 'Streamlined horizontal queue lanes scheduling asynchronous tasks',
    intro: [
      'Real-time inference is expensive because providers have to keep warm GPU capacity ready to respond in milliseconds. When a job does not have a human staring at a loading spinner, paying full real-time rates wastes roughly half your budget.',
      'Major LLM providers offer asynchronous batch endpoints that schedule jobs during off-peak capacity—typically completing within a 24-hour window—in exchange for a 40% to 50% discount on both input and output tokens.',
    ],
    sections: [
      {
        heading: 'Which workloads can safely move to batch',
        paragraphs: [
          'Audit your API endpoints and separate synchronous user-facing calls from background automation. You will often find that 30% to 60% of total token volume has no sub-second latency requirement.',
        ],
        bullets: [
          'Nightly CRM enrichment, lead scoring, and call transcript summarization.',
          'E-commerce catalog tagging, attribute extraction, and SEO description generation.',
          'Document parsing, PDF classification, and archive backfills.',
          'Offline evaluation suites, regression testing, and synthetic dataset generation.',
          'Weekly digest emails, sentiment trends, and analytics rollups.',
        ],
      },
      {
        heading: 'Typical batch discounts and billing nuances',
        paragraphs: [
          'Most major providers apply a flat 50% discount on standard per-1M input and output rates for batch jobs, while also granting much higher separate rate limits so backfills never throttle live user traffic.',
          'Check whether prompt caching combines with batch discounts on your chosen provider before double-counting both savings. Also verify maximum batch file sizes, item limits per job, and output retention periods.',
        ],
      },
      {
        heading: 'Worked monthly savings example',
        paragraphs: [
          'Suppose your platform runs 10,000 nightly tagging and summary jobs per day (300,000 requests/month), averaging 1,500 input tokens (450M tokens/month, 0% cached) and 300 output tokens (90M tokens/month). Using GPT-4.1 mini standard estimates ($0.40 input, $1.60 output):',
        ],
        exampleBox: {
          title: 'Real-time vs 50% Batch API (300,000 jobs/mo)',
          lines: [
            'Standard API:  450M × $0.40 + 90M × $1.60 = $180.00 + $144.00 = $324.00/mo',
            'Batch API:     50% off standard token rates                   = $162.00/mo',
          ],
          total: 'Annual savings from moving one pipeline: $1,944.00/year',
        },
      },
      {
        heading: 'Designing reliable queues, retries, and idempotency',
        paragraphs: [
          'Asynchronous processing requires a slightly different engineering pattern than synchronous HTTP calls:',
        ],
        bullets: [
          'Assign every item a unique custom_id tied to your database primary key and prompt version so responses map back cleanly.',
          'Design results ingestion to be idempotent—re-running a completed chunk should overwrite or skip safely without duplicating side effects.',
          'Separate partial failures: parse the batch error output file, inspect transient rate/server errors, and requeue only failed IDs with capped retry attempts.',
          'Set a fallback SLA alert if a batch job stays in progress longer than expected so downstream reports degrade gracefully.',
        ],
      },
      {
        heading: 'Simulate batch rates in the calculator',
        paragraphs: [
          'To estimate your exact batch savings, open the editable pricing table on the home page, halve the input and output rates for your target model (or apply your provider’s documented batch discount), and compare against standard pricing. Hit Reset prices whenever you want to return to default estimates.',
        ],
      },
    ],
    relatedSlugs: ['cutting-llm-api-costs', 'open-models-vs-proprietary-apis', 'forecasting-llm-api-spend'],
  },
  {
    slug: 'forecasting-llm-api-spend',
    path: '/blog/forecasting-llm-api-spend',
    title: 'Forecasting and Budgeting LLM API Spend as Your Product Scales',
    metaTitle: 'Forecasting & Budgeting LLM API Spend | TokenCost',
    description:
      'Learn how to translate LLM API bills into unit economics per user, model growth scenarios, configure alerts and caps, and run a calm monthly cost review.',
    category: 'Finance & Ops',
    publishedDate: 'December 2026',
    readTime: '6 min read',
    coverVariant: 'forecast',
    imageAlt: 'Minimalist chart fan showing conservative and high-growth spend trajectories',
    intro: [
      'A $45 monthly prototype invoice feels effortless. Six months later, after a launch post goes viral and a handful of power users discover your longest workflow, that same endpoint can turn into a four- or five-figure surprise.',
      'Good spend forecasting ties API costs directly to product unit economics so engineering and finance stay aligned as traffic multiplies.',
    ],
    sections: [
      {
        heading: 'Translate monthly totals into unit economics',
        paragraphs: [
          'Raw token bills do not reveal whether your business is healthy—cost per active user, cost per completed workflow, and gross margin impact do. Start by dividing each feature’s estimated monthly cost by the number of active users or billed seats that generate it.',
          'Suppose a SaaS feature averages 30 requests per active user per month (2,000 input tokens, 500 output tokens, 20% cached). On GPT-4.1 mini ($0.40 / $0.10 / $1.60), 1,000 active users cost $44.40/month—just $0.044 per user. If you charge $29/month per seat, inference represents 0.15% of revenue. If you instead ran an unoptimized flagship model on a free consumer app with ad revenue, the margin math looks completely different.',
        ],
        exampleBox: {
          title: 'Linear growth table (30 requests/user/mo · GPT-4.1 mini)',
          lines: [
            ' 1,000 active users  (30,000 req/mo):     $44.40/mo   ($532.80/yr)',
            '10,000 active users (300,000 req/mo):    $444.00/mo ($5,328.00/yr)',
            '50,000 active users (1.5M req/mo):     $2,220.00/mo ($26,640.00/yr)',
          ],
          total: 'Unit cost baseline: $0.0444 per active user per month',
        },
      },
      {
        heading: 'Plan for non-linear growth scenarios',
        paragraphs: [
          'Inference spend often grows faster than user count. As customers trust your product, they paste longer files, run multi-turn sessions, and trigger automated workflows more often. Always model a "high engagement" scenario where both request volume and average input/output tokens rise by 30% to 50% simultaneously.',
          'Use the calculator’s synced sliders to test that compounding effect in seconds, and share the plain-text summary using Copy results in your quarterly planning doc.',
        ],
      },
      {
        heading: 'Set layered alerts, rate limits, and hard caps',
        paragraphs: [
          'Budget overruns rarely come from steady customers; they usually come from an accidental infinite retry loop, a scraper hitting an unauthenticated endpoint, or a single power user abusing an "unlimited" tier. Protect your account with three guardrails:',
        ],
        bullets: [
          'Provider billing alerts at 50%, 75%, and 90% of monthly budget—plus a hard spending limit on dev/staging keys.',
          'Application-level per-user rate limits and daily token quotas tied to each subscription tier.',
          'Sensible max_tokens limits and retry backoff caps (e.g., max 2 retries on transient 5xx errors).',
        ],
      },
      {
        heading: 'Separate production, staging, and evaluation keys',
        paragraphs: [
          'Never share a single API key across environments. Issuing distinct API keys (or separate provider projects) for production features, staging, and automated eval suites lets you spot immediately when a nightly test script accidentally burns half your monthly budget.',
        ],
      },
      {
        heading: 'Run a 20-minute monthly review routine',
        paragraphs: [
          'Once a month, pull token usage grouped by feature endpoint and check four numbers: total spend vs forecast, cost per active user, average input/output tokens per request (catching silent prompt bloat), and actual cache hit rate. Pair that quick check with updated provider list prices—newer small models frequently offer the same quality for 30% to 60% less within six months.',
        ],
      },
    ],
    relatedSlugs: ['how-to-estimate-token-usage', 'cutting-llm-api-costs', 'batch-api-savings'],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
