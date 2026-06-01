window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter9 = [
  {
    q_zh: "OAuth 2.0 解決的核心問題是?",
    q_en: "What core problem does OAuth 2.0 solve?",
    options_zh: ["加密 Email", "讓 app 在不持有使用者密碼的情況下取得有限存取權限", "壓縮資料", "提速 LLM"],
    options_en: ["Encrypt email", "Let an app obtain scoped access without holding the user's password", "Compress data", "Speed up LLMs"],
    answer: 1,
    explain_zh: "OAuth 是「授權委派」協定:使用者把「特定操作」的權限委派給 app,不交出密碼本身。",
    explain_en: "OAuth is authorization delegation — the user grants scoped permissions to the app, not the password itself."
  },
  {
    q_zh: "下列哪一項<strong>不</strong>是 OAuth 2.0 的核心 token?",
    q_en: "Which is <strong>NOT</strong> a core OAuth 2.0 token?",
    options_zh: ["access token", "refresh token", "id_token (OIDC)", "RSA 私鑰"],
    options_en: ["access token", "refresh token", "id_token (OIDC)", "RSA private key"],
    answer: 3,
    explain_zh: "RSA 私鑰是密碼學金鑰,不是 OAuth 流程的 token。OAuth 用 access (短時效) + refresh (補發) + 可選的 OIDC id_token (身份)。",
    explain_en: "An RSA private key is a cryptographic key, not an OAuth token. OAuth uses access (short-lived) + refresh (re-issue) + optional OIDC id_token (identity)."
  },
  {
    q_zh: "為什麼把 OAuth 誤用於「身份識別」是常見漏洞?",
    q_en: "Why is using OAuth for authentication a common security hole?",
    options_zh: ["OAuth 太快", "OAuth 回答的是『可以做什麼』,不是『我是誰』;認證需用 OIDC", "OAuth 加密弱", "OAuth 沒過期"],
    options_en: ["OAuth is too fast", "OAuth answers 'what may I do', not 'who am I'; identity needs OIDC", "OAuth has weak crypto", "OAuth tokens never expire"],
    answer: 1,
    explain_zh: "OAuth = 授權;OIDC = 身份。直接從 OAuth access token 推斷『使用者是誰』可被偽造,Google 2014 即發文警告。",
    explain_en: "OAuth = authorization; OIDC = identity. Inferring 'who the user is' from an OAuth access token is forgeable — Google issued an explicit advisory in 2014."
  },
  {
    q_zh: "對 Email 自動化,「自動刪除」與「自動歸檔」何者較合適?",
    q_en: "For email automation, which is safer: auto-delete or auto-archive?",
    options_zh: ["自動刪除", "自動歸檔(可逆,即使誤判使用者仍可找回)", "兩者一樣", "都不應自動化"],
    options_en: ["Auto-delete", "Auto-archive — reversible; misjudgments are still recoverable", "They're equivalent", "Neither should be automated"],
    answer: 1,
    explain_zh: "Archive 可逆,Delete 多半不可逆。誤判風險下,Archive 為使用者保留補救空間。",
    explain_en: "Archive is reversible; delete usually isn't. Under misjudgment risk, archive preserves recovery."
  },
  {
    q_zh: "RFC 5545 定義的 RRULE 主要用途?",
    q_en: "Primary use of RFC 5545's RRULE?",
    options_zh: ["加密附件", "描述「循環事件」(每週、每月)等規則,Google/Apple Calendar 通用", "壓縮 .ics 檔", "Email 簽章"],
    options_en: ["Encrypt attachments", "Describe recurring events (weekly, monthly) — used by Google/Apple Calendar", "Compress .ics", "Email signatures"],
    answer: 1,
    explain_zh: "RRULE 是 iCalendar 的標準循環規則描述,讓不同行事曆軟體能交換循環事件定義。",
    explain_en: "RRULE is iCalendar's standard recurrence syntax; calendars across vendors can exchange recurring definitions."
  },
  {
    q_zh: "Home Assistant 在智慧家居中的角色最像?",
    q_en: "Home Assistant's role in smart home is most like:",
    options_zh: ["VPN", "萬國電源轉接頭:統一介面,底下接各家品牌", "防毒軟體", "資料庫"],
    options_en: ["A VPN", "A universal travel adapter — one interface, many brands underneath", "Antivirus", "A database"],
    answer: 1,
    explain_zh: "HA 是抽象層 / 中樞:對代理只暴露一致 API,讓代理人不必學每家品牌的細節。",
    explain_en: "HA is an abstraction layer / hub — exposing a uniform API so the agent doesn't learn each brand's quirks."
  },
  {
    q_zh: "下列哪一個動作<strong>應該</strong>列入「require_admin_confirm」高風險清單?",
    q_en: "Which action <strong>should</strong> be on the high-risk 'require_admin_confirm' list?",
    options_zh: ["關客廳燈", "解鎖大門", "切換 Spotify 歌曲", "查天氣"],
    options_en: ["Turn off the living room light", "Unlock the front door", "Switch Spotify songs", "Check the weather"],
    answer: 1,
    explain_zh: "物理安全相關(門鎖、警報、瓦斯)誤觸後果嚴重,必須 admin 確認。其他三個低風險。",
    explain_en: "Physical-security actions (locks, alarm, gas) have severe failure modes — they need admin confirmation. The other three are low-risk."
  },
  {
    q_zh: "OAuth 2.0 中,refresh token 的核心目的是?",
    q_en: "What's the core purpose of an OAuth 2.0 refresh token?",
    options_zh: ["代替密碼登入", "在 access token 過期時靜默換取新的,讓使用者不必反覆授權", "加密 access token", "識別使用者"],
    options_en: ["Replace the password for login", "Silently re-issue an access token when it expires, so users don't re-approve", "Encrypt the access token", "Identify the user"],
    answer: 1,
    explain_zh: "Access token 故意短命降低被竊風險;refresh token 用來長期換新 access,而不暴露密碼。",
    explain_en: "Access tokens are intentionally short-lived to limit theft impact; refresh tokens issue new accesses long-term without exposing the password."
  },
  {
    q_zh: "對「Email 起草回信」的責任邊界,本章建議?",
    q_en: "What's the recommended responsibility boundary for 'agent drafts a reply'?",
    options_zh: ["代理直接送出", "代理只起草,使用者按送出鍵才寄;送出前內容可編輯", "禁止草稿", "全自動送出 + 副本給 admin"],
    options_en: ["The agent sends directly", "Agent drafts; user clicks send; content editable before send", "Forbid drafts entirely", "Auto-send with admin CC"],
    answer: 1,
    explain_zh: "對「對外不可逆動作」採取「人在迴路 (Human-in-the-Loop)」是底線。Draft 由代理寫,送出由人決定。",
    explain_en: "For externally visible irreversible actions, human-in-the-loop is the floor. Agent drafts; human decides to send."
  },
  {
    q_zh: "下列何者最能體現 OAuth 中「撤銷」(revocation) 的優雅?",
    q_en: "Which best illustrates OAuth's elegant 'revocation' property?",
    options_zh: ["改密碼以撤銷代理權限", "在 Google 後台關掉該 app 授權,不必改密碼即可立刻斷權", "下線伺服器", "重灌系統"],
    options_en: ["Change the password to revoke", "Toggle the app off in Google's console — no password change needed", "Take the server offline", "Reinstall the OS"],
    answer: 1,
    explain_zh: "OAuth 把「授權狀態」與「密碼」分離,撤銷單一 app 不影響其他登入或服務。",
    explain_en: "OAuth separates 'grant state' from 'password' — revoking one app doesn't disturb other logins or services."
  },
  {
    q_zh: "Home Assistant 的 WebSocket API 主要解決什麼?",
    q_en: "What does Home Assistant's WebSocket API primarily solve?",
    options_zh: ["快速儲存", "讓代理人即時訂閱裝置狀態變化(門開、人移動)而不必輪詢", "加密本地通訊", "降低 CPU"],
    options_en: ["Faster storage", "Real-time subscription to device state changes (door opens, motion) without polling", "Local encryption", "Lower CPU usage"],
    answer: 1,
    explain_zh: "WebSocket 事件流讓代理人可以對「事件發生」即時反應,而非每秒查詢,既即時又省資源。",
    explain_en: "WebSocket event streams let the agent react the moment events occur — real-time and lightweight versus polling."
  },
  {
    q_zh: "對行事曆整合,「最小 scope」原則具體做法是?",
    q_en: "What's the concrete 'minimum scope' practice for calendar integration?",
    options_zh: ["要全 Google 工作區存取", "只勾 calendar.events scope,不勾 contacts、drive 等不相關權限", "永遠請求 admin", "禁止 Google 帳號"],
    options_en: ["Request full workspace access", "Only request the calendar.events scope; skip contacts, drive, etc.", "Always request admin", "Block Google accounts"],
    answer: 1,
    explain_zh: "PoLP (最小權限) 的具體應用 — 只要做「行事曆讀寫」就勾 calendar.events;不必要的 scope 就是潛在暴露面。",
    explain_en: "PoLP applied — only the calendar.events scope when that's the job; every extra scope is exposure surface."
  },
  {
    q_zh: "在「Email 三層權限策略」中,自動分類與標籤被歸為哪一層?",
    q_en: "In the three-tier email permission strategy, auto-labeling/classification is in:",
    options_zh: ["禁止自動執行", "代理可自主執行(風險低、可逆)", "需要 admin 確認", "完全靜默"],
    options_en: ["Never automate", "Agent may auto-run (low-risk, reversible)", "Requires admin confirmation", "Silent only"],
    answer: 1,
    explain_zh: "加標籤、摘要等動作可逆且不外顯,屬於可自主層;送信、刪除才需要明確同意。",
    explain_en: "Labeling/summaries are reversible and internal — safe to auto-run. Sending and deletion need explicit consent."
  },
  {
    q_zh: "下列哪一個情境最適合採用「事件訂閱 (WebSocket)」而非「定時查詢 (cron)」?",
    q_en: "Which scenario fits 'event subscription (WebSocket)' rather than 'cron polling'?",
    options_zh: ["每天 8 點發早報", "門被打開後立刻通知", "週末備份檔案", "每月寄帳單"],
    options_en: ["8 am morning briefing", "Notify the moment a door opens", "Weekend file backup", "Monthly invoicing"],
    answer: 1,
    explain_zh: "「事件發生時立刻知道」必須用 push;依時間的任務則用 cron。",
    explain_en: "'Know the moment it happens' demands push; time-based tasks belong to cron."
  },
  {
    q_zh: "OpenClaw 推薦透過 Home Assistant 而非「直接呼叫每家品牌 API」的最重要工程理由是?",
    q_en: "The most important engineering reason to use Home Assistant over direct brand APIs:",
    options_zh: ["HA 比較快", "抽象層讓代理只學一套介面;換品牌或品牌倒閉只需在 HA 換 integration", "HA 加密更強", "HA 是 Apple 推薦"],
    options_en: ["HA is faster", "An abstraction layer means one API for the agent; brand switches/shutdowns are an HA integration swap", "HA has stronger crypto", "Apple recommends HA"],
    answer: 1,
    explain_zh: "抽象層的價值是「對外穩定、內部可換」。品牌會倒,但代理人不必跟著重寫。",
    explain_en: "Abstraction's value: stable interface up, swappable backend down. Brands die; the agent doesn't have to rewrite."
  }
];
