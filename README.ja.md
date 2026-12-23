# cyberpunk-css

ストレイライト「Cyber Parkour」の概念から作った CSS テーマ。中華×サイバー×ロックの融合（Cyber Chinese 系）で、近黒の地に朱と金、ネオンのシアンと紫を共存させる。依存はなく、JavaScript も使わない。

[English](README.md) | 日本語

- 1 ファイルで読み込める: `dist/cyberpunk.css` (圧縮版は `dist/cyberpunk.min.css`)
- 色と書体は `--cp-*` のカスタムプロパティで定義しているので、上書きや独自テーマを作れる
- 部品は `.cp-*` のクラス。素の `button`・`table`・`pre`・`input` などは、クラスなしでも整う
- フォントは同梱しない。指定のフォントがなければ、インストール済みのフォントに落ちる
- 中日両立組版: `lang` 属性で字形とフォントを切り替える (`zh-Hans` / `ja`)
- テーマは 4 種: 既定（融合）、`asahi`、`fuyuko`、`aia`（メンバー色）

## 使い方

```html
<link rel="stylesheet" href="dist/cyberpunk.css">

<html lang="ja">
<body class="cp-scanlines">        <!-- 任意: 走査線を画面全体に重ねる -->
  <header class="cp-topbar">
    <span class="cp-brand">my app</span>
  </header>

  <section class="cp-panel cp-panel--brackets">
    <h1><span class="cp-glitch" data-text="HELLO">HELLO</span></h1>
    <p lang="zh-Hans">你准备好了吗？好戏开场了</p>
    <p>準備はいいか？ショータイムだ。本文は明るい色、ネオンは枠と発光に使う。</p>
    <button class="cp-btn cp-btn--primary">実行</button>
  </section>
</body>
</html>
```

