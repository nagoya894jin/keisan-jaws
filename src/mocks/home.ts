export const tools = [
  {
    id: "furusato",
    layout: "large" as const,
    tag: "ふるさと納税",
    audience: "会社員・フリーランス",
    title: "ふるさと納税 上限額シミュレーター",
    description:
      "年収と家族構成を選ぶだけ。自己負担2,000円に収まる寄附の上限額を、令和8年分の税制で計算します。",
    points: ["寄附できる上限額", "実際の自己負担", "年収別の早見表"],
    href: "/furusato/",
    cta: "上限額を計算する",
    icon: "ri-gift-line",
    image: `${import.meta.env.BASE_URL}images/furusato.jpg`,
  },
  {
    id: "medical",
    layout: "large" as const,
    tag: "医療費控除",
    audience: "医療費が多かった人",
    title: "医療費控除 いくら戻る？シミュレーター",
    description:
      "1年間に払った医療費と年収を入れるだけ。戻ってくる所得税と、翌年度に安くなる住民税をまとめて計算します。",
    points: ["戻る所得税", "安くなる住民税", "対象になる医療費"],
    href: "/medical/",
    cta: "戻る金額を計算する",
    icon: "ri-hospital-line",
    image: `${import.meta.env.BASE_URL}images/medical.jpg`,
  },
  {
    id: "tax",
    layout: "large" as const,
    tag: "確定申告・節税",
    audience: "副業・フリーランス",
    title: "税金＆青色申告 節税シミュレーター",
    description:
      "本業の年収と副業の売上を入れるだけ。白色申告と青色申告（65万円控除）の手取り差を、その場で概算できます。",
    points: ["手取り額と税金合計", "白色 vs 青色の比較", "年間の節税額"],
    href: "/tax/",
    cta: "今すぐ計算する",
    icon: "ri-file-text-line",
    image: `${import.meta.env.BASE_URL}images/tax.jpg`,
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
    href: "/salary/",
    cta: "今すぐ計算する",
    icon: "ri-arrow-left-right-line",
    image: `${import.meta.env.BASE_URL}images/career.jpg`,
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
    href: "/dx/",
    cta: "今すぐ計算する",
    icon: "ri-building-2-line",
    image: `${import.meta.env.BASE_URL}images/dx.jpg`,
  },
  {
    id: "wall",
    layout: "large" as const,
    tag: "扶養・働き損",
    audience: "パート・時短",
    title: "年収の壁 手取り＆働き損チェッカー",
    description:
      "見込み年収と働き方を選ぶだけ。119万・130万・178万の壁のどこにいるか、社会保険に入ると手取りがどう変わるかをその場で確認できます。",
    points: ["壁までの残り年収", "社会保険の加入判定", "扶養内の手取り"],
    href: "/wall/",
    cta: "今すぐチェックする",
    icon: "ri-barricade-line",
    image: `${import.meta.env.BASE_URL}images/wall.jpg`,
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
    href: "/ideco-nisa/",
    cta: "今すぐ試算する",
    icon: "ri-plant-line",
    image: `${import.meta.env.BASE_URL}images/ideco-nisa.jpg`,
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
    href: "/unemployment/",
    cta: "今すぐ計算する",
    icon: "ri-hand-coin-line",
    image: `${import.meta.env.BASE_URL}images/tax.jpg`,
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