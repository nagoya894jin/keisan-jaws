import { useCallback, useMemo, useState } from "react";
import { salaryIncomeDeduction } from "@/utils/tax";

export type WorkerType = "employee" | "selfEmployed" | "publicServant";

export interface NisaInput {
  age: number;
  annualIncome: number;
  workerType: WorkerType;
  idecoMonthly: number;
  nisaMonthly: number;
  returnRate: number;
}

export interface NisaMilestone {
  year: number;
  age: number;
  contributed: number;
  ideco: number;
  nisa: number;
  total: number;
  gain: number;
}

export interface NisaSummary {
  years: number;
  marginalRate: number;
  annualSaving: number;
  cumulativeSaving: number;
  idecoAnnual: number;
  nisaAnnual: number;
  idecoPrincipal: number;
  idecoValue: number;
  nisaPrincipal: number;
  nisaValue: number;
  totalPrincipal: number;
  totalValue: number;
  totalGain: number;
  taxFreeBenefit: number;
  totalBenefit: number;
  milestones: NisaMilestone[];
}

/** iDeCoの月額掛金の上限（企業年金なしの会社員／公務員／自営業） */
export const IDECO_LIMITS: Record<WorkerType, number> = {
  employee: 23000,
  selfEmployed: 68000,
  publicServant: 20000,
};

export const WORKER_OPTIONS: { value: WorkerType; label: string; note: string }[] = [
  { value: "employee", label: "会社員", note: "上限 月2.3万円" },
  { value: "selfEmployed", label: "自営業・フリーランス", note: "上限 月6.8万円" },
  { value: "publicServant", label: "公務員", note: "上限 月2.0万円" },
];

const INITIAL_INPUT: NisaInput = {
  age: 35,
  annualIncome: 5000000,
  workerType: "employee",
  idecoMonthly: 20000,
  nisaMonthly: 30000,
  returnRate: 5,
};

const TAX_FREE_RATE = 0.20315;
const BASIC_DEDUCTION = 480000;
const SOCIAL_RATE = 0.15;

const MARGINAL_BRACKETS = [
  { limit: 1950000, rate: 0.05 },
  { limit: 3300000, rate: 0.1 },
  { limit: 6950000, rate: 0.2 },
  { limit: 9000000, rate: 0.23 },
  { limit: 18000000, rate: 0.33 },
  { limit: 40000000, rate: 0.4 },
  { limit: Number.POSITIVE_INFINITY, rate: 0.45 },
];

function marginalRateOf(income: number, workerType: WorkerType): number {
  const socialInsurance = income * SOCIAL_RATE;
  const incomeBase =
    workerType === "selfEmployed" ? income : income - salaryIncomeDeduction(income);
  const taxable = Math.max(0, incomeBase - BASIC_DEDUCTION - socialInsurance);
  const bracket = MARGINAL_BRACKETS.find((b) => taxable <= b.limit) ?? MARGINAL_BRACKETS[0];
  return bracket.rate;
}

function futureValue(monthly: number, years: number, rate: number): number {
  const months = Math.round(years * 12);
  if (months <= 0) return 0;
  const monthlyRate = rate / 100 / 12;
  if (monthlyRate <= 0) return monthly * months;
  return monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
}

export function useNisaSimulation() {
  const [input, setInput] = useState<NisaInput>(INITIAL_INPUT);

  const update = useCallback((patch: Partial<NisaInput>) => {
    setInput((prev) => {
      const next = { ...prev, ...patch };
      // 働き方を変えたときは、その区分の掛金上限に収める
      if (patch.workerType) {
        next.idecoMonthly = Math.min(prev.idecoMonthly, IDECO_LIMITS[patch.workerType]);
      }
      return next;
    });
  }, []);

  const reset = useCallback(() => setInput(INITIAL_INPUT), []);

  const summary = useMemo<NisaSummary>(() => {
    // iDeCoは60歳までが拠出期間。60歳時点の資産をゴールにします。
    const years = Math.max(1, 60 - input.age);
    const marginalRate = marginalRateOf(input.annualIncome, input.workerType);
    const idecoAnnual = input.idecoMonthly * 12;
    const nisaAnnual = input.nisaMonthly * 12;
    const annualSaving = Math.round(idecoAnnual * (marginalRate + 0.1));

    const idecoValue = futureValue(input.idecoMonthly, years, input.returnRate);
    const nisaValue = futureValue(input.nisaMonthly, years, input.returnRate);
    const idecoPrincipal = idecoAnnual * years;
    const nisaPrincipal = nisaAnnual * years;
    const totalPrincipal = idecoPrincipal + nisaPrincipal;
    const totalValue = idecoValue + nisaValue;
    const totalGain = Math.max(0, totalValue - totalPrincipal);
    const nisaGain = Math.max(0, nisaValue - nisaPrincipal);
    const cumSaving = annualSaving * years;
    const taxFreeBenefit = Math.round(nisaGain * TAX_FREE_RATE);

    const milestones: NisaMilestone[] = [];
    for (let year = 5; year <= years; year += 5) {
      const ideco = futureValue(input.idecoMonthly, year, input.returnRate);
      const nisa = futureValue(input.nisaMonthly, year, input.returnRate);
      const contributed = (input.idecoMonthly + input.nisaMonthly) * 12 * year;
      milestones.push({
        year,
        age: input.age + year,
        contributed,
        ideco,
        nisa,
        total: ideco + nisa,
        gain: Math.max(0, ideco + nisa - contributed),
      });
    }
    if (milestones.length === 0 || milestones[milestones.length - 1].year !== years) {
      milestones.push({
        year: years,
        age: input.age + years,
        contributed: (input.idecoMonthly + input.nisaMonthly) * 12 * years,
        ideco: idecoValue,
        nisa: nisaValue,
        total: totalValue,
        gain: totalGain,
      });
    }

    return {
      years,
      marginalRate,
      annualSaving,
      cumulativeSaving: cumSaving,
      idecoAnnual,
      nisaAnnual,
      idecoPrincipal,
      idecoValue,
      nisaPrincipal,
      nisaValue,
      totalPrincipal,
      totalValue,
      totalGain,
      taxFreeBenefit,
      totalBenefit: cumSaving + taxFreeBenefit,
      milestones,
    };
  }, [input]);

  return { input, update, reset, summary };
}