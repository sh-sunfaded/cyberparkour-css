// §0 imports: 依存はimportmap経由のCDN（index.html参照）。ビルドなし。
import React, { useReducer, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Effect } from "effect";
import htm from "htm";
import { SITE, initialState, reducer, isTheme } from "./domain.js";

const html = htm.bind(React.createElement);

// §3 Effect programs: 副作用はここに集約する。reducer（domain.js）は純粋のまま。
// localStorageが使えない環境（プライベートモード等）では既定値へ落とす。
const loadTheme = Effect.sync(() => window.localStorage.getItem("cp-theme")).pipe(
  Effect.map((v) => (isTheme(v) ? v : "")),
  Effect.catch(() => Effect.succeed(""))
);

const saveTheme = (theme) =>
  Effect.sync(() => {
    window.localStorage.setItem("cp-theme", theme);
  }).pipe(Effect.catch(() => Effect.succeed(undefined)));

// §4 presentational components: 状態を持たず、propsとdispatchのみで描画する。

function Topbar() {
  return html`
    <header className="cp-topbar">
      <span className="cp-brand cp-brand--prompt">${SITE.title}</span>
      <span className="cp-spacer"></span>
      <span className="cp-status cp-status--info">concept css v0.2.0</span>
    </header>
  `;
}

function ThemeSwitch({ theme, dispatch }) {
  return html`
    <div className="theme-switch" role="group" aria-label="テーマ切替">
      ${SITE.themes.map(
        (t) => html`
          <button
            key=${t.id || "fusion"}
            className=${"cp-btn cp-btn--sm " + (theme === t.id ? "cp-btn--primary" : "cp-btn--ghost")}
            aria-pressed=${theme === t.id}
            onClick=${() => dispatch({ type: "SET_THEME", theme: t.id })}
          >
            ${t.label}
          </button>
        `
      )}
    </div>
  `;
}

function Hero({ theme, dispatch }) {
  return html`
    <div className="site-hero">
      <h1 className="cp-glow">${SITE.title}</h1>
      <p>${SITE.subtitle}</p>
      <p className="site-call" lang=${SITE.call.lang}>
        ${SITE.call.text}
        <small>${SITE.call.translation}</small>
      </p>
      <${ThemeSwitch} theme=${theme} dispatch=${dispatch} />
    </div>
  `;
}

function Facts() {
  return html`
    <div className="cp-grid">
      ${SITE.facts.map(
        (f) => html`
          <div className="cp-stat" key=${f.label}>
            <div className="cp-stat__value">${f.value}</div>
            <div className="cp-stat__label">${f.label}</div>
          </div>
        `
      )}
    </div>
  `;
}

function DataRows({ items, title }) {
  return html`
    <div className="cp-data">
      ${items.map(
        (item) => html`
          <div className="cp-data__row" key=${item.label}>
            <span className="cp-data__label">${item.label}</span>
            <span className="cp-data__value">${item.value}</span>
          </div>
        `
      )}
    </div>
  `;
}

function ProgressDemo({ progress, dispatch }) {
  return html`
    <div className="cp-stack">
      <div
        className="cp-progress"
        role="progressbar"
        aria-valuenow=${progress}
        aria-valuemin=${0}
        aria-valuemax=${100}
      >
        <div className="cp-progress__fill" style=${{ width: progress + "%" }}></div>
      </div>
      <div className="cp-row">
        <button className="cp-btn cp-btn--primary" onClick=${() => dispatch({ type: "ADVANCE" })}>
          ADVANCE
        </button>
        <button className="cp-btn cp-btn--ghost" onClick=${() => dispatch({ type: "RESET" })}>
          RESET
        </button>
        <span className="cp-status cp-status--success">${progress}%</span>
      </div>
    </div>
  `;
}

function SealsAndTags() {
  return html`
    <div className="cp-stack">
      <div className="cp-row">
        ${SITE.seals.map(
          (s) => html`<span key=${s.char} className=${"cp-seal " + s.mod}>${s.char}</span>`
        )}
      </div>
      <div className="cp-row">
        ${SITE.members.map(
          (m) => html`<span key=${m.name} className=${"cp-tag " + m.tag}>${m.name}</span>`
        )}
      </div>
    </div>
  `;
}

function Alerts() {
  return html`
    <div className="cp-stack">
      <div className="cp-alert cp-alert--info">情報: このサイトは概念CSSの実演デモです。</div>
      <div className="cp-alert cp-alert--success">成功: テーマの保存と復元が動作しています。</div>
      <div className="cp-alert cp-alert--danger">警告: 写真素材は使用していません（方針による）。</div>
    </div>
  `;
}

function CreditsPanel() {
  return html`
    <div className="cp-panel cp-panel--scan">
      <div className="cp-panel__title">CREDITS</div>
      <${DataRows} items=${SITE.credits} />
    </div>
  `;
}

function Tabs({ tab, dispatch }) {
  const bodies = [
    "タブはreducerのSELECT_TABで切替わる。表示の状態はすべてdomain.jsのstateに集約。",
    "中国語フレーズにはlang=\"zh-Hans\"を付け、CSSの:lang(zh-Hans)フォントスタックを適用。",
    "テーマ切替は<html data-cp-theme>の付け替え。保存はEffect program経由。"
  ];
  return html`
    <div>
      <div className="cp-tabs" role="tablist">
        ${SITE.tabs.map(
          (label, i) => html`
            <button
              key=${label}
              role="tab"
              className="cp-tab"
              aria-selected=${tab === i}
              onClick=${() => dispatch({ type: "SELECT_TAB", index: i })}
            >
              ${label}
            </button>
          `
        )}
      </div>
      <div className="cp-panel cp-panel--brackets" role="tabpanel">
        <p>${bodies[tab]}</p>
      </div>
    </div>
  `;
}

function Phrases() {
  const p = SITE.phrases;
  const rows = [p.cheer, p.camera, p.invite, p.thrill];
  return html`
    <div className="cp-stack">
      ${rows.map(
        (r) => html`
          <div className="cp-panel" key=${r.text}>
            <p lang=${r.lang} style=${{ margin: "0 0 4px", fontSize: "1.15rem" }}>${r.text}</p>
            <p className="cp-muted" style=${{ margin: 0, fontSize: "0.8rem" }}>${r.translation}</p>
          </div>
        `
      )}
    </div>
  `;
}

function EffectDemos({ dispatch }) {
  return html`
    <div className="cp-row">
      <span className="cp-tag cp-tag--gold cp-flicker">FLICKER</span>
      <span className="cp-tag cp-tag--magenta cp-glitch">GLITCH</span>
      <span className="cp-tag cp-tag--cyan cp-glow cp-glow--hot">GLOW</span>
      <button className="cp-btn cp-btn--hot cp-btn--lg" onClick=${() => dispatch({ type: "OPEN_MODAL" })}>
        OPEN MODAL
      </button>
    </div>
  `;
}

function Modal({ open, dispatch }) {
  if (!open) return null;
  return html`
    <div className="cp-modal-backdrop" onClick=${() => dispatch({ type: "CLOSE_MODAL" })}>
      <div
        className="cp-modal"
        role="dialog"
        aria-modal="true"
        aria-label="デモモーダル"
        onClick=${(e) => e.stopPropagation()}
      >
        <h2>好戏开场了</h2>
        <p lang="zh-Hans">你愿意和我一起享受刺激吗？</p>
        <p className="cp-muted">モーダルもreducerのOPEN_MODAL / CLOSE_MODALのみで開閉する。</p>
        <div className="cp-modal__actions">
          <button className="cp-btn cp-btn--primary" onClick=${() => dispatch({ type: "CLOSE_MODAL" })}>
            CLOSE
          </button>
        </div>
      </div>
    </div>
  `;
}

function Colophon() {
  return html`
    <footer className="site-colophon">
      ${SITE.colophon.map((line, i) => html`<p key=${i}>${line}</p>`)}
    </footer>
  `;
}

// §5 App shell: domainのstate/reducerをuseReducerへ接続する唯一の場所。
// マッピング: state.theme → <html data-cp-theme> と ThemeSwitch
//            state.tab → Tabs / state.progress → ProgressDemo / state.modalOpen → Modal
// 副作用（data-cp-themeの付け替え・localStorage保存）はここでのみ行う。
function App() {
  const [state, baseDispatch] = useReducer(reducer, initialState);

  const dispatch = (action) => {
    baseDispatch(action);
    if (action.type === "SET_THEME") {
      document.documentElement.dataset.cpTheme = action.theme;
      Effect.runPromise(saveTheme(action.theme));
    }
  };

  useEffect(() => {
    Effect.runPromise(loadTheme).then((theme) => {
      if (theme !== state.theme) {
        dispatch({ type: "SET_THEME", theme });
      }
    });
  }, []);

  return html`
    <${Topbar} />
    <main className="site-main">
      <${Hero} theme=${state.theme} dispatch=${dispatch} />
      <section className="site-section">
        <h2>DATA</h2>
        <${Facts} />
      </section>
      <section className="site-section">
        <h2>PROGRESS</h2>
        <${ProgressDemo} progress=${state.progress} dispatch=${dispatch} />
      </section>
      <section className="site-section">
        <h2>SEALS / TAGS</h2>
        <${SealsAndTags} />
      </section>
      <section className="site-section">
        <h2>ALERTS</h2>
        <${Alerts} />
      </section>
      <section className="site-section">
        <h2>PHRASES</h2>
        <${Phrases} />
      </section>
      <section className="site-section">
        <h2>TABS</h2>
        <${Tabs} tab=${state.tab} dispatch=${dispatch} />
      </section>
      <section className="site-section">
        <h2>CREDITS</h2>
        <${CreditsPanel} />
      </section>
      <section className="site-section">
        <h2>EFFECTS</h2>
        <${EffectDemos} dispatch=${dispatch} />
      </section>
      <${Colophon} />
    </main>
    <${Modal} open=${state.modalOpen} dispatch=${dispatch} />
  `;
}

createRoot(document.getElementById("root")).render(html`<${App} />`);
