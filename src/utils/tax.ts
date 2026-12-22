/* 計算JAWS 計算ロジック。金額はすべて「円」。
   対象：令和8年（2026年）分の所得税、令和9年度の住民税（令和8年中の所得にかかるもの） */
export type WorkStyle = "employee" | "freelance";
export type FilingType = "white" | "blue10" | "blue65";

export interface SimInput {
  workStyle: WorkStyle;
  mainIncome: number;
  sideRevenue: number;
  expenses: number;
  filing: FilingType;
  hasSpouse: boolean;
  dependents: number;
}

export interface TaxResult {
  incomeTax: number;
  residentTax: number;
  totalTax: number;
  /** 所得税の課税所得 */
  taxableIncome: number;
  /** 住民税の課税所得 */
  taxableResident: number;
}

export interface SimResult extends TaxResult {
  takeHome: number;
  socialInsurance: number;
  /** 国民健康保険料の目安（フリーランスのみ） */
  healthInsurance: number;
  /** 売上−経費 */
  profit: number;
}

const MAN = 10000;

export const FILING_DEDUCTION: Record<FilingType, number> = {
  white: 0,
  blue10: 10 * MAN,
  blue65: 65 * MAN,
};

const yenFormatter = new Intl.NumberFormat("ja-JP");

export const formatYen = (value: number): string =>
  `${yenFormatter.format(Math.round(value))}円`;

export const formatMan = (value: number): string =>
  `${yenFormatter.format(Math.round(value / MAN))}万円`;

const floorTo = (n: number, unit: number) => Math.floor((n + 1e-6) / unit) * unit;

/** 給与所得控除（令和8・9年分）。最低保障額74万円 */
export function salaryIncomeDeduction(income: number): number {
  let deduction = 195 * MAN;
  if (income <= 220 * MAN) deduction = 74 * MAN;
  else if (income <= 360 * MAN) deduction = income * 0.3 + 8 * MAN;
  else if (income <= 660 * MAN) deduction = income * 0.2 + 44 * MAN;
  else if (income <= 850 * MAN) deduction = income * 0.1 + 110 * MAN;
  return Math.max(0, Math.min(deduction, income));
}

/** 基礎控除（所得税・令和8年分） */
export function basicDeductionIncomeTax(total: number): number {
  if (total <= 489 * MAN) return 104 * MAN;
  if (total <= 655 * MAN) return 67 * MAN;
  if (total <= 2350 * MAN) return 62 * MAN;
  if (total <= 2400 * MAN) return 48 * MAN;
  if (total <= 2450 * MAN) return 32 * MAN;
  if (total <= 2500 * MAN) return 16 * MAN;
  return 0;
}

/** 基礎控除（住民税）。43万円のまま据え置き */
export function basicDeductionResident(total: number): number {
  if (total <= 2400 * MAN) return 43 * MAN;
  if (total <= 2450 * MAN) return 29 * MAN;
  if (total <= 2500 * MAN) return 15 * MAN;
  return 0;
}

/** 配偶者控除。本人の合計所得が900万円を超えると減り、1,000万円超で0 */
export function spouseDeduction(total: number) {
  if (total <= 900 * MAN) return { income: 38 * MAN, resident: 33 * MAN, gap: 5 * MAN };
  if (total <= 950 * MAN) return { income: 26 * MAN, resident: 22 * MAN, gap: 4 * MAN };
  if (total <= 1000 * MAN) return { income: 13 * MAN, resident: 11 * MAN, gap: 2 * MAN };
  return { income: 0, resident: 0, gap: 0 };
}

const BRACKETS = [
  { limit: 195 * MAN, rate: 0.05, deduct: 0 },
  { limit: 330 * MAN, rate: 0.1, deduct: 97500 },
  { limit: 695 * MAN, rate: 0.2, deduct: 427500 },
  { limit: 900 * MAN, rate: 0.23, deduct: 636000 },
  { limit: 1800 * MAN, rate: 0.33, deduct: 1536000 },
  { limit: 4000 * MAN, rate: 0.4, deduct: 2796000 },
  { limit: Number.POSITIVE_INFINITY, rate: 0.45, deduct: 4796000 },
];

/** 所得税（復興特別所得税2.1%を含む。100円未満切り捨て） */
export function incomeTaxOf(taxable: number): number {
  const b = BRACKETS.find((x) => taxable < x.limit) ?? BRACKETS[BRACKETS.length - 1];
  return Math.max(0, floorTo((taxable * b.rate - b.deduct) * 1.021, 100));
}

