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

export interface SimResult {
  takeHome: number;
  incomeTax: number;
  residentTax: number;
  socialInsurance: number;
  totalTax: number;
  taxableIncome: number;
  blueDeduction: number;
  personalDeduction: number;
}

export const BLUE_DEDUCTION_65 = 650000;
export const BLUE_DEDUCTION_10 = 100000;
export const SPOUSE_DEDUCTION = 380000;
export const DEPENDENT_DEDUCTION = 380000;

export const FILING_DEDUCTION: Record<FilingType, number> = {
  white: 0,
  blue10: BLUE_DEDUCTION_10,
  blue65: BLUE_DEDUCTION_65,
};

const BASIC_DEDUCTION = 480000;
const RECONSTRUCTION_RATE = 1.021;
const NATIONAL_PENSION = 203760;

const yenFormatter = new Intl.NumberFormat("ja-JP");

export const formatYen = (value: number): string =>
  `${yenFormatter.format(Math.round(value))}円`;

export const formatMan = (value: number): string => {
  const man = value / 10000;
  return `${yenFormatter.format(Math.round(man))}万円`;
};

/** 給与所得控除（国税庁の速算表を簡略化） */
export function salaryIncomeDeduction(income: number): number {
  if (income <= 0) return 0;
  let deduction = 1950000;
  if (income <= 1625000) deduction = 550000;
  else if (income <= 1800000) deduction = income * 0.4 - 100000;
  else if (income <= 3600000) deduction = income * 0.3 + 80000;
  else if (income <= 6600000) deduction = income * 0.2 + 440000;
  else if (income <= 8500000) deduction = income * 0.1 + 1100000;
  return Math.min(deduction, income);
}

const BRACKETS = [
  { limit: 1950000, rate: 0.05, deduct: 0 },
  { limit: 3300000, rate: 0.1, deduct: 97500 },
  { limit: 6950000, rate: 0.2, deduct: 427500 },
  { limit: 9000000, rate: 0.23, deduct: 636000 },
  { limit: 18000000, rate: 0.33, deduct: 1536000 },
  { limit: 40000000, rate: 0.4, deduct: 2796000 },
  { limit: Number.POSITIVE_INFINITY, rate: 0.45, deduct: 4796000 },
];

/** 所得税（復興特別所得税を含まない速算） */
export function incomeTaxOf(taxable: number): number {
  if (taxable <= 0) return 0;
  const bracket =
    BRACKETS.find((b) => taxable <= b.limit) ?? BRACKETS[BRACKETS.length - 1];
  return Math.max(0, taxable * bracket.rate - bracket.deduct);
}

/**
 * 手取り・税金の概算。
 * filing に応じて青色申告特別控除（65万円／10万円）を適用します。
 */
export function simulate(input: SimInput, filing: FilingType): SimResult {
  const blueDeduction = FILING_DEDUCTION[filing];
  const { workStyle, mainIncome, sideRevenue, expenses } = input;

  let businessIncome = 0;
  let socialInsurance = 0;
  let grossCash = 0;

  if (workStyle === "employee") {
    const salaryProfit = Math.max(
      0,
      mainIncome - salaryIncomeDeduction(mainIncome),
    );
    const sideProfit = Math.max(0, sideRevenue - expenses - blueDeduction);
    businessIncome = salaryProfit + sideProfit;
    socialInsurance = Math.round(mainIncome * 0.15);
    grossCash = mainIncome + sideRevenue - expenses;
  } else {
    const soleProprietorProfit = Math.max(
      0,
      mainIncome + sideRevenue - expenses - blueDeduction,
    );
    businessIncome = soleProprietorProfit;
    socialInsurance = Math.round(NATIONAL_PENSION + soleProprietorProfit * 0.09);
    grossCash = mainIncome + sideRevenue - expenses;
  }

  const personalDeduction =
    (input.hasSpouse ? SPOUSE_DEDUCTION : 0) + input.dependents * DEPENDENT_DEDUCTION;

  const taxableIncome = Math.max(
    0,
    businessIncome - BASIC_DEDUCTION - socialInsurance - personalDeduction,
  );
  const incomeTax = Math.round(incomeTaxOf(taxableIncome) * RECONSTRUCTION_RATE);
  const residentTax = Math.round(taxableIncome * 0.1 + 5000);
  const totalTax = incomeTax + residentTax;
  const takeHome = Math.max(
    0,
    Math.round(grossCash - socialInsurance - totalTax),
  );

  return {
    takeHome,
    incomeTax,
    residentTax,
    socialInsurance,
    totalTax,
    taxableIncome: Math.round(taxableIncome),
    blueDeduction,
    personalDeduction,
  };
}

export const FILING_OPTIONS: { id: FilingType; label: string; note: string }[] = [
  {
    id: "white",
    label: "白色申告",
    note: "帳簿は簡易でOK。特別控除はなし",
  },
  {
    id: "blue10",
    label: "青色申告（10万円控除）",
    note: "簡易な帳簿づけ＋確定申告書の提出",
  },
  {
    id: "blue65",
    label: "青色申告（65万円控除）",
    note: "複式簿記＋e-Taxが条件",
  },
];