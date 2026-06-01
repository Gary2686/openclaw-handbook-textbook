window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter8 = [
  {
    q_zh: "Unix cron 表達式「0 8 * * 1-5」對應的語意是?",
    q_en: "Unix cron expression '0 8 * * 1-5' means:",
    options_zh: ["每週一到週五早上 8:00", "每天 08:00 與 17:00", "每月 8 日 0:00", "每分鐘"],
    options_en: ["Every Monday – Friday at 8:00 am", "Every day at 08:00 and 17:00", "8th of each month at midnight", "Every minute"],
    answer: 0,
    explain_zh: "5 格分別是 分 時 日 月 星期。1-5 代表週一至週五。",
    explain_en: "The five columns are min hour day month weekday. 1-5 covers Monday through Friday."
  },
  {
    q_zh: "RRULE 是哪一個 RFC 定義的標準?",
    q_en: "RRULE is defined by which RFC?",
    options_zh: ["RFC 5545 (iCalendar)", "RFC 822", "RFC 1918", "RFC 9999"],
    options_en: ["RFC 5545 (iCalendar)", "RFC 822", "RFC 1918", "RFC 9999"],
    answer: 0,
    explain_zh: "RFC 5545 定義 iCalendar 格式,RRULE 是它對「循環事件」的標準描述。",
    explain_en: "RFC 5545 specifies iCalendar; RRULE is its standard for recurring events."
  },
  {
    q_zh: "把「每週一三五早上 8 點」轉成 RRULE 的正確片段是?",
    q_en: "The correct RRULE fragment for 'Mon/Wed/Fri at 8 am':",
    options_zh: ["FREQ=WEEKLY;BYDAY=MO,WE,FR;BYHOUR=8", "EVERY MWF 8AM", "0 8 * * 1,3,5 (cron format)", "RECUR MWF"],
    options_en: ["FREQ=WEEKLY;BYDAY=MO,WE,FR;BYHOUR=8", "EVERY MWF 8AM", "0 8 * * 1,3,5 (cron)", "RECUR MWF"],
    answer: 0,
    explain_zh: "RRULE 使用 FREQ + BYDAY + BYHOUR 等鍵值。MO/WE/FR 是 RFC 5545 規定的星期縮寫。",
    explain_en: "RRULE uses FREQ + BYDAY + BYHOUR. MO/WE/FR are the RFC 5545 weekday abbreviations."
  },
  {
    q_zh: "為什麼 Min-Heap 是高效率任務排程器的核心資料結構?",
    q_en: "Why is a min-heap the core data structure of an efficient scheduler?",
    options_zh: ["佔記憶體少", "O(log n) 插入 + O(1) 取最小;下次觸發最早者永遠在頂端", "支援多執行緒", "Node.js 內建"],
    options_en: ["Small memory", "O(log n) insert + O(1) peek-min — next-to-fire always on top", "Multi-threaded", "Built into Node"],
    answer: 1,
    explain_zh: "Min-Heap 對「找下一個最小元素」極為高效,適合管理大量定時任務。",
    explain_en: "Min-heap is optimal for 'find the smallest next' — ideal for managing many timed tasks."
  },
  {
    q_zh: "對「外來 webhook 簽章驗證」,平台通常採用?",
    q_en: "For verifying incoming webhook signatures, platforms typically use:",
    options_zh: ["base64", "HMAC-SHA256 with shared secret", "MD5", "BSON"],
    options_en: ["base64", "HMAC-SHA256 with shared secret", "MD5", "BSON"],
    answer: 1,
    explain_zh: "GitHub / Stripe / Slack 都用 HMAC-SHA256 共享密鑰,接收端重算對比 header 確認真實性。",
    explain_en: "GitHub, Stripe, Slack all use HMAC-SHA256 with a shared secret; receivers recompute and compare against the header."
  },
  {
    q_zh: "下列何者最能說明「事件觸發」比「定時 cron」更貼合人類意圖?",
    q_en: "Which best explains why event triggers map closer to human intent than cron?",
    options_zh: ["反應「外界發生某事」(新 PR、新信),不必預測時間", "事件更省電", "事件可以加密", "cron 已被廢棄"],
    options_en: ["They react to 'something happened' (new PR, new email) without predicting time", "Events save power", "Events are encrypted", "cron is deprecated"],
    answer: 0,
    explain_zh: "人類關心的常常是「條件發生」而非「特定時間」。事件驅動模型直接對應這種意圖。",
    explain_en: "Humans care about 'when a condition becomes true,' not specific clock times. Event-driven matches that intent directly."
  },
  {
    q_zh: "「早報任務固定四個資料來源」這類情境,應該由誰來編排呼叫順序?",
    q_en: "When the morning briefing always uses the same four sources, who should orchestrate the calls?",
    options_zh: ["LLM 自由決定", "你的程式碼直接編排,LLM 只負責 summarize", "User 每次手動勾選", "OS 排程器"],
    options_en: ["Let the LLM decide freely", "Your code orchestrates; the LLM only summarizes", "User manually picks every day", "The OS scheduler"],
    answer: 1,
    explain_zh: "結構固定的任務用程式編排,可確保穩定;LLM 只在「需要創造」的地方介入。",
    explain_en: "Fixed-structure tasks should be code-orchestrated for stability; LLMs intervene only where creativity is needed."
  },
  {
    q_zh: "IMAP IDLE 模式相對於「每分鐘輪詢」的主要優勢是?",
    q_en: "IMAP IDLE's main advantage over per-minute polling:",
    options_zh: ["更省頻寬與電力,延遲也更低 (新信秒級到達)", "支援更多 emoji", "可以加密附件", "免費"],
    options_en: ["Less bandwidth + power, lower latency (push within seconds)", "More emoji support", "Encrypts attachments", "Free"],
    answer: 0,
    explain_zh: "IDLE 是 IMAP 的長連線通知:伺服器有新信時主動推送,無需 client 反覆詢問。",
    explain_en: "IDLE is a long-poll notification: the server pushes on new mail; the client doesn't ask repeatedly."
  },
  {
    q_zh: "在「自然語言 → RRULE」流程中,LLM 扮演的核心角色是?",
    q_en: "In the 'NL → RRULE' pipeline, the LLM's core role is:",
    options_zh: ["把模糊指令翻成結構化規則", "計算下次觸發時間", "執行任務", "存資料"],
    options_en: ["Translate fuzzy text into a structured rule", "Compute next-fire time", "Execute the job", "Store data"],
    answer: 0,
    explain_zh: "LLM 擅長語意 → 結構轉換;後續算下次觸發、執行任務應該交給確定性的引擎。",
    explain_en: "LLMs excel at fuzzy-to-structured translation; downstream timing computation and execution belong to deterministic engines."
  },
  {
    q_zh: "為何不應該讓 LLM 直接「決定何時觸發」(即把當前時間問它一次再判斷)?",
    q_en: "Why not have the LLM 'decide when to fire' (asking it the current time each round)?",
    options_zh: ["太貴 + 不可靠 + 無法處理長期排程", "違法", "LLM 不會看時鐘", "API 不支援"],
    options_en: ["Costly + unreliable + can't handle long-running schedules", "Illegal", "LLMs can't see clocks", "API doesn't support it"],
    answer: 0,
    explain_zh: "LLM 沒有穩定的「時間感」,把時間判斷交給它會失序;確定性排程器才是正確抽象。",
    explain_en: "LLMs have no stable sense of time; deferring timing to them breaks reliability. Deterministic schedulers are the right abstraction."
  },
  {
    q_zh: "下列哪一個事件來源最適合用「檔案系統 watcher (fs.watch)」?",
    q_en: "Which event source best fits a filesystem watcher (fs.watch)?",
    options_zh: ["GitHub PR", "新檔放進 ~/Downloads 自動分類", "Stripe 付款", "Telegram 訊息"],
    options_en: ["GitHub PR", "A new file in ~/Downloads → auto-classify", "Stripe payments", "Telegram messages"],
    answer: 1,
    explain_zh: "fs.watch 監聽本地目錄變化,非常適合「下載 → 分類 → 歸檔」流。其他三個都是網路事件。",
    explain_en: "fs.watch monitors local directory changes — perfect for download-classify-file flows. The others are network events."
  },
  {
    q_zh: "對「早報任務」而言,把結果寫到本地 Markdown 檔的最重要意義是?",
    q_en: "Why also persist the briefing to a local Markdown file?",
    options_zh: ["Markdown 較好看", "成為 Source of Truth,日後可被 RAG 索引並查詢「上週三早報講了什麼」", "為了符合 GDPR", "節省 LLM token"],
    options_en: ["Looks better", "It becomes the source of truth; later RAG can answer 'what was Wednesday's brief about'", "GDPR", "Saves tokens"],
    answer: 1,
    explain_zh: "本地 Markdown 是 Local-First 的 Source of Truth,可被 Ch.4 的 RAG 索引,使代理擁有歷史問答能力。",
    explain_en: "Local Markdown is the Local-First source of truth; the RAG layer from Ch.4 can index it so the agent can answer questions about past briefings."
  },
  {
    q_zh: "為避免「同一個任務在 1 秒內被觸發兩次」(例如系統重啟後),排程器應採用?",
    q_en: "To avoid 'same task triggered twice within 1 second' (e.g. after restart), a scheduler should adopt:",
    options_zh: ["Idempotency key + 最近觸發紀錄", "更快的 CPU", "GPU 加速", "更新 OS"],
    options_en: ["Idempotency key + recent-fire ledger", "Faster CPU", "GPU acceleration", "Update the OS"],
    answer: 0,
    explain_zh: "用 idempotency key + 最近觸發時間戳記錄,可防止重啟或競態時的雙重執行。",
    explain_en: "An idempotency key plus a recent-fire timestamp ledger prevents double execution after restarts or races."
  },
  {
    q_zh: "若你的 daemon 跑在筆電上偶爾離線,排程要怎麼處理「沒到時間就關機,下次開機已過點」?",
    q_en: "If the daemon runs on a laptop that sleeps, how should the scheduler handle a missed-fire window after waking?",
    options_zh: ["完全忽略", "Catch-up 策略:依照原 RRULE 計算錯過的觸發,集中執行或依設定丟棄", "通知 admin", "重啟系統"],
    options_en: ["Ignore entirely", "Catch-up policy: replay missed events from RRULE, either coalesced or dropped per config", "Notify admin", "Reboot"],
    answer: 1,
    explain_zh: "完整的排程器需要 catch-up 策略:用 RRULE 算出錯過的時間點,依政策補跑或丟棄。",
    explain_en: "A complete scheduler needs a catch-up policy: enumerate missed times from the RRULE and either coalesce or drop them per policy."
  },
  {
    q_zh: "為什麼「webhook 不驗簽」就接受訊息屬於高風險?",
    q_en: "Why is 'accepting webhooks without verification' high risk?",
    options_zh: ["攻擊者可偽造任意事件觸發內部自動化", "Webhook 沒加密", "Webhook 不可用 HTTPS", "Webhook 過時"],
    options_en: ["An attacker can forge events and trigger arbitrary automations", "Webhook is unencrypted", "Webhook can't use HTTPS", "Webhook is deprecated"],
    answer: 0,
    explain_zh: "若沒簽章驗證,任何能命中你 URL 的請求都會被當成真實事件,啟動連鎖反應,危害比直接 API 攻擊更大。",
    explain_en: "Without verification, any POST hitting your URL is treated as a real event and can chain-trigger automations — sometimes worse than a direct API attack."
  }
];
