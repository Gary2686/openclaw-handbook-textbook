window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter12 = [
  {
    q_zh: "「DM-invite 嚴格邀請制」對應的核心資安原則是?",
    q_en: "DM-invite pairing embodies which core security principle?",
    options_zh: ["Open by default", "Default deny", "Free for all", "End-to-end encryption"],
    options_en: ["Open by default", "Default deny", "Free for all", "End-to-end encryption"],
    answer: 1,
    explain_zh: "未配對者一律拒絕。只有手持有效邀請 + admin 核准的對話才被認可。",
    explain_en: "Unpaired chats are denied. Only invite-holding parties approved by admin become recognized."
  },
  {
    q_zh: "OpenClaw 採用「Admin / Guest 兩級」而非 RBAC 的主要理由?",
    q_en: "Why two tiers (Admin/Guest) rather than RBAC?",
    options_zh: ["RBAC 違法", "家用情境簡單,過度工程化反增維護成本", "RBAC 太貴", "Admin 只能一個是法律規定"],
    options_en: ["RBAC is illegal", "Home use cases are simple; RBAC over-engineers and adds maintenance cost", "RBAC is expensive", "Admin singletons are required by law"],
    answer: 1,
    explain_zh: "「if you only need one rule, don't write a hundred」— 兩級足以覆蓋家用場景且最易維護。",
    explain_en: "'If one rule is enough, don't write a hundred.' Two tiers cover home scenarios with the lowest maintenance overhead."
  },
  {
    q_zh: "下列何者<strong>不</strong>是 API key 的合適儲存位置?",
    q_en: "Which is <strong>NOT</strong> a suitable storage for API keys?",
    options_zh: ["明文 config.yaml + 推到 GitHub", "SQLCipher 加密 vault", "macOS Keychain", "Linux Secret Service"],
    options_en: ["Plaintext config.yaml + push to GitHub", "SQLCipher-encrypted vault", "macOS Keychain", "Linux Secret Service"],
    answer: 0,
    explain_zh: "明文配置 + 上版控是憑據外洩的頭號原因。其他三項是 vault 模式的典型 backing store。",
    explain_en: "Plaintext config in git is the #1 credential-leak path. The other three are standard vault backings."
  },
  {
    q_zh: "「Vault 模式」中,Master Key 通常存放於?",
    q_en: "In the vault pattern, where does the master key live?",
    options_zh: ["公開 GitHub repo", "OS keychain (macOS Keychain / Linux Secret Service / Windows Cred Manager)", "config.yaml", "LLM 的 prompt"],
    options_en: ["A public GitHub repo", "OS keychain (macOS Keychain / Linux Secret Service / Windows Credential Manager)", "config.yaml", "The LLM prompt"],
    answer: 1,
    explain_zh: "OS keychain 由作業系統保護,通常使用者登入時才解開,適合存放 master key。",
    explain_en: "OS keychains are protected by the OS and typically unlock at user login — the right place for master keys."
  },
  {
    q_zh: "「不要讓 LLM 看到 API key 本身」最核心的工程理由是?",
    q_en: "Why hide API keys from the LLM itself?",
    options_zh: ["LLM 不認得", "避免日誌、RAG、prompt injection 三條路徑誤將 key 外洩", "LLM 拒絕讀 key", "為了節省 token"],
    options_en: ["The LLM can't read them", "Avoid leaks via logs, RAG, or prompt injection", "The LLM refuses to read", "Token savings"],
    answer: 1,
    explain_zh: "key 若進過 prompt,就可能被記到日誌、被 RAG 索引、被 prompt injection 誘出回顯。",
    explain_en: "Any key that touches a prompt may be logged, RAG-indexed, or echoed back via prompt injection."
  },
  {
    q_zh: "「Pending list (待審清單)」在 DM-invite 流程的角色?",
    q_en: "What's the pending list's role in DM-invite?",
    options_zh: ["儲存 admin 的提醒", "把『手持有效邀請碼但尚未經 admin 核准』的對話暫存,等待人工核可", "備份對話", "備份 API key"],
    options_en: ["Stores admin reminders", "Holds chats with a valid invite but no admin approval yet — awaiting human confirmation", "Backup messages", "Backup keys"],
    answer: 1,
    explain_zh: "兩階段流程:邀請碼是票券,admin 點頭才生效。pending list 是兩階段間的中介態。",
    explain_en: "Two-phase flow: the invite is a ticket; admin nod activates it. The pending list is the intermediate state."
  },
  {
    q_zh: "為何 Guest 角色「無法呼叫破壞性 tool」屬於 PoLP 的典型應用?",
    q_en: "Why does Guest-cannot-call-destructive-tools exemplify the Principle of Least Privilege?",
    options_zh: ["只給 Guest 完成基本任務所需的最小能力,降低被誘導後的爆炸半徑", "節省 token", "Guest 不會用", "符合 ISO"],
    options_en: ["Guests get only the minimum to do basic tasks; minimizes blast radius if socially engineered", "Token savings", "Guests don't need them", "ISO compliance"],
    answer: 0,
    explain_zh: "Guest 即使被誘導(social engineering / prompt injection),也只能在 Guest 範圍動作,不會升級到 admin 級破壞。",
    explain_en: "Even socially engineered or prompt-injected, Guest stays within Guest scope — can't escalate to admin-grade destruction."
  },
  {
    q_zh: "下列哪一種情境最該觸發「admin 二次確認」?",
    q_en: "Which scenario most warrants an admin re-confirmation?",
    options_zh: ["查天氣", "Guest 請求「轉帳 NT$100,000 到陌生帳號」", "Guest 問時間", "查維基百科"],
    options_en: ["Weather lookup", "Guest requests 'transfer NT$100,000 to a stranger'", "Guest asks the time", "Wikipedia lookup"],
    answer: 1,
    explain_zh: "Guest 請求觸及 admin 資產且不可逆,屬 confused deputy 高風險樣式,必須 admin 點頭。",
    explain_en: "A Guest action touching an admin asset irreversibly is a textbook confused-deputy pattern — needs admin nod."
  },
  {
    q_zh: "下列何者最能說明「OS Keychain 比自製金鑰儲存更可靠」的原因?",
    q_en: "Why is OS Keychain typically more reliable than a hand-rolled secret store?",
    options_zh: ["OS keychain 比較快", "由 OS 提供硬體支撐 (Secure Enclave / TPM) 與成熟的密鑰生命週期管理", "OS keychain 免費", "OS 規定"],
    options_en: ["OS keychain is faster", "OS-backed with hardware (Secure Enclave / TPM) and mature key lifecycle", "It's free", "Mandated by OS"],
    answer: 1,
    explain_zh: "macOS Secure Enclave / Windows TPM / Linux kwallet 都有硬體 / 系統級防護,遠勝自製加密檔。",
    explain_en: "macOS Secure Enclave / Windows TPM / Linux kwallet provide hardware- or system-grade protection beyond hand-rolled files."
  },
  {
    q_zh: "下列哪一項<strong>不</strong>是 DM-invite 三層邊界?",
    q_en: "Which is <strong>NOT</strong> one of the three DM-invite boundaries?",
    options_zh: ["未配對", "持有有效邀請碼", "已綁定", "持有 master key"],
    options_en: ["Unpaired", "Holds a valid invite", "Bound", "Holds the master key"],
    answer: 3,
    explain_zh: "master key 屬於金庫層概念,不在使用者邊界中。三層邊界:未配對 → pending → bound。",
    explain_en: "The master key belongs to the vault layer, not the user boundary. The three are: unpaired → pending → bound."
  },
  {
    q_zh: "若 vault.db 不慎被竊但沒有 master key,危害是?",
    q_en: "If vault.db is stolen but the master key isn't, what's the impact?",
    options_zh: ["全部 key 立即外洩", "只是一團密文,無法解開 — 但仍應立即輪替所有 key", "需重灌系統", "沒有後果"],
    options_en: ["All keys leak immediately", "It's just ciphertext — but you should still rotate all keys promptly", "Reinstall the OS", "No impact"],
    answer: 1,
    explain_zh: "離線暴力破解 + 未來算力進步仍是威脅,因此即使理論上安全也要輪替。",
    explain_en: "Offline brute force + future compute remain risks; rotate anyway even when cryptographically safe today."
  },
  {
    q_zh: "下列何者<strong>不</strong>應該交給 LLM 在推理中讀到?",
    q_en: "Which should <strong>NOT</strong> be exposed to the LLM during inference?",
    options_zh: ["使用者天氣問題", "代理人系統提示", "原始 API key 字串 (sk-xxx)", "已解析的 JSON 資料"],
    options_en: ["A weather question", "The agent's system prompt", "Raw API key string (sk-xxx)", "Parsed JSON data"],
    answer: 2,
    explain_zh: "Key 應由 daemon 程式碼直接附到 HTTP 標頭,模型完全不需要看到。",
    explain_en: "Keys should be attached to HTTP headers by daemon code; the model never needs to see them."
  },
  {
    q_zh: "「邀請碼 (pairing code)」之所以「短時效 + 單次有效」,主因?",
    q_en: "Why is a pairing code 'short-TTL + single-use'?",
    options_zh: ["美觀", "降低被截獲後的重放與長期暴露窗口", "支援 emoji", "讓使用者背得起來"],
    options_en: ["Aesthetics", "Reduce replay risk and shrink the exposure window if intercepted", "Emoji support", "Easy to memorize"],
    answer: 1,
    explain_zh: "與 Ch.2 onboarding 一致 — 任何「票券」要假設可能洩漏,設計上把可用範圍壓到最小。",
    explain_en: "Same as Ch.2 onboarding — any 'ticket' must assume potential leakage and minimize usable scope."
  },
  {
    q_zh: "對「家裡有訪客需要短期使用代理」的情境,合適做法是?",
    q_en: "For 'a guest needs short-term agent access,' the right approach is:",
    options_zh: ["把 admin 帳號分享給訪客", "建立短時效 Guest 邀請,離開後 admin 解除綁定", "讓訪客直接呼叫所有 tool", "全部關閉"],
    options_en: ["Share the admin account", "Create a short-TTL Guest invite; admin unbinds on departure", "Let the guest call any tool", "Disable everything"],
    answer: 1,
    explain_zh: "短期 Guest 配對 + 離場解除 = 提供方便又保留撤銷能力,符合最小授權與最短時效。",
    explain_en: "Short-TTL Guest + on-departure unbind balances convenience with revocability — least privilege + shortest window."
  },
  {
    q_zh: "Linux 上實作「OS Keychain」最常用的元件是?",
    q_en: "On Linux, the most common 'OS Keychain' component is:",
    options_zh: ["systemd-keychain", "Secret Service API (libsecret) / kwallet / gnome-keyring", ".bashrc 的環境變數", "syslog"],
    options_en: ["systemd-keychain", "Secret Service API (libsecret) / kwallet / gnome-keyring", "Env vars in .bashrc", "syslog"],
    answer: 1,
    explain_zh: "Secret Service API 由 GNOME Keyring 或 KWallet 實作,是 freedesktop 標準介面,被多數 Linux app 採用。",
    explain_en: "The Secret Service API (freedesktop standard) is implemented by GNOME Keyring or KWallet — adopted by most Linux apps."
  }
];
