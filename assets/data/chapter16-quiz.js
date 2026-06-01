window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter16 = [
  {
    q_zh: "Hexagonal Architecture(六角形架構)的核心信念是?",
    q_en: "The core belief of Hexagonal Architecture (Ports & Adapters):",
    options_zh: ["所有東西都該是六邊形", "核心邏輯穩定 + 邊緣 (I/O) 透過 ports/adapters 可替換", "禁用 OOP", "強制使用 Java"],
    options_en: ["Everything must be hexagonal", "Stable core logic + replaceable I/O edges via ports/adapters", "Forbid OOP", "Mandatory Java"],
    answer: 1,
    explain_zh: "Cockburn (2005) 強調把核心與 I/O 解耦,使外部變動只影響 adapter,不波及核心。",
    explain_en: "Cockburn (2005) decouples core from I/O so external changes only touch adapters, never the core."
  },
  {
    q_zh: "Protocol drift 對代理人的長期影響最像?",
    q_en: "Protocol drift's long-term impact on agents most resembles:",
    options_zh: ["完全沒影響", "屋頂滲漏:不馬上垮,但每年都要小修,放著不管終會大塌", "提升效能", "降低電費"],
    options_en: ["Zero impact", "A leaky roof: not catastrophic now, but small repairs every year — ignoring it leads to collapse", "Performance boost", "Lower energy bill"],
    answer: 1,
    explain_zh: "若不持續適應,每 12 – 18 個月就會累積到一次大重寫;持續維護則攤平成本。",
    explain_en: "Without continuous adaptation, costs accumulate into a major rewrite every 12 – 18 months. Drift-aware maintenance amortizes them."
  },
  {
    q_zh: "SemVer 規定 breaking change 一定要?",
    q_en: "SemVer requires breaking changes to:",
    options_zh: ["Minor bump (x.y → x.(y+1))", "Major bump (x.y → (x+1).0)", "Patch bump", "什麼都不必動"],
    options_en: ["Minor bump (x.y → x.(y+1))", "Major bump (x.y → (x+1).0)", "Patch bump", "Nothing"],
    answer: 1,
    explain_zh: "SemVer 把版本號定義為 MAJOR.MINOR.PATCH;breaking 必須 major bump,讓使用者一眼能識別風險。",
    explain_en: "SemVer is MAJOR.MINOR.PATCH; breaking changes demand a major bump so users immediately see risk."
  },
  {
    q_zh: "下列何者<strong>不</strong>是好 PR 的標準三段描述?",
    q_en: "Which is <strong>NOT</strong> part of the 3-block PR description formula?",
    options_zh: ["What — 改了什麼", "Why — 為何要改 (引用 issue)", "How tested — 如何驗證", "Memes — 加幾個梗圖"],
    options_en: ["What — what changed", "Why — why change (link to issue)", "How tested", "Memes"],
    answer: 3,
    explain_zh: "What / Why / How tested 是降低 reviewer 認知負擔的核心三段。梗圖可選但不算公式之一。",
    explain_en: "What / Why / How tested form the formula. Memes are optional, not part of it."
  },
  {
    q_zh: "對「大規模變動 (big change)」貢獻開源 repo,合理的<strong>第一步</strong>是?",
    q_en: "Reasonable <strong>first step</strong> to contribute a big change:",
    options_zh: ["直接送出 5000 行 PR", "先在 GitHub 開 Issue (RFC) 與 maintainer 對齊方向", "直接 fork 改名重新發布", "寄信給 CEO"],
    options_en: ["Send a 5000-line PR", "Open a GitHub Issue (RFC) to align with maintainers first", "Fork, rename, re-release", "Email the CEO"],
    answer: 1,
    explain_zh: "RFC-first 把方向對齊放在寫程式前,避免社群拒絕後成本沉沒。",
    explain_en: "RFC-first aligns direction before coding, avoiding sunk cost from rejected PRs."
  },
  {
    q_zh: "「Adapter Pattern」對協定漂移的最大價值?",
    q_en: "Adapter Pattern's biggest value against protocol drift:",
    options_zh: ["免費", "把平台特定細節局限在 adapter,核心邏輯不動 — 只改 adapter 即可吸收變動", "讓 LLM 變聰明", "節省 token"],
    options_en: ["Free", "Confines platform specifics to adapters; the core stays untouched — fixes are adapter-local", "Makes the LLM smarter", "Saves tokens"],
    answer: 1,
    explain_zh: "把變動局限在邊界,核心不動 = 維護成本可預測。",
    explain_en: "Localizing change at the boundary keeps the core stable — maintenance cost stays predictable."
  },
  {
    q_zh: "下列何者最能說明「end-to-end smoke test 在 CI 每天跑」的價值?",
    q_en: "Why run end-to-end smoke tests in CI daily?",
    options_zh: ["備份用", "盡早發現平台 / 函式庫升級後造成的真實對話故障", "幫 admin 開心", "節省 GPU"],
    options_en: ["Backup", "Detect real-conversation breakage after platform / library upgrades early", "Make admin happy", "Save GPU"],
    answer: 1,
    explain_zh: "外部協定漂移多半在 CI 跑「真實對話」時被即時抓到,不必等使用者投訴。",
    explain_en: "External protocol drift usually surfaces during CI's real-conversation runs — before users complain."
  },
  {
    q_zh: "Molt 品牌更名最該<strong>事前</strong>提供使用者的是?",
    q_en: "Before a rename like Molt, what must be provided to users <strong>upfront</strong>?",
    options_zh: ["設計稿", "明確 migration guide + 自動遷移腳本 + 過渡期 deprecation 警告", "新 logo", "免費 T-shirt"],
    options_en: ["Design mockups", "Explicit migration guide + auto-migration script + transition-period deprecation warnings", "New logo", "Free T-shirt"],
    answer: 1,
    explain_zh: "三件事:文件、工具、時間。少任一,使用者升級成本就會爆炸。",
    explain_en: "Three things: docs, tooling, time. Miss any and the upgrade cost explodes."
  },
  {
    q_zh: "「Deprecation Window」存在的目的是?",
    q_en: "What's the purpose of a deprecation window?",
    options_zh: ["給 PR 用", "舊 API 仍可用但發 warn,讓使用者有時間遷移,降低升級的單次衝擊", "賺時間", "讓使用者放棄"],
    options_en: ["For PRs", "Old APIs keep working with warnings, giving users time to migrate; spreads upgrade shock", "Stalling", "Make users quit"],
    answer: 1,
    explain_zh: "Deprecation window 是「軟著陸」機制 — 警告而非立刻打死,讓使用者排程升級。",
    explain_en: "A deprecation window is the soft landing — warn rather than break, letting users schedule upgrades."
  },
  {
    q_zh: "為什麼建議「PR 一次只改一件事」?",
    q_en: "Why 'one concern per PR'?",
    options_zh: ["美觀", "降低 reviewer 認知負擔、加快合併、出問題時容易 revert", "節省硬碟", "省電"],
    options_en: ["Aesthetics", "Lower reviewer cognitive load, faster merges, easier revert on regressions", "Save disk", "Save power"],
    answer: 1,
    explain_zh: "小 PR 三大優勢:好 review、好合併、好 revert。混雜大 PR 違背全部。",
    explain_en: "Small PRs win on review, merge, and revert. Monolithic PRs lose on all three."
  },
  {
    q_zh: "「平台特定細節寫死在核心」最直接的長期代價是?",
    q_en: "Direct long-term cost of hard-coding platform specifics into the core?",
    options_zh: ["首次寫起來慢", "每次平台升級都得改核心,維護成本線性增加且風險擴散", "GPU 耗損", "瀏覽器警告"],
    options_en: ["Slower initial write", "Every platform upgrade requires core edits; maintenance cost grows linearly and risk spreads", "GPU wear", "Browser warnings"],
    answer: 1,
    explain_zh: "耦合度高 = 每次外部變動都影響到所有人。Hexagonal 架構就是要切斷這種傳染。",
    explain_en: "High coupling = every external change touches everyone. Hexagonal architecture severs this transmission."
  },
  {
    q_zh: "對「貢獻新 skill」上 registry 的最低標準?",
    q_en: "Minimum bar to publish a new skill to the registry:",
    options_zh: ["只要 skill 跑得起來", "README + 單元測試 + 至少一個 demo + 版本號", "免費就好", "中文 README"],
    options_en: ["Just runs", "README + unit tests + at least one demo + version number", "Free of charge", "Chinese README"],
    answer: 1,
    explain_zh: "上 registry 的 skill 等於對社群承諾「可用」。最低要件是說明、測試、示範、版本。",
    explain_en: "Publishing means promising 'this works.' Minimum: docs, tests, demo, version."
  },
  {
    q_zh: "「Stable Core + Replaceable Edges」與下列何者最一致?",
    q_en: "Which most aligns with 'Stable Core + Replaceable Edges'?",
    options_zh: ["最小權限原則", "Hexagonal Architecture (Ports & Adapters)", "RAID 5", "OAuth"],
    options_en: ["Principle of Least Privilege", "Hexagonal Architecture (Ports & Adapters)", "RAID 5", "OAuth"],
    answer: 1,
    explain_zh: "Cockburn 的六角形設計把核心與 I/O 分離,正是 Stable Core + Replaceable Edges 的字面實踐。",
    explain_en: "Cockburn's hexagonal design separates core from I/O — literally Stable Core + Replaceable Edges."
  },
  {
    q_zh: "對「跨版本相容」的下列哪一句最危險?",
    q_en: "Which statement about cross-version compatibility is most dangerous?",
    options_zh: ["遵循 SemVer", "提供 migration guide", "「使用者反正都會升級,直接破壞舊 API 即可」", "保留 6 個月 deprecation"],
    options_en: ["Follow SemVer", "Ship a migration guide", "'Users will upgrade anyway — just break the old API'", "Keep 6-month deprecation"],
    answer: 2,
    explain_zh: "直接 breaking 是社群信任的最大殺手;一兩次失信就會讓所有自製整合者離開。",
    explain_en: "Hard-breaking without warning is the top community-trust killer; one or two missteps drive integrators away."
  },
  {
    q_zh: "「Molt」這個品牌名稱的雙關意義是?",
    q_en: "What's the pun behind the 'Molt' name?",
    options_zh: ["馬鈴薯", "甲殼類動物的『脫殼成長』(ecdysis),象徵軟體每年蛻去鎖死平台的『殼』", "牛奶", "雷射"],
    options_en: ["Potato", "Crustacean molting (ecdysis) — symbolically shedding the platform-locked 'shell' each year", "Milk", "Laser"],
    answer: 1,
    explain_zh: "Molt = 蛻殼。呼應 Claw(爪/甲殼)主題,亦提醒使用者:核心要活下去,殼可以年年蛻。",
    explain_en: "Molt = shed shell. Plays off the Claw motif and reminds users: the core must live, the shell can molt yearly."
  }
];
