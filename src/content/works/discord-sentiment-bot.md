---
title: Discord感情解析Bot
description: 会話の雰囲気をゆるく可視化して、コミュニティ運営の観測に使うBot。
category: Bot
status: 改良中
techStack:
  - Node.js
  - TypeScript
  - Discord API
  - OpenAI API
links:
  - label: GitHub
    url: https://github.com/skate0204/discord-sentiment-bot
coverImage: /images/work-discord-bot.svg
publishedAt: 2026-03-08
tags:
  - Discord
  - NLP
  - Bot
featured: true
---

コミュニティの会話ログから、その日の空気感や話題の偏りを取得し、運営側の観測メモとして残すBotです。

## 設計メモ

- 個人の評価ではなく、場の流れだけを見る
- 精度よりも再現性と説明しやすさを優先
- 管理者向けのまとめ方に寄せる

通知ではなく、あとから振り返るためのログ生成ツールとして使っています。
