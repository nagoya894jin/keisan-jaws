export const tools = [
  {
    id: "tax",
    layout: "large" as const,
    tag: "確定申告・節税",
    audience: "副業・フリーランス",
    title: "税金＆青色申告 節税シミュレーター",
    description:
      "本業の年収と副業の売上を入れるだけ。白色申告と青色申告（65万円控除）の手取り差を、その場で概算できます。",
    points: ["手取り額と税金合計", "白色 vs 青色の比較", "年間の節税額"],
    href: "/tax-simulator",
    cta: "今すぐ計算する",
    icon: "ri-file-text-line",
    image:
      "https://readdy.ai/api/search-image?query=Clean%20modern%203D%20illustration%20of%20a%20stack%20of%20tax%20return%20documents%20with%20a%20blue%20calculator%20and%20one%20large%20golden%20yen%20coin%2C%20deep%20navy%20papers%20with%20light%20blue%20text%20lines%2C%20a%20small%20emerald%20green%20accent%20bar%2C%20plain%20very%20light%20silver%20background%2C%20soft%20studio%20lighting%2C%20clearly%20recognizable%20finance%20objects%20centered%2C%20generous%20empty%20space%2C%20no%20text&width=900&height=640&seq=jaws-tool-tax-01&orientation=landscape&nocache=true",
  },
  {
    id: "career",
    layout: "large" as const,
    tag: "転職・年収",
    audience: "転職検討中",
    title: "今の年収 vs 転職後の手取り リアル比較",
    description:
      "提示年収が上がっても、手取りは思ったほど増えないことも。現在と転職後の年収を並べて、手取りベースで比較できます。",
    points: ["手取りの差額（月額も）", "所得税・住民税の内訳", "5年間の累計差"],
    href: "/career-simulator",
    cta: "今すぐ計算する",
    icon: "ri-arrow-left-right-line",
    image:
      "https://readdy.ai/api/search-image?query=Clean%20modern%203D%20illustration%20comparing%20two%20salary%20columns%2C%20a%20shorter%20deep%20navy%20column%20and%20a%20taller%20bright%20blue%20column%20with%20an%20emerald%20green%20upward%20arrow%20and%20a%20small%20golden%20yen%20coin%2C%20plain%20very%20light%20silver%20background%2C%20soft%20shadows%2C%20clearly%20recognizable%20salary%20growth%20concept%2C%20centered%20composition%2C%20generous%20empty%20space%2C%20no%20text&width=900&height=640&seq=jaws-tool-career-02&orientation=landscape&nocache=true",
  },
  {
    id: "dx",
    layout: "wide" as const,
    tag: "法人DX・業務改善",
    audience: "中小企業向け",
    title: "バックオフィスDX ムダ時間＆コスト試算ツール",
    description:
      "経理・請求書・勤怠などの手作業を、いま何時間・いくら使っているのか。ツール導入でどれだけ戻ってくるかを試算します。",
    points: ["年間のムダ時間", "削減できる人件費", "投資回収までの月数"],
    href: "/dx-simulator",
    cta: "今すぐ計算する",
    icon: "ri-building-2-line",
    image:
      "https://readdy.ai/api/search-image?query=Clean%20modern%203D%20illustration%20of%20an%20office%20desk%20being%20automated%2C%20a%20small%20laptop%20with%20a%20gear%20icon%2C%20a%20round%20clock%20face%20and%20an%20emerald%20green%20arrow%20looping%20around%20them%2C%20deep%20navy%20and%20bright%20blue%20tones%2C%20plain%20very%20light%20silver%20background%2C%20soft%20studio%20shadows%2C%20clearly%20recognizable%20business%20automation%20concept%2C%20airy%20composition%2C%20no%20text&width=900&height=640&seq=jaws-tool-dx-03&orientation=landscape&nocache=true",
  },
  {
    id: "wall",
    layout: "large" as const,
    tag: "扶養・働き損",
    audience: "パート・時短",
    title: "年収の壁 手取り＆働き損チェッカー",
    description:
      "見込み年収と働き方を選ぶだけ。100万・103万・106万・130万の壁のどこにいるか、社会保険に入ると手取りがどう変わるかをその場で確認できます。",
    points: ["壁までの残り年収", "社会保険の加入判定", "扶養内の手取り"],
    href: "/wall",
    cta: "今すぐチェックする",
    icon: "ri-barricade-line",
    image:
      "https://readdy.ai/api/search-image?query=Clean%20modern%203D%20illustration%20of%20a%20low%20light%20grey%20wall%20with%20a%20large%20golden%20yen%20coin%20balanced%20on%20the%20top%20edge%2C%20a%20small%20emerald%20green%20upward%20arrow%20beside%20it%2C%20deep%20navy%20and%20light%20blue%20accents%2C%20plain%20very%20light%20silver%20background%2C%20soft%20studio%20lighting%2C%20clearly%20recognizable%20income%20threshold%20concept%2C%20centered%20composition%2C%20generous%20empty%20space%2C%20no%20text&width=900&height=640&seq=jaws-tool-wall-04&orientation=landscape",
  },
  {
    id: "ideco-nisa",
    layout: "large" as const,
    tag: "iDeCo・新NISA",
    audience: "資産形成・節税",
    title: "iDeCo・新NISA 節税＆将来資産シミュレーター",
    description:
      "毎月の掛金と想定利回りを入れるだけ。年間の節税額と60歳時点の資産額を、複利込みでその場で試算できます。",
    points: ["年間の節税額", "60歳時の資産額", "元本と運用益の内訳"],
    href: "/ideco-nisa",
    cta: "今すぐ試算する",
    icon: "ri-plant-line",
    image:
      "https://readdy.ai/api/search-image?query=Clean%20modern%203D%20illustration%20of%20a%20small%20green%20seedling%20growing%20from%20a%20stack%20of%20golden%20yen%20coins%2C%20a%20few%20more%20coin%20stacks%20of%20increasing%20height%20beside%20it%2C%20deep%20navy%20and%20bright%20blue%20accents%2C%20plain%20very%20light%20silver%20background%2C%20soft%20studio%20shadows%2C%20clearly%20recognizable%20long%20term%20investing%20concept%2C%20airy%20centered%20composition%2C%20no%20text&width=900&height=640&seq=jaws-tool-ideco-05&orientation=landscape",
  },
  {
    id: "unemployment",
    layout: "wide" as const,
    tag: "失業保険・雇用保険",
    audience: "退職・転職検討中",
    title: "失業保険「いつから・いくらもらえる？」シミュレーター",
    description:
      "退職時の年齢・離職前の月給・雇用保険の加入期間・退職理由を選ぶだけで、基本手当日額と所定給付日数、受給総額、受給開始までのスケジュールを試算します。",
    points: ["基本手当日額", "所定給付日数", "受給までのスケジュール"],
    href: "/unemployment",
    cta: "今すぐ計算する",
    icon: "ri-hand-coin-line",
    image:
      "https://readdy.ai/api/search-image?query=Clean%20modern%203D%20illustration%20of%20an%20open%20hand%20receiving%20a%20large%20golden%20yen%20coin%2C%20a%20simple%20document%20folder%20and%20a%20round%20calendar%20icon%20floating%20beside%20it%2C%20deep%20navy%20and%20light%20blue%20accents%2C%20plain%20very%20light%20silver%20background%2C%20soft%20studio%20lighting%2C%20clearly%20recognizable%20unemployment%20benefit%20concept%2C%20centered%20composition%2C%20generous%20empty%20space%2C%20no%20text&width=900&height=640&seq=jaws-tool-unemployment-06&orientation=landscape",
  },
];

