// ビルド後に、ページごとのHTMLを作る（直接開いても404にならず、検索結果にも正しい題名が出るように）
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
const SITE = "https://nagoya894jin.github.io/keisan-jaws/";
const html = readFileSync("out/index.html", "utf8");
// 題名と説明は src/page-meta.json にまとめてある（画面を移動したときの題名と共通）
const pages = JSON.parse(readFileSync("src/page-meta.json", "utf8"));
const build = (title, desc, url) => html
  // Search Consoleの所有権確認タグはトップページだけに置く
  .replace(/\s*<meta name="google-site-verification"[^>]*>/, "")
  .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
  .replace(/(name="description"\s+content=")[^"]*/, `$1${desc}`)
  .replace(/(property="og:title"\s+content=")[^"]*/g, `$1${title}`)
  .replace(/(property="og:description"\s+content=")[^"]*/g, `$1${desc}`)
  .replace(/(rel="canonical" href="|property="og:url" content=")[^"]*/g, `$1${url}`);
for (const [path, [title, desc]] of Object.entries(pages)) {
  mkdirSync(`out/${path}`, { recursive: true });
  // シェア画像はページごとに public/ogp-○○.jpg を使う
  const image = `ogp-${path}.jpg`;
  if (!existsSync(`out/${image}`)) throw new Error(`public/${image} がありません`);
  writeFileSync(`out/${path}/index.html`, build(title, desc, `${SITE}${path}/`)
    .replace(/((?:property="og|name="twitter):image" content=")[^"]*/g, `$1${SITE}${image}`));
}
writeFileSync("out/404.html", build("ページが見つかりません｜計算JAWS", "ページが見つかりません。", SITE)
  .replace("</title>", '</title>\n    <meta name="robots" content="noindex" />'));
writeFileSync("out/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", ...Object.keys(pages).map((p) => `${p}/`)].map((p) => `  <url><loc>${SITE}${p}</loc></url>\n`).join("")}</urlset>\n`);
