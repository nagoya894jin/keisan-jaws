import { useCallback, useMemo, useState } from "react";
import { salaryTakeHome } from "@/utils/tax";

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

  const { socialInsurance, incomeTax, residentTax, takeHome } = salaryTakeHome(
    gross,
    monthlySalary,
    bonusPerPayment,
    bonusCount,
    ageOver40,
  );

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

/** 手取りを毎月 monthlyUp 円増やすのに必要な額面年収（1万円単位で切り上げ） */
export function requiredSalary(input: CareerInput, monthlyUp: number): number {
  const takeHomeOf = (gross: number) => buildBreakdown(gross, input.bonusMonths, input.ageOver40).takeHome;
  const target = takeHomeOf(input.currentSalary) + monthlyUp * 12;
  let gross = Math.ceil(input.currentSalary / 10000) * 10000;
  while (takeHomeOf(gross) < target) gross += 10000;
  return gross;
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