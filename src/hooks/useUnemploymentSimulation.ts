import { useCallback, useMemo, useState } from "react";

export type AgeBand = "under30" | "age30" | "age45" | "age60";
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
  age30: "30〜44歳",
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

/** 基本手当日額の上限（年齢区分別の目安） */
const DAILY_CAP: Record<AgeBand, number> = {
  under30: 7095,
  age30: 7880,
  age45: 8710,
  age60: 7424,
};

const MIN_DAILY = 2300;

/** 賃金日額に応じた給付率（50〜80%） */
function benefitRateOf(dailyWage: number): number {
  if (dailyWage <= 5010) return 0.8;
  if (dailyWage <= 12330) {
    return 0.8 - (0.3 * (dailyWage - 5010)) / (12330 - 5010);
  }
  return 0.5;
}

const SELF_DAYS: Record<InsuredBand, number> = {
  under1: 0,
  oneToFive: 90,
  fiveToTen: 90,
  tenToTwenty: 120,
  over20: 150,
};

const COMPANY_DAYS: Record<AgeBand, Record<InsuredBand, number>> = {
  under30: {
    under1: 90,
    oneToFive: 90,
    fiveToTen: 120,
    tenToTwenty: 180,
    over20: 240,
  },
  age30: {
    under1: 90,
    oneToFive: 90,
    fiveToTen: 150,
    tenToTwenty: 180,
    over20: 240,
  },
  age45: {
    under1: 90,
    oneToFive: 90,
    fiveToTen: 180,
    tenToTwenty: 240,
    over20: 270,
  },
  age60: {
    under1: 90,
    oneToFive: 90,
    fiveToTen: 150,
    tenToTwenty: 180,
    over20: 210,
  },
};

function benefitDaysOf(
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
    const rawRate = benefitRateOf(dailyWage);
    const rawBenefit = dailyWage * rawRate;
    const cap = DAILY_CAP[input.ageBand];
    const capped = rawBenefit > cap;
    const dailyBenefit = Math.max(MIN_DAILY, Math.round(Math.min(rawBenefit, cap)));

    const benefitDays = benefitDaysOf(input.ageBand, input.insuredBand, input.reason);
    const waitingDays = 7;
    const restrictionDays = input.reason === "self" ? 60 : 0;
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
        ? Math.round(totalBenefit * 0.7 * 0.6)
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