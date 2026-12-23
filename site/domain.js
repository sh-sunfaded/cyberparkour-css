// §1 DOMAIN: このサイトのコンテンツの単一データ源。差し替えはここだけを編集する。
// §2 状態機械: 純粋reducer（副作用ゼロ。UIはdispatchのみ）。
// このファイルはimportを持たないので、nodeでもそのまま検査できる。

export const SITE = {
  title: "CYBER PARKOUR",
  subtitle: "中華×サイバー×ロック 概念CSS",
  call: {
    text: "你准备好了吗？好戏开场了",
    lang: "zh-Hans",
    translation: "準備はいいか？ショータイムだ（イントロの呼び込み。訳は二次情報）"
  },
  facts: [
    { label: "BPM", value: "160" },
    { label: "時間", value: "4:03" },
    { label: "品番", value: "LACM-24545" },
    { label: "発売", value: "2024-09-11" }
  ],
  credits: [
    { label: "作詞", value: "下地悠" },
    { label: "作曲", value: "GAK" },
    { label: "編曲", value: "GAK-amazuti-" },
    { label: "Mix", value: "岸本泰明" }
  ],
  phrases: {
    cheer: { text: "快点快点", lang: "zh-Hans", translation: "早く早く（サビ前の合いの手）" },
    camera: { text: "一、二、三、茄子", lang: "zh-Hans", translation: "ハイ、チーズ（サビ後の掛け声）" },
    invite: { text: "邀您进入网络奇幻世界", lang: "zh-Hans", translation: "ファンタジーな電脳世界へようこそ（Cメロ）" },
    thrill: { text: "你愿意和我一起享受刺激吗？", lang: "zh-Hans", translation: "私と一緒にスリルを楽しんでみませんか（Cメロの誘い。訳は二次情報）" }
  },
  themes: [
    { id: "", label: "融合" },
    { id: "asahi", label: "あさひ" },
    { id: "fuyuko", label: "冬優子" },
    { id: "aia", label: "愛依" }
  ],
  members: [
    { name: "芹沢あさひ", tag: "cp-tag--vermilion" },
    { name: "黛冬優子", tag: "cp-tag--teal" },
    { name: "和泉愛依", tag: "cp-tag--violet" }
  ],
  seals: [
    { char: "電", mod: "" },
    { char: "音", mod: "cp-seal--cyan" },
    { char: "疾", mod: "cp-seal--violet" },
    { char: "迷", mod: "cp-seal--gold" }
  ],
  tabs: ["例 1", "例 2", "例 3"],
  stats: [
    { value: "160", label: "BPM" },
    { value: "3", label: "メンバー" },
    { value: "04:03", label: "収録時間" }
  ],
  colophon: [
    "奥付: 曲はストレイライト「Cyber Parkour」（THE IDOLM@STER SHINY COLORS ECHOES 05、LACM-24545、2024-09-11、Lantis）。作詞 下地悠／作曲 GAK／編曲 GAK-amazuti-。",
    "配色は StyleKit「Cyber Chinese」のトークンと、ECHOES 05 ジャケット等の実測値（8x8ブロック平均の近似）による。組版は中日両立のため、言語属性別のフォントスタック・行間1.7・CJK本文の字間なし・偽イタリック禁止を採る。",
    "中国語フレーズの訳はピクシブ百科事典経由の二次情報。写真は使用していない。React・effect・htmはCDN（esm.sh・unpkg）から読み込む無ビルド構成。本ページは概念検証用の非公式デモであり、各権利は権利者に帰属する。"
  ]
};

export const initialState = { theme: "", tab: 0, progress: 12, modalOpen: false };

export function reducer(state, action) {
  switch (action.type) {
    case "SET_THEME":
      return { ...state, theme: action.theme };
    case "SELECT_TAB":
      return { ...state, tab: action.index };
    case "ADVANCE":
      return { ...state, progress: Math.min(100, state.progress + 11) };
    case "RESET":
      return { ...state, progress: 12 };
    case "OPEN_MODAL":
      return { ...state, modalOpen: true };
    case "CLOSE_MODAL":
      return { ...state, modalOpen: false };
    default:
      return state;
  }
}

// 保存値の検証に使う。SITE.themesにないテーマ名は既定へ落とす。
export function isTheme(value) {
  return SITE.themes.some((t) => t.id === value);
}
