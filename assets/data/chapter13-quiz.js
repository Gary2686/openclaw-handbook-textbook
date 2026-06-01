window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter13 = [
  {
    q_zh: "Router 模式的核心想法是?",
    q_en: "What's the core idea of Router mode?",
    options_zh: ["全部使用 Opus 確保品質", "用小模型先分類複雜度,再把請求路由到合適的模型", "禁止 GPT", "用 random 選模型"],
    options_en: ["Always use Opus for quality", "A small classifier scores complexity first, then routes to the right model", "Block GPT entirely", "Pick a model randomly"],
    answer: 1,
    explain_zh: "Router 用便宜的分類器把對的問題交給對的模型,在不犧牲品質的前提下大幅省錢。",
    explain_en: "Router uses a cheap classifier to route correctly — saving money with negligible quality loss."
  },
  {
    q_zh: "下列哪一個工作最適合用「本地 7B – 13B 模型」?",
    q_en: "Which is the best fit for local 7B – 13B models?",
    options_zh: ["寫一篇 5,000 字小說", "批次分類郵件", "解 IMO 數學題", "做晶片光罩設計"],
    options_en: ["Write a 5,000-word novel", "Batch-classify emails", "Solve IMO math", "Photomask design"],
    answer: 1,
    explain_zh: "分類、抽摘要、格式化等任務小模型已足,且可享受本地零邊際成本。",
    explain_en: "Classification, extraction, formatting are well within small-model range — with zero marginal cost locally."
  },
  {
    q_zh: "「量化 (Quantization)」對 LLM 推理的最大價值是?",
    q_en: "Quantization's biggest value for LLM inference is:",
    options_zh: ["改變模型架構", "縮小模型體積與加速推理,代價是極小的精度下降", "讓模型只懂中文", "讓模型免費"],
    options_en: ["Changes architecture", "Shrinks size and accelerates inference at small accuracy cost", "Restricts to Chinese", "Makes it free"],
    answer: 1,
    explain_zh: "4-bit / 5-bit 量化讓 7B 模型壓到 4 – 5 GB,可在筆電 / Mac mini 上順跑。",
    explain_en: "4-bit / 5-bit quantization shrinks a 7B model to 4 – 5 GB — runnable on laptops / Mac minis."
  },
  {
    q_zh: "Prompt Caching 主要省的是哪一塊成本?",
    q_en: "Prompt Caching primarily saves on which cost?",
    options_zh: ["輸出 token", "輸入 token (系統提示與大段參考內容)", "GPU 折舊", "硬碟"],
    options_en: ["Output tokens", "Input tokens (system prompts + large refs)", "GPU depreciation", "Disk"],
    answer: 1,
    explain_zh: "輸入 token 是大頭。Prompt caching 把不變部分快取,後續輪只算差異,常省 70 – 90% 輸入。",
    explain_en: "Input tokens dominate. Prompt caching memoizes the unchanging parts; subsequent turns pay only the diff — 70 – 90% off input."
  },
  {
    q_zh: "下列何者<strong>不</strong>是 token 優化的合理做法?",
    q_en: "Which is <strong>NOT</strong> a reasonable token-optimization tactic?",
    options_zh: ["移除 HTML <script>/<style>", "舊歷史壓成摘要", "把所有東西塞滿 200k context 確保 LLM 看到", "結構化資料替代散文"],
    options_en: ["Strip HTML <script>/<style>", "Compress old history into summaries", "Stuff 200k context to make sure the LLM sees everything", "Use structured data over prose"],
    answer: 2,
    explain_zh: "把 context 塞滿不是優化 — 反而增加成本與「lost in the middle」效應(Ch.4)。",
    explain_en: "Filling context isn't optimization — it inflates cost and triggers 'lost in the middle' (Ch.4)."
  },
  {
    q_zh: "Ollama 提供的 API 介面與下列何者相容?",
    q_en: "Ollama's API is compatible with:",
    options_zh: ["FTP", "OpenAI 的 /v1/chat/completions", "SMTP", "Bitcoin RPC"],
    options_en: ["FTP", "OpenAI's /v1/chat/completions", "SMTP", "Bitcoin RPC"],
    answer: 1,
    explain_zh: "Ollama 提供 OpenAI 相容介面,寫好的 client 多半換個 base URL 就能切過去。",
    explain_en: "Ollama exposes an OpenAI-compatible endpoint; most clients only need a base-URL swap."
  },
  {
    q_zh: "GGUF 是?",
    q_en: "GGUF is:",
    options_zh: ["一種網路協定", "llama.cpp 系統用的量化權重檔格式", "Linux 發行版", "JavaScript runtime"],
    options_en: ["A network protocol", "llama.cpp's quantized weight file format", "A Linux distro", "A JS runtime"],
    answer: 1,
    explain_zh: "GGUF (GPT-Generated Unified Format) 是 llama.cpp / Ollama 系列採用的標準權重格式,支援多種量化等級。",
    explain_en: "GGUF (GPT-Generated Unified Format) is the standard weight format for llama.cpp / Ollama, supporting various quantization levels."
  },
  {
    q_zh: "下列何者<strong>不</strong>是分級家族中 Haiku-tier 的典型強項?",
    q_en: "Which is <strong>NOT</strong> a typical strength of the Haiku tier?",
    options_zh: ["低延遲", "便宜", "深度多步推理 (e.g. 數學競賽題)", "格式化抽取"],
    options_en: ["Low latency", "Cheap", "Deep multi-step reasoning (e.g. math olympiad)", "Format extraction"],
    answer: 2,
    explain_zh: "Haiku 級主打速度與便宜,複雜推理應交給 Opus / Reasoning 級。",
    explain_en: "The Haiku tier optimizes for speed/cost; deep reasoning belongs to Opus / Reasoning."
  },
  {
    q_zh: "本地 LLM<strong>主要</strong>的隱私優勢來自?",
    q_en: "Local LLM's <strong>main</strong> privacy benefit comes from:",
    options_zh: ["有 GPU", "對話資料完全不離開本機,不會送進第三方廠商", "速度快", "免費"],
    options_en: ["Having a GPU", "Conversations never leave the box — no third-party transit", "Speed", "Cost"],
    answer: 1,
    explain_zh: "本地推理把資料留在 daemon 與 GPU,徹底切斷對外暴露。",
    explain_en: "Local inference keeps data on the daemon and GPU — fully severing external exposure."
  },
  {
    q_zh: "下列何者最能說明「結構化 JSON 比散文更省 token」?",
    q_en: "Which best explains why structured JSON saves more tokens than prose?",
    options_zh: ["JSON 沒有空格", "JSON 重複的鍵可省略;欄位簡短;格式緊湊,通常 3 – 5× 更短", "JSON 是壓縮格式", "JSON 強制英文"],
    options_en: ["JSON has no spaces", "Repeated keys can be omitted; fields are short; layout is dense — often 3 – 5× shorter", "JSON is a compressed format", "JSON is English-only"],
    answer: 1,
    explain_zh: "結構化格式天生緊湊,且模型可精準引用欄位,token 與幻覺都降低。",
    explain_en: "Structured formats are inherently dense, and the model can reference fields precisely — fewer tokens AND less hallucination."
  },
  {
    q_zh: "對「想跑 70B 模型在筆電」最現實的處理方式是?",
    q_en: "Most realistic approach for running 70B on a laptop:",
    options_zh: ["直接跑 (沒問題)", "改成 router 模式:筆電跑分類 / 嵌入用 7B,複雜題目走商用 API", "買新筆電", "改用 GPT-2"],
    options_en: ["Just run it", "Switch to router mode: 7B locally for classify/embed; flagship API for hard tasks", "Buy a new laptop", "Use GPT-2"],
    answer: 1,
    explain_zh: "70B 即使量化也需 40 GB+ VRAM,一般筆電跑不動。混合 (hybrid) 是最務實。",
    explain_en: "70B even quantized needs 40 GB+ VRAM — out of reach for typical laptops. Hybrid is the pragmatic answer."
  },
  {
    q_zh: "Router 的「分類器」通常採用哪一種模型?",
    q_en: "Routers typically use which model as classifier?",
    options_zh: ["Opus", "最便宜的小模型 (Haiku / Mini / Flash)", "本地大模型", "圖像模型"],
    options_en: ["Opus", "The cheapest small model (Haiku / Mini / Flash)", "A local giant", "An image model"],
    answer: 1,
    explain_zh: "分類器要在「每個請求」都跑,必須便宜快速。Haiku-tier 在此尤其適合。",
    explain_en: "Classifiers run on every request — they must be cheap and fast. Haiku-tier excels here."
  },
  {
    q_zh: "「全部走 Opus」與 router 相比,常見的成本差距倍率?",
    q_en: "Cost ratio of 'all Opus' vs router for a home agent typically:",
    options_zh: ["差不多", "Router 可節省 70 – 85%", "Router 比 Opus 還貴", "差 1.5×"],
    options_en: ["About the same", "Router saves 70 – 85%", "Router is even more expensive", "1.5×"],
    answer: 1,
    explain_zh: "因為家用代理 80% 以上請求屬於 Haiku 級就能處理的工作。",
    explain_en: "Home agents see 80%+ of traffic well within Haiku-class capability."
  },
  {
    q_zh: "下列何者最能體現「Hybrid (混合) 部署」的優勢?",
    q_en: "Which best illustrates hybrid (local + cloud) deployment?",
    options_zh: ["全部上雲", "嵌入與分類走本地 Ollama;複雜推理 / 多步任務走商用旗艦 API", "全部本地", "全部用 GPT-3.5"],
    options_en: ["All cloud", "Embeddings + classification local (Ollama); hard reasoning via flagship cloud API", "All local", "All GPT-3.5"],
    answer: 1,
    explain_zh: "Hybrid 兼顧成本、隱私(嵌入留本機)、能力(難題交頂尖模型)。",
    explain_en: "Hybrid balances cost, privacy (embeddings stay local), and capability (hard problems to top-tier models)."
  },
  {
    q_zh: "下列哪一個措施<strong>不</strong>應該為了省成本而採用?",
    q_en: "Which is a <strong>bad</strong> cost-cutting measure?",
    options_zh: ["拿掉 HTML 雜訊", "停用稽核日誌節省 I/O", "啟用 prompt caching", "舊歷史改摘要"],
    options_en: ["Strip HTML noise", "Disable audit logs to save I/O", "Enable prompt caching", "Summarize old history"],
    answer: 1,
    explain_zh: "稽核日誌是安全基石(Ch.10)。為了幾毛 token 關掉它是省小錢花大錢。",
    explain_en: "Audit logs are a security foundation (Ch.10). Killing them for a few cents in tokens trades pennies for catastrophes."
  }
];
