const TOOL = {
  tax: { to: "/tax/", label: "税金＆青色申告シミュレーター", icon: "ri-file-text-line" },
  furusato: { to: "/furusato/", label: "ふるさと納税 上限額シミュレーター", icon: "ri-gift-line" },
  medical: { to: "/medical/", label: "医療費控除シミュレーター", icon: "ri-hospital-line" },
  salary: { to: "/salary/", label: "転職後の手取り比較", icon: "ri-arrow-left-right-line" },
  wall: { to: "/wall/", label: "年収の壁チェッカー", icon: "ri-barricade-line" },
  nisa: { to: "/ideco-nisa/", label: "iDeCo・新NISAシミュレーター", icon: "ri-plant-line" },
  unemployment: { to: "/unemployment/", label: "失業保険シミュレーター", icon: "ri-hand-coin-line" },
};

/** 各ページの計算が終わった人に、次にすすめるツール */
export const nextTools = {
  tax: [
    { ...TOOL.furusato, question: "ふるさと納税は、いくらまでできる？" },
    { ...TOOL.nisa, question: "iDeCoなら、税金はあといくら減る？" },
  ],
  furusato: [
    { ...TOOL.medical, question: "医療費が多かった年、いくら戻る？" },
    { ...TOOL.nisa, question: "iDeCoなら、税金はあといくら減る？" },
  ],
  medical: [
    { ...TOOL.furusato, question: "ふるさと納税は、いくらまでできる？" },
    { ...TOOL.tax, question: "副業の税金も、一緒に確かめる？" },
  ],
  salary: [
    { ...TOOL.unemployment, question: "辞めてから探すと、いくらもらえる？" },
    { ...TOOL.nisa, question: "増えた手取りを積み立てると？" },
  ],
  dx: [
    { ...TOOL.tax, question: "個人事業の税金は、いくらになる？" },
    { ...TOOL.wall, question: "パートの人は、いくらまで働ける？" },
  ],
  wall: [
    { ...TOOL.salary, question: "正社員になると、手取りはいくら？" },
    { ...TOOL.nisa, question: "月1万円の積立で、いくら貯まる？" },
  ],
  nisa: [
    { ...TOOL.furusato, question: "ふるさと納税は、いくらまでできる？" },
    { ...TOOL.salary, question: "転職したら、手取りはいくら増える？" },
  ],
  unemployment: [
    { ...TOOL.salary, question: "次の会社の手取りは、いくらになる？" },
    { ...TOOL.wall, question: "パートで働くなら、いくらまで？" },
  ],
};
