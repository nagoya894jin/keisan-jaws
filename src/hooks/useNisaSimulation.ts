import { useCallback, useMemo, useState } from "react";
import { calcTaxes, nationalHealthInsurance, salaryIncomeDeduction } from "@/utils/tax";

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
  residentRate: number;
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

/** iDeCoの月額掛金の上限（2026年12月分の掛金から）。会社員は企業年金なし、公務員は共済の掛金相当8,000円を差し引いた額 */
export const IDECO_LIMITS: Record<WorkerType, number> = {
  employee: 62000,
  selfEmployed: 75000,
  publicServant: 54000,
};

export const WORKER_OPTIONS: { value: WorkerType; label: string; note: string }[] = [
  { value: "employee", label: "会社員", note: "上限 月6.2万円" },
  { value: "selfEmployed", label: "自営業・フリーランス", note: "上限 月7.5万円" },
  { value: "publicServant", label: "公務員", note: "上限 月5.4万円" },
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
const NATIONAL_PENSION = 17920 * 12;
/** 新NISAの生涯の非課税保有限度額 */
export const NISA_LIFETIME = 18000000;

const MARGINAL_BRACKETS = [
  { limit: 1950000, rate: 0.05 },
  { limit: 3300000, rate: 0.1 },
  { limit: 6950000, rate: 0.2 },
  { limit: 9000000, rate: 0.23 },
  { limit: 18000000, rate: 0.33 },
  { limit: 40000000, rate: 0.4 },
  { limit: Number.POSITIVE_INFINITY, rate: 0.45 },
];

/** 掛金を差し引く前の課税所得から、所得税・住民税それぞれの税率を出す */
export function marginalRatesOf(income: number, workerType: WorkerType) {
  const self = workerType === "selfEmployed";
  const total = self ? income : income - salaryIncomeDeduction(income);
  const social = self ? NATIONAL_PENSION + nationalHealthInsurance(income) : income * 0.15;
  const { taxableIncome, taxableResident } = calcTaxes(total, social);
  const bracket = MARGINAL_BRACKETS.find((b) => taxableIncome < b.limit);
  return {
    // 税金がかかっていない人は、控除しても減る税金がない
    income: taxableIncome > 0 && bracket ? bracket.rate : 0,
    resident: taxableResident > 0 ? 0.1 : 0,
  };
}

/** 毎月積み立てて、元本が上限に達したら積立を止めて運用だけ続ける */
export function futureValue(monthly: number, years: number, rate: number, cap = Infinity) {
  let value = 0;
  let principal = 0;
  for (let m = 0; m < Math.round(years * 12); m += 1) {
    const add = Math.min(monthly, cap - principal);
    value = value * (1 + rate / 100 / 12) + add;
    principal += add;
  }
  return { value, principal };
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
    const rates = marginalRatesOf(input.annualIncome, input.workerType);
    const marginalRate = rates.income;
    const idecoAnnual = input.idecoMonthly * 12;
    const nisaAnnual = input.nisaMonthly * 12;
    const annualSaving = Math.round(idecoAnnual * (marginalRate + rates.resident));

    const idecoAll = futureValue(input.idecoMonthly, years, input.returnRate);
    const nisaAll = futureValue(input.nisaMonthly, years, input.returnRate, NISA_LIFETIME);
    const { value: idecoValue, principal: idecoPrincipal } = idecoAll;
    const { value: nisaValue, principal: nisaPrincipal } = nisaAll;
    const totalPrincipal = idecoPrincipal + nisaPrincipal;
    const totalValue = idecoValue + nisaValue;
    const totalGain = Math.max(0, totalValue - totalPrincipal);
    const nisaGain = Math.max(0, nisaValue - nisaPrincipal);
    const cumSaving = annualSaving * years;
    const taxFreeBenefit = Math.round(nisaGain * TAX_FREE_RATE);

    const milestones: NisaMilestone[] = [];
    for (let year = 5; year <= years; year += 5) {
      const i = futureValue(input.idecoMonthly, year, input.returnRate);
      const n = futureValue(input.nisaMonthly, year, input.returnRate, NISA_LIFETIME);
      const ideco = i.value;
      const nisa = n.value;
      const contributed = i.principal + n.principal;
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
        contributed: totalPrincipal,
        ideco: idecoValue,
        nisa: nisaValue,
        total: totalValue,
        gain: totalGain,
      });
    }

    return {
      years,
      marginalRate,
      residentRate: rates.resident,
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