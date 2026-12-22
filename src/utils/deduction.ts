/* ふるさと納税の上限額と、医療費控除で戻る税金。金額はすべて「円」 */
import {
  basicDeductionIncomeTax,
  calcTaxes,
  incomeTaxOf,
  NATIONAL_PENSION,
  nationalHealthInsurance,
  salaryIncomeDeduction,
  spouseDeduction,
  type WorkStyle,
} from "./tax.ts";

const MAN = 10000;

export interface Person {
  workStyle: WorkStyle;
  /** 会社員は年収、フリーランスは所得（売上−経費−青色申告特別控除） */
  income: number;
  /** 配偶者控除の対象になる配偶者がいるか */
  hasSpouse: boolean;
  /** 扶養している16〜18歳・23歳以上の人数（1人38万円） */
  dependents: number;
  /** 扶養している19〜22歳の人数（1人63万円） */
  students: number;
  /** iDeCoなど、そのほかの所得控除 */
  otherDeduction: number;
}

/** 所得から税金を出す。extraDeduction は追加で引く所得控除（医療費控除など） */
export function taxOf(p: Person, extraDeduction = 0) {
  const employee = p.workStyle === "employee";
  const total = employee
    ? Math.floor(p.income - salaryIncomeDeduction(p.income) + 1e-6)
    : p.income;
  const social = employee
    ? Math.round(p.income * 0.15)
    : NATIONAL_PENSION + nationalHealthInsurance(p.income);
  const others = p.otherDeduction + extraDeduction;
  const taxes = calcTaxes(total, social, p.hasSpouse, p.dependents + p.students, {
    // 19〜22歳は、一般の扶養控除（38万円・33万円）への上乗せ分
    income: others + p.students * 25 * MAN,
    resident: others + p.students * 12 * MAN,
    gap: p.students * 13 * MAN,
  });
  return { ...taxes, total, social };
}

export interface FurusatoResult {
  /** 上限額（1,000円未満切り捨て） */
  limit: number;
  /** 住民税の所得割額 */
  incomeLevy: number;
  /** 上限まで寄附したときの自己負担 */
  burden: number;
  incomeTaxCut: number;
  residentTaxCut: number;
}

/** 特例分の割合を決める所得税率。住民税の課税所得から、人的控除の差を引いた額で判定する */
function rateForSpecial(p: Person, total: number, taxableResident: number): number {
  const gap =
    5 * MAN +
    Math.max(0, basicDeductionIncomeTax(total) - 48 * MAN) +
    (p.hasSpouse ? spouseDeduction(total).gap : 0) +
    p.dependents * 5 * MAN +
    p.students * 18 * MAN;
  const base = taxableResident - gap;
  if (base < 0) return 0;
  if (base <= 195 * MAN) return 0.05;
  if (base <= 330 * MAN) return 0.1;
  if (base <= 695 * MAN) return 0.2;
  if (base <= 900 * MAN) return 0.23;
  if (base <= 1800 * MAN) return 0.33;
  if (base <= 4000 * MAN) return 0.4;
  return 0.45;
}

/** 2026年中の寄附。上限 ＝ 所得割額×20% ÷（90%−所得税率×1.021）＋2,000円 */
export function furusatoLimit(p: Person): FurusatoResult {
  const tax = taxOf(p);
  // 均等割など5,000円を除いた分が所得割
  const incomeLevy = Math.max(0, tax.residentTax - 5000);
  if (incomeLevy === 0) {
    return { limit: 0, incomeLevy: 0, burden: 0, incomeTaxCut: 0, residentTaxCut: 0 };
  }
  const special = 0.9 - rateForSpecial(p, tax.total, tax.taxableResident) * 1.021;
  const limit = Math.floor(((incomeLevy * 0.2) / special + 2000) / 1000) * 1000;
  const deductible = limit - 2000;
  const incomeTaxCut = tax.incomeTax - incomeTaxOf(Math.max(0, tax.taxableIncome - deductible));
  const residentTaxCut = Math.round(
    deductible * 0.1 + Math.min(deductible * special, incomeLevy * 0.2),
  );
  return { limit, incomeLevy, burden: limit - incomeTaxCut - residentTaxCut, incomeTaxCut, residentTaxCut };
}

export interface MedicalResult {
  /** 医療費控除の額 */
  deduction: number;
  /** 引かれる足切り額（10万円か、所得の5%の少ないほう） */
  threshold: number;
  incomeTaxCut: number;
  residentTaxCut: number;
  totalCut: number;
}

/** 医療費控除。paid=払った医療費、reimbursed=保険金などで戻った額 */
export function medicalRefund(p: Person, paid: number, reimbursed: number): MedicalResult {
  const before = taxOf(p);
  const threshold = Math.min(10 * MAN, Math.floor(before.total * 0.05));
  const deduction = Math.min(200 * MAN, Math.max(0, paid - reimbursed - threshold));
  const after = taxOf(p, deduction);
  const incomeTaxCut = before.incomeTax - after.incomeTax;
  const residentTaxCut = before.residentTax - after.residentTax;
  return { deduction, threshold, incomeTaxCut, residentTaxCut, totalCut: incomeTaxCut + residentTaxCut };
}
