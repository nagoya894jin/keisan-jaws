// ビルド後に、ページごとのHTMLを作る（直接開いても404にならず、検索結果にも正しい題名が出るように）
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const SITE = "https://nagoya894jin.github.io/keisan-jaws/";
const html = readFileSync("out/index.html", "utf8");
const pages = {
  tax: ["副業・フリーランスの税金と手取り計算｜青色申告の節税額がわかる【令和8年対応】計算JAWS",
    "副業やフリーランスの税金・手取りと、青色申告（65万円控除）にしたときの節税額を30秒で計算。令和8年度税制改正の基礎控除最大104万円に対応。登録不要・無料。"],
  salary: ["転職後の手取り計算｜年収アップで手取りはいくら増える？【令和8年対応】計算JAWS",
    "いまの年収と転職後の年収から、社会保険料・所得税・住民税を引いた手取りの差を計算。令和8年度税制改正に対応。登録不要・無料。"],
  dx: ["バックオフィスDXの削減コスト試算｜勤怠・経費・請求書の手作業を時間と金額に 計算JAWS",
    "従業員数と手作業の業務を選ぶだけで、クラウド化で減らせる時間と人件費を試算。登録不要・無料。"],
  wall: ["2026年最新『年収の壁』手取り＆働き損チェッカー｜計算JAWS",
    "登録不要・30秒で完了。パート・アルバイトの社会保険と税金の壁を一発シミュレーション。"],
  "ideco-nisa": ["iDeCo・新NISA 節税額＆将来資産シミュレーター｜計算JAWS",
    "毎月の積立額を入れるだけ。所得税・住民税の節税インパクトと将来の運用益をグラフで見える化。"],
  unemployment: ["失業保険（基本手当）総額シミュレーター｜計算JAWS",
    "退職前の月給と勤続年数を入れるだけ。受給総額・日額・給付日数をパッと試算。"],
};
const build = (title, desc, url) => html
  // Search Consoleの所有権確認タグはトップページだけに置く
  .replace(/\s*<meta name="google-site-verification"[^>]*>/, "")
  .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
  .replace(/(name="description"\s+content=")[^"]*/, `$1${desc}`)
  .replace(/((?:property="og|name="twitter):title"\s+content=")[^"]*/g, `$1${title}`)
  .replace(/((?:property="og|name="twitter):description"\s+content=")[^"]*/g, `$1${desc}`)
  .replace(/(rel="canonical" href=")[^"]*/, `$1${url}`);
for (const [path, [title, desc]] of Object.entries(pages)) {
  mkdirSync(`out/${path}`, { recursive: true });
  writeFileSync(`out/${path}/index.html`, build(title, desc, `${SITE}${path}/`));
}
writeFileSync("out/404.html", build("ページが見つかりません｜計算JAWS", "ページが見つかりません。", SITE)
  .replace("</title>", '</title>\n    <meta name="robots" content="noindex" />'));
writeFileSync("out/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", ...Object.keys(pages).map((p) => `${p}/`)].map((p) => `  <url><loc>${SITE}${p}</loc></url>\n`).join("")}</urlset>\n`);
