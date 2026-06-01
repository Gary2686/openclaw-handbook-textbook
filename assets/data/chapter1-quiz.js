/* Chapter 1 quiz bank — bilingual, 15 items, pick 10 random */
window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter1 = [
  {
    q_zh: "在 Kleppmann 等人 (2019) 提出的「Local-First」七原則中,下列哪一項<strong>不</strong>屬於其核心理想?",
    q_en: "Which of the following is <strong>NOT</strong> one of Kleppmann et al.'s (2019) seven Local-First ideals?",
    options_zh: ["長期可用 (Longevity)", "強制雲端同步 (Forced cloud sync)", "隱私內建", "最終控制權在使用者"],
    options_en: ["Longevity", "Forced cloud sync", "Privacy by default", "Ultimate user control"],
    answer: 1,
    explain_zh: "Local-First 強調「網路只是加分項 (Network optional)」,雲端同步是<em>可選</em>而非強制。其他三項都是七原則之一。",
    explain_en: "Local-first treats the network as optional — sync is a benefit, not a requirement. The other three are explicit ideals."
  },
  {
    q_zh: "為什麼 OpenClaw 的閘道採用 WebSocket 而非標準 HTTP?",
    q_en: "Why does OpenClaw's gateway use WebSocket instead of plain HTTP?",
    options_zh: ["WebSocket 加密更強", "WebSocket 是免費的", "需要長連線、雙向、低延遲的即時推送", "WebSocket 比較好寫"],
    options_en: ["WebSocket has stronger encryption", "WebSocket is free", "It needs long-lived, bidirectional, low-latency push", "WebSocket is easier to code"],
    answer: 2,
    explain_zh: "HTTP 是請求 → 回應的單次往返,無法支援代理主動推送(例如 cron 早報)。WebSocket (RFC 6455) 是雙向長連線。",
    explain_en: "HTTP is one-shot request/response; the agent also needs to push (e.g. cron-driven briefings). WebSocket (RFC 6455) provides full-duplex long-lived channels."
  },
  {
    q_zh: "下列何者最能精確描述本地優先架構中「Hub-and-Spoke 拓撲」的優勢?",
    q_en: "Which best describes the advantage of a hub-and-spoke topology in a local-first architecture?",
    options_zh: ["可以加密所有流量", "新增頻道只需要寫一個薄薄的 adapter,核心邏輯不變", "可以省下伺服器費用", "讓代理人變得更聰明"],
    options_en: ["It encrypts all traffic", "Adding a channel only needs a thin adapter; core logic stays untouched", "It saves server costs", "It makes the agent smarter"],
    answer: 1,
    explain_zh: "Hub-and-Spoke 的價值在於「集中路由 + 分散前端」:核心代理只需一份,接 Telegram、WhatsApp、Discord 只需各寫一個 Spoke。",
    explain_en: "The hub-and-spoke value is centralized routing with distributed front-ends — the agent core stays single, while each new channel is a small spoke adapter."
  },
  {
    q_zh: "對「純 API 模式」(只呼叫 Claude/GPT 雲端推理) 的家用代理人來說,下列硬體何者足夠?",
    q_en: "For an API-only home agent (calling Claude/GPT cloud inference), which hardware is sufficient?",
    options_zh: ["RTX 4090 + 128 GB RAM", "Raspberry Pi 5 + 4 GB RAM + 32 GB SSD", "iPhone Pro Max", "Apple Watch"],
    options_en: ["RTX 4090 + 128 GB RAM", "Raspberry Pi 5 + 4 GB RAM + 32 GB SSD", "iPhone Pro Max", "Apple Watch"],
    answer: 1,
    explain_zh: "API 模式下推理在雲端,本地只跑閘道與排程,Pi 5 已綽綽有餘。GPU 是本地推理才需要。",
    explain_en: "In API mode the heavy inference runs in the cloud; the local box just runs the gateway and cron. A Pi 5 is plenty. GPUs are only needed for local inference."
  },
  {
    q_zh: "本地優先架構主要解決的是哪個範疇的問題?",
    q_en: "What category of problem does local-first primarily solve?",
    options_zh: ["效能(速度)問題", "隱私與所有權問題", "美觀問題", "翻譯問題"],
    options_en: ["Performance (speed) issues", "Privacy and ownership issues", "Aesthetic issues", "Translation issues"],
    answer: 1,
    explain_zh: "Local-First 的核心命題是「資料的權威來源屬於使用者」,解決的是隱私與所有權,而非效能(雲端通常更快)。",
    explain_en: "Local-first's core proposition is that the canonical data source belongs to the user — it addresses privacy and ownership, not performance (the cloud is often faster)."
  },
  {
    q_zh: "下列何者最能說明「隱私 ≠ 安全」?",
    q_en: "Which best illustrates that 'privacy ≠ security'?",
    options_zh: ["把資料放在本機就代表完全安全", "本機資料若沒有防火牆,駭客仍可入侵", "雲端資料一定不安全", "本機與雲端沒有差別"],
    options_en: ["Local data is automatically secure", "Local data without a firewall is still hackable", "Cloud data is always unsafe", "Local and cloud are equivalent"],
    answer: 1,
    explain_zh: "Privacy 談的是「誰看得到」,Security 談的是「能不能被打穿」。Local-first 解決前者,但後者仍要靠模組 IV 的沙盒與防火牆。",
    explain_en: "Privacy is about who can see the data; security is about whether the system can be breached. Local-first solves the former; sandboxes and firewalls (Module IV) solve the latter."
  },
  {
    q_zh: "在 OpenClaw 架構中,「閘道服務 (Gateway)」最貼切的工程定位為何?",
    q_en: "In the OpenClaw architecture, the gateway service is best described as:",
    options_zh: ["資料儲存層", "控制平面 (Control Plane),負責路由訊息", "影像產生器", "防毒軟體"],
    options_en: ["The data storage layer", "A control plane responsible for routing", "An image generator", "Antivirus software"],
    answer: 1,
    explain_zh: "閘道是「控制平面」:它不存業務資料,而是把訊息根據使用者與頻道路由到正確的代理 session。",
    explain_en: "The gateway is a control plane — it doesn't store business data; it routes messages to the right agent session by user and channel."
  },
  {
    q_zh: "為什麼建議家用代理人「把錢花在 RAM 與 SSD 而不是多核 CPU」?",
    q_en: "Why is it suggested to spend on RAM/SSD before extra CPU cores for a home agent?",
    options_zh: ["CPU 永遠用不到", "代理大半時間都在等使用者,RAG 與檔案 I/O 才是吃資源的部分", "RAM 比較便宜", "Mac 不支援多核"],
    options_en: ["CPU is never used", "The agent spends most time idling; RAG and file I/O are the real load", "RAM is cheaper", "Macs don't support multi-core"],
    answer: 1,
    explain_zh: "家用代理 90% 時間在等使用者敲訊息,CPU 多半閒置。RAG 索引與對話歷史會吃 RAM,小檔讀寫吃 IOPS,所以記憶體和 SSD 是瓶頸。",
    explain_en: "A home agent idles most of the time. CPU is usually free. RAG indices and chat history live in RAM, and small file reads/writes hammer IOPS — so RAM/SSD are the real bottlenecks."
  },
  {
    q_zh: "下列何者最符合「資料的權威來源 (Source of Truth) 在本機」原則?",
    q_en: "Which best matches the principle that 'the source of truth lives locally'?",
    options_zh: ["所有對話都先送進 OpenAI 再回傳", "對話與 RAG 索引都先寫到本地檔案,API 只負責推理", "雲端有備份所以不用存本地", "本地完全不可以連網"],
    options_en: ["All conversations are sent to OpenAI first and returned", "Conversations and RAG indices are persisted locally first; the API is just inference", "If there's a cloud backup, no local copy is needed", "The local box must never connect to the internet"],
    answer: 1,
    explain_zh: "Local-First 並不禁止連網,但要求「資料先在本機落地」,雲端只是輔助推理或同步。",
    explain_en: "Local-first doesn't forbid the internet — it requires that data persists locally first, with the cloud as an auxiliary inference or sync service."
  },
  {
    q_zh: "下列哪一項描述<strong>不</strong>是「網路只是加分項 (Network optional)」原則的合理體現?",
    q_en: "Which does <strong>NOT</strong> reflect the 'network optional' Local-First ideal?",
    options_zh: ["代理斷網時仍能查看歷史對話", "代理斷網時仍能寫筆記到本地", "代理必須先連雲端才能啟動", "本地推理可在斷網下進行"],
    options_en: ["Reading chat history works offline", "Writing notes to disk works offline", "Startup requires a cloud connection", "Local inference runs without internet"],
    answer: 2,
    explain_zh: "「必須先連雲端才能啟動」違反 Network optional 原則 — 本地優先強調離線可用。",
    explain_en: "Requiring a cloud connection to boot violates the 'network optional' principle. Local-first emphasizes offline usability."
  },
  {
    q_zh: "下列何者是「閘道路由 (Gateway routing)」的兩個關鍵維度?",
    q_en: "Which are the two key routing dimensions of the gateway?",
    options_zh: ["顏色與字型", "使用者身份與來源頻道", "天氣與時段", "CPU 與 GPU"],
    options_en: ["Color and font", "User identity and source channel", "Weather and time slot", "CPU and GPU"],
    answer: 1,
    explain_zh: "閘道需要知道「是誰傳的」(身份) 與「從哪個頻道來」(Telegram/Discord/CLI) 才能路由到正確的 session。",
    explain_en: "The gateway needs both who sent it (identity) and from where (Telegram/Discord/CLI) to route to the correct session."
  },
  {
    q_zh: "對家用 24/7 代理人,下列哪一個運算負載通常<strong>最重</strong>?",
    q_en: "Which compute load is typically <strong>heaviest</strong> for a 24/7 home agent?",
    options_zh: ["閘道與 cron 排程", "本地 LLM 推理 (Ollama / llama.cpp)", "讀取 Markdown 筆記", "傳送 Email"],
    options_en: ["Gateway and cron scheduling", "Local LLM inference (Ollama / llama.cpp)", "Reading Markdown notes", "Sending email"],
    answer: 1,
    explain_zh: "本地推理需要載入數 GB 的模型權重並在 GPU/Neural Engine 上跑矩陣乘法,是三類負載中最吃資源的。",
    explain_en: "Local inference loads multi-GB weights and runs matrix math on a GPU/Neural Engine — far heavier than gateway, file I/O, or email."
  },
  {
    q_zh: "Local-First 與「雲端 SaaS」的關鍵差別<strong>不</strong>包含下列何者?",
    q_en: "Which is <strong>NOT</strong> a key Local-First vs SaaS difference?",
    options_zh: ["資料權威來源位置", "對廠商倒閉的耐受度", "使用者對資料的長期控制", "螢幕解析度"],
    options_en: ["Location of the source of truth", "Tolerance to vendor shutdown", "Long-term user control over data", "Screen resolution"],
    answer: 3,
    explain_zh: "螢幕解析度與架構選擇無關。其他三項都是 Local-First vs SaaS 的核心對立。",
    explain_en: "Screen resolution has nothing to do with architecture. The other three are the core distinctions."
  },
  {
    q_zh: "在本地優先架構下,下列何者最能說明「中繼資料 (metadata) 隱私」的具體價值?",
    q_en: "What concretely shows the metadata-privacy value of local-first?",
    options_zh: ["雲端廠商看不到你呼叫 API 的時間與頻率", "你看不到自己用了多久", "可以隱藏 IP 但保留內容", "可以省電"],
    options_en: ["The vendor can't see when/how often you call the API", "You can't see your own usage", "It hides the IP but keeps content", "It saves power"],
    answer: 0,
    explain_zh: "Local-first 把請求集中由你的閘道發出,可以批次化、匿名化,讓服務商無法直接追蹤你的使用節奏。",
    explain_en: "By concentrating requests through your gateway, local-first lets you batch/anonymize them so the vendor can't directly profile your cadence."
  },
  {
    q_zh: "如果你想跑「本地 70B 級 LLM」做完全離線推理,下列何者最符合最低硬體需求?",
    q_en: "To run a 70B-class local LLM fully offline, which best meets the minimum hardware?",
    options_zh: ["Raspberry Pi 5 + 8 GB RAM", "Mac mini M1 + 16 GB RAM", "Mac Studio M3 Ultra 或 2× RTX 4090,搭 64 GB+ RAM", "iPad Air"],
    options_en: ["Raspberry Pi 5 + 8 GB RAM", "Mac mini M1 + 16 GB RAM", "Mac Studio M3 Ultra or 2× RTX 4090 with 64 GB+ RAM", "iPad Air"],
    answer: 2,
    explain_zh: "70B 模型即使量化到 4-bit 也需要 40 GB+ 的 VRAM 或統一記憶體;消費級設備中只有 Mac Studio Ultra 或雙高階 GPU 能流暢跑。",
    explain_en: "Even at 4-bit quantization, a 70B model needs 40 GB+ of VRAM or unified memory. Among consumer rigs, only a Mac Studio Ultra or dual high-end GPUs can run it smoothly."
  }
];
