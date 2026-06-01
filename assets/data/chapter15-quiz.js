window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter15 = [
  {
    q_zh: "SRE 標準的 Observability 三大支柱是?",
    q_en: "The three SRE-standard observability pillars are:",
    options_zh: ["Backups, Replicas, Snapshots", "Logs, Metrics, Traces", "Dev, Staging, Prod", "RAM, CPU, GPU"],
    options_en: ["Backups, Replicas, Snapshots", "Logs, Metrics, Traces", "Dev, Staging, Prod", "RAM, CPU, GPU"],
    answer: 1,
    explain_zh: "Logs (發生了什麼)、Metrics (多少/多嚴重)、Traces (為什麼這次發生)。",
    explain_en: "Logs (what happened), Metrics (how much / how bad), Traces (why this case)."
  },
  {
    q_zh: "Exponential backoff 為何要加入「抖動 (jitter)」?",
    q_en: "Why add jitter to exponential backoff?",
    options_zh: ["美觀", "避免所有 client 同步重試造成驚群效應 (thundering herd)", "讓速度更快", "符合 RFC"],
    options_en: ["Aesthetics", "Prevent clients retrying in sync → thundering herd", "Speeds up retries", "RFC compliance"],
    answer: 1,
    explain_zh: "若沒有 jitter,N 個 client 全在第 2 秒重試,上游瞬間又被打爆。隨機抖動把波峰散開。",
    explain_en: "Without jitter, N clients all retry at second 2 and crash the upstream again. Random jitter spreads the spike."
  },
  {
    q_zh: "Circuit Breaker 的「半開 (Half-Open)」狀態目的?",
    q_en: "What's the purpose of a circuit breaker's 'half-open' state?",
    options_zh: ["完全失效", "經過冷卻時間後,讓少量請求通過測試上游是否恢復,沒事才完全合閘", "永久關閉", "讓 admin 跳閘"],
    options_en: ["Permanent failure", "After cooldown, allow limited requests to test if upstream healed; close fully only on success", "Permanently closed", "Admin trips it"],
    answer: 1,
    explain_zh: "Half-Open 是「謹慎重啟」:用少量真實請求探測,避免一次放量又把剛恢復的上游打掛。",
    explain_en: "Half-open is a cautious restart — a few probe requests to avoid re-overloading a freshly recovered upstream."
  },
  {
    q_zh: "備份的 3-2-1 規則是?",
    q_en: "What is the 3-2-1 backup rule?",
    options_zh: ["3 種加密、2 個密碼、1 個 admin", "3 份備份、2 種媒介、1 份離線異地", "3 天 1 次、2 種格式、1 GB", "3 雲、2 GPU、1 SSD"],
    options_en: ["3 encryptions, 2 passwords, 1 admin", "3 copies, 2 media, 1 off-site offline", "Every 3 days, 2 formats, 1 GB", "3 clouds, 2 GPUs, 1 SSD"],
    answer: 1,
    explain_zh: "經典規則 — 跨媒介、跨地點才能抵抗單一災難(硬碟壞、火災、勒索)。",
    explain_en: "Classic rule — cross-media + cross-location resists any single disaster (disk death, fire, ransomware)."
  },
  {
    q_zh: "下列何者最能說明「未驗證的備份等於沒備份」?",
    q_en: "Which best explains 'unverified = no backup'?",
    options_zh: ["備份壓縮率不夠", "備份檔可能損壞 / 缺檔 / 還原流程未測;只有恢復演習能證實可用", "備份太大", "備份太貴"],
    options_en: ["Compression too low", "Files may be corrupt / missing / restore path untested — only a drill proves it works", "Backup too large", "Too costly"],
    answer: 1,
    explain_zh: "Veritas 等調查顯示企業常見問題:備份「跑了」但「還原不了」。定期演習是唯一補救。",
    explain_en: "Veritas-style surveys show a common pattern: backups 'ran' but won't 'restore.' Periodic drills are the only fix."
  },
  {
    q_zh: "Dead-Letter Queue (DLQ) 在重試流程中扮演?",
    q_en: "What's the DLQ's role in retry flow?",
    options_zh: ["立即刪除失敗訊息", "把重試耗盡的訊息暫存,讓人工或事後處理,不阻塞主流", "加密訊息", "重新訓練 LLM"],
    options_en: ["Delete failed messages", "Park exhausted messages for manual/batch handling without blocking the main flow", "Encrypt messages", "Retrain the LLM"],
    answer: 1,
    explain_zh: "DLQ 是「最後一站」— 主流不被卡死,但失敗訊息仍留有完整痕跡可分析。",
    explain_en: "DLQ is the last stop — the main flow doesn't jam, yet failed messages are preserved for post-mortem."
  },
  {
    q_zh: "代理人「最值錢的資產」是?",
    q_en: "An agent's most valuable asset is:",
    options_zh: ["程式碼", "累積的記憶 (對話、向量、配置) — 失去後重訓也救不回", "GPU", "靜態網頁"],
    options_en: ["Code", "Accumulated memory (chats, vectors, configs) — irrecoverable even with retraining", "GPU", "Static pages"],
    answer: 1,
    explain_zh: "程式可以從 git 重建,但「這個代理人是誰」由它的歷史記憶定義,沒了就沒了。",
    explain_en: "Code is restorable from git, but 'who this agent is' is defined by its accumulated memory — gone is gone."
  },
  {
    q_zh: "Live Canvas 主要強化哪一個 Observability 支柱?",
    q_en: "Which observability pillar does Live Canvas strengthen most?",
    options_zh: ["Logs", "Metrics", "Traces (single-request reasoning chain)", "Backups"],
    options_en: ["Logs", "Metrics", "Traces (single-request reasoning chain)", "Backups"],
    answer: 2,
    explain_zh: "Live Canvas 把「這一次請求是怎麼走的」可視化,正是 traces 的本質。",
    explain_en: "Live Canvas visualizes 'how this single request flowed' — the essence of tracing."
  },
  {
    q_zh: "下列何者<strong>不</strong>是 Circuit Breaker 的好處?",
    q_en: "Which is <strong>NOT</strong> a benefit of circuit breaker?",
    options_zh: ["保護上游免於重試風暴", "讓 client 在故障時快速失敗,不阻塞", "完全消除外部 API 故障", "為冷卻期內的請求提供 fail-fast 行為"],
    options_en: ["Protect upstream from retry storms", "Let clients fail fast during outage instead of blocking", "Eliminate upstream failures entirely", "Fail-fast during cooldown"],
    answer: 2,
    explain_zh: "Circuit Breaker 不能阻止上游壞掉,只能減輕「壞掉時造成的二次傷害」。",
    explain_en: "A breaker can't prevent upstream outages; it only mitigates secondary harm when they happen."
  },
  {
    q_zh: "restic vs borg 的主要差別?",
    q_en: "Main difference between restic and borg?",
    options_zh: ["restic 偏雲端 (S3/SFTP) 友善;borg 偏本地 NAS 與 append-only", "restic 是 GUI;borg 是 CLI", "restic 不支援加密", "borg 已被廢棄"],
    options_en: ["restic targets clouds (S3/SFTP); borg targets local NAS with append-only", "restic is GUI; borg is CLI", "restic lacks encryption", "borg is deprecated"],
    answer: 0,
    explain_zh: "兩者都很現代且加密。差別在使用情境:restic 對 S3 / SFTP 友善,borg 強在本地 NAS 與 append-only 防勒索。",
    explain_en: "Both are modern and encrypted. The split is scenario: restic is cloud-friendly (S3 / SFTP); borg shines on local NAS + append-only for ransomware resistance."
  },
  {
    q_zh: "對家用代理,「git + git-crypt 備份 Markdown 對話」最大的價值是?",
    q_en: "Biggest value of 'git + git-crypt for Markdown chats'?",
    options_zh: ["最便宜", "每筆變更可 diff、可還原任意歷史時點;同時加密保存", "比 ZIP 還小", "Git 內建 LLM"],
    options_en: ["Cheapest", "Per-change diff and point-in-time restore + encryption at rest", "Smaller than ZIP", "Git ships an LLM"],
    answer: 1,
    explain_zh: "Markdown + git 是天作之合:版本控制 + 加密 + 可離線檢視。",
    explain_en: "Markdown + git is a perfect pair: versioning + encryption + offline review."
  },
  {
    q_zh: "下列何者最能說明「Backups 與 Audit Logs 必須分開儲存」?",
    q_en: "Which best explains 'backups and audit logs must live in separate stores'?",
    options_zh: ["容易讀", "避免單一勒索 / 失誤同時毀掉備份與日誌,失去事後鑑識能力", "節省成本", "讓 admin 開心"],
    options_en: ["Easier to read", "Avoid a single ransomware/error wiping both — forensics depend on independent stores", "Cost savings", "Makes admin happy"],
    answer: 1,
    explain_zh: "事故發生時稽核日誌是「鑑識證據」,備份是「恢復資料」。兩者放同一處等於放棄縱深防禦。",
    explain_en: "During incidents, audit logs are forensic evidence; backups are recovery data. Same store = abandoning Defense in Depth."
  },
  {
    q_zh: "Exponential Backoff 中,第 5 次重試的「base 等候時間」(無 jitter) 通常為?",
    q_en: "In exponential backoff, base wait at retry #5 (no jitter) is typically:",
    options_zh: ["5 秒", "16 秒 (2^4)", "32 秒 (2^5)", "1000 秒"],
    options_en: ["5 s", "16 s (2^4)", "32 s (2^5)", "1000 s"],
    answer: 1,
    explain_zh: "以 i=0 起算的指數退避:1, 2, 4, 8, 16 秒,第 5 次是 16。",
    explain_en: "0-indexed exponential: 1, 2, 4, 8, 16 — the 5th retry waits 16 s."
  },
  {
    q_zh: "Live Canvas 的「memory references」面板主要顯示什麼?",
    q_en: "What does Live Canvas's 'memory references' panel show?",
    options_zh: ["GPU 占用", "RAG 從向量索引取回的 chunks 與相似度,用來解釋為何模型如此推理", "CPU 溫度", "電量"],
    options_en: ["GPU usage", "RAG-retrieved chunks + similarity, explaining why the model reasoned as it did", "CPU temp", "Battery"],
    answer: 1,
    explain_zh: "這個面板是除錯 RAG 行為的關鍵:看見是哪幾段被取回,常立刻知道為何回答跑掉。",
    explain_en: "This panel is critical for debugging RAG behavior: seeing which chunks were retrieved often explains drifted answers instantly."
  },
  {
    q_zh: "對「家用代理人」每季一次最該排程的是?",
    q_en: "What should the home agent schedule once per quarter at minimum?",
    options_zh: ["LLM 升級", "備份還原演習 (restore drill)", "重灌系統", "換主機板"],
    options_en: ["Upgrade LLM", "Backup restore drill", "Reinstall OS", "Swap motherboard"],
    answer: 1,
    explain_zh: "備份若不演習,出事才發現「還原失敗」就太晚。每季一次是基本門檻。",
    explain_en: "Without drills you only learn 'restore fails' during disaster. Quarterly is the entry bar."
  }
];
