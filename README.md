# cyberpunk-css

A neon / cyberpunk CSS theme. Dark violet-black backgrounds with cyan and pink glowing borders. No dependencies, no JavaScript.

English | [日本語](README.ja.md)

- One file to load: `dist/cyberpunk.css` (or the minified `dist/cyberpunk.min.css`).
- Every color and font is a CSS custom property (`--cp-*`), so you can override the look or add your own themes.
- Components use `.cp-*` classes. Plain elements (`button`, `table`, `pre`, `input`, ...) are styled without classes.
- No fonts are bundled. The font stacks fall back to what is installed; load your own fonts if you want.
- Includes four theme presets: `synth` (default), `acid`, `ice`, and `light`.

## Quick start

```html
<link rel="stylesheet" href="dist/cyberpunk.css">

<body class="cp-scanlines">        <!-- optional: scanlines across the whole screen -->
  <header class="cp-topbar">
    <span class="cp-brand">my app</span>
  </header>

  <section class="cp-panel cp-panel--brackets">
    <h1><span class="cp-glitch" data-text="HELLO">HELLO</span></h1>
    <p>Body text stays readable. Neon colors go on borders, headings, buttons and states.</p>
    <button class="cp-btn cp-btn--hot">Run</button>
  </section>
</body>
```

Optional fonts (load them in your own page):

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Oxanium:wght@500;700&display=swap">
```

## Components

| Class | Use | Modifiers |
| --- | --- | --- |
| `.cp-btn` | Button (outlined by default) | `--primary` filled accent · `--hot` strong action · `--warn` highlight · `--danger` destructive · `--ghost` subtle · `--sm` `--lg` size |
| `.cp-tag` | Small label | `--pink` `--yellow` `--green` `--purple` `--orange` |
| `.cp-status` | Colored dot + text | `--info` `--success` `--warning` `--danger` |
| `.cp-progress` `.cp-progress__fill` | Progress bar (set the width with `style="width: 62%"`) | |
| `.cp-spinner` | Loading indicator | |
| `.cp-alert` | Message box (default: warning color) | `--info` `--success` `--danger` |
| `.cp-panel` | Bordered surface | `--brackets` corner accents |
| `.cp-panel__title` | Heading inside a panel | |
| `.cp-stat` `.cp-stat__value` `.cp-stat__label` | Big-number tile | |
| `.cp-tabs` `.cp-tab` | Tabs; mark the selected one with `aria-selected="true"` | |
| `.cp-modal-backdrop` `.cp-modal` `.cp-modal__actions` | Modal dialog (you handle show/hide) | |
| `.cp-topbar` `.cp-brand` `.cp-brand--prompt` `.cp-spacer` | Top bar | |
| `[data-cp-tooltip]` | Tooltip shown on hover and focus; the attribute value is the text | |
| `.cp-glow` `.cp-glow--hot` `.cp-glow--warn` | Glowing text | |
| `.cp-flicker` | Flickering text | |
| `.cp-glitch` (needs `data-text`) | Glitching text | |
| `.cp-scanlines` | Scanline overlay (on `body`, it covers the viewport) | |
| `.cp-stack` `.cp-row` `.cp-grid` | Layout helpers (column, row, auto-fit grid) | |
| `.cp-muted` | Secondary text | |

Plain elements are styled by default: `body` (grid and glow background), `h1`–`h4`, `a`, `:focus-visible`, `::selection`, `code`, `pre`, `kbd`, `mark`, `table`, `blockquote`, `hr`, `input`, `select`, `textarea`, `label`, `details`/`summary`, and list markers.

## Themes

Set `data-cp-theme` on `<html>` (or on any element, to theme just that part of the page).

| Value | Look |
| --- | --- |
| (none) | `synth`: cyan, pink, yellow on dark |
| `acid` | green, yellow, orange on dark |
| `ice` | light blue, lavender, pale yellow on dark |
| `light` | the same accents on a light background |

```js
document.documentElement.dataset.cpTheme = "acid";
```

## Customizing

Override the three role colors and every border, button, link and highlight follows:

```css
:root {
  --cp-accent: #ff9e64;      /* borders, links, primary buttons */
  --cp-accent-hot: #b967ff;  /* strong actions, decoration */
  --cp-highlight: #fcee0a;   /* emphasis, selected state, focus ring */
}
```

Tokens (defined at the top of `src/cyberpunk.css`):

| Group | Tokens |
| --- | --- |
| Surfaces | `--cp-bg` `--cp-grid` `--cp-surface` `--cp-surface-raised` `--cp-surface-deep` `--cp-border` |
| Text | `--cp-text` `--cp-text-soft` `--cp-text-faint` `--cp-chalk` `--cp-heading` |
| Neon palette | `--cp-cyan` `--cp-pink` `--cp-yellow` `--cp-green` `--cp-purple` `--cp-orange` |
| Semantic (fixed across themes) | `--cp-info` `--cp-success` `--cp-warning` `--cp-danger` |
| Roles (theme presets change these) | `--cp-accent` `--cp-accent-hot` `--cp-highlight` `--cp-on-fill` |
| Tints | `--cp-highlight-wash` `--cp-danger-wash` |
| Fonts | `--cp-font-body` `--cp-font-display` `--cp-font-mono` |

`--cp-on-fill` is the text color used on filled accent or highlight backgrounds. It is dark in the dark themes and white in `light`.

## Accessibility

- `prefers-reduced-motion: reduce` turns off all animations and transitions.
- Focus is shown with a visible outline on `:focus-visible`.
- The text color tokens are tuned for dark backgrounds, with a separate light palette. Check contrast when you change the colors.

## Browser support

Uses `color-mix()`, so it needs Chrome 111+, Safari 16.2+ or Firefox 113+.

## Development

```sh
npm run build   # generate dist/ from src/cyberpunk.css
npm run check   # fail if dist/ is out of date (for CI)
```

Open `examples/index.html` in a browser (served over HTTP, so that the stylesheet can be read by tools). It loads `dist/` with a relative path.

## Layout

```
src/cyberpunk.css        the theme (edit this)
dist/cyberpunk.css       distributable, same content as src
dist/cyberpunk.min.css   minified
examples/index.html      demo page with every component
scripts/build.mjs        builds dist/
```

## License

MIT. See [LICENSE](LICENSE).
