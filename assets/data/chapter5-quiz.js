window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter5 = [
  {
    q_zh: "為什麼純 <code>fetch()</code> 抓不到大多數現代網站的真實內容?",
    q_en: "Why does plain <code>fetch()</code> miss most real content on modern sites?",
    options_zh: ["fetch 太慢", "現代網站大量靠 JS 動態渲染;fetch 回的 HTML 是空殼,需要瀏覽器執行 JS", "fetch 不支援 HTTPS", "Chrome 禁止 fetch"],
    options_en: ["fetch is slow", "Modern sites JS-render; fetch returns an empty shell that needs a browser to execute JS", "fetch can't do HTTPS", "Chrome blocks fetch"],
    answer: 1,
    explain_zh: "SPA、Next.js、React 等架構在 client 端才把資料注入 DOM。沒跑 JavaScript 引擎,根本看不到內容。",
    explain_en: "SPA, Next.js, React-style sites only inject data into the DOM client-side. Without running a JS engine, the data isn't there."
  },
  {
    q_zh: "「Headless」對 Chromium 而言意指?",
    q_en: "What does 'headless' mean for Chromium?",
    options_zh: ["移除 V8 引擎", "沒有 UI 視窗,但功能完整 (V8、Blink、網路堆疊照常)", "完全離線", "改用 Firefox 內核"],
    options_en: ["V8 is removed", "No UI window, but the full engine (V8, Blink, network) still runs", "Fully offline", "Swapped to Firefox engine"],
    answer: 1,
    explain_zh: "Headless = 「無頭」= 不畫像素;其他都跟一般 Chrome 一樣。",
    explain_en: "Headless = no UI pixels rendered. Everything else still runs identically to regular Chrome."
  },
  {
    q_zh: "對代理人「自動登入網站」最佳作法是?",
    q_en: "What's the best practice for an agent to access logged-in sites?",
    options_zh: ["代理人持有帳密自動填表單", "本人手動登入一次,把 storageState 存檔給代理人載入", "破解 captcha", "永不登入"],
    options_en: ["Hand the agent your password to fill the form", "You log in once manually, save the storageState, and load it in the agent", "Brute-force captcha", "Never log in"],
    answer: 1,
    explain_zh: "讓人工登入一次後復用 session 檔,可避免憑據暴露與「偵測機器人」的封鎖。<strong>強烈</strong>不建議把帳密交給代理人。",
    explain_en: "Manual login + reusable session file avoids credential exposure and bot-detection bans. <strong>Strongly</strong> avoid giving the agent your password."
  },
  {
    q_zh: "為什麼網域「白名單」優於「黑名單」?",
    q_en: "Why is a domain allowlist better than a denylist?",
    options_zh: ["白名單更便宜", "白名單是預設拒絕 — 攻擊者只要找一個未被黑名單列出的站就贏了", "黑名單已過時", "白名單可以多人共享"],
    options_en: ["Allowlists are cheaper", "Allowlists are default-deny — a denylist always loses if attackers find one unlisted site", "Denylists are deprecated", "Allowlists are sharable"],
    answer: 1,
    explain_zh: "黑名單永遠列不完所有壞網站。白名單(default-deny)只放行已知好站,風險可控。",
    explain_en: "You can never enumerate every bad site. Allowlists (default-deny) only permit known good ones — risk stays bounded."
  },
  {
    q_zh: "Playwright 推薦優於 Puppeteer 的兩個主因是?",
    q_en: "Two main reasons Playwright is recommended over Puppeteer:",
    options_zh: ["免費 + 開源", "跨瀏覽器一致 (Chromium/Firefox/WebKit) 與更現代的 trace 除錯", "Microsoft 出的所以好", "中文介面"],
    options_en: ["Free + open source", "Cross-browser parity (Chromium/Firefox/WebKit) and modern trace debugging", "Backed by Microsoft", "Chinese UI"],
    answer: 1,
    explain_zh: "兩者都免費開源。Playwright 的差異化價值在跨瀏覽器一致性與 trace.zip 可重播除錯。",
    explain_en: "Both are free OSS. Playwright's edge is cross-browser parity and trace.zip-based replay debugging."
  },
  {
    q_zh: "下列何者最能說明「為什麼 session.json 需要嚴格保護」?",
    q_en: "Which best explains why session.json needs strict protection?",
    options_zh: ["檔案太大", "持有者可以偽裝成你登入網站,等同 ID 卡", "JSON 不安全", "Playwright 規定"],
    options_en: ["The file is large", "Whoever holds it can impersonate you on the site — it's an ID badge", "JSON is insecure", "Playwright mandates it"],
    answer: 1,
    explain_zh: "session.json 包含可使用的 cookie。複製到另一台機器即可登入你的帳號,屬於極敏感資料。",
    explain_en: "session.json holds active cookies. Copy it elsewhere, you're logged in. Treat it as highly sensitive."
  },
  {
    q_zh: "下列哪一個 Playwright 設定可以「載入既有登入狀態」?",
    q_en: "Which Playwright option loads an existing logged-in state?",
    options_zh: ["headless: false", "ignoreHTTPSErrors: true", "storageState: './session.json'", "viewport: { width: 1920 }"],
    options_en: ["headless: false", "ignoreHTTPSErrors: true", "storageState: './session.json'", "viewport: { width: 1920 }"],
    answer: 2,
    explain_zh: "storageState 載入序列化的 cookies + localStorage,讓新 context 直接「已登入」。",
    explain_en: "storageState replays serialized cookies + localStorage so the new context starts already-logged-in."
  },
  {
    q_zh: "對「下載大小上限 (download cap)」設限的主要目的是?",
    q_en: "Why cap download size?",
    options_zh: ["節省電費", "防止資源耗盡攻擊 (例如惡意網頁回應 10 GB 內容)", "美化 UI", "符合 GDPR"],
    options_en: ["Save electricity", "Prevent resource-exhaustion attacks (e.g. a malicious page returning 10 GB)", "Beautify the UI", "GDPR compliance"],
    answer: 1,
    explain_zh: "若沒有上限,任何回應都可能塞爆代理人的記憶體或硬碟。Cap 是基本防 DOS。",
    explain_en: "Without a cap, any response can blow out memory or disk. The cap is basic DoS hygiene."
  },
  {
    q_zh: "下列何者是 Chrome DevTools Protocol (CDP) 的角色?",
    q_en: "What role does the Chrome DevTools Protocol (CDP) play?",
    options_zh: ["Chromium 對外暴露的程式化控制介面,Puppeteer/Playwright 在其上建構", "一種 SSL 加密協定", "DNS 替代品", "Linux 核心特性"],
    options_en: ["Chromium's external programmatic control interface; Puppeteer/Playwright build on it", "An SSL variant", "A DNS replacement", "A Linux kernel feature"],
    answer: 0,
    explain_zh: "CDP 讓外部程式可以指揮瀏覽器:導航、點擊、抓 DOM、截圖。所有自動化工具都透過它。",
    explain_en: "CDP lets external code drive the browser — navigate, click, scrape DOM, screenshot. All automation libs use it."
  },
  {
    q_zh: "對「機器人偵測 (bot detection)」最有效的對策是?",
    q_en: "What's the most effective response to bot-detection?",
    options_zh: ["偽裝成人類瀏覽器(不誠實標識)以躲過偵測", "誠實標明 User-Agent + 走官方授權 API / 維持 session 復用", "強制使用 VPN", "改成 Firefox"],
    options_en: ["Spoof a human UA to evade detection", "Identify the bot honestly + use official APIs / reuse sessions", "Force VPN routing", "Switch to Firefox"],
    answer: 1,
    explain_zh: "誠實標識 + 走官方介面是長期路線;偽裝可能違反 ToS 且永遠跑輸偵測技術。",
    explain_en: "Honest identification + official APIs is sustainable. Spoofing breaches ToS and always loses the cat-and-mouse race."
  },
  {
    q_zh: "下列何者最能說明「Headless 模式仍會跑 JavaScript」的證據?",
    q_en: "Which best evidences that headless mode still executes JavaScript?",
    options_zh: ["可以對 React SPA 做 DOM 抓取與點擊互動", "Headless 是純 HTTP", "Headless 不能讀 cookie", "Headless 用 Python"],
    options_en: ["You can scrape and click on React SPAs", "Headless is plain HTTP", "Headless can't read cookies", "Headless uses Python"],
    answer: 0,
    explain_zh: "若沒跑 JS,SPA 根本不會渲染出內容。Headless 能抓 SPA = V8 仍然在跑。",
    explain_en: "Without JS, SPA content never renders. Scraping SPAs proves V8 is running."
  },
  {
    q_zh: "「Default-Deny + 顯式允許 (Allowlist)」是哪個系統工程原則的具體應用?",
    q_en: "'Default-deny + explicit allow' is an instance of which engineering principle?",
    options_zh: ["最小權限原則 (Principle of Least Privilege)", "Open-Closed 原則", "DRY 原則", "DI 原則"],
    options_en: ["Principle of Least Privilege", "Open-Closed", "DRY", "DI"],
    answer: 0,
    explain_zh: "白名單是 PoLP 的具體實作:只給「完成任務必須」的網域權限,其餘一概不允許。",
    explain_en: "Allowlisting is PoLP in practice: only domains needed for the task are allowed; everything else is denied."
  },
  {
    q_zh: "下列哪一項<strong>不</strong>是 storageState 適合復用的場景?",
    q_en: "Which scenario does NOT suit storageState reuse?",
    options_zh: ["Notion 寫筆記", "GitHub 推 commit", "登入網銀做轉帳", "Gmail 撈未讀信件"],
    options_en: ["Writing Notion notes", "Pushing a GitHub commit", "Logging into a bank to wire money", "Fetching unread Gmail"],
    answer: 2,
    explain_zh: "金融轉帳這類高風險動作不該交給有 storageState 復用的自動化:一旦 session 被竊就是真錢損失。",
    explain_en: "High-value bank transfers should never be automated via reused sessions — a stolen session means real money lost."
  },
  {
    q_zh: "為什麼瀏覽器自動化「同時是新的攻擊面」?",
    q_en: "Why is browser automation also a new attack surface?",
    options_zh: ["瀏覽器較慢", "代理人讀進來的網頁內容會進入 LLM 的 prompt;惡意網頁可注入指令(prompt injection)", "Headless 不支援加密", "瀏覽器太貴"],
    options_en: ["Browsers are slow", "Page content read by the agent enters the LLM prompt; a malicious page can inject instructions (prompt injection)", "Headless lacks encryption", "Browsers are expensive"],
    answer: 1,
    explain_zh: "這是 Ch.10 將討論的 prompt injection 核心:外部來源的文字若沒有「降權」就進到 prompt,可能覆蓋系統指令。",
    explain_en: "This is the core of Ch.10's prompt injection topic: external text fed into the prompt without de-privileging can override system instructions."
  },
  {
    q_zh: "對「瀏覽器自動化的合法 / 倫理界限」,下列何者最符合本章建議?",
    q_en: "On legal/ethical limits of browser automation, which best matches this chapter's guidance?",
    options_zh: ["完全不能用瀏覽器自動化", "誠實標 User-Agent、尊重 robots.txt、走 ToS 允許的範圍", "可以無限抓任何網站", "只能抓 .tw 網域"],
    options_en: ["Browser automation should be banned outright", "Honest UA, respect robots.txt, stay within ToS", "Scrape anything anywhere", "Only .tw domains allowed"],
    answer: 1,
    explain_zh: "倫理底線是「誠實標識 + 尊重網站政策」。技術可行不代表道德可行,也不代表合約上可行。",
    explain_en: "The ethical floor is honest identification and respecting site policy. Technical feasibility isn't moral or contractual permission."
  }
];
