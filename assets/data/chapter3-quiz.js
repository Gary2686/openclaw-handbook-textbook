window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter3 = [
  {
    q_zh: "下列何者是 Telegram 對家用 (沒有公網 IP) 環境最友善的訊息收取模式?",
    q_en: "Which Telegram delivery mode is friendliest to home setups without a public IP?",
    options_zh: ["Webhook", "Long Polling", "FTP", "SMTP"],
    options_en: ["Webhook", "Long Polling", "FTP", "SMTP"],
    answer: 1,
    explain_zh: "Long Polling 是你主動發 HTTPS 請求出去,Telegram 在有訊息時才回應,無需公網 IP 與 TLS 反向部署。",
    explain_en: "Long polling has your code initiate the HTTPS call; Telegram replies only when a message arrives. No public IP or TLS reverse-deployment required."
  },
  {
    q_zh: "為什麼 WhatsApp 的 Baileys 橋接被定義為「灰色地帶」?",
    q_en: "Why is WhatsApp's Baileys bridging classified as a 'gray area'?",
    options_zh: ["違反 Meta 的服務條款,帳號可能被封", "解密太困難", "無法傳貼圖", "Telegram 不喜歡"],
    options_en: ["It breaches Meta's ToS; accounts can be banned", "Decryption is too hard", "It can't send stickers", "Telegram dislikes it"],
    answer: 0,
    explain_zh: "Baileys 模擬一個「成對裝置」與 WhatsApp 內部協定通訊,並非官方授權的接入方式。商業情境必須改用 WhatsApp Business API。",
    explain_en: "Baileys impersonates a Linked Device on WhatsApp's internal protocol; that's not an authorized integration. Commercial deployments must use the WhatsApp Business API."
  },
  {
    q_zh: "下列何者最能精確描述「最小權限原則 (Principle of Least Privilege)」?",
    q_en: "Which most precisely describes the Principle of Least Privilege?",
    options_zh: ["盡量勾選所有 scope 以備不時之需", "只授予完成任務必需的最小權限", "禁止使用任何 OAuth", "只給 admin 用"],
    options_en: ["Tick every scope just in case", "Grant only the minimum permissions needed", "Forbid OAuth entirely", "Admin-only access"],
    answer: 1,
    explain_zh: "PoLP 是資安基石。每多開一個 scope,就多一個被打穿時可被濫用的入口。",
    explain_en: "PoLP is a security cornerstone — every extra scope is one more entrypoint an attacker can abuse if the agent is compromised."
  },
  {
    q_zh: "下列何者<strong>不</strong>屬於本章所列的四種訊息接入模式?",
    q_en: "Which is <strong>NOT</strong> one of the four integration models in this chapter?",
    options_zh: ["Bot API", "Webhook", "Bridge", "印刷信件"],
    options_en: ["Bot API", "Webhook", "Bridge", "Printed mail"],
    answer: 3,
    explain_zh: "四種典型橋接是:Bot API、Webhook、Bridge、Email/SMS。印刷信件不算現代訊息接入。",
    explain_en: "The four typical bridges are: Bot API, Webhook, Bridge, Email/SMS. Printed mail isn't a modern messaging path."
  },
  {
    q_zh: "對 Slack 而言,「App Manifest」最大的優勢是?",
    q_en: "What's the chief advantage of Slack's App Manifest?",
    options_zh: ["可以加密訊息", "用一份 YAML 描述整個 App 設定,便於重複部署與版本控制", "可以解鎖更多 emoji", "可以免費發訊息"],
    options_en: ["It encrypts messages", "A single YAML describes the whole app — reproducible deploys and version control", "It unlocks more emojis", "Free messaging"],
    answer: 1,
    explain_zh: "App Manifest 把 scope、event 訂閱、bot 名稱等寫成可版本控制的 YAML,任何環境都能照樣建立同一個 app。",
    explain_en: "The manifest captures scopes, event subscriptions, and bot identity in a versionable YAML — any environment can recreate the same app from one file."
  },
  {
    q_zh: "為什麼在沒有 disk encryption 的家用機上「不建議」跑 WhatsApp 橋接?",
    q_en: "Why is running a WhatsApp bridge on a home box <em>without</em> disk encryption discouraged?",
    options_zh: ["太耗電", "本地 daemon 持有 E2EE 解密金鑰,任何讀取硬碟的人都能看光所有對話", "需要訂閱費", "Mac 不支援"],
    options_en: ["High power use", "The local daemon holds E2EE keys; anyone reading the disk reads every conversation", "It costs a subscription", "Macs don't support it"],
    answer: 1,
    explain_zh: "E2EE 在密碼學上仍成立,但「端點」現在是你的代理人。沒有 disk encryption 等於把所有訊息以明文存著。",
    explain_en: "Cryptographically E2EE still holds, but the endpoint is now your agent. Without disk encryption, every message sits as plaintext on the box."
  },
  {
    q_zh: "下列何者最能描述 Webhook 模式對你的部署環境的<strong>必要</strong>條件?",
    q_en: "Which is a <strong>necessary</strong> deployment requirement of webhook mode?",
    options_zh: ["公網可達的 HTTPS endpoint 與有效 TLS 憑證", "Bitcoin 錢包", "Wi-Fi 6 路由器", "iPhone Pro Max"],
    options_en: ["A publicly reachable HTTPS endpoint with a valid TLS cert", "A Bitcoin wallet", "A Wi-Fi 6 router", "An iPhone Pro Max"],
    answer: 0,
    explain_zh: "Webhook 是平台主動向你 POST 事件,因此你必須有可被平台連到的公網 HTTPS endpoint(可以用 Cloudflare Tunnel 等隧道工具達成)。",
    explain_en: "Webhook means the platform POSTs to you, so you need a publicly reachable HTTPS endpoint (a Cloudflare-style tunnel works)."
  },
  {
    q_zh: "Telegram Bot Token 的正確處理方式是?",
    q_en: "How should a Telegram bot token be handled?",
    options_zh: ["公開貼到 GitHub README", "存在環境變數或加密 vault,從不 commit 進原始碼", "印出來放抽屜", "改名 base64 後就安全"],
    options_en: ["Paste it into the GitHub README", "Keep it in env vars or an encrypted vault; never commit to source", "Print it and keep it in a drawer", "Just base64 it and you're safe"],
    answer: 1,
    explain_zh: "token 是身分證,洩漏等於把 bot 完整控制權交給別人。標準做法是 .env + 不上版控,或用 OS keychain / Vault。",
    explain_en: "The token is the bot's identity — leaking it hands over full control. Standard practice: .env (gitignored), OS keychain, or Vault."
  },
  {
    q_zh: "從合規角度,「Telegram BotFather」與「WhatsApp Baileys」最大的差別是?",
    q_en: "From a compliance standpoint, what's the biggest difference between Telegram's BotFather and WhatsApp's Baileys?",
    options_zh: ["BotFather 是收費,Baileys 免費", "BotFather 是平台官方授權,Baileys 違反 ToS", "BotFather 較難用", "兩者完全相同"],
    options_en: ["BotFather is paid, Baileys is free", "BotFather is platform-authorized; Baileys violates ToS", "BotFather is harder to use", "They're identical"],
    answer: 1,
    explain_zh: "Telegram 主動鼓勵 bot 開發,提供 BotFather 與官方 API;WhatsApp 沒有對個人開放的 bot API,Baileys 屬於逆向工程橋接。",
    explain_en: "Telegram actively supports bots with BotFather and an official API; WhatsApp has no personal-bot API, and Baileys is reverse-engineered bridging."
  },
  {
    q_zh: "下列何者是 Discord 與 Slack 接入時的<strong>共同</strong>典型流程?",
    q_en: "Which is the <strong>shared</strong> typical flow when integrating Discord and Slack?",
    options_zh: ["註冊 Application → 取得 Bot Token + OAuth scopes → 設定 webhook → 邀請進 server / workspace", "刷 ROM、重灌系統、買新 SIM 卡", "申請信用卡", "撥打客服"],
    options_en: ["Register an Application → get a Bot Token + OAuth scopes → configure webhook → invite to server/workspace", "Reflash ROM, reinstall OS, buy a new SIM", "Apply for a credit card", "Call customer support"],
    answer: 0,
    explain_zh: "兩平台的開發者入口都遵循 Application → Bot 身份 → 權限 → 邀請進伺服器 的四步流程。",
    explain_en: "Both developer portals follow the same four-step ritual: Application → Bot identity → permissions → invite to a server/workspace."
  },
  {
    q_zh: "對 OpenClaw 閘道而言,「不同頻道訊息歸到同一個使用者 session」最關鍵的依據是?",
    q_en: "For the OpenClaw gateway, what's the key signal that joins messages from different channels into the same user session?",
    options_zh: ["使用者顏色偏好", "穩定的使用者身份識別 (例如已配對的 admin 帳號)", "傳送的字數", "訊息中的 emoji"],
    options_en: ["User's color preference", "A stable user identity (e.g. paired admin account)", "Message length", "Emoji used"],
    answer: 1,
    explain_zh: "閘道需要把 'Telegram @gary' 與 'Slack U023456' 都對映到同一個內部 user ID,才能跨頻道共享記憶。",
    explain_en: "The gateway has to map 'Telegram @gary' and 'Slack U023456' to one internal user ID; otherwise memory can't follow across channels."
  },
  {
    q_zh: "若你選擇 Webhook 模式且無法取得固定公網 IP,下列哪一種方案最常見?",
    q_en: "If you choose webhook mode but lack a static public IP, which workaround is most common?",
    options_zh: ["放棄,改回手寫信件", "用 Cloudflare Tunnel / ngrok 等隧道把本機 HTTPS 暴露成公網 URL", "改用 USB 對拷", "改打電話"],
    options_en: ["Give up and use snail mail", "Use Cloudflare Tunnel / ngrok to expose a local HTTPS endpoint to the public URL", "Switch to USB sneakernet", "Just phone them"],
    answer: 1,
    explain_zh: "Cloudflare Tunnel、ngrok、Tailscale Funnel 等服務在你的本機與公網之間建立反向通道,讓平台能夠 POST 到你家。",
    explain_en: "Cloudflare Tunnel, ngrok, or Tailscale Funnel build a reverse tunnel from a public URL to your local box so the platform can POST in."
  },
  {
    q_zh: "下列哪一項<strong>不</strong>是 Bridging 模式帶來的代價?",
    q_en: "Which is <strong>NOT</strong> a cost of the bridging pattern?",
    options_zh: ["協定變動時函式庫可能立即壞掉", "違反平台 ToS 的風險", "持有 E2EE 解密金鑰,新增暴露面", "強制使用 Linux"],
    options_en: ["Library may break overnight on protocol drift", "ToS risk", "Custody of E2EE keys creating a new exposure", "Mandatory Linux only"],
    answer: 3,
    explain_zh: "Bridging 在 Windows、macOS、Linux 都能跑,作業系統不是核心代價。其他三項才是真正的痛點。",
    explain_en: "Bridges run on Windows, macOS, and Linux alike — the OS isn't a cost. The other three are the real pain points."
  },
  {
    q_zh: "Telegram 的 Webhook 模式相對於 Long Polling,主要優勢是?",
    q_en: "Telegram webhook's main advantage over long polling is:",
    options_zh: ["更低延遲與更小的閒置請求量,適合 VPS", "支援所有 emoji", "便宜很多", "不需要 token"],
    options_en: ["Lower latency and less idle traffic; ideal for a VPS", "More emoji support", "Much cheaper", "No token needed"],
    answer: 0,
    explain_zh: "Webhook 在事件發生時才推送,沒有 long polling 那種「常駐連線」開銷,適合在公網 VPS 上跑。",
    explain_en: "Webhook delivers only when an event happens, avoiding long polling's idle connection overhead — well-suited to a public VPS."
  },
  {
    q_zh: "若你只需要「讓 bot 在頻道裡『被 @ 提到時』回應」,Slack 必要的 scope 是?",
    q_en: "To make the bot reply only when '@-mentioned' in a Slack channel, the minimum scope needed is:",
    options_zh: ["全部 admin scopes", "<code>app_mentions:read</code> + <code>chat:write</code>", "<code>files:write</code>", "<code>users:read</code>"],
    options_en: ["All admin scopes", "<code>app_mentions:read</code> + <code>chat:write</code>", "<code>files:write</code>", "<code>users:read</code>"],
    answer: 1,
    explain_zh: "讀「被提及事件」需要 app_mentions:read,回訊息需要 chat:write。其他 scope 都不必要 — 體現最小權限原則。",
    explain_en: "Reading mentions needs app_mentions:read; replying needs chat:write. No other scopes are necessary — textbook least privilege."
  }
];
