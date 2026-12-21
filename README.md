# LUX Lab（アプリポータル）

ShareHaus LUXのゲームやツールをまとめたポータルページです。
静的サイトなので、GitHubにアップロードしてVercelに接続するだけで公開できます。

## 公開手順

1. GitHubで新しいリポジトリを作る（例: `lux-lab`）
2. ZIPを解凍し、**中身をリポジトリ直下**にアップロードする（フォルダごと入れない）
3. Vercelで「Add New Project」→ リポジトリを選ぶ（Root Directoryは空欄のまま）
4. Deployを押す。環境変数やデータベースは不要です

## アプリの追加方法

`apps.js` の `window.APPS` 配列にブロックを1つ足すだけです。

```js
{
  id: "my-new-app",
  title: "新しいアプリ",
  category: "tool",        // "game" か "tool"
  status: "live",          // "live"（公開中）か "soon"（準備中）
  url: "https://example.vercel.app/",
  image: "assets/my-new-app.jpg",
  accent: "#e7548c",
  description: "アプリの説明文。",
  tags: ["タグ1", "タグ2"],
  released: "2026-12-21",
  button: "使ってみる",
},
```

サムネイル画像は `assets/` に置いてください（1200×630推奨）。
お知らせは `window.NEWS` に `{ date: "2026-12-21", text: "..." }` を足します。

## 構成

- `index.html` / `style.css` / `app.js` — ページ本体
- `apps.js` — アプリ一覧とお知らせのデータ（編集はここだけ）
- `assets/` — サムネイルとリンクプレビュー画像
