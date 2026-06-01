window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter11 = [
  {
    q_zh: "Docker 的隔離主要靠哪兩個 Linux 內核特性<strong>互補</strong>?",
    q_en: "Docker isolation rests on which two complementary Linux kernel features?",
    options_zh: ["VMware + Xen", "namespaces (隔離視角) + cgroups (隔離資源)", "SSH + sudo", "ext4 + LVM"],
    options_en: ["VMware + Xen", "namespaces (visibility) + cgroups (resources)", "SSH + sudo", "ext4 + LVM"],
    answer: 1,
    explain_zh: "Namespaces 把 PID/Network/Mount/User 等「視角」隔離;cgroups 把 CPU、RAM、I/O 等「資源」限額。",
    explain_en: "Namespaces isolate views (PID, network, mount, user); cgroups bound resources (CPU, RAM, I/O)."
  },
  {
    q_zh: "<code>--cap-drop ALL</code> 在 Docker 中的意義是?",
    q_en: "What does <code>--cap-drop ALL</code> do in Docker?",
    options_zh: ["丟掉所有檔案", "預設拒絕所有 Linux capability;需要才一個一個 --cap-add", "禁用網路", "禁用日誌"],
    options_en: ["Drop all files", "Default-deny every Linux capability; --cap-add to grant individually", "Disable network", "Disable logs"],
    answer: 1,
    explain_zh: "把 capability 預設關閉,僅按需開啟,符合最小權限原則。",
    explain_en: "Defaults capability OFF; opt-in per need — Principle of Least Privilege in action."
  },
  {
    q_zh: "下列何者最能說明「工具白名單只看指令名不看參數」會出問題?",
    q_en: "Which best shows that 'allowlist by command name only' fails?",
    options_zh: ["允許 cat 卻能 cat /etc/shadow", "允許 git 卻能 ls", "允許 ls 卻不能 echo", "允許 docker 卻不能 cron"],
    options_en: ["Allow cat → can still cat /etc/shadow", "Allow git → can ls", "Allow ls → can't echo", "Allow docker → can't cron"],
    answer: 0,
    explain_zh: "命令名沒問題不代表參數沒問題。args_pattern 等於把白名單擴到參數層級。",
    explain_en: "A safe command name doesn't mean safe arguments. args_pattern extends the allowlist to the arg level."
  },
  {
    q_zh: "下列何者是<strong>典型的「不可逆原語」</strong>,白名單應該預設拒絕?",
    q_en: "Which is a <strong>typical destructive primitive</strong> that allowlists should default-deny?",
    options_zh: ["ls", "rm / sudo", "echo", "pwd"],
    options_en: ["ls", "rm / sudo", "echo", "pwd"],
    answer: 1,
    explain_zh: "rm 不可逆、sudo 是特權升級。建議改用可逆替代(如 mv 到 .trash)。",
    explain_en: "rm is destructive; sudo escalates. Prefer reversible alternatives (mv to .trash)."
  },
  {
    q_zh: "Little Snitch 與 ufw 屬於哪一類防禦?",
    q_en: "Little Snitch and ufw belong to which class of defense?",
    options_zh: ["反病毒掃描", "Egress / 對外網路過濾", "資料庫加密", "DNS 緩存"],
    options_en: ["Antivirus scanning", "Egress / outbound network filtering", "Database encryption", "DNS cache"],
    answer: 1,
    explain_zh: "兩者都針對「對外連線」(egress) 做過濾,擋下資料外洩與 C2 通訊。",
    explain_en: "Both filter outbound traffic (egress) to stop exfiltration and C2 callbacks."
  },
  {
    q_zh: "對「資料外洩 (data exfiltration)」最有效的防禦是?",
    q_en: "Most effective defense against data exfiltration?",
    options_zh: ["瀏覽器加密", "對外網路 default-deny + 顯式白名單(僅允許指定 API endpoint)", "更大硬碟", "RAID 5"],
    options_en: ["Browser encryption", "Outbound default-deny + explicit allowlist (specific API endpoints only)", "Bigger disk", "RAID 5"],
    answer: 1,
    explain_zh: "外流必須走網路。把對外連線限定在白名單 IP/網域就能斷掉大多數外洩路徑。",
    explain_en: "Exfiltration travels over network. Restricting outbound to allowlisted IPs/domains cuts most paths."
  },
  {
    q_zh: "Docker container 跑 daemon 時推薦的「使用者帳號設定」?",
    q_en: "Recommended user setting for the daemon inside a Docker container?",
    options_zh: ["root", "非 root user (如 USER node / --user 1000:1000)", "guest", "nobody but with sudo"],
    options_en: ["root", "Non-root user (USER node / --user 1000:1000)", "guest", "nobody but with sudo"],
    answer: 1,
    explain_zh: "預設 root 容器是常見漏洞。非 root user 能大幅降低容器逃逸後的危害。",
    explain_en: "Default-root containers are a common pitfall. A non-root user massively limits damage on container escape."
  },
  {
    q_zh: "Read-only root + tmpfs 的組合主要解決什麼?",
    q_en: "What does 'read-only root + tmpfs' primarily solve?",
    options_zh: ["美觀", "讓容器本身不可被持續修改 (cleanly ephemeral),即使被改也重啟回乾淨", "加密通訊", "省電"],
    options_en: ["Aesthetics", "Container can't be persistently modified; restart returns to clean state", "Encrypted traffic", "Power saving"],
    answer: 1,
    explain_zh: "唯讀根 + tmpfs 暫存讓攻擊者「即使寫入也留不下」,重啟即清空。",
    explain_en: "Read-only root + tmpfs means even successful writes don't persist; restart wipes the slate."
  },
  {
    q_zh: "下列何者是 Docker 隔離「弱於真 VM」的<strong>主要</strong>原因?",
    q_en: "Why is Docker isolation 'weaker than a true VM'?",
    options_zh: ["Docker 是付費的", "Docker 與宿主共用內核,內核漏洞可被利用做容器逃逸", "Docker 不支援 GPU", "Docker 不開源"],
    options_en: ["Docker is paid", "Docker shares the host kernel; kernel bugs can be exploited to escape", "No GPU support", "Docker isn't open source"],
    answer: 1,
    explain_zh: "VM 各有自己的內核;Docker 共用宿主內核,所以 kernel 漏洞可成為容器逃逸路徑(雖然罕見)。",
    explain_en: "VMs each have their own kernel; Docker shares the host's. A kernel bug can be a container-escape path (rare but real)."
  },
  {
    q_zh: "下列哪一項<strong>不</strong>是「Defense in Depth」在沙盒章的具體展現?",
    q_en: "Which is <strong>NOT</strong> Defense in Depth in this chapter?",
    options_zh: ["應用層 allowlist + Docker + 網路防火牆", "三層各擋不同攻擊類", "失效機率相乘", "只在應用層下功夫"],
    options_en: ["App allowlist + Docker + network firewall", "Each layer catches a different class", "Failure probabilities multiply", "Only invest in the app layer"],
    answer: 3,
    explain_zh: "「只靠單一層」恰恰是 Defense in Depth 的反例。其他三項都是它的精神。",
    explain_en: "Relying on a single layer is the opposite of Defense in Depth. The other three are its essence."
  },
  {
    q_zh: "Linux 上設定「對外 default-deny」最簡單的 ufw 指令是?",
    q_en: "Simplest ufw command for outbound default-deny on Linux?",
    options_zh: ["ufw default allow outgoing", "ufw default deny outgoing", "ufw disable", "ufw reset"],
    options_en: ["ufw default allow outgoing", "ufw default deny outgoing", "ufw disable", "ufw reset"],
    answer: 1,
    explain_zh: "default deny outgoing 把所有出站封鎖,再用 ufw allow out 一個個白名單。",
    explain_en: "default deny outgoing blocks all outbound; ufw allow out … then allowlists what's needed."
  },
  {
    q_zh: "對 Docker 容器,設定 <code>--memory 512m --cpus 1</code> 屬於哪一類防禦?",
    q_en: "Setting <code>--memory 512m --cpus 1</code> belongs to which defense?",
    options_zh: ["加密", "cgroup 資源限額,防止 DoS / 資源耗盡", "登入控制", "稽核"],
    options_en: ["Encryption", "cgroup resource caps; defends against DoS / resource exhaustion", "Login control", "Auditing"],
    answer: 1,
    explain_zh: "cgroups 把 CPU/RAM 限到上限,惡意容器跑不滿宿主資源。",
    explain_en: "cgroups cap CPU/RAM; a misbehaving container can't starve the host."
  },
  {
    q_zh: "「DNS 隧道 (DNS tunneling)」最常出現在哪個層的弱點?",
    q_en: "DNS tunneling typically exploits a weakness in which layer?",
    options_zh: ["白名單過嚴", "網路防火牆若只擋 HTTP/HTTPS 而未管 DNS 53,資料可藏在 DNS 查詢外洩", "Docker 內核", "OAuth"],
    options_en: ["Allowlist too strict", "Firewalls blocking HTTP/HTTPS but ignoring DNS 53 — data smuggled in queries", "Docker kernel", "OAuth"],
    answer: 1,
    explain_zh: "DNS 53 通常被視為必開,攻擊者可把資料編成 subdomain 查詢外洩。要做完整防禦需走 DoH/DoT 過濾。",
    explain_en: "Port 53 is often kept open; attackers encode data into subdomain queries. Real defense requires DoH/DoT filtering."
  },
  {
    q_zh: "對沙盒「資源耗盡攻擊」最直接的防禦是?",
    q_en: "Most direct defense against resource-exhaustion in a sandbox?",
    options_zh: ["更快的 CPU", "用 cgroups 設記憶體與 CPU 上限", "更大硬碟", "VPN"],
    options_en: ["Faster CPU", "cgroup caps on memory and CPU", "Bigger disk", "VPN"],
    answer: 1,
    explain_zh: "資源耗盡(fork bomb、memory bloat)用 cgroups 設上限即可立刻擋下。",
    explain_en: "Resource exhaustion (fork bombs, memory bloat) is shut down immediately by cgroup caps."
  },
  {
    q_zh: "下列哪一項最能描述「seccomp」的作用?",
    q_en: "Which best describes seccomp?",
    options_zh: ["檔案加密", "對行程可呼叫的 syscall 做白名單;預設拒絕危險 syscall (mount、ptrace、reboot)", "VPN tunneling", "資料庫複寫"],
    options_en: ["File encryption", "Allowlists which syscalls a process can issue; defaults to denying dangerous ones (mount/ptrace/reboot)", "VPN tunneling", "DB replication"],
    answer: 1,
    explain_zh: "seccomp-bpf 把 syscall 過濾下推到內核,僅允許清單上的呼叫。Docker 預設 profile 已關掉約 40 個高風險 syscall。",
    explain_en: "seccomp-bpf pushes syscall filtering into the kernel; only allowlisted calls go through. Docker's default profile already blocks ~40 high-risk syscalls."
  }
];
