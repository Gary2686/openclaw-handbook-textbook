window.OpenClaw = window.OpenClaw || {};
window.OpenClaw.QuizBank = window.OpenClaw.QuizBank || {};
window.OpenClaw.QuizBank.chapter4 = [
  {
    q_zh: "為什麼 LLM 本身被稱為「無狀態 (stateless)」?",
    q_en: "Why is the LLM itself called 'stateless'?",
    options_zh: ["它總是線上", "每次推理都是空白心智,沒有記憶單元;歷史靠 prompt 重新塞入", "它沒有 GPU", "它討厭記憶"],
    options_en: ["It's always online", "Each inference is a blank slate; history is re-fed via the prompt", "It has no GPU", "It dislikes memory"],
    answer: 1,
    explain_zh: "LLM 是純函數:同樣的 prompt 給同樣的回答(在 deterministic 設定下)。所謂「記得」是應用程式把歷史重新放進 prompt。",
    explain_en: "An LLM is a pure function: same prompt → same answer (in deterministic mode). 'Remembering' is the application layer replaying history into the prompt."
  },
  {
    q_zh: "OpenClaw 為什麼把「Markdown 檔」設為記憶系統的 Source of Truth,而不是 SQLite?",
    q_en: "Why does OpenClaw use Markdown — not SQLite — as the source of truth for memory?",
    options_zh: ["SQLite 太貴", "Markdown 人類可讀、長期可讀、可 grep/git;符合 Local-First 的 Longevity 原則", "Markdown 較安全", "SQLite 不支援中文"],
    options_en: ["SQLite is expensive", "Markdown is human-readable, future-proof, grep/git friendly; matches the Local-First Longevity ideal", "Markdown is safer", "SQLite doesn't support Chinese"],
    answer: 1,
    explain_zh: "Markdown 是<em>純文字</em>,20 年後仍可讀;SQLite 雖然好查,但若程式版本不再支援該檔格式,資料就鎖死。",
    explain_en: "Markdown is plain text and still readable in 20 years. SQLite is great for queries but locks data behind a binary format dependent on a working library."
  },
  {
    q_zh: "RAG 的「R」代表什麼?",
    q_en: "What does the 'R' in RAG stand for?",
    options_zh: ["Random (隨機)", "Retrieval (檢索)", "Reasoning (推理)", "Routing (路由)"],
    options_en: ["Random", "Retrieval", "Reasoning", "Routing"],
    answer: 1,
    explain_zh: "RAG = Retrieval-Augmented Generation。先從外部知識庫檢索相關片段,再讓 LLM 生成回答。",
    explain_en: "RAG = Retrieval-Augmented Generation. Retrieve relevant chunks from an external store before letting the LLM generate."
  },
  {
    q_zh: "在向量檢索中,為何使用「餘弦相似度」而非歐幾里得距離?",
    q_en: "Why does vector retrieval use cosine similarity rather than Euclidean distance?",
    options_zh: ["餘弦運算比較快", "嵌入向量的「方向」承載語意;餘弦比較方向,不受長度影響", "歐幾里得不支援高維", "Python 內建函式"],
    options_en: ["Cosine is faster to compute", "Embeddings encode meaning in direction; cosine compares direction, ignoring magnitude", "Euclidean doesn't work in high dim", "It's a Python built-in"],
    answer: 1,
    explain_zh: "嵌入向量的長度多半承載「強度」,而非語意。比較語意只需看方向,因此餘弦是標準選擇。",
    explain_en: "Embedding magnitudes carry intensity, not meaning. To compare semantics you only need direction — hence cosine."
  },
  {
    q_zh: "下列何者最精確描述 Liu et al. (2023) 的「Lost in the Middle」現象?",
    q_en: "Which most precisely describes Liu et al. (2023)'s 'Lost in the Middle'?",
    options_zh: ["LLM 在 prompt 中段的訊息回憶率明顯下降,呈 U 型曲線", "LLM 拒絕回答中間段的問題", "中段 token 被截斷", "中段都是中文"],
    options_en: ["LLM recall of content in the middle of a long prompt is significantly worse — a U-shape", "The LLM refuses middle questions", "Middle tokens get truncated", "All middle tokens are non-English"],
    answer: 0,
    explain_zh: "他們證明在多文件 QA 任務中,正確資訊放在 prompt 開頭或結尾的回答率最高,中段明顯下降。",
    explain_en: "They showed in multi-document QA, answers are most accurate when relevant content sits near the start or end of the prompt — middle position drops sharply."
  },
  {
    q_zh: "下列何者<strong>不</strong>是把「全部歷史每次塞滿 context 視窗」的缺點?",
    q_en: "Which is <strong>NOT</strong> a downside of always filling the full context window?",
    options_zh: ["輸入 token 線性收費,成本高", "中段資訊被淹沒,正確率反降", "推理延遲增加", "LLM 會學會新知識"],
    options_en: ["Linear input-token billing inflates cost", "Middle content gets buried; accuracy drops", "Inference latency rises", "The LLM learns new knowledge"],
    answer: 3,
    explain_zh: "LLM 在推理時並不會「學習」— 它的權重是凍結的。塞 context 只是當下提示,不影響模型本身。",
    explain_en: "Inference doesn't update the LLM — weights are frozen. Stuffing context only feeds in-the-moment prompts; it doesn't teach the model."
  },
  {
    q_zh: "為什麼即使用商用 LLM API,本地 RAG 仍能保有顯著的隱私價值?",
    q_en: "Why does local RAG still preserve significant privacy even when using a commercial LLM API?",
    options_zh: ["索引存在本地,API 只看到最終取回的少量片段而非全部歷史", "本地索引可以加密 LLM 的權重", "API 看不到任何東西", "RAG 比較便宜"],
    options_en: ["The index sits locally; the API only sees the small set of retrieved snippets, not the full history", "Local indices encrypt the LLM weights", "The API sees nothing", "RAG is cheaper"],
    answer: 0,
    explain_zh: "全部對話留在本機,只有「當前 query 相關的幾段」被送上雲端推理。對比直接把全歷史送出去,暴露面顯著縮小。",
    explain_en: "All conversations remain local; only the few snippets relevant to the current query reach the cloud. Far less exposure than sending the whole history."
  },
  {
    q_zh: "Carlini et al. (2023) 對「嵌入向量隱私」的關鍵發現是?",
    q_en: "What is Carlini et al. (2023)'s key finding about embedding privacy?",
    options_zh: ["嵌入無法還原原文,故完全安全", "從嵌入可以反推回相當部分的原始文字,因此嵌入屬於敏感資料", "嵌入會自我加密", "嵌入只有英文版"],
    options_en: ["Embeddings cannot be inverted — perfectly safe", "Substantial portions of original text can be reconstructed from embeddings; embeddings are sensitive data", "Embeddings auto-encrypt", "Embeddings are English-only"],
    answer: 1,
    explain_zh: "他們的 embedding inversion 攻擊證明:把嵌入交給第三方,在資訊論上等同把原文部分交出去。",
    explain_en: "Their embedding-inversion attack shows that handing embeddings to a third party is information-theoretically close to handing over the source text."
  },
  {
    q_zh: "下列三層記憶架構,哪一層直接送進 LLM 的 prompt?",
    q_en: "Of the three memory layers, which feeds directly into the LLM prompt?",
    options_zh: ["Markdown 永續層", "向量索引層", "即時上下文層 (Working context)", "外部 SaaS 層"],
    options_en: ["Markdown persistence", "Vector index", "Working context", "External SaaS"],
    answer: 2,
    explain_zh: "Markdown 與向量索引都是「準備材料」,最終只有「即時上下文」進 LLM:最近 N 輪 + 取回片段 + 系統指令。",
    explain_en: "Markdown and the vector index are preparation. Only the working context — recent turns + retrieved snippets + system prompt — actually enters the LLM."
  },
  {
    q_zh: "「滾動視窗 (Sliding Window)」式上下文管理的<strong>最大</strong>缺點是?",
    q_en: "What's the <strong>biggest</strong> drawback of a sliding-window context strategy?",
    options_zh: ["實作複雜", "超出視窗範圍的對話就完全遺忘,無長期記憶", "需要 GPU", "需要簽 NDA"],
    options_en: ["Hard to implement", "Anything past the window is forgotten — no long-term memory", "Requires a GPU", "Requires an NDA"],
    answer: 1,
    explain_zh: "Sliding window 簡單,但代理人會「失憶」— 超出 N 輪就消失。長期主題對話應改用 summary 或 RAG。",
    explain_en: "Sliding window is easy but the agent 'forgets' beyond N turns. Long-running threads need summary or RAG instead."
  },
  {
    q_zh: "對「連續主題、需要長期脈絡」的對話,下列何種上下文策略最合適?",
    q_en: "For long-running, thematically continuous chats, which strategy fits best?",
    options_zh: ["滾動視窗", "摘要式壓縮 (Summary)", "完全不保留歷史", "每次重啟 LLM"],
    options_en: ["Sliding window", "Summary compression", "Drop all history", "Restart the LLM each turn"],
    answer: 1,
    explain_zh: "摘要式壓縮週期性把舊歷史壓成短摘要,既保留主題脈絡又不被視窗上限限制。",
    explain_en: "Summary periodically compresses old turns into a brief recap — preserving theme while staying under the window cap."
  },
  {
    q_zh: "下列何者最能描述「嵌入模型」與「LLM」的差異?",
    q_en: "Which best describes the difference between an embedding model and an LLM?",
    options_zh: ["兩者一樣", "嵌入模型輸出向量、不生文字;LLM 輸出 token 機率分佈、生文字", "嵌入較貴", "LLM 不支援中文"],
    options_en: ["They're identical", "Embedders output vectors (no text); LLMs output token probability distributions (text)", "Embedders cost more", "LLMs don't support non-English"],
    answer: 1,
    explain_zh: "嵌入模型是 encoder-only,輸出固定維度向量;LLM 是 decoder-only(或 encoder-decoder),輸出機率分佈用於文字生成。",
    explain_en: "Embedders are encoder-only and emit a fixed-dim vector; LLMs are decoder-only (or encoder-decoder) and emit token-level distributions for generation."
  },
  {
    q_zh: "若你在本地用 <code>chroma</code> 作向量資料庫,每筆條目通常包含哪些欄位?",
    q_en: "When using local <code>chroma</code> as vector DB, what fields does each row typically carry?",
    options_zh: ["只有向量本身", "向量 + 原文片段 + 中繼資料 (時間、來源檔) + 主鍵 ID", "只有時間戳", "只有 LLM 回應"],
    options_en: ["Just the vector", "Vector + raw text chunk + metadata (timestamp, source file) + primary key", "Only timestamps", "Only LLM responses"],
    answer: 1,
    explain_zh: "向量資料庫除了向量本身,還會儲存對應的原文(以便組進 prompt)與中繼資料(用於過濾、來源追蹤)。",
    explain_en: "A vector DB also stores the raw chunk (to inject into the prompt) and metadata (for filtering and provenance), keyed by an ID."
  },
  {
    q_zh: "為什麼推薦把 RAG 的 chunk 切成 200–500 tokens 大小,而不是整篇文件一個向量?",
    q_en: "Why chunk RAG documents into 200–500-token pieces instead of one vector per whole doc?",
    options_zh: ["細粒度檢索可以精準對焦於相關段落,避免「整篇文件」稀釋語意", "節省硬碟", "GPU 需要", "讓使用者讀得快"],
    options_en: ["Fine-grained chunks pinpoint the relevant passage; a whole-doc vector dilutes semantics", "Save disk", "GPU requires it", "Easier to read"],
    answer: 0,
    explain_zh: "若一篇 10,000 字的文件壓成單一向量,各種主題都被「平均」掉。切成段落級才能讓相似度真正反映「這段在講什麼」。",
    explain_en: "A 10k-word doc averaged into one vector blurs topics. Paragraph-level chunks let similarity actually reflect 'what this passage is about.'"
  },
  {
    q_zh: "下列何者最能說明「RAG 不是『讓 LLM 學新知識』」?",
    q_en: "Which best explains that 'RAG does not teach the LLM new knowledge'?",
    options_zh: ["RAG 只是在推理當下動態塞入提示;模型權重從未更新", "RAG 會微調 LLM", "RAG 改變了 tokenizer", "RAG 是 prompt engineering 的別名"],
    options_en: ["RAG just injects context at inference time; weights are never updated", "RAG fine-tunes the LLM", "RAG changes the tokenizer", "RAG is just prompt engineering renamed"],
    answer: 0,
    explain_zh: "RAG 是「外部記憶」做法,不修改模型;真正讓模型「記住」要做 fine-tuning 或 LoRA — 那是完全不同的工程。",
    explain_en: "RAG is external memory; it doesn't touch weights. Actually teaching the model requires fine-tuning or LoRA — different engineering altogether."
  }
];
