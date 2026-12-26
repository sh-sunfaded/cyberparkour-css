# cyberpunk-css

English | [日本語](README.ja.md)

A CSS theme that mixes Chinese tradition with cyberpunk: vermilion, gold, neon cyan and violet on a near-black background. It is a single CSS file and needs no JavaScript.

This is an unofficial fan work inspired by the song "Cyber Parkour" by Straylight.

## Usage

The package is not on npm. Copy [dist/cyberpunk.css](dist/cyberpunk.css), or the minified [dist/cyberpunk.min.css](dist/cyberpunk.min.css), and load it.

```html
<!doctype html>
<html lang="en">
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

Standard elements such as buttons, tables and inputs are styled without any class. [examples/index.html](examples/index.html) shows every component.

Fonts are not included. Load Noto Serif JP, Noto Serif SC and JetBrains Mono for the intended look.

## Themes

Set `data-cp-theme` on `<html>` or any element.

| Value | Look |
| --- | --- |
| (none) | Default: near-black ground, cyan accent, vermilion primary, gold highlight (fusion) |
| `asahi` | Serizawa Asahi: orange accent, vermilion primary |
| `fuyuko` | Kasumi Fuyuko: teal accent, green strong |
| `aia` | Izumi Aia: violet accent, magenta strong |

## Changing the colors

These three variables control the colors of borders, buttons, links and highlights.

```css
:root {
  --cp-accent: #00d4ff;
  --cp-accent-hot: #d4553a;
  --cp-highlight: #c9a227;
}
```

The other variables are at the top of [src/cyberpunk.css](src/cyberpunk.css).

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

## Mixing Japanese and Chinese

The same character can have a different shape in each language. Add `lang="ja"` or `lang="zh-Hans"` to an element to get the matching font.

## Browser support

Chrome 111, Safari 16.2 and Firefox 113 or later. Animations stop when the OS is set to reduce motion.

## Development

Edit `src/cyberpunk.css`, then run `npm run build` to regenerate `dist/`.

## License

[MIT](LICENSE)