export const features = [
  {
    icon: "ri-user-forbid-line",
    title: "登録不要で30秒完結",
    body: "メールアドレスもクレジットカードも不要。開いたその場でスライダーを動かすだけで、結果がすぐに表示されます。",
    meta: "入力はブラウザ内だけで処理",
  },
  {
    icon: "ri-book-open-line",
    title: "最新制度に基づく概算",
    body: "給与所得控除や累進税率、青色申告特別控除などの公開情報をもとに、2026年時点の制度を前提に試算します。",
    meta: "税制・料金の改定を都度反映",
  },
  {
    icon: "ri-smartphone-line",
    title: "スマホでも見やすい設計",
    body: "通勤中や商談のすきま時間でも、片手で操作できる画面設計。数字は大きく、比較は色分けでひと目でわかります。",
    meta: "タップしやすい操作部品",
  },
];

export const steps = [
  {
    no: "01",
    title: "ツールを選ぶ",
    body: "税金・手取り・年収の壁・資産形成・法人DXから、いま知りたい数字に近いものを選びます。",
  },
  {
    no: "02",
    title: "数字を入れる",
    body: "年収や売上、作業時間などをスライダーで動かすだけ。入力は自動で保存されません。",
  },
  {
    no: "03",
    title: "結果を比べる",
    body: "手取りや削減額を比較して、次に取るべき行動をその場で判断できます。",
  },
];