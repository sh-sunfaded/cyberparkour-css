# cyberpunk-css

深い紫黒の背景に、シアンとピンクのネオン枠を載せる CSS テーマ。依存はなく、JavaScript も使わない。

- 1 ファイルで読み込める (`dist/cyberpunk.css`、圧縮版は `dist/cyberpunk.min.css`)
- 色と書体は `--cp-*` のカスタムプロパティで定義しているので、上書きでテーマを作れる
- 部品は `.cp-*` のクラス。素の `button` や `table`、`pre` などは見た目を整えるだけで、クラスなしで使える
- 外部フォントは読み込まない。フォントを使うかどうかは利用者が決める

## 使い方

```html
<link rel="stylesheet" href="dist/cyberpunk.css">

<body class="cp-scanlines">  <!-- 走査線を画面全体に重ねる (任意) -->
  <header class="cp-topbar">
    <span class="cp-brand">my app</span>
  </header>

  <section class="cp-panel cp-panel--brackets">
    <h1><span class="cp-glitch" data-text="HELLO">HELLO</span></h1>
    <p>本文は白。ネオン色は枠・見出し・ボタン・状態だけに使う。</p>
    <button class="cp-btn cp-btn--hot">実行する</button>
  </section>
</body>
```

フォントを使う場合は、利用者側で読み込む (任意):

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=BIZ+UDGothic:wght@400;700&family=BIZ+UDPGothic:wght@400;700&family=JetBrains+Mono:wght@400;700&family=Oxanium:wght@500;700&display=swap">
```

## 部品

| クラス | 用途 | 修飾 |
| --- | --- | --- |
| `.cp-btn` | ボタン (枠シアン、塗りなし) | `--primary` 塗り / `--hot` 強い操作 / `--warn` 強調 / `--danger` 停止 / `--ghost` 控えめ / `--sm` `--lg` 大きさ |
| `.cp-tag` | 小さなラベル | `--pink` `--yellow` `--green` `--purple` `--orange` |
| `.cp-status` | 状態記号つきの文字 (○ 未着手 / △ 挑戦中 / ✔ 正解 / ✕ 不正解) | `--ok` `--warn` `--error` |
| `.cp-progress` `.cp-progress__fill` | 進捗バー (幅を `style="width: 62%"` で指定) | |
| `.cp-spinner` | 読み込み中の回転 | |
| `.cp-alert` | 通知枠 | `--info` `--ok` `--error` (既定は黄) |
| `.cp-panel` | ネオン枠の面 | `--brackets` 四隅の角 |
| `.cp-panel__title` | パネル内の見出し (左に黄の線) | |
| `.cp-stat` `.cp-stat__value` `.cp-stat__label` | 数値の統計タイル | |
| `.cp-tabs` `.cp-tab` | タブ。選択中は `aria-selected="true"` | |
| `.cp-modal-backdrop` `.cp-modal` `.cp-modal__actions` | モーダル (表示・非表示は利用者が行う) | |
| `.cp-topbar` `.cp-brand` `.cp-spacer` | 上部バー | |
| `[data-cp-tooltip]` | ホバー・フォーカスで出る説明 (属性の値が文字) | |
| `.cp-glow` `.cp-glow--hot` `.cp-glow--warn` | 発光する文字 | |
| `.cp-flicker` | 明滅する文字 | |
| `.cp-glitch` (`data-text` が必要) | グリッチする文字 | |
| `.cp-scanlines` | 走査線 (`body` に付けると画面全体) | |
| `.cp-stack` `.cp-row` `.cp-grid` | 縦並び・横並び・格子 (レイアウトの補助) | |
| `.cp-muted` | 薄い補足の文字 | |

素の要素の既定の見た目: `body` (背景の格子と放射光)、`h1`〜`h4` (表示用の書体、見出し色)、`a`、`:focus-visible` (黄の枠)、`::selection`、`code` `pre` `kbd` `mark`、`table`、`blockquote`、`hr`、`input` `select` `textarea` `label`、`details` `summary`、`li::marker`。

## テーマ

既定は **synth** (シアン・ピンク)。`<html data-cp-theme="…">` で切り替える。

| 値 | 雰囲気 |
| --- | --- |
| (なし) | synth: シアン・ピンク・黄 |
| `acid` | 緑・黄・橙 |
| `ice` | 水色・藤色・白に近い黄 |

```js
document.documentElement.dataset.cpTheme = "acid";
```

`data-cp-theme` は `<div>` などにも付けられる。その中だけテーマが変わる。

## カスタマイズ

役割の色 (3 つ) を上書きすると、枠・ボタン・リンク・強調が一斉に変わる。

```css
:root {
  --cp-accent: #ff9e64;      /* 枠・リンク・主要ボタン */
  --cp-accent-hot: #b967ff;  /* 強い操作・警告・装飾 */
  --cp-highlight: #fcee0a;   /* 強調・選択中・フォーカス */
}
```

トークン一覧は `src/cyberpunk.css` の先頭にある。

| 区分 | トークン |
| --- | --- |
| 面 | `--cp-bg` `--cp-grid` `--cp-surface` `--cp-surface-raised` `--cp-surface-deep` `--cp-border` |
| 文字 | `--cp-text` `--cp-text-soft` `--cp-text-faint` `--cp-chalk` `--cp-heading` |
| ネオン | `--cp-cyan` `--cp-pink` `--cp-yellow` `--cp-green` `--cp-purple` `--cp-orange` |
| 役割 | `--cp-accent` `--cp-accent-hot` `--cp-highlight` |
| 薄い塗り | `--cp-highlight-wash` `--cp-danger-wash` |
| 書体 | `--cp-font-body` `--cp-font-display` `--cp-font-mono` |

## 動きを減らす設定

`prefers-reduced-motion: reduce` のとき、アニメーションと遷移はすべて止まる。

## ブラウザ

`color-mix()` を使っているので、2023 年以降の主要ブラウザ (Chrome 111+、Safari 16.2+、Firefox 113+) が対象。

## 開発

```sh
npm run build   # src/cyberpunk.css から dist/ を生成
npm run check   # dist/ が src と一致するか確かめる (CI 向け)
```

見本: `examples/index.html` をブラウザで開く (`dist/` を相対パスで読むので、リポジトリのまま開ける)。

## 構成

```
src/cyberpunk.css        本体 (編集するのはここ)
dist/cyberpunk.css       配布用 (src と同じ内容)
dist/cyberpunk.min.css   配布用 (圧縮)
examples/index.html      見本
scripts/build.mjs        dist を生成する
```

## ライセンス

MIT。[LICENSE](LICENSE) を参照。
