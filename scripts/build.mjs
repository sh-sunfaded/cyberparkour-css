// src/cyberpunk.css から dist/ を生成する。依存なし (Node 18+)。
//   node scripts/build.mjs          dist/ を書き出す
//   node scripts/build.mjs --check  dist/ が最新か確かめる (違えば終了コード 1)
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcPath = join(root, "src", "cyberpunk.css");
const distDir = join(root, "dist");
const check = process.argv.includes("--check");

const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const source = await readFile(srcPath, "utf8");

/** 空白とコメントを落とす。文字列の中身には手を入れない前提 (src 側で文字列は単純な記号だけ使う)。 */
function minify(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{};:,>~])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

const banner = `/*! ${pkg.name} v${pkg.version} | ${pkg.license} */`;
const outputs = {
  "cyberpunk.css": `${source.trimEnd()}\n`,
  "cyberpunk.min.css": `${banner}\n${minify(source)}\n`,
};

if (check) {
  let stale = false;
  for (const [name, text] of Object.entries(outputs)) {
    const current = await readFile(join(distDir, name), "utf8").catch(() => "");
    if (current !== text) {
      console.error(`dist/${name} が src/cyberpunk.css と一致しない。npm run build を実行すること。`);
      stale = true;
    }
  }
  if (stale) process.exit(1);
  console.log("dist/ は最新。");
} else {
  await mkdir(distDir, { recursive: true });
  for (const [name, text] of Object.entries(outputs)) {
    await writeFile(join(distDir, name), text);
    console.log(`wrote dist/${name} (${Buffer.byteLength(text)} bytes)`);
  }
}
