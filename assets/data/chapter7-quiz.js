window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter7 = [
  {
    q_zh: "「Tool Calling」最核心的設計理念是?",
    q_en: "What's the core idea of Tool Calling?",
    options_zh: ["讓 LLM 自己上網", "LLM 改為輸出結構化呼叫指令,由應用層執行後回灌結果", "把工具寫成 LLM 的權重", "強迫 LLM 用 Python"],
    options_en: ["Let the LLM browse the web on its own", "The LLM emits structured call instructions; the app executes and feeds results back", "Bake tools into LLM weights", "Force LLM to use Python"],
    answer: 1,
    explain_zh: "Tool Calling 是「外接能力」:模型決定要呼叫什麼,應用層執行並回灌結果。",
    explain_en: "Tool calling externalizes capability — the model decides the call, the app executes and returns."
  },
  {
    q_zh: "Skill 的 description 寫得「精確含『何時用 / 何時不用』」最大的工程價值是?",
    q_en: "Why does a skill description with explicit 'when to use / when not to use' matter?",
    options_zh: ["美觀", "讓模型在邊界情境(如 crypto vs stock)做出正確抉擇", "讓 description 變長", "符合 ISO"],
    options_en: ["Aesthetics", "It helps the model handle edge cases (e.g. crypto vs stock) correctly", "Makes descriptions longer", "ISO compliance"],
    answer: 1,
    explain_zh: "Description 是模型唯一能讀的「語意契約」。寫清楚邊界後模型才知道何時呼叫、何時避免。",
    explain_en: "The description is the only 'semantic contract' the model reads. Stating boundaries teaches when to use and when to avoid."
  },
  {
    q_zh: "Skill 在 daemon 中執行時擁有什麼權限?",
    q_en: "What privileges does a skill have when executed inside the daemon?",
    options_zh: ["只能讀文字", "繼承 daemon 全部權限(檔案、網路、API 金鑰)", "完全沙盒,無權限", "只能執行 50 ms"],
    options_en: ["Read text only", "Inherits the daemon's full privileges (files, network, API keys)", "Fully sandboxed, no privileges", "50 ms time limit"],
    answer: 1,
    explain_zh: "Skill 本質是 JS 函式,在 daemon 行程內跑,擁有相同的檔案、網路、key 存取權。所以才必須 vet 來源。",
    explain_en: "A skill is a JS function executing in the daemon process — same file, network, and key access. That's why vetting the source matters."
  },
  {
    q_zh: "「Single Responsibility」原則對 skill 設計意指?",
    q_en: "What does 'Single Responsibility' mean for skill design?",
    options_zh: ["一個 skill 做一件事,便於組合", "一次只能裝一個 skill", "一個帳號只能用一次 skill", "一個 skill 只給 admin 用"],
    options_en: ["One skill, one job — composable", "Only one skill installed at a time", "One skill per account", "Admin-only skills"],
    answer: 0,
    explain_zh: "把 get_stock_price 和 give_investment_advice 拆開,LLM 才能依情境自由組合。",
    explain_en: "Splitting get_stock_price from give_investment_advice lets the LLM compose them as the situation requires."
  },
  {
    q_zh: "下列何者最能描述 skill 的「Agentic Loop」?",
    q_en: "Which best describes a skill's Agentic Loop?",
    options_zh: ["推理 → 呼叫工具 → 結果回灌 → 再推理 → 直到輸出最終文字", "永遠循環不停止", "只跑一次", "等使用者按 Enter"],
    options_en: ["Reason → call tool → feed back → reason again → until final text", "Runs forever", "Runs once only", "Waits for Enter key"],
    answer: 0,
    explain_zh: "現代 Agentic AI 的核心循環:每輪可呼叫零或多個工具,直到模型認為任務完成。",
    explain_en: "Modern agentic AI's core loop: each turn may call zero or more tools until the model deems the task done."
  },
  {
    q_zh: "為什麼建議 skill 回傳「結構化 JSON」而非散文字?",
    q_en: "Why have skills return structured JSON instead of prose?",
    options_zh: ["JSON 比較短", "LLM 後續可以精確引用欄位,降低幻覺與計算錯誤", "JSON 加密更強", "Anthropic 強制"],
    options_en: ["JSON is shorter", "The LLM can reference specific fields cleanly, reducing hallucination and math errors", "JSON is stronger encryption", "Anthropic mandates it"],
    answer: 1,
    explain_zh: "結構化資料讓 LLM 用 obj.price 而非從散文字中猜數字 — 大幅降低幻覺與計算錯誤。",
    explain_en: "Structured data lets the LLM use obj.price instead of guessing numbers from prose — sharply cuts hallucination and arithmetic mistakes."
  },
  {
    q_zh: "對「安裝陌生社群 skill」的<strong>最低</strong>合理風險控管是?",
    q_en: "What's the <strong>minimum</strong> reasonable risk control for installing an unknown community skill?",
    options_zh: ["立刻給管理員權限上線", "至少 1) 瀏覽原始碼 2) 在 Docker 沙盒試 24h 3) 確認簽章 才考慮正式啟用", "貼到 Twitter 問", "改 logo"],
    options_en: ["Grant admin scope immediately", "At minimum 1) read the source 2) sandbox-test for 24h in Docker 3) verify signing before production", "Ask on Twitter", "Change the logo"],
    answer: 1,
    explain_zh: "skill 等同把鑰匙交給程式碼撰寫者。最低限度的源碼閱讀 + 沙盒測試 + 簽章驗證才是負責任作法。",
    explain_en: "A skill hands the key to its author. Reading the source, sandbox-testing, and signature verification are the responsible minimums."
  },
  {
    q_zh: "下列哪一項描述<strong>不</strong>符合「好的工具 description」?",
    q_en: "Which does <strong>NOT</strong> match a 'good tool description'?",
    options_zh: ["列出何時應該使用", "列出何時不應該使用", "說明回傳值的單位", "只寫一個字「stocks」"],
    options_en: ["States when to use", "States when not to use", "Documents return units", "Just writes one word 'stocks'"],
    answer: 3,
    explain_zh: "單字 description 把所有語意推給模型猜,容易誤用。前三項才是負責任的寫法。",
    explain_en: "A one-word description forces the model to guess semantics — easy to misuse. The first three are responsible practice."
  },
  {
    q_zh: "Tool calling 的 JSON Schema 中,<code>required</code> 欄位的目的是?",
    q_en: "What's the purpose of the <code>required</code> array in a tool JSON Schema?",
    options_zh: ["美觀", "明確告訴模型「沒給這些欄位就不能呼叫」,降低空呼叫", "讓 IDE 高亮", "讓檔案更大"],
    options_en: ["Aesthetics", "Tells the model 'don't call without these fields', cutting empty calls", "IDE highlighting", "Bigger file size"],
    answer: 1,
    explain_zh: "required 強化 schema 契約;模型若沒收齊資訊就不應呼叫,減少 retry。",
    explain_en: "required strengthens the schema contract: the model won't call without the required info, reducing retries."
  },
  {
    q_zh: "skill 設計中,「可動作的錯誤訊息」最常見的反例是?",
    q_en: "What's a common counter-example of an 'actionable error message'?",
    options_zh: ["回傳 { error: 'Error' }", "回傳 { error: 'ticker_not_found', hint: 'try AAPL' }", "回傳 200 但內容是 'failed'", "回 503 並含 Retry-After"],
    options_en: ["Return { error: 'Error' }", "Return { error: 'ticker_not_found', hint: 'try AAPL' }", "Return 200 with body 'failed'", "Return 503 with Retry-After"],
    answer: 0,
    explain_zh: "「Error」沒有任何資訊量,LLM 無法決定要不要重試或換策略。明確錯誤碼 + hint 才是有用的。",
    explain_en: "'Error' carries no information — the LLM can't decide to retry or change strategy. An explicit code + hint is what helps."
  },
  {
    q_zh: "「Pure function (純函數)」對 skill 而言意指?",
    q_en: "What does 'pure function' mean for a skill?",
    options_zh: ["不能用 await", "相同輸入永遠回相同輸出,無副作用,易測試與快取", "只能用 JavaScript", "不能呼叫外部 API"],
    options_en: ["Cannot use await", "Same input → same output, no side effects, easy to test and cache", "JavaScript only", "Cannot call external APIs"],
    answer: 1,
    explain_zh: "純函數讓 skill 易於單元測試與結果快取;有副作用的(如寫檔)應該明確標記。",
    explain_en: "Pure functions are easy to unit-test and cache. Side-effectful skills (file writes) should be explicitly flagged."
  },
  {
    q_zh: "OpenClaw 的 <code>clawd install</code> 指令最像生態系裡的哪一個工具?",
    q_en: "OpenClaw's <code>clawd install</code> most resembles which ecosystem tool?",
    options_zh: ["docker pull", "npm install", "rm -rf /", "curl"],
    options_en: ["docker pull", "npm install", "rm -rf /", "curl"],
    answer: 1,
    explain_zh: "clawd install 從 registry 拉 skill 套件、寫入本地、登錄 manifest — 設計概念上等於 npm install。",
    explain_en: "clawd install pulls a skill from a registry, writes it locally, and registers a manifest — conceptually the same as npm install."
  },
  {
    q_zh: "為什麼 description 中要說明回傳值單位(例如「price in USD」)?",
    q_en: "Why state return units (e.g. 'price in USD') in the description?",
    options_zh: ["國際禮儀", "避免 LLM 把 100 (台幣) 當 100 (美元) 推理,造成跨單位誤算", "增加美觀", "符合 SEO"],
    options_en: ["Etiquette", "Stops the model treating 100 TWD as 100 USD and producing cross-unit errors", "Aesthetics", "SEO benefit"],
    answer: 1,
    explain_zh: "單位混淆是工程致命錯誤(NASA Mars Climate Orbiter 即此墜毀)。明確標單位是基本契約。",
    explain_en: "Unit confusion is a notorious engineering killer (NASA's Mars Climate Orbiter crashed for this). Explicit units are basic contract hygiene."
  },
  {
    q_zh: "Anthropic、OpenAI、Google 對 tool calling 的核心抽象?",
    q_en: "What's the shared abstraction across Anthropic, OpenAI, Google for tool calling?",
    options_zh: ["都用 Python", "三步循環:tool definitions in prompt → LLM 輸出結構化呼叫 → app 執行回灌結果", "都收費", "都禁止串接外網"],
    options_en: ["All use Python", "Three-step loop: tools in prompt → LLM emits structured call → app executes and feeds back", "All paid", "All forbid external calls"],
    answer: 1,
    explain_zh: "三家 API 細節不同,但抽象一致:這也讓寫好的 skill 容易在不同模型間移植。",
    explain_en: "API details vary, but the abstraction is identical — making well-written skills portable across models."
  },
  {
    q_zh: "下列何者最可能是「過寬 schema」引發的問題?",
    q_en: "What problem most likely stems from an 'overly permissive schema'?",
    options_zh: ["模型呼叫時欄位混入意外型別(例如把 city 傳成陣列),導致執行錯誤", "模型完全不呼叫", "GPU 過熱", "磁碟滿"],
    options_en: ["The model passes unexpected types (e.g. an array as city), causing runtime errors", "The model never calls", "GPU overheats", "Disk fills up"],
    answer: 0,
    explain_zh: "若 schema 沒嚴格限 string,模型可能基於上下文傳入 array 或 number,執行端崩潰。",
    explain_en: "Without a strict string type, the model may pass arrays/numbers based on context, breaking the executor."
  }
];
