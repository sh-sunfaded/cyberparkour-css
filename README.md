# cyberpunk-css

A CSS theme built from the concept of Straylight's "Cyber Parkour": a Cyber Chinese fusion of Chinese tradition and cyberpunk rock. Vermilion and gold coexist with neon cyan and violet on a near-black ground. No dependencies, no JavaScript required.

English | [日本語](README.ja.md)

- Single file: `dist/cyberpunk.css` (minified: `dist/cyberpunk.min.css`)
- Colors and fonts are `--cp-*` custom properties, so you can override them or build your own theme
- Components use `.cp-*` classes; bare `button`, `table`, `pre`, `input`, ... are styled too
- No font files are bundled; missing fonts fall back to installed ones
- Bilingual zh-Hans/ja typography: the `lang` attribute selects glyphs and font stacks
- Four themes: default (fusion), `asahi`, `fuyuko`, `aia` (member colors)

## Usage

```html
<link rel="stylesheet" href="dist/cyberpunk.css">

<html lang="ja">
<body class="cp-scanlines">        <!-- optional: scanlines over the viewport -->
  <header class="cp-topbar">
    <span class="cp-brand">my app</span>
  </header>

  <section class="cp-panel cp-panel--brackets">
    <h1><span class="cp-glitch" data-text="HELLO">HELLO</span></h1>
    <p lang="zh-Hans">你准备好了吗？好戏开场了</p>
    <p>Body text stays bright; neon is reserved for frames and glow.</p>
    <button class="cp-btn cp-btn--primary">Run</button>
  </section>
</body>
</html>
```

