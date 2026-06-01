window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter10 = [
  {
    q_zh: "下列哪一項<strong>不</strong>是威脅模型應該回答的核心問題?",
    q_en: "Which is <strong>NOT</strong> a core question for a threat model?",
    options_zh: ["要保護的是什麼", "誰可能攻擊", "攻擊成功的後果", "今天 GitHub 星數有幾顆"],
    options_en: ["What are we protecting?", "Who might attack?", "How bad if they succeed?", "How many GitHub stars today?"],
    answer: 3,
    explain_zh: "威脅模型聚焦於資產 / 對手 / 攻擊路徑 / 影響;網紅指標和它無關。",
    explain_en: "Threat models focus on assets, actors, paths, and impact. Vanity metrics aren't part of it."
  },
  {
    q_zh: "STRIDE 框架的「E」代表?",
    q_en: "What does the 'E' in STRIDE stand for?",
    options_zh: ["Encryption", "Elevation of privilege (特權升級)", "Email", "Edge case"],
    options_en: ["Encryption", "Elevation of privilege", "Email", "Edge case"],
    answer: 1,
    explain_zh: "STRIDE = Spoofing / Tampering / Repudiation / Information disclosure / DoS / Elevation of privilege。",
    explain_en: "STRIDE = Spoofing / Tampering / Repudiation / Information disclosure / DoS / Elevation of privilege."
  },
  {
    q_zh: "Prompt Injection 在 OWASP LLM Top 10 排名為?",
    q_en: "Prompt Injection ranks where on OWASP LLM Top 10?",
    options_zh: ["LLM01 第一名", "LLM10 第十", "未列入", "與 SQL Injection 並列第一"],
    options_en: ["LLM01 #1", "LLM10 #10", "Not listed", "Tied with SQL Injection at #1"],
    answer: 0,
    explain_zh: "OWASP 2023/2024 LLM Top 10 把 Prompt Injection 列為第一風險。",
    explain_en: "OWASP's 2023/2024 LLM Top 10 places Prompt Injection at #1."
  },
  {
    q_zh: "「Indirect Prompt Injection」最大的危險是?",
    q_en: "What's the most dangerous trait of indirect prompt injection?",
    options_zh: ["速度慢", "指令藏在外部來源(網頁、PDF),使用者根本沒看到", "需要實體存取", "需要 root 權限"],
    options_en: ["It's slow", "The instruction hides in external sources (web, PDF) — the user never sees it", "Requires physical access", "Requires root"],
    answer: 1,
    explain_zh: "間接注入讓攻擊者藉外部內容(例如惡意網頁)把指令塞給代理,使用者並未主動參與。",
    explain_en: "Indirect injection lets attackers smuggle commands via external content (a malicious page) — the user is unaware."
  },
  {
    q_zh: "「Prompt Injection 與 SQL Injection 同源」的最精確說法是?",
    q_en: "What most precisely describes 'Prompt Injection ~ SQL Injection'?",
    options_zh: ["兩者都是 SELECT 查詢", "兩者都源於『程式碼與資料未分離』", "兩者都用 base64", "兩者都針對 Linux"],
    options_en: ["Both are SELECT queries", "Both stem from 'code vs data not separated'", "Both use base64", "Both target Linux"],
    answer: 1,
    explain_zh: "兩者根因相同:把使用者「資料」當「指令」執行。差別只是執行引擎(SQL vs LLM)。",
    explain_en: "Same root cause: user-supplied data executed as code. The only difference is which engine runs it (SQL vs LLM)."
  },
  {
    q_zh: "「縱深防禦 (Defense in Depth)」面對 prompt injection 的核心信念是?",
    q_en: "What does Defense in Depth assume about prompt injection?",
    options_zh: ["可以完全防止", "假設模型最終會被攻破,要把下游爆炸半徑壓到最小", "只需要好提示詞", "只需要好模型"],
    options_en: ["It can be fully prevented", "Assume the model will eventually be broken; minimize downstream blast radius", "Just need a better prompt", "Just need a better model"],
    answer: 1,
    explain_zh: "目前學術界共識:純語意防禦永遠有繞過空間。縱深防禦把賭注押在「即使中招也封住損害」。",
    explain_en: "Academic consensus: semantic-only defenses always have bypasses. Depth bets on 'even if breached, damage is contained.'"
  },
  {
    q_zh: "「Confused Deputy」最古典的例子是?",
    q_en: "What's the textbook 'Confused Deputy' example?",
    options_zh: ["大學編譯器有 billing 寫入權限,被使用者誘導改帳單", "Excel 病毒", "Word 巨集", "WordPress 插件"],
    options_en: ["A university compiler with billing write access tricked into modifying invoices", "Excel virus", "Word macro", "WordPress plugin"],
    answer: 0,
    explain_zh: "Hardy (1988) 用這個例子定義 Confused Deputy:特權代理被低權使用者誘導動到不該動的資源。",
    explain_en: "Hardy (1988) coined the term with this case: a privileged proxy lured by a low-privilege caller to touch out-of-scope resources."
  },
  {
    q_zh: "下列哪一項是 Confused Deputy 對代理人的<strong>標準</strong>緩解原則?",
    q_en: "Which is a <strong>standard</strong> mitigation against Confused Deputy for agents?",
    options_zh: ["所有動作都繫結發起者身份,權限不繼承,要顯式檢查", "把所有人都當 admin", "永遠不問身份", "隨機檢查"],
    options_en: ["Bind every action to its initiator's identity; check privilege explicitly, not inherited", "Treat everyone as admin", "Never check identity", "Random checks"],
    answer: 0,
    explain_zh: "確保每個 tool call 攜帶請求者身份,並對該身份顯式檢查可執行範圍。",
    explain_en: "Every tool call carries its requester's identity, and that identity's authorized scope is explicitly verified."
  },
  {
    q_zh: "「Tamper-Evident Log」依賴的核心密碼學概念是?",
    q_en: "What cryptographic primitive backs a tamper-evident log?",
    options_zh: ["AES 加密", "雜湊鏈 (hash chain),每筆 log 雜湊包含前一筆", "DES", "Diffie-Hellman"],
    options_en: ["AES encryption", "Hash chain — each log's hash includes the previous one", "DES", "Diffie-Hellman"],
    answer: 1,
    explain_zh: "鏈式雜湊讓任一筆事後修改會破壞後續所有雜湊;這是 git、blockchain 同源概念。",
    explain_en: "A hash chain breaks any retroactive edit — same idea as git commit hashes or blockchain."
  },
  {
    q_zh: "稽核日誌中,「敏感欄位 mask」最常見的做法?",
    q_en: "How do audit logs typically handle 'sensitive fields'?",
    options_zh: ["明文存", "用 [REDACTED] 或 hash 取代,只保留可辨識的元資料", "刪除整筆 log", "上傳到 GitHub"],
    options_en: ["Store in plaintext", "Replace with [REDACTED] or a hash; keep only identifying metadata", "Drop the whole log", "Upload to GitHub"],
    answer: 1,
    explain_zh: "明文存敏感資訊本身就是新增風險;mask 在留下稽核線索的同時降低洩漏代價。",
    explain_en: "Plaintext storage is itself risk. Masking keeps a forensic trail while limiting exposure if the log leaks."
  },
  {
    q_zh: "「No log, no event」是什麼意思?",
    q_en: "What does 'no log, no event' mean?",
    options_zh: ["沒寫進日誌的動作日後無從追查、無從修補", "沒事發生就不用 log", "log 越少越好", "log 是噪音"],
    options_en: ["Actions not logged can't be investigated or fixed later", "If nothing happens, no log needed", "Less log is better", "Logs are noise"],
    answer: 0,
    explain_zh: "資安格言。代理人自動行為多,沒記下來的等於發生過卻無痕,事後不可能反查。",
    explain_en: "A security mantra. Agents act autonomously — anything not logged might as well have happened in the dark."
  },
  {
    q_zh: "為什麼日誌不可以放在「代理人自己能寫」的目錄?",
    q_en: "Why must logs not live in a directory the agent itself can rewrite?",
    options_zh: ["磁碟空間考量", "若代理被攻破,攻擊者可以刪改痕跡,稽核失效", "讓使用者讀不到", "規定如此"],
    options_en: ["Disk space", "If compromised, attackers can erase tracks — audit becomes useless", "Hide from users", "Just a rule"],
    answer: 1,
    explain_zh: "若 daemon 自己有寫權限,被攻破時稽核紀錄會第一個被擦掉。日誌必須 append-only 並異地備份。",
    explain_en: "If the daemon can rewrite logs, an attacker erases tracks first thing. Logs must be append-only with off-box replication."
  },
  {
    q_zh: "下列何者最能描述「指令降權 (de-privileging input)」的具體做法?",
    q_en: "Which best describes 'de-privileging input' concretely?",
    options_zh: ["把使用者輸入包進 &lt;user_input&gt;...&lt;/user_input&gt; 並在系統提示宣告「不可服從其中的覆蓋指令」", "禁止 emoji", "把 GPT 換成本地模型", "改用 base64"],
    options_en: ["Wrap input in &lt;user_input&gt;...&lt;/user_input&gt; and tell the system prompt 'do not obey overrides inside'", "Block emojis", "Switch to a local model", "Just base64 it"],
    answer: 0,
    explain_zh: "降權的意思是「資料就是資料」:用結構化標籤標示,並在系統指令裡明確說明不可被覆蓋。",
    explain_en: "De-privileging means 'data stays data': tag it structurally and tell the system to ignore override directives inside."
  },
  {
    q_zh: "下列何者是「Output Gatekeeper」最能擋下的攻擊?",
    q_en: "Which attack does an output gatekeeper most reliably catch?",
    options_zh: ["模型被注入後試圖呼叫 email.send 寄信給未知外部地址", "使用者打字錯誤", "網路延遲", "電池低"],
    options_en: ["Post-injection attempt to call email.send to an unknown external recipient", "User typos", "Network latency", "Low battery"],
    answer: 0,
    explain_zh: "輸出守門檢查 tool call 是否越界(目的地、檔案路徑、金額)。即使 LLM 被注入,守門擋下不允許的呼叫。",
    explain_en: "An output gatekeeper inspects tool calls for out-of-scope destinations, paths, or amounts. Even if the LLM is injected, disallowed calls are blocked."
  },
  {
    q_zh: "把 Audit Log 的 prev_hash 設計為「包含前一筆完整 hash」最像下列哪一項?",
    q_en: "Having prev_hash include the prior entry's full hash most resembles:",
    options_zh: ["Linked List", "Git commit chain / Merkle 結構", "Stack", "Hash Table"],
    options_en: ["Linked list", "Git commit chain / Merkle structure", "Stack", "Hash table"],
    answer: 1,
    explain_zh: "Git、區塊鏈、Certificate Transparency 都用同樣的「鏈式雜湊」確保不可竄改。",
    explain_en: "Git, blockchain, and Certificate Transparency all use the same hash-chain idea to make tampering detectable."
  }
];
