# Yamato Taniguchi Portfolio

Astro + TypeScript + Tailwind CSS で構築した、日本語のポートフォリオ兼制作ログサイトです。Cloudflare Pages へ GitHub 連携で自動デプロイする前提で作っています。

## 公開前に確認すること

- `src/config/site.ts` の `siteUrl`
  - いまは Cloudflare Pages の仮URLです。独自ドメインが決まったら正式URLへ差し替えてください。
- `astro.config.mjs` の `site`
  - `src/config/site.ts` の `siteUrl` と同じURLにそろえてください。
- `src/config/site.ts` の `email`
  - 公開用の連絡先を変更する場合は、`socialLinks` 内の `mailto:` も必ず一緒に更新してください。
- `public/images/og-default.svg`
  - 名前、ハンドル、見た目を変更したい場合は公開前に差し替えてください。
- `src/content/works/` と `src/content/lab/` の外部リンク
  - URL未定のものは `links: []` にしてあります。未公開の制作物や実験は、そのままでも自然に運用できます。

## 技術スタック

- Astro
- TypeScript
- Tailwind CSS
- Markdown / MDX
- RSS / sitemap / OGP / Twitter Card

## ローカル起動方法

```bash
npm install
npm run dev
```

`http://localhost:4321` で確認できます。

## 記事の追加方法

ブログ記事は `src/content/blog/` に `.md` または `.mdx` を追加します。

```md
---
title: 記事タイトル
description: 記事概要
publishedAt: 2026-05-24
tags:
  - Astro
  - メモ
heroImage: /images/your-image.svg
---

本文
```

`heroImage` は任意ですが、SNS共有まで考えるなら設定しておくほうが安全です。

## Worksの追加方法

制作物は `src/content/works/` に `.md` / `.mdx` / `.json` を追加できます。

```md
---
title: 作品名
description: 概要
category: Web App
status: 運用中
techStack:
  - Astro
  - TypeScript
links: []
coverImage: /images/work-example.svg
publishedAt: 2026-05-24
tags:
  - 可視化
featured: false
---

作品詳細本文
```

必須項目は以下です。

- `title`
- `description`
- `category`
- `status`
- `techStack`
- `links`
- `coverImage`
- `publishedAt`

JSONで追加する場合の例:

```json
{
  "title": "作品名",
  "description": "概要",
  "category": "Web App",
  "status": "運用中",
  "techStack": ["Astro", "TypeScript"],
  "links": [],
  "coverImage": "/images/work-example.svg",
  "publishedAt": "2026-05-24",
  "tags": ["可視化"],
  "featured": false,
  "body": "詳細本文。\n\n段落ごとに改行を入れます。"
}
```

リンク未設定で始めるなら `links: []` が扱いやすいです。あとから実在URLが用意できた時点で `label` と `url` を追加してください。

## Labの追加方法

実験中のプロジェクトは `src/content/lab/` に `.md` または `.mdx` を追加します。

```md
---
title: 実験名
description: 何を試しているか
status: 試作中
publishedAt: 2026-05-24
tags:
  - Experiment
links: []
---

本文
```

Lab も `links: []` で始められます。仮に `https://example.com` を入れた場合でも、Works と同様にサイト上ではプレースホルダーとして非表示になります。

## 公開チェックリスト

1. `src/config/site.ts` の `siteUrl` を、公開先URLに合わせて確認する。
2. `astro.config.mjs` の `site` を、`src/config/site.ts` の `siteUrl` と同じ値にそろえる。
3. `src/config/site.ts` の `email` と `socialLinks` を、実際に公開したい連絡先にそろえる。
4. `public/images/og-default.svg` を、このまま使うか差し替えるか決める。
5. `src/content/works/` と `src/content/lab/` の `links` を見直し、公開したいURLだけ入れる。未定なら `links: []` のままでよい。
6. ローカルで `npm run build` を実行して、ビルドが通ることを確認する。
7. GitHub に push して、Cloudflare Pages の最新デプロイが成功したことを確認する。
8. 独自ドメインを使う場合は Cloudflare Pages の `Custom domains` で設定し、その後に `siteUrl` と `site` も正式ドメインへ更新する。

## 公開後チェックリスト

1. 表示確認: トップ、`/works`、`/blog`、`/lab`、`/about`、`/contact` をスマホとPCの両方で開き、崩れや文字化けがないか確認する。
2. OGP確認: トップページURLを X や OGP確認ツールで見て、タイトル、説明、画像が意図どおり出るか確認する。
3. リンク確認: GitHub、X、メール、Works / Lab の公開リンクが正しく開き、未公開項目に不要な外部リンクが出ていないか確認する。
4. RSS / sitemap確認: `/rss.xml` と `/sitemap-index.xml` にアクセスして、正常に表示されることを確認する。

### 公開後メモテンプレート

```md
- 公開URL:
- 確認日:

- [ ] 表示確認
  メモ:

- [ ] OGP確認
  メモ:

- [ ] リンク確認
  メモ:

- [ ] RSS / sitemap確認
  メモ:
```

#### 記入例

```md
- 公開URL: https://violentdevice.pages.dev
- 確認日: 2026-05-24

- [x] 表示確認
  メモ: PC / iPhone でトップ、Works、Blog、Lab、About、Contact を確認。崩れなし。

- [x] OGP確認
  メモ: トップURLでタイトル、説明、OGP画像を確認。

- [x] リンク確認
  メモ: GitHub、X、メールは正常。未公開項目に不要な外部リンクは出ていない。

- [x] RSS / sitemap確認
  メモ: `/rss.xml` と `/sitemap-index.xml` にアクセスして表示を確認。
```

## Cloudflare Pagesの設定

1. GitHub にこのリポジトリを push します。
2. Cloudflare Dashboard で `Workers & Pages` → `Create application` → `Pages` → `Connect to Git` を選びます。
3. 対象リポジトリを選択します。
4. ビルド設定を以下にします。

- Framework preset: `Astro`
- Build command: `npm run build`
- Build output directory: `dist`

5. 環境変数が必要な場合は Cloudflare Pages 側で追加します。
6. 保存して初回デプロイを実行します。

## 独自ドメインを使う場合の手順

1. Cloudflare Pages の対象プロジェクトを開きます。
2. `Custom domains` から `Set up a custom domain` を選びます。
3. 利用したいドメインまたはサブドメインを入力します。
4. Cloudflare 管理の DNS であれば自動設定、外部 DNS の場合は表示された DNS レコードを追加します。
5. SSL が有効化されるのを待ち、反映後にアクセス確認します。
6. 独自ドメインへ切り替えたら `src/config/site.ts` と `astro.config.mjs` のURLも更新します。

## 補足

- RSS: `/rss.xml`
- sitemap: `/sitemap-index.xml`
- OGP画像の既定値: `public/images/og-default.svg`
- 公開URLに合わせて `src/config/site.ts` と `astro.config.mjs` の `siteUrl` / `site` は必ずそろえてください