To use the named fonts, load them on the consuming page (optional):

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Noto+Serif+SC:wght@600;700&family=Noto+Serif+JP:wght@600;700&display=swap">
```

## Components

| Class | Purpose | Modifiers |
| --- | --- | --- |
| `.cp-btn` | Button (default: accent outline) | `--primary` vermilion fill + scan band · `--hot` neon fill · `--warn` gold · `--danger` magenta · `--ghost` quiet · `--sm` `--lg` sizes |
| `.cp-tag` | Small label | `--vermilion` `--gold` `--cyan` `--violet` `--magenta` `--teal` |
| `.cp-status` | Colored dot + text | `--info` `--success` `--warning` `--danger` |
| `.cp-progress` `.cp-progress__fill` | Progress bar (set width via `style="width: 62%"`) | |
| `.cp-spinner` | Loading rotation (square) | |
| `.cp-alert` | Notice frame (default: gold warning) | `--info` `--success` `--danger` |
| `.cp-panel` | Framed surface with dual neon glow | `--brackets` gold corner brackets · `--scan` scan band on hover |
| `.cp-panel__title` | Panel heading | |
| `.cp-seal` | Seal stamp (vermilion square, serif glyph) | `--cyan` `--violet` `--gold` |
| `.cp-data` `.cp-data__row` `.cp-data__label` `.cp-data__value` | Neon data rows (gold labels, cyan figures) | |
| `.cp-cloud` | Cloud-motif divider (drifting gold fret pattern; at most twice per screen) | |
| `.cp-stat` `.cp-stat__value` `.cp-stat__label` | Statistic tiles | |
| `.cp-tabs` `.cp-tab` | Tabs; selected tab uses `aria-selected="true"` | |
| `.cp-modal-backdrop` `.cp-modal` `.cp-modal__actions` | Modal (toggling is up to the consumer) | |
| `.cp-topbar` `.cp-brand` `.cp-brand--prompt` `.cp-spacer` | Top bar | |
| `[data-cp-tooltip]` | Tooltip on hover/focus (attribute value is the text) | |
| `.cp-glow` `.cp-glow--hot` `.cp-glow--warn` | Glowing text | |
| `.cp-flicker` | Flickering text | |
| `.cp-glitch` (requires `data-text`) | Glitching text | |
| `.cp-scanlines` | Scanlines (on `body` covers the viewport) | |
| `.cp-stack` `.cp-row` `.cp-grid` | Layout helpers (column, row, auto-fit grid) | |
| `.cp-muted` | Muted text | |

Bare elements are styled too: `body` (grid + radial glow), `h1`–`h4`, `a`, `:focus-visible`, `::selection`, `code`, `pre`, `kbd`, `mark`, `table`, `blockquote`, `hr`, `input`/`select`/`textarea`/`label`, `details`/`summary`, list markers.

## Bilingual typography (zh-Hans / ja)

- Set `lang` on each element. Shared hanzi are drawn differently per language, so `lang` selects glyphs and fonts. Use `lang="zh-Hans"` for Chinese and `lang="ja"` for Japanese
- Font stacks switch per language (`:lang(zh-Hans)` / `:lang(ja)`). Headings use serif faces (Noto Serif SC / JP) composed like a plaque
- Body text is 16px with line-height 1.7. No letter-spacing on CJK body text (display sizes and Latin labels only)
- `line-break: strict` keeps line-start prohibitions
- No fake italics: CJK `em`/`i` become bold. Emphasis uses weight and color

## Themes

Set `data-cp-theme` on `<html>` (or any element).

| Value | Look |
| --- | --- |
| (none) | Default: near-black ground, cyan accent, vermilion primary, gold highlight (fusion) |
| `asahi` | Serizawa Asahi: orange accent, vermilion primary |
| `fuyuko` | Kasumi Fuyuko: teal accent, green strong |
| `aia` | Izumi Aia: violet accent, magenta strong |

```js
document.documentElement.dataset.cpTheme = "aia";
```

## Customization

Override the three role colors and frames, buttons, links and emphasis all follow.

```css
:root {
  --cp-accent: #00d4ff;      /* links, default buttons (cyber side) */
  --cp-accent-hot: #d4553a;  /* primary, selection (tradition side) */
  --cp-highlight: #c9a227;   /* emphasis, selected, focus (gold) */
}
```

The full token list is at the top of `src/cyberpunk.css`: surfaces, text, raw palette (vermilion, gold, cyan, violet, pale-violet, magenta, deep-purple, deep-blue, teal, pink-pale), member colors (`--cp-asahi` `--cp-fuyuko` `--cp-aia`), state colors, role colors, washes, glow tokens and font stacks.

## Breaking changes from 0.1.0

- Themes `acid` / `ice` / `light` removed, replaced by `asahi` / `fuyuko` / `aia`
- Tag modifiers renamed: `--pink` → `--magenta`, `--yellow` → `--gold`, `--green` → `--teal`, `--purple` → `--violet`, `--orange` → `--vermilion`, `--cyan` added
- `--primary` and `--hot` swapped roles: primary is now the vermilion fill (tradition-side lead), hot is the neon fill
- Spinner is square (sharp-right-angles policy)
- No light theme: bright white grounds are out of scope for this style

## Sources and colophon

- Song: Straylight "Cyber Parkour" ([Lantis](https://shinycolors.lantis.jp/releaseinfo/lacm-24545/), [Shazam](https://www.shazam.com/ja-jp/song/1761313721/cyber-parkour)). The composer describes it as "Chinese + cyber + rock" ([GAK-amazuti- on X](https://x.com/GAK0116/status/1821421850691571781))
- Color skeleton: [StyleKit "Cyber Chinese UI Style"](https://www.stylekit.top/en/styles/cyber-chinese) tokens. A third-party reference candidate, not an authoritative standard
- Accent colors: measured values from the ECHOES 05 jacket and related images (8x8 block-average approximations)
- Typography rules: [Liniqo "CJK typography on the web"](https://liniqo.com/blog/cjk-typography-web/)
- Chinese phrase translations: secondary information via [pixiv dic](https://dic.pixiv.net/a/Cyber_Parkour)
- The demo page uses no photographs (unofficial concept demo; all rights belong to their owners)

## Accessibility

- Under `prefers-reduced-motion: reduce`, all animations and transitions stop.
- Focus is visible via `:focus-visible`.
- Text colors are tuned for dark backgrounds. Always re-check contrast when changing colors.

## Browsers

Uses `color-mix()`, so Chrome 111+, Safari 16.2+, Firefox 113+.

## Development

```sh
npm run build   # generate dist/ from src/cyberpunk.css
npm run check   # fails if dist/ is stale (for CI)
```

Serve `examples/index.html` over HTTP and open it (so tools can read the stylesheet). It reads `dist/` by relative path.

## Structure

```
src/cyberpunk.css        the theme (edit this)
dist/cyberpunk.css       distribution (same content as src)
dist/cyberpunk.min.css   minified
examples/index.html      gallery of every component (with Chinese phrases)
scripts/build.mjs        generates dist
```

## License

MIT. See [LICENSE](LICENSE).
