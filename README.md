# AIツール活用ラボ

日本語のAIツール比較・アフィリエイトサイトです。Astro の静的サイトとしてビルドし、GitHub の `main` へのプッシュで Vercel が自動デプロイします。

Node.js 22 is pinned via `.nvmrc` and `package.json#engines`.

## 記事の追加

新しい Markdown 記事は次のディレクトリに置きます。

```
src/content/articles/
```

ファイル名の推奨パターン:

```
YYYY-MM-DD_slug_ja.md
```

例: `2026-11-15_ai-bunshou-sakusei-tool-hikaku_ja.md`

言語はファイル名末尾の `_ja`、または frontmatter の `lang` から判定します。日付が frontmatter に無い場合はファイル名の日付を使います。

Frontmatter の例（欠けていてもビルドできます）:

```yaml
---
seo_title: "記事タイトル"
meta_description: "メタディスクリプション"
slug: my-article-slug
---
```

`title` / `description` / `date` / `tags` / `lang` / `author` も利用できます。

コンテンツ生成ボットが `/workspace/affiliate/articles/` に保存した記事は、次のスクリプトでコレクションへ同期できます。`[A8_LINK:Tool]` プレースホルダも公式のスポンサーリンクに展開されます。英語記事（`*_en.md`）は同期対象外です。

```bash
npm run sync-articles
# or
bash scripts/sync-articles.sh
```

## ルート

- `/` — 日本語トップ（新しい順の記事一覧）
- `/ja/articles/<slug>/` — 日本語記事

英語ページ（`/en/` および `/en/articles/`）は公開していません。

## 開発

```bash
npm install
npm run dev
npm run build
```

`vercel.json` は framework を Astro、出力を `dist`、trailing slash を Astro 設定と揃え、`/_astro/*` に長期キャッシュを設定しています。

## アフィリエイト表記

フッターに「当サイトはアフィリエイト広告（PR）を利用しています」と表示します。各記事ページには PR ラベルを付けます。本文中の `[A8_LINK:Tool Name]` は公式サイトへのスポンサーリンクに変換され、アフィリエイトリンクには `rel="nofollow sponsored noopener"` と `target="_blank"` を付与します。
