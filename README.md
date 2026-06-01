# OpenClaw Local-First AI Agent · 互動教材

中英雙語互動教材,改編自 Tamer Ahmed, *Clawdbot "Openclaw": The Local-First AI Agent Handbook* (Temotec AI Academy, 2026)。供修課同學線上自學與課堂使用。

Bilingual interactive textbook adapted from Tamer Ahmed's *Clawdbot "Openclaw": The Local-First AI Agent Handbook* (Temotec AI Academy, 2026). For enrolled students' self-study and class discussion.

## 內容 / Contents

- **16 章** 涵蓋自建 AI 代理的架構基礎、記憶系統、技能生態、資安治理、進階運維。
- **5 個附錄** 提供 config 參考、slash 指令對照、資安加固清單、WebSocket 排錯、術語表。
- 每章底部有 **隨機抽 10 題** 的自我評量(題庫 15 題)。
- 中英雙語切換,語言選擇記在瀏覽器 localStorage。
- 純靜態網頁,無需後端 — 直接打開 `index.html` 即可。

## 模組結構 / Module Structure

| 模組 | 章節 | 主題 |
|------|------|------|
| I — Architecture | Ch. 1 – 3 | Paradigm shift, installation, channel integration |
| II — Memory | Ch. 4 – 6 | Markdown persistence, RAG, browser, file system |
| III — Skills | Ch. 7 – 9 | Skills ecosystem, cron, calendar / email / smart home |
| IV — Security | Ch. 10 – 12 | Threat model, sandboxing, access control |
| V — Operations | Ch. 13 – 16 | Model routing, multi-agent, debugging, future-proofing |

## 本地預覽 / Local Preview

```bash
# Python 3 內建 server
python -m http.server 7000

# 然後在瀏覽器打開
open http://localhost:7000
```

## 引用 / Source

Tamer Ahmed (2026). *Clawdbot "Openclaw": The Local-First AI Agent Handbook: Build, Host, and Secure Your Own Private AI Assistant.* Temotec AI Academy.

## 著作權 / Copyright

© 2026 葉欲禾 (Gary Yu-Ho YEH) — All Rights Reserved.

本網站為教學詮釋與課程練習,僅供本人線上教學使用。原書版權歸原作者所有。
This site contains independent teaching commentary and exercises for classroom use only. The source book remains the copyright of its authors.