フォントを使う場合は、利用するページ側で読み込む (任意):

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Noto+Serif+SC:wght@600;700&family=Noto+Serif+JP:wght@600;700&display=swap">
```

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

素の要素も整う: `body` (格子と放射光)、`h1`〜`h4`、`a`、`:focus-visible`、`::selection`、`code`、`pre`、`kbd`、`mark`、`table`、`blockquote`、`hr`、`input`・`select`・`textarea`・`label`、`details`/`summary`、リストの記号。

## 中日両立組版

中国語のフレーズと日本語を同じページに載せるための規則を、テーマ側で支える。

- `lang` 属性を要素ごとに付ける。中日韓は同じ漢字でも字形が違うので、`lang` が字形とフォントを選ぶ。中国語には `lang="zh-Hans"`、日本語には `lang="ja"`
- フォントスタックは言語別に切り替わる (`:lang(zh-Hans)` / `:lang(ja)`)。見出しはセリフ体 (Noto Serif SC / JP 系) で匾額のように組む
- 本文は 16px、行間 1.7。CJK の本文に字間を付けない (ディスプレイ段と欧文ラベルのみ)
- `line-break: strict` で行頭禁則を守る
- 偽イタリックを使わない。CJK の `em`・`i` は太字に置き換わる。強調は太字と色で行う

## テーマ

`<html>` (または任意の要素) に `data-cp-theme` を付けて切り替える。

| 値 | 見た目 |
| --- | --- |
| (なし) | 既定: 近黒の地に蒼のアクセント、朱の primary、金の強調 (融合) |
| `asahi` | 芹沢あさひ: 橙のアクセントに朱の primary |
| `fuyuko` | 黛冬優子: ティールのアクセントに緑の strong |
| `aia` | 和泉愛依: 紫のアクセントにマゼンタの strong |

```js
document.documentElement.dataset.cpTheme = "aia";
```

## カスタマイズ

役割の色 3 つを上書きすると、枠・ボタン・リンク・強調がすべて追従する。

```css
:root {
  --cp-accent: #00d4ff;      /* リンク・既定ボタン (サイバー側) */
  --cp-accent-hot: #d4553a;  /* primary・選択 (伝統側) */
  --cp-highlight: #c9a227;   /* 強調・選択中・フォーカス (金) */
}
```

トークン一覧は `src/cyberpunk.css` の先頭にある。

| 区分 | トークン |
| --- | --- |
| 面 | `--cp-bg` `--cp-grid` `--cp-surface` `--cp-surface-raised` `--cp-surface-deep` `--cp-border` |
| 文字 | `--cp-text` `--cp-text-soft` `--cp-text-faint` `--cp-chalk` `--cp-heading` |
| 原色 | `--cp-vermilion` `--cp-gold` `--cp-cyan` `--cp-violet` `--cp-pale-violet` `--cp-magenta` `--cp-deep-purple` `--cp-deep-blue` `--cp-teal` `--cp-pink-pale` |
| メンバー色 | `--cp-asahi` `--cp-fuyuko` `--cp-aia` |
| 状態 (テーマで変わらない) | `--cp-info` `--cp-success` `--cp-warning` `--cp-danger` |
| 役割 (テーマごとに変わる) | `--cp-accent` `--cp-accent-hot` `--cp-highlight` `--cp-on-fill` |
| 薄い塗り | `--cp-highlight-wash` `--cp-danger-wash` |
| 発光 | `--cp-glow-dual` `--cp-glow-dual-strong` `--cp-gold-rim` |
| 書体 | `--cp-font-body` `--cp-font-display` `--cp-font-mono` |

`--cp-on-fill` は、塗りつぶしたアクセント・強調の上に載せる文字の色。

## 0.1.0 からの破壊的変更

- テーマ `acid` / `ice` / `light` を廃止し、`asahi` / `fuyuko` / `aia` へ置き換えた
- タグの修飾子を改名: `--pink` → `--magenta`、`--yellow` → `--gold`、`--green` → `--teal`、`--purple` → `--violet`、`--orange` → `--vermilion`、`--cyan` を追加
- `--primary` と `--hot` の役割を入替: primary が朱の塗り (伝統側の主役)、hot がネオンの塗り
- Spinner の角丸を廃止 (全面直角の方針)
- 明るい白の地を持つ `light` テーマがないため、白地の設計は対象外

## 出典と奥付

- 曲: ストレイライト「Cyber Parkour」([Lantis 公式](https://shinycolors.lantis.jp/releaseinfo/lacm-24545/), [Shazam](https://www.shazam.com/ja-jp/song/1761313721/cyber-parkour))。作曲者本人の説明は「中華＋サイバー＋ロックサウンド」([GAK-amazuti- 公式X](https://x.com/GAK0116/status/1821421850691571781))
- 配色の骨格: [StyleKit「Cyber Chinese UI Style」](https://www.stylekit.top/en/styles/cyber-chinese) のトークン。サードパーティの参照候補であり、確定した設計標準ではない
- アクセント色: ECHOES 05 ジャケット等の実測値 (8x8ブロック平均の近似。彩度や占有率は全画素実測より低めに出る)
- 組版の規則: [Liniqo「CJK typography on the web」](https://liniqo.com/blog/cjk-typography-web/)
- 中国語フレーズの訳: [ピクシブ百科事典](https://dic.pixiv.net/a/Cyber_Parkour) 経由の二次情報
- 見本ページは写真を使わない (概念検証用の非公式デモ。各権利は権利者に帰属する)

## アクセシビリティ

- `prefers-reduced-motion: reduce` のとき、アニメーションと遷移はすべて止まる。
- フォーカスは `:focus-visible` で見える枠線になる。
- 文字色は暗い背景向けに調整している。色を変えたら必ずコントラストを確かめる。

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
examples/index.html      全部品の見本 (中華フレーズ付きギャラリー)
scripts/build.mjs        dist を生成する
```

## ライセンス

MIT。[LICENSE](LICENSE) を参照。
