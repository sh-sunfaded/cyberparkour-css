# cyberpunk-css

[English](README.md) | 日本語

中華風とサイバーパンクを合わせたCSSテーマです。黒に近い背景に、朱、金、ネオンのシアンと紫を使います。CSSファイル1つで動き、JavaScriptは要りません。

ストレイライトの楽曲「Cyber Parkour」から着想した、非公式のファン作品です。

## 使い方

npmには公開していません。[dist/cyberpunk.css](dist/cyberpunk.css)か、圧縮版の[dist/cyberpunk.min.css](dist/cyberpunk.min.css)をコピーして読み込んでください。

```html
<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="dist/cyberpunk.css">
</head>
<body class="cp-scanlines">
  <section class="cp-panel cp-panel--brackets">
    <h1><span class="cp-glitch" data-text="HELLO">HELLO</span></h1>
    <button class="cp-btn cp-btn--primary">START</button>
  </section>
</body>
</html>
```

ボタン、表、入力欄などの標準の要素は、クラスを付けなくても見た目が変わります。全部品の見本は[examples/index.html](examples/index.html)です。

フォントは含まれません。Noto Serif JP、Noto Serif SC、JetBrains Monoを読み込むと、意図した見た目になります。

## テーマ

`<html>` などに `data-cp-theme` を付けて切り替えます。

| 値 | 見た目 |
| --- | --- |
| (なし) | 既定: 近黒の地に蒼のアクセント、朱の primary、金の強調 (融合) |
| `asahi` | 芹沢あさひ: 橙のアクセントに朱の primary |
| `fuyuko` | 黛冬優子: ティールのアクセントに緑の strong |
| `aia` | 和泉愛依: 紫のアクセントにマゼンタの strong |

## 色を変える

次の3色を変えると、枠、ボタン、リンク、強調の色がまとめて変わります。

```css
:root {
  --cp-accent: #00d4ff;
  --cp-accent-hot: #d4553a;
  --cp-highlight: #c9a227;
}
```

ほかの変数は[src/cyberpunk.css](src/cyberpunk.css)の先頭にあります。

## 部品

| クラス | 用途 | 修飾 |
| --- | --- | --- |
| `.cp-btn` | ボタン (既定はアクセント色の枠) | `--primary` 朱の塗り＋スキャン帯 · `--hot` ネオンの塗り · `--warn` 金 · `--danger` マゼンタ · `--ghost` 控えめ · `--sm` `--lg` 大きさ |
| `.cp-tag` | 小さなラベル | `--vermilion` `--gold` `--cyan` `--violet` `--magenta` `--teal` |
| `.cp-status` | 色つきの点と文字 | `--info` `--success` `--warning` `--danger` |
| `.cp-progress` `.cp-progress__fill` | 進捗バー (幅は `style="width: 62%"` で指定) | |
| `.cp-spinner` | 読み込み中の回転 (正方形) | |
| `.cp-alert` | 通知枠 (既定は金の警告色) | `--info` `--success` `--danger` |
| `.cp-panel` | 枠と二重ネオン発光のある面 | `--brackets` 四隅の金の角括弧 · `--scan` ホバーでスキャン帯 |
| `.cp-panel__title` | パネル内の見出し | |
| `.cp-seal` | 印章 (朱の正方形にセリフの文字) | `--cyan` `--violet` `--gold` |
| `.cp-data` `.cp-data__row` `.cp-data__label` `.cp-data__value` | ネオンデータ行 (金のラベルと蒼の数値) | |
| `.cp-cloud` | 雲紋の区切り (金の回文様が流れる。画面に最大2か所) | |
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

## 日本語と中国語を混ぜる

同じ漢字でも字形が違うので、要素に `lang="ja"` か `lang="zh-Hans"` を付けてください。対応するフォントに切り替わります。

## 対応ブラウザ

Chrome 111以降、Safari 16.2以降、Firefox 113以降です。OSで「視差効果を減らす」設定にすると、アニメーションは止まります。

## 開発

`src/cyberpunk.css` を編集し、`npm run build` で `dist/` を作り直します。

## ライセンス

[MIT](LICENSE)
