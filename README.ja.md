# cyberpunk-css

深い紫黒の背景に、シアンとピンクのネオン枠を載せる CSS テーマ。依存はなく、JavaScript も使わない。

[English README](README.md)

- 1 ファイルで読み込める: `dist/cyberpunk.css` (圧縮版は `dist/cyberpunk.min.css`)
- 色と書体は `--cp-*` のカスタムプロパティで定義しているので、上書きや独自テーマを作れる
- 部品は `.cp-*` のクラス。素の `button`・`table`・`pre`・`input` などは、クラスなしでも整う
- フォントは同梱しない。指定のフォントがなければ、インストール済みのフォントに落ちる
- テーマは 4 種: `synth` (既定)、`acid`、`ice`、`light`

## 使い方

```html
<link rel="stylesheet" href="dist/cyberpunk.css">

<body class="cp-scanlines">        <!-- 任意: 走査線を画面全体に重ねる -->
  <header class="cp-topbar">
    <span class="cp-brand">my app</span>
  </header>

  <section class="cp-panel cp-panel--brackets">
    <h1><span class="cp-glitch" data-text="HELLO">HELLO</span></h1>
    <p>本文は白。ネオン色は枠・見出し・ボタン・状態だけに使う。</p>
    <button class="cp-btn cp-btn--hot">実行</button>
  </section>
</body>
```

フォントを使う場合は、利用するページ側で読み込む (任意):

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Oxanium:wght@500;700&display=swap">
```

## 部品

| クラス | 用途 | 修飾 |
| --- | --- | --- |
| `.cp-btn` | ボタン (既定は枠のみ) | `--primary` 塗り · `--hot` 強い操作 · `--warn` 強調 · `--danger` 破壊的操作 · `--ghost` 控えめ · `--sm` `--lg` 大きさ |
| `.cp-tag` | 小さなラベル | `--pink` `--yellow` `--green` `--purple` `--orange` |
| `.cp-status` | 色つきの点と文字 | `--info` `--success` `--warning` `--danger` |
| `.cp-progress` `.cp-progress__fill` | 進捗バー (幅は `style="width: 62%"` で指定) | |
| `.cp-spinner` | 読み込み中の回転 | |
| `.cp-alert` | 通知枠 (既定は警告色) | `--info` `--success` `--danger` |
| `.cp-panel` | 枠のある面 | `--brackets` 四隅の角 |
| `.cp-panel__title` | パネル内の見出し | |
| `.cp-stat` `.cp-stat__value` `.cp-stat__label` | 数値の統計タイル | |
| `.cp-tabs` `.cp-tab` | タブ。選択中は `aria-selected="true"` | |
| `.cp-modal-backdrop` `.cp-modal` `.cp-modal__actions` | モーダル (表示・非表示は利用者が行う) | |
| `.cp-topbar` `.cp-brand` `.cp-brand--prompt` `.cp-spacer` | 上部バー | |
| `[data-cp-tooltip]` | ホバー・フォーカスで出る説明 (属性の値が文字) | |
| `.cp-glow` `.cp-glow--hot` `.cp-glow--warn` | 発光する文字 | |
| `.cp-flicker` | 明滅する文字 | |
| `.cp-glitch` (`data-text` が必要) | グリッチする文字 | |
| `.cp-scanlines` | 走査線 (`body` に付けると画面全体) | |
| `.cp-stack` `.cp-row` `.cp-grid` | レイアウトの補助 (縦・横・自動折り返しの格子) | |
| `.cp-muted` | 補足の文字 | |

素の要素も整う: `body` (格子と放射光)、`h1`〜`h4`、`a`、`:focus-visible`、`::selection`、`code`、`pre`、`kbd`、`mark`、`table`、`blockquote`、`hr`、`input`・`select`・`textarea`・`label`、`details`/`summary`、リストの記号。

## テーマ

`<html>` (または任意の要素) に `data-cp-theme` を付けて切り替える。

| 値 | 見た目 |
| --- | --- |
| (なし) | `synth`: 暗い背景にシアン・ピンク・黄 |
| `acid` | 暗い背景に緑・黄・橙 |
| `ice` | 暗い背景に水色・藤色・淡い黄 |
| `light` | 明るい背景に同系統のアクセント |

```js
document.documentElement.dataset.cpTheme = "acid";
```

## カスタマイズ

役割の色 3 つを上書きすると、枠・ボタン・リンク・強調がすべて追従する。

```css
:root {
  --cp-accent: #ff9e64;      /* 枠・リンク・主要ボタン */
  --cp-accent-hot: #b967ff;  /* 強い操作・装飾 */
  --cp-highlight: #fcee0a;   /* 強調・選択中・フォーカス */
}
```

トークン一覧は `src/cyberpunk.css` の先頭にある。

| 区分 | トークン |
| --- | --- |
| 面 | `--cp-bg` `--cp-grid` `--cp-surface` `--cp-surface-raised` `--cp-surface-deep` `--cp-border` |
| 文字 | `--cp-text` `--cp-text-soft` `--cp-text-faint` `--cp-chalk` `--cp-heading` |
| ネオン | `--cp-cyan` `--cp-pink` `--cp-yellow` `--cp-green` `--cp-purple` `--cp-orange` |
| 状態 (テーマで変わらない) | `--cp-info` `--cp-success` `--cp-warning` `--cp-danger` |
| 役割 (テーマごとに変わる) | `--cp-accent` `--cp-accent-hot` `--cp-highlight` `--cp-on-fill` |
| 薄い塗り | `--cp-highlight-wash` `--cp-danger-wash` |
| 書体 | `--cp-font-body` `--cp-font-display` `--cp-font-mono` |

`--cp-on-fill` は、塗りつぶしたアクセント・強調の上に載せる文字の色。暗いテーマでは暗く、`light` では白になる。

## アクセシビリティ

- `prefers-reduced-motion: reduce` のとき、アニメーションと遷移はすべて止まる。
- フォーカスは `:focus-visible` で見える枠線になる。
- 文字色は暗い背景向けに調整している。`light` は別パレット。色を変えたら必ずコントラストを確かめる。

## ブラウザ

`color-mix()` を使うので、Chrome 111 以降・Safari 16.2 以降・Firefox 113 以降が対象。

## 開発

```sh
npm run build   # src/cyberpunk.css から dist/ を生成
npm run check   # dist/ が古ければ失敗する (CI 向け)
```

`examples/index.html` は HTTP で配信して開く (ツールがスタイルシートを読めるように)。`dist/` を相対パスで読む。

## 構成

```
src/cyberpunk.css        テーマ本体 (編集するのはここ)
dist/cyberpunk.css       配布用 (src と同じ内容)
dist/cyberpunk.min.css   圧縮版
examples/index.html      全部品の見本
scripts/build.mjs        dist を生成する
```

## ライセンス

MIT。[LICENSE](LICENSE) を参照。
