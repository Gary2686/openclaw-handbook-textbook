window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter2 = [
  {
    q_zh: "為什麼本課程建議用 nvm/fnm 而非 brew/apt 來安裝 Node.js?",
    q_en: "Why does the course recommend nvm/fnm over brew/apt for installing Node.js?",
    options_zh: ["nvm 比較快", "可以同時保留多個版本並用 .nvmrc 鎖定專案版本", "brew/apt 不支援 Node.js", "nvm 自帶 GPU 驅動"],
    options_en: ["nvm is faster", "It keeps multiple versions side by side and locks per-project versions via .nvmrc", "brew/apt don't support Node.js", "nvm bundles a GPU driver"],
    answer: 1,
    explain_zh: "版本管理器讓不同專案可以用不同 Node 版本,且 .nvmrc 可固定該專案應用的版本,避免「在我電腦上可以跑」問題。",
    explain_en: "A version manager isolates Node versions per project; .nvmrc pins the version so it 'works on every machine,' not just yours."
  },
  {
    q_zh: "下列何者最能精確描述 Node.js?",
    q_en: "Which most precisely describes Node.js?",
    options_zh: ["一種瀏覽器", "建構在 V8 引擎上的 JavaScript 執行環境", "一個資料庫", "一種 LLM"],
    options_en: ["A web browser", "A JavaScript runtime built on V8", "A database", "An LLM"],
    answer: 1,
    explain_zh: "Node.js 把 Chromium 的 V8 JavaScript 引擎移到伺服器端,加上事件迴圈與 OS 介面,變成一個通用執行環境。",
    explain_en: "Node.js lifts Chromium's V8 JavaScript engine to the server side, adds an event loop and OS bindings, becoming a general runtime."
  },
  {
    q_zh: "Pairing Code 的「單次使用 + 短時效」設計主要要防範什麼?",
    q_en: "What threat does the 'single-use + short-TTL' design of a pairing code mitigate?",
    options_zh: ["LLM 幻覺", "重放攻擊與長期暴露", "鍵盤打字錯誤", "電池過熱"],
    options_en: ["LLM hallucination", "Replay attacks and long-term exposure", "Keyboard typos", "Battery overheating"],
    answer: 1,
    explain_zh: "單次使用立即失效防重放;短 TTL 縮小可被截獲再利用的時間窗口。兩者一起把暴露面降到最低。",
    explain_en: "Single-use defeats replay; short TTL shrinks the window during which an intercepted code is still useful. Together they minimize exposure."
  },
  {
    q_zh: "在 Linux 上要讓 Clawd Daemon 在開機後自動啟動,標準工具是?",
    q_en: "On Linux, the standard tool to auto-start Clawd at boot is:",
    options_zh: ["cron", "systemd", "Microsoft Excel", "git"],
    options_en: ["cron", "systemd", "Microsoft Excel", "git"],
    answer: 1,
    explain_zh: "systemd 是現代 Linux 發行版的標準 init 系統,負責服務生命週期、相依、日誌。cron 只能跑「定時任務」,不能監督長駐程式。",
    explain_en: "systemd is the standard init system on modern Linux, owning service lifecycle, dependencies, and logging. cron only schedules timed jobs; it doesn't supervise long-running daemons."
  },
  {
    q_zh: "在 macOS 上要設定 daemon 開機啟動,正確檔案格式是?",
    q_en: "On macOS the right file format for boot-time daemons is:",
    options_zh: ["Excel 試算表", ".plist (XML)", ".docx", ".png"],
    options_en: ["An Excel sheet", "A .plist (XML)", "A .docx", "A .png"],
    answer: 1,
    explain_zh: "macOS 的 launchd 讀取 XML 格式的 plist。System-wide daemon 放 /Library/LaunchDaemons/,user-level agent 放 ~/Library/LaunchAgents/。",
    explain_en: "macOS launchd reads XML plists. System-wide daemons live in /Library/LaunchDaemons/, user-level agents in ~/Library/LaunchAgents/."
  },
  {
    q_zh: "為什麼引導精靈強制在「本機 CLI」執行,而不能透過網路啟動?",
    q_en: "Why must the onboarding wizard run from the local CLI, not over the network?",
    options_zh: ["CLI 比較快", "physical-access 是最小信任起點,網路流量可能被 MitM 攔截", "Node 規定", "防止使用者打字"],
    options_en: ["CLI is faster", "Physical access is the minimum root of trust; network traffic can be MitM'd", "Node requires it", "It blocks typing"],
    answer: 1,
    explain_zh: "「實體接觸機器」是最強的身份證明,因此 admin 帳號的初始化必須在本機進行,不可信任網路。",
    explain_en: "Physical access is the strongest identity proof. Admin creation must happen locally; the network must not be trusted at this step."
  },
  {
    q_zh: "下列何者<strong>不</strong>是 systemd / launchd 為長駐服務解決的核心問題?",
    q_en: "Which is <strong>NOT</strong> a core problem systemd / launchd solve for long-running services?",
    options_zh: ["崩潰自動重啟", "開機自動啟動", "標準輸出/錯誤的日誌捕獲", "自動撰寫程式碼"],
    options_en: ["Auto-restart on crash", "Auto-start at boot", "Capturing stdout/stderr", "Writing code for you"],
    answer: 3,
    explain_zh: "supervisor 處理「執行生命週期」,不負責寫程式。其他三項都是它們的標準職責。",
    explain_en: "A supervisor manages process lifecycle, not coding. The other three are core responsibilities."
  },
  {
    q_zh: "OpenClaw 為什麼把「Admin」設為僅第一位使用者,而不開放後續宣告?",
    q_en: "Why does OpenClaw assign Admin only to the first user, not allow later self-elevation?",
    options_zh: ["商業考量", "首位實體接觸者 = 最強信任起點,後續使用者降為 Guest 避免特權升級攻擊", "Telegram 規定", "節省記憶體"],
    options_en: ["Business reason", "First physical user = strongest trust; subsequent users default to Guest to block privilege escalation", "Telegram requires it", "To save memory"],
    answer: 1,
    explain_zh: "把 admin 牢牢綁在第一位實體使用者,可以阻止後來連線者宣稱自己也是 admin 的特權升級。",
    explain_en: "Tying admin to the first physical user blocks later joiners from claiming admin and escalating privileges."
  },
  {
    q_zh: "<code>systemctl enable --now clawd</code> 這道指令做了哪兩件事?",
    q_en: "What two things does <code>systemctl enable --now clawd</code> do?",
    options_zh: ["編譯與測試", "註冊開機啟動 + 立即啟動服務", "格式化硬碟與安裝 Node", "卸載與重灌"],
    options_en: ["Compile and test", "Register for boot start AND start the service immediately", "Format the disk and reinstall Node", "Uninstall and reinstall"],
    answer: 1,
    explain_zh: "enable 把服務寫入開機啟動清單,--now 等同馬上做一次 start。兩件事一行搞定。",
    explain_en: "'enable' registers the unit for boot, '--now' performs an immediate start in the same call."
  },
  {
    q_zh: "Pairing Code 通常使用 base32 而非 base64 編碼的原因最可能是?",
    q_en: "Why are pairing codes usually base32 rather than base64?",
    options_zh: ["base32 加密更強", "base32 字元集省略容易混淆字 (0/O, 1/I/L),便於口頭傳遞", "base64 已過時", "base32 是新標準"],
    options_en: ["base32 is stronger encryption", "base32 omits ambiguous chars (0/O, 1/I/L) and is friendlier to read aloud", "base64 is deprecated", "base32 is the newest standard"],
    answer: 1,
    explain_zh: "Crockford-base32 等變體刻意避開易混淆字,使 8 位短碼仍能準確口述,不易抄錯。",
    explain_en: "Variants like Crockford base32 drop ambiguous characters so an 8-char code can be read aloud and transcribed accurately."
  },
  {
    q_zh: "Restart=on-failure 在 systemd unit 中代表什麼?",
    q_en: "What does <code>Restart=on-failure</code> mean in a systemd unit?",
    options_zh: ["每次重新整理瀏覽器都重啟", "只有當服務以非零 exit code 結束時才重啟", "永遠不重啟", "重啟整個作業系統"],
    options_en: ["Restart on browser refresh", "Restart only when the service exits with a non-zero code", "Never restart", "Reboot the OS"],
    answer: 1,
    explain_zh: "on-failure 只在「非預期錯誤退出」時拉起;若是正常結束 (exit 0) 則不重啟。常和 RestartSec=5 一起設背壓。",
    explain_en: "on-failure restarts only on abnormal exits; clean exits aren't restarted. Usually paired with RestartSec to backoff."
  },
  {
    q_zh: "為什麼在課程裡建議用 <code>journalctl -u clawd -f</code>?",
    q_en: "Why is <code>journalctl -u clawd -f</code> recommended?",
    options_zh: ["可以即時 follow 該單一服務的日誌串流", "可以加速 Node 啟動", "可以登入 Telegram", "可以加密硬碟"],
    options_en: ["To tail the live log stream of that single service", "To speed up Node startup", "To log into Telegram", "To encrypt the disk"],
    answer: 0,
    explain_zh: "journalctl 是 systemd 統一日誌介面,-u 指定 unit、-f follow,實時看到代理的輸出。",
    explain_en: "journalctl is the unified systemd log reader; -u filters by unit and -f follows live output."
  },
  {
    q_zh: "下列何者是 daemon 的精確定義?",
    q_en: "Which is the precise definition of a daemon?",
    options_zh: ["有 GUI 的應用程式", "背景常駐、無互動 UI 的伺服程式", "病毒", "一種資料庫"],
    options_en: ["A GUI application", "A background, no-UI long-running service", "A virus", "A database"],
    answer: 1,
    explain_zh: "Daemon (源於希臘文「守護神」) 是無使用者介面、在背景持續執行的程式,典型如 httpd、sshd、clawd。",
    explain_en: "A daemon (from Greek 'guardian spirit') runs in the background with no UI — httpd, sshd, clawd are textbook examples."
  },
  {
    q_zh: "如果引導精靈執行時當機,下列哪一步是 OpenClaw 設計上<strong>不會</strong>留下風險的?",
    q_en: "If the wizard crashes mid-flow, which step is OpenClaw designed so that <strong>no</strong> lingering risk remains?",
    options_zh: ["留下未使用的 pairing code 在純文字檔", "把 admin 直接設為任意使用者", "未提交前的配對碼立即作廢,不寫入持久狀態", "把 master key 印在螢幕後不刪除"],
    options_en: ["A plaintext pairing code is left on disk", "Admin is set to any user automatically", "An uncommitted pairing code expires immediately and is never persisted", "The master key stays on screen forever"],
    answer: 2,
    explain_zh: "好設計的 wizard 採「全部或全無」(all-or-nothing) — 中斷時所有臨時資料都丟棄,沒有半成品狀態可被攻擊。",
    explain_en: "A well-designed wizard is all-or-nothing — on abort, all temp state is discarded so no half-built state can be exploited."
  },
  {
    q_zh: "為什麼配對碼需要「足夠的熵」(entropy)?",
    q_en: "Why does a pairing code need sufficient entropy?",
    options_zh: ["讓 LLM 看得懂", "抵抗暴力枚舉攻擊", "增加美感", "支援表情符號"],
    options_en: ["So the LLM can read it", "To resist brute-force enumeration", "For aesthetics", "To support emoji"],
    answer: 1,
    explain_zh: "若碼太短或字元集太小,攻擊者可在 TTL 內全部試完。即使只有 10 分鐘,8 位 base32 也已有 32^8 ≈ 10^12 種組合,實務上不可枚舉。",
    explain_en: "If the code is too short or its alphabet too small, an attacker can enumerate it within the TTL. 8 chars of base32 give 32^8 ≈ 10^12 combos — effectively unbruteable."
  }
];
