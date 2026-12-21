import { useCallback, useMemo, useState } from "react";

export type AgeBand = "under30" | "age30" | "age35" | "age45" | "age60";
export type InsuredBand = "under1" | "oneToFive" | "fiveToTen" | "tenToTwenty" | "over20";
export type LeaveReason = "self" | "company";

export interface UnemploymentInput {
  ageBand: AgeBand;
  monthlyWage: number;
  insuredBand: InsuredBand;
  reason: LeaveReason;
}

export interface UnemploymentSummary {
  dailyWage: number;
  benefitRate: number;
  dailyBenefit: number;
  benefitDays: number;
  totalBenefit: number;
  monthlyBenefit: number;
  waitingDays: number;
  restrictionDays: number;
  totalPeriodDays: number;
  reemploymentAllowance: number;
  meetsRequirement: boolean;
  capped: boolean;
  ageLabel: string;
  insuredLabel: string;
  reasonLabel: string;
}

export const AGE_BAND_LABEL: Record<AgeBand, string> = {
  under30: "29歳以下",
  age30: "30〜34歳",
  age35: "35〜44歳",
  age45: "45〜59歳",
  age60: "60〜64歳",
};

export const INSURED_BAND_LABEL: Record<InsuredBand, string> = {
  under1: "1年未満",
  oneToFive: "1〜5年未満",
  fiveToTen: "5〜10年未満",
  tenToTwenty: "10〜20年未満",
  over20: "20年以上",
};

export const REASON_LABEL: Record<LeaveReason, string> = {
  self: "自己都合",
  company: "会社都合",
};

const INITIAL_INPUT: UnemploymentInput = {
  ageBand: "age30",
  monthlyWage: 300000,
  insuredBand: "fiveToTen",
  reason: "self",
};

/** 基本手当日額の上限（令和8年8月1日から） */
export const DAILY_CAP: Record<AgeBand, number> = {
  under30: 7450,
  age30: 8270,
  age35: 8270,
  age45: 9110,
  age60: 7830,
};

const MIN_DAILY = 2562;

/** 基本手当日額（上限をかける前。令和8年8月1日からの計算式） */
export function rawBenefitOf(w: number, ageBand: AgeBand): number {
  if (w < 5480) return w * 0.8;
  if (ageBand === "age60") {
    if (w > 12120) return w * 0.45;
    return Math.min(0.8 * w - 0.35 * ((w - 5480) / 6640) * w, 0.05 * w + 4848);
  }
  if (w > 13490) return w * 0.5;
  return 0.8 * w - 0.3 * ((w - 5480) / 8010) * w;
}

/** 再就職手当の計算に使う日額の上限 */
const REEMPLOYMENT_CAP = { under60: 6745, age60: 5454 };

const SELF_DAYS: Record<InsuredBand, number> = {
  under1: 0,
  oneToFive: 90,
  fiveToTen: 90,
  tenToTwenty: 120,
  over20: 150,
};

/** 会社都合（特定受給資格者）の所定給付日数 */
const days = (a: number, b: number, c: number, d: number, e: number): Record<InsuredBand, number> => ({
  under1: a,
  oneToFive: b,
  fiveToTen: c,
  tenToTwenty: d,
  over20: e,
});
const COMPANY_DAYS: Record<AgeBand, Record<InsuredBand, number>> = {
  under30: days(90, 90, 120, 180, 180), // 30歳未満で20年以上は制度上の区分なし
  age30: days(90, 120, 180, 210, 240),
  age35: days(90, 150, 180, 240, 270),
  age45: days(90, 180, 240, 270, 330),
  age60: days(90, 150, 180, 210, 240),
};

export function benefitDaysOf(
  ageBand: AgeBand,
  insuredBand: InsuredBand,
  reason: LeaveReason,
): number {
  if (reason === "company") return COMPANY_DAYS[ageBand][insuredBand];
  return SELF_DAYS[insuredBand];
}

export function useUnemploymentSimulation() {
  const [input, setInput] = useState<UnemploymentInput>(INITIAL_INPUT);

  const update = useCallback((patch: Partial<UnemploymentInput>) => {
    setInput((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => setInput(INITIAL_INPUT), []);

  const summary = useMemo<UnemploymentSummary>(() => {
    const dailyWage = Math.round(input.monthlyWage / 30);
    const rawBenefit = rawBenefitOf(dailyWage, input.ageBand);
    const rawRate = rawBenefit / dailyWage;
    const cap = DAILY_CAP[input.ageBand];
    const capped = rawBenefit > cap;
    const dailyBenefit = Math.max(MIN_DAILY, Math.floor(Math.min(rawBenefit, cap)));

    const benefitDays = benefitDaysOf(input.ageBand, input.insuredBand, input.reason);
    const waitingDays = 7;
    const restrictionDays = input.reason === "self" ? 30 : 0;
    const meetsRequirement = benefitDays > 0;
    const totalBenefit = meetsRequirement ? dailyBenefit * benefitDays : 0;

    return {
      dailyWage,
      benefitRate: rawRate,
      dailyBenefit,
      benefitDays,
      totalBenefit,
      monthlyBenefit: meetsRequirement ? dailyBenefit * 30 : 0,
      waitingDays,
      restrictionDays,
      totalPeriodDays: waitingDays + restrictionDays + benefitDays,
      reemploymentAllowance: meetsRequirement
        ? // 給付日数を3分の2残して就職した場合（支給率70%）
          Math.floor(
            Math.min(dailyBenefit, REEMPLOYMENT_CAP[input.ageBand === "age60" ? "age60" : "under60"]) *
              Math.ceil((benefitDays * 2) / 3) *
              0.7,
          )
        : 0,
      meetsRequirement,
      capped,
      ageLabel: AGE_BAND_LABEL[input.ageBand],
      insuredLabel: INSURED_BAND_LABEL[input.insuredBand],
      reasonLabel: REASON_LABEL[input.reason],
    };
  }, [input]);

  return { input, update, reset, summary };
}