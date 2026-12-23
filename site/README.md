# CYBER PARKOUR 概念CSS デモサイト

リポジトリ本体の `dist/cyberpunk.css`（v0.2.0）をそのまま読み込み、React で組み上げた無ビルドのデモサイト。ブランチ `react-site` 上に置き、Cloudflare Pages の production branch として公開する。

## 構成

| ファイル | 役割 |
| --- | --- |
| `index.html` | importmap（React 19 / effect 4 / htm をCDNから解決）とサイト固有レイアウト |
| `app.js` | React本隊。§0 imports / §3 Effect programs / §4 部品 / §5 shell の構成 |
| `domain.js` | コンテンツデータと純粋reducer。importゼロでnodeから直接検査できる |
| `cyberpunk.css` | `dist/cyberpunk.css` の複製。ここは編集せず、本体のdistを追従して差し替える |

## 設計の対応

- 状態はすべて `domain.js` の `initialState` と `reducer` に集約。UIはdispatchのみ。
- 副作用（`data-cp-theme` の付け替え、localStorageの保存と復元）は `app.js` のEffect programsとshellだけが持つ。
- Effectの利用は `Effect.sync` / `Effect.map` / `Effect.catch` / `Effect.succeed` / `Effect.runPromise` に限定（localStorageが使えない環境では既定値へフォールバック）。
- 中国語フレーズはすべて `lang="zh-Hans"` 付きで、CSS側の `:lang(zh-Hans)` フォントスタックが効く。
- 写真素材は使わない（制作方針）。配色はCSS本体のトークンのみで完結している。

## 依存の解決について

ビルドを持たないため、React・react-dom・effect・htmは実行時にCDN（esm.shとunpkg）からESMとして読み込む。したがって公開サイトの閲覧にはインターネット接続が必要。オフラインで動かす場合は依存のベンダリングが別途必要になる。

## ローカル確認

```
cd site
python3 -m http.server 8000
```

`domain.js` はimportを持たないので、reducerの単体検査をnodeでそのまま実行できる。

## デプロイ

Cloudflare Pages の Direct Upload で、このディレクトリをプロジェクト `cyberparkour-css` の production branch `react-site` へアップロードする。更新時は `cyberpunk.css` を本体distからコピーし直してから同じ手順で再デプロイする。