/** 合計所得と控除から、所得税と住民税を出す */
export function calcTaxes(
  total: number,
  social: number,
  hasSpouse = false,
  dependents = 0,
  /** 配偶者特別控除・勤労学生控除など、金額で渡す控除 */
  extra = { income: 0, resident: 0, gap: 0 },
): TaxResult {
  const spouse = hasSpouse ? spouseDeduction(total) : { income: 0, resident: 0, gap: 0 };
  // 扶養控除は1人あたり、所得税38万円・住民税33万円
  const taxableIncome = floorTo(
    Math.max(0, total - basicDeductionIncomeTax(total) - social - spouse.income - extra.income - dependents * 38 * MAN),
    1000,
  );
  const taxableResident = floorTo(
    Math.max(0, total - basicDeductionResident(total) - social - spouse.resident - extra.resident - dependents * 33 * MAN),
    1000,
  );

  // 住民税の非課税ライン（大都市などの基準）
  const family = dependents + (hasSpouse ? 1 : 0);
  const flatLimit = family ? 35 * MAN * (family + 1) + 31 * MAN : 45 * MAN;
  const rateLimit = family ? 35 * MAN * (family + 1) + 42 * MAN : 45 * MAN;

  let proportional = 0;
  if (total > rateLimit) {
    // 調整控除：所得税と住民税の控除額の差をならす減額
    let adjustment = 0;
    if (total <= 2500 * MAN) {
      const gap = 5 * MAN + spouse.gap + extra.gap + dependents * 5 * MAN;
      adjustment =
        taxableResident <= 200 * MAN
          ? Math.min(gap, taxableResident) * 0.05
          : Math.max((gap - (taxableResident - 200 * MAN)) * 0.05, 2500);
    }
    proportional = floorTo(Math.max(0, taxableResident * 0.1 - adjustment), 100);
  }

  const incomeTax = incomeTaxOf(taxableIncome);
  const residentTax = proportional + (total > flatLimit ? 5000 : 0);
  return { incomeTax, residentTax, totalTax: incomeTax + residentTax, taxableIncome, taxableResident };
}

/** 国民年金：令和8年度 月17,920円 */
export const NATIONAL_PENSION = 17920 * 12;

/** 国民健康保険の目安（40歳未満・単身）。料率は市区町村で変わる */
export function nationalHealthInsurance(income: number): number {
  const fixed = income <= 43 * MAN ? 7 * MAN * 0.3 : 7 * MAN;
  return Math.min(96 * MAN, Math.round(Math.max(0, income - 43 * MAN) * 0.105 + fixed));
}

/** 案A：手取り・税金の概算 */
export function simulate(input: SimInput, filing: FilingType): SimResult {
  const employee = input.workStyle === "employee";
  const salary = employee ? input.mainIncome : 0;
  const profit = Math.max(0, input.sideRevenue - input.expenses);
  // 青色申告特別控除は利益の額が上限
  const business = Math.max(0, profit - FILING_DEDUCTION[filing]);
  const total = Math.floor(salary - salaryIncomeDeduction(salary) + 1e-6) + business;
  const healthInsurance = employee ? 0 : nationalHealthInsurance(business);
  const socialInsurance = employee ? Math.round(salary * 0.15) : NATIONAL_PENSION + healthInsurance;
  const taxes = calcTaxes(total, socialInsurance, input.hasSpouse, input.dependents);

  return {
    ...taxes,
    profit,
    healthInsurance,
    socialInsurance,
    takeHome: salary + profit - socialInsurance - taxes.totalTax,
  };
}

/** 案B：会社員の手取り。協会けんぽの全国平均・一般の事業（令和8年度）の本人負担分 */
const RATE = { health: 0.0495, child: 0.00115, care: 0.0081, pension: 0.0915, employment: 0.005 };

export function salaryTakeHome(
  gross: number,
  monthlySalary: number,
  bonusPerPayment: number,
  bonusCount: number,
  care: boolean,
) {
  const healthBase =
    Math.min(monthlySalary, 139 * MAN) * 12 + Math.min(bonusPerPayment * bonusCount, 573 * MAN);
  const pensionBase =
    Math.min(monthlySalary, 65 * MAN) * 12 + Math.min(bonusPerPayment, 150 * MAN) * bonusCount;
  const socialInsurance = Math.round(
    healthBase * (RATE.health + RATE.child + (care ? RATE.care : 0)) +
      pensionBase * RATE.pension +
      gross * RATE.employment,
  );
  const total = Math.floor(gross - salaryIncomeDeduction(gross) + 1e-6);
  const taxes = calcTaxes(total, socialInsurance);
  return { ...taxes, socialInsurance, takeHome: gross - socialInsurance - taxes.totalTax };
}

export const FILING_OPTIONS: { id: FilingType; label: string; note: string }[] = [
  { id: "white", label: "白色申告", note: "帳簿は簡易でOK。特別控除はなし" },
  { id: "blue10", label: "青色申告（10万円控除）", note: "簡易な帳簿づけ＋確定申告書の提出" },
  { id: "blue65", label: "青色申告（65万円控除）", note: "複式簿記＋e-Taxが条件" },
];
