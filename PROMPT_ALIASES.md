# PROMPT_ALIASES.md

このプロジェクトでは、ポートフォリオ兼ブログサイトの更新作業を短く安全に指示するために合言葉を使う。
未定義の合言葉は推測せず、必要ならグローバルの `C:\Users\boury\.codex\PROMPT_ALIASES.md` を参照する。

## Project aliases

| Alias | Meaning | Priority | Notes |
|---|---|---|---|
| `AstroPages前提` | Astro + Cloudflare Pages の静的サイト前提で実装し、`npm run build` が通る状態を維持する。 | 必須 | Pages Functions や Workers 前提に寄せない |
| `研究所トーン維持` | 個人研究所っぽい雰囲気、余白多め、可読性重視、スマホで見やすい方向を崩さない。 | 推奨 | デザイン変更時に使う |
| `Content更新` | `src/content/blog/` `src/content/works/` `src/content/lab/` の追加・更新で反映できる構成を保つ。 | 必須 | CMS追加よりコンテンツファイル運用を優先 |
| `Works項目厳守` | works では `title` `description` `category` `status` `techStack` `links` `coverImage` `publishedAt` を欠かさない。 | 必須 | JSON/Markdown 追加時に使う |
| `PagesREADME同期` | README のローカル起動、記事追加、Works追加、Cloudflare Pages設定、独自ドメイン手順を実装内容に合わせて更新する。 | 推奨 | 構成変更後に使う |
| `SEO同梱` | SEO基本設定、OGP、Twitter Card、sitemap、RSS、404 を対象変更に合わせて保つ。 | 推奨 | ページ追加や構造変更時に使う |
| `差分最小改修` | 既存意図を壊さず、必要箇所に絞って変更し、関連ファイルだけ確認する。 | 推奨 | 小修正向け |
| `公開前確認` | 最後に `npm run build` を実行し、必要なら未反映の設定値や残作業を明示する。 | 必須 | デプロイ前チェック用 |

## Project flows

| Alias | Meaning | Priority | Notes |
|---|---|---|---|
| `サイト改修一式` | `AGENTS準拠` + `AstroPages前提` + `研究所トーン維持` + `SEO同梱` + `公開前確認` + `次指示付き` | 推奨 | 機能追加や大きめの改修向け |
| `コンテンツ追加一式` | `AGENTS準拠` + `Content更新` + `Works項目厳守` + `PagesREADME同期` + `公開前確認` + `次指示付き` | 推奨 | 記事・Works・Lab追加向け |
| `軽修正一式` | `AGENTS準拠` + `差分最小改修` + `公開前確認` + `次指示付き` | 推奨 | 文言修正や局所調整向け |

## Usage examples

```text
サイト改修一式。/about のプロフィールを実データに寄せて、/contact のリンクも更新。
```

```text
コンテンツ追加一式。Works に新規1件追加。既存デザインは崩さず、READMEの追加方法も必要なら補足。
```

```text
軽修正一式。トップページのヒーロー文言だけ調整。
```
