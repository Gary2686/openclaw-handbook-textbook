window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter14 = [
  {
    q_zh: "下列哪一個<strong>不</strong>是「單一通才代理」的痛點?",
    q_en: "Which is <strong>NOT</strong> a pain point of a single generalist agent?",
    options_zh: ["系統提示越來越長", "tool list 增大讓 LLM 抉擇成本上升", "不同任務語氣難以兼顧", "節省 GPU 電費"],
    options_en: ["Ever-growing system prompt", "Tool list growth increases choice cost", "Tone conflict across tasks", "Saves GPU power"],
    answer: 3,
    explain_zh: "GPU 電費跟單代理/多代理無直接關係。前三項才是「為何拆 persona」的真實理由。",
    explain_en: "Power cost isn't connected to single-vs-multi-agent. The first three are the real reasons to split personas."
  },
  {
    q_zh: "Anthropic「Building Effective Agents (2024)」歸納的多代理模式<strong>不</strong>包含?",
    q_en: "Which is <strong>NOT</strong> one of Anthropic's 'Building Effective Agents (2024)' patterns?",
    options_zh: ["Prompt chaining", "Orchestrator-workers", "Evaluator-optimizer", "Blockchain-consensus"],
    options_en: ["Prompt chaining", "Orchestrator-workers", "Evaluator-optimizer", "Blockchain consensus"],
    answer: 3,
    explain_zh: "原文列出的五類:prompt chaining、routing、parallelization、orchestrator-workers、evaluator-optimizer。",
    explain_en: "The five canonical patterns are: prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer."
  },
  {
    q_zh: "「Persona」最精確的工程定義是?",
    q_en: "Most precise engineering definition of 'persona':",
    options_zh: ["LLM 的角色扮演", "獨立的系統提示 + 工具集 + 模型,代表一個專才", "一個 Telegram 帳號", "一個 user_id"],
    options_en: ["LLM role-play", "An independent system prompt + tools + model representing a specialist", "A Telegram account", "A user_id"],
    answer: 1,
    explain_zh: "Persona 是工程抽象;cosplay 風格 (如「你是 Linus」) 反而引入偏見與不穩定。",
    explain_en: "A persona is an engineering abstraction. Cosplay style ('you are Linus') introduces bias and instability."
  },
  {
    q_zh: "Researcher → Writer 的交接 payload 中,下列何者最重要?",
    q_en: "In Researcher → Writer handoff, which is most important?",
    options_zh: ["顏色配置", "結構化任務描述 + 帶 source 的資料 + 失敗回拋條件", "GPU 型號", "字型"],
    options_en: ["Color scheme", "Structured task spec + sourced data + bounce-back conditions", "GPU type", "Font"],
    answer: 1,
    explain_zh: "三件事:做什麼、用什麼資料、什麼時候退回。Contract test 的精神。",
    explain_en: "Three things: what to do, with what data, when to bounce back. Contract-test in spirit."
  },
  {
    q_zh: "對「家用一台 daemon 同時服務多個 persona」的最佳模型混搭是?",
    q_en: "For a home daemon hosting multiple personas, the smartest model mix is:",
    options_zh: ["全用 Opus 確保品質", "Personal Assistant → Haiku;Writer/Researcher → Sonnet;Coder → Sonnet/Opus 視需要", "全用本地 Llama", "全用 GPT-3"],
    options_en: ["All Opus for safety", "Personal Assistant → Haiku; Writer/Researcher → Sonnet; Coder → Sonnet/Opus as needed", "All local Llama", "All GPT-3"],
    answer: 1,
    explain_zh: "依任務複雜度配對模型 (Ch.13 router 原則),最划算。",
    explain_en: "Match model to task complexity (Ch.13 router principle) — best cost-to-value ratio."
  },
  {
    q_zh: "多租戶 (multi-tenant) 部署中,最關鍵的工程議題是?",
    q_en: "What's the most critical engineering issue in multi-tenant deployment?",
    options_zh: ["UI 配色", "資料隔離 — 不同使用者的對話 / 檔案 / RAG 不能互相串出", "硬碟容量", "GPU 數"],
    options_en: ["UI palette", "Data isolation — chats/files/RAG must not leak across users", "Disk space", "GPU count"],
    answer: 1,
    explain_zh: "跨租戶資料外洩是多租戶系統的頭號漏洞,需 user_id 隔離 + 系統提示明令 + CI 測試三層保險。",
    explain_en: "Cross-tenant leakage is the #1 multi-tenant pitfall — needs user_id isolation + system prompt rules + CI tests."
  },
  {
    q_zh: "「Orchestrator」在多代理架構中扮演?",
    q_en: "The 'Orchestrator' in multi-agent architecture is:",
    options_zh: ["儲存層", "中央調度:接收請求 → 分派 persona → 彙整結果", "監控系統", "防火牆"],
    options_en: ["Storage layer", "Central dispatcher: receives requests → routes to personas → merges results", "Monitoring system", "Firewall"],
    answer: 1,
    explain_zh: "Orchestrator 把高層意圖拆成子任務,派給專才,最後組裝答案。",
    explain_en: "The orchestrator decomposes high-level intent, dispatches to specialists, and assembles the final answer."
  },
  {
    q_zh: "下列何者最像「Evaluator-Optimizer」模式?",
    q_en: "Which most resembles the Evaluator-Optimizer pattern?",
    options_zh: ["寫一稿 → 評審打分 → 改一稿 → 再評審,循環收斂", "一稿到底", "刪掉所有評論", "隨機輸出"],
    options_en: ["Draft → score → revise → re-score, iterating toward convergence", "Single draft", "Strip all critique", "Random output"],
    answer: 0,
    explain_zh: "Evaluator-Optimizer = 反覆「評估 ↔ 精修」直到品質達標,類似 human review loop。",
    explain_en: "Evaluator-Optimizer iterates 'evaluate ↔ refine' until quality clears the bar — like human review loops."
  },
  {
    q_zh: "「Parallelization」模式適合什麼情境?",
    q_en: "Parallelization fits which scenarios?",
    options_zh: ["低延遲問答", "需要多角度檢核 (多份輸出投票)、或可並行分工的任務", "節能", "深度單線推理"],
    options_en: ["Low-latency Q&A", "Multi-angle review (vote across outputs) or genuinely parallelizable subtasks", "Power saving", "Deep single-line reasoning"],
    answer: 1,
    explain_zh: "並行模式適合「同題多答取共識」或「任務可分割」,提升品質或速度。",
    explain_en: "Parallelization suits 'one task, many answers, vote' or genuinely divisible work — improving quality or speed."
  },
  {
    q_zh: "團隊閘道部署為何要設「每使用者請求速率上限」?",
    q_en: "Why rate-limit per user in a team gateway?",
    options_zh: ["避免一人吃光共享的 API quota,造成其他人服務中斷", "節省電", "符合 ISO", "讓 UI 變好看"],
    options_en: ["Prevent one user starving the shared API quota and DoS'ing others", "Save power", "ISO compliance", "Beautify UI"],
    answer: 0,
    explain_zh: "共享資源必須做公平排程,否則少數用戶能無意 (或刻意) 拒絕其他人服務。",
    explain_en: "Shared resources need fair scheduling; otherwise a few users can — knowingly or not — DoS the rest."
  },
  {
    q_zh: "下列哪一個情境最該選用<strong>單一通才</strong>而非多代理?",
    q_en: "Which scenario actually prefers a <strong>single generalist</strong> over multi-agent?",
    options_zh: ["每天 50 個簡單問答 + 偶爾寫個 100 字提醒", "每日寫長報告 + 寫程式 + 客服多角色", "工程團隊 30 人共用", "需要 5 種專家共筆"],
    options_en: ["50 simple Q&A / day + occasional 100-word reminder", "Long daily reports + coding + multi-role support", "30-engineer shared use", "5 experts co-authoring"],
    answer: 0,
    explain_zh: "工作負載輕又單一時,多代理是過度工程化。複雜混合或多人時才划得來。",
    explain_en: "For light, homogenous workloads, multi-agent is overkill. The investment pays off only with complex or multi-user scenarios."
  },
  {
    q_zh: "「Handoff 失敗回拋條件 (bounce_on)」存在的價值是?",
    q_en: "Why bother specifying bounce-back conditions?",
    options_zh: ["讓 payload 更長", "防止 Writer 在資料不足下硬寫,造成幻覺;明確 bounce 規則讓回流可控", "節省 token", "加密"],
    options_en: ["Pad the payload", "Stops Writer from forcing output on missing data (hallucination); explicit rules make backflow controllable", "Save tokens", "Encrypt"],
    answer: 1,
    explain_zh: "若不允許 bounce,Writer 為了完成任務會編造資料。Bounce 規則讓「無法做」變成顯式狀態。",
    explain_en: "Without bounce, Writer fabricates to ship. Bounce rules promote 'can't proceed' to an explicit state."
  },
  {
    q_zh: "對「家用 daemon 同時掛 Coder / Writer / Assistant 三個 persona」,共用什麼最划算?",
    q_en: "When a home daemon hosts Coder / Writer / Assistant, what's most efficient to share?",
    options_zh: ["共用 system prompt (不可行)", "共用 gateway、稽核日誌、記憶層;persona 只在 prompt + tool 集合上區隔", "共用模型權重", "共用使用者帳號"],
    options_en: ["Share system prompt (impossible)", "Share gateway, audit log, memory; differentiate only in prompts + toolset", "Share model weights", "Share user accounts"],
    answer: 1,
    explain_zh: "基礎設施 (閘道、日誌、記憶) 共用一份;persona 只在「策略層」差異化 = 最大化重用。",
    explain_en: "Share infra (gateway, log, memory) once; differentiate only at the 'policy' layer = max reuse."
  },
  {
    q_zh: "對 Coder persona,系統提示最該強調的設計觀念是?",
    q_en: "What design idea should the Coder persona's system prompt emphasize?",
    options_zh: ["寫出最快的程式", "寫程式前先回讀現有 code,寫完先跑測試;失敗就回報,不要硬編", "把所有功能寫一起", "用最酷的框架"],
    options_en: ["Write the fastest code", "Read existing code first; run tests after; report failures instead of forging", "Stuff features together", "Use the trendiest framework"],
    answer: 1,
    explain_zh: "Coder 的核心紀律是「讀 → 寫 → 跑測試」,確保不破壞既有行為,並把失敗 surface 上來。",
    explain_en: "Coder discipline = read → write → run tests; preserve existing behavior and surface failures."
  },
  {
    q_zh: "「Multi-Tenant 系統提示明令『不可外漏其他使用者資料』」的價值是?",
    q_en: "Why state in the system prompt 'do not disclose other users' data'?",
    options_zh: ["完全擋住跨租戶外洩(可單靠這條)", "做為縱深防禦的一層 — 即使 ORM 隔離有 bug 仍多一道保險", "省 token", "符合美學"],
    options_en: ["It fully blocks cross-tenant leaks alone", "A Defense-in-Depth layer — even if ORM isolation has a bug, this catches some cases", "Saves tokens", "Aesthetic"],
    answer: 1,
    explain_zh: "系統提示無法獨擋,但作為縱深層次的一環,能在程式層失誤時降低後果。",
    explain_en: "System prompts alone can't block leaks, but as a Defense-in-Depth layer they soften failures of code-level isolation."
  }
];
