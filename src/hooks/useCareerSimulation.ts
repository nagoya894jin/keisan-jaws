import { useCallback, useMemo, useState } from "react";
import { incomeTaxOf, salaryIncomeDeduction } from "@/utils/tax";

export type BonusMonths = 0 | 2 | 4;

export interface CareerInput {
  currentSalary: number;
  offerSalary: number;
  ageOver40: boolean;
  bonusMonths: BonusMonths;
}

export interface CareerBreakdown {
  gross: number;
  monthlySalary: number;
  bonusPerPayment: number;
  bonusCount: number;
  socialInsurance: number;
  incomeTax: number;
  residentTax: number;
  deductions: number;
  takeHome: number;
  takeHomeMonthly: number;
  netRate: number;
}

export interface CareerSummary {
  current: CareerBreakdown;
  offer: CareerBreakdown;
  diff: number;
  monthlyDiff: number;
  grossDiff: number;
  fiveYearDiff: number;
  diffRate: number;
}

const INITIAL_INPUT: CareerInput = {
  currentSalary: 4500000,
  offerSalary: 5500000,
  ageOver40: false,
  bonusMonths: 0,
};

const BASIC_DEDUCTION = 480000;
const RECONSTRUCTION_RATE = 1.021;

/** 社会保険料の料率（本人負担分の目安） */
const HEALTH_RATE = 0.0495;
const CARE_RATE = 0.008; // 40歳以上のみ（介護保険料）
const PENSION_RATE = 0.0915;
const EMPLOYMENT_RATE = 0.006;

/** 標準報酬の上限（賞与の割合で保険料が変わるポイント） */
const PENSION_MONTHLY_CAP = 650000;
const PENSION_BONUS_CAP = 1500000;
const HEALTH_MONTHLY_CAP = 1390000;
const HEALTH_BONUS_CAP = 5730000;

function buildBreakdown(
  gross: number,
  bonusMonths: BonusMonths,
  ageOver40: boolean,
): CareerBreakdown {
  const bonusCount = bonusMonths > 0 ? 2 : 0;
  const months = 12 + bonusMonths;
  const monthlySalary = gross / months;
  const bonusTotal = monthlySalary * bonusMonths;
  const bonusPerPayment = bonusCount > 0 ? bonusTotal / bonusCount : 0;

  const healthRate = HEALTH_RATE + (ageOver40 ? CARE_RATE : 0);
  const healthBase =
    Math.min(monthlySalary, HEALTH_MONTHLY_CAP) * 12 +
    Math.min(bonusPerPayment, HEALTH_BONUS_CAP) * bonusCount;
  const pensionBase =
    Math.min(monthlySalary, PENSION_MONTHLY_CAP) * 12 +
    Math.min(bonusPerPayment, PENSION_BONUS_CAP) * bonusCount;

  const socialInsurance = Math.round(
    healthBase * healthRate + pensionBase * PENSION_RATE + gross * EMPLOYMENT_RATE,
  );

  const taxable = Math.max(
    0,
    gross - salaryIncomeDeduction(gross) - socialInsurance - BASIC_DEDUCTION,
  );
  const incomeTax = Math.round(incomeTaxOf(taxable) * RECONSTRUCTION_RATE);
  const residentTax = Math.round(taxable * 0.1 + 5000);
  const takeHome = Math.max(0, Math.round(gross - socialInsurance - incomeTax - residentTax));

  return {
    gross,
    monthlySalary: Math.round(monthlySalary),
    bonusPerPayment: Math.round(bonusPerPayment),
    bonusCount,
    socialInsurance,
    incomeTax,
    residentTax,
    deductions: Math.round(gross - takeHome),
    takeHome,
    takeHomeMonthly: Math.round(takeHome / 12),
    netRate: gross > 0 ? (takeHome / gross) * 100 : 0,
  };
}

export function useCareerSimulation() {
  const [input, setInput] = useState<CareerInput>(INITIAL_INPUT);

  const update = useCallback((patch: Partial<CareerInput>) => {
    setInput((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => setInput(INITIAL_INPUT), []);

  const summary = useMemo<CareerSummary>(() => {
    const current = buildBreakdown(input.currentSalary, input.bonusMonths, input.ageOver40);
    const offer = buildBreakdown(input.offerSalary, input.bonusMonths, input.ageOver40);
    const diff = offer.takeHome - current.takeHome;
    const grossDiff = input.offerSalary - input.currentSalary;

    return {
      current,
      offer,
      diff,
      monthlyDiff: Math.round(diff / 12),
      grossDiff,
      fiveYearDiff: diff * 5,
      diffRate: current.takeHome > 0 ? (diff / current.takeHome) * 100 : 0,
    };
  }, [input]);

  return { input, update, reset, summary };
}