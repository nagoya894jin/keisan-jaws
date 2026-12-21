import { useCallback, useMemo, useState } from "react";
import { incomeTaxOf, salaryIncomeDeduction } from "@/utils/tax";

export interface WallInput {
  /** 現在の見込み年収（円） */
  annualIncome: number;
  /** 勤務先の従業員数が51人以上か */
  largeCompany: boolean;
  /** 週の所定労働時間が20時間以上か */
  overTwentyHours: boolean;
  /** 学生かどうか（106万円の加入要件から外れる） */
  isStudent: boolean;
  /** 配偶者の年収目安（円） */
  spouseIncome: number;
}

export interface WallTakeHome {
  gross: number;
  socialInsurance: number;
  incomeTax: number;
  residentTax: number;
  takeHome: number;
  monthlyTakeHome: number;
  insured: boolean;
}

export type WallStatus = "safe" | "warning" | "insured";

export interface WallTrendRow {
  gross: number;
  label: string;
  takeHome: number;
  insured: boolean;
  isCurrent: boolean;
}

export interface WallRow {
  wall: number;
  label: string;
  description: string;
  reached: boolean;
  remaining: number;
}

export interface WallSummary {
  current: WallTakeHome;
  insured: boolean;
  status: WallStatus;
  applicableWall: number;
  applicableWallLabel: string;
  gapToWall: number;
  lossAmount: number;
  before: WallTakeHome;
  after: WallTakeHome;
  trend: WallTrendRow[];
  walls: WallRow[];
  spouseDeduction: number;
  taxTotal: number;
}

const INITIAL_INPUT: WallInput = {
  annualIncome: 1200000,
  largeCompany: true,
  overTwentyHours: false,
  isStudent: false,
  spouseIncome: 0,
};

const BASIC_DEDUCTION = 480000;
const RESIDENT_BASIC = 430000;
const RECONSTRUCTION_RATE = 1.021;
const SOCIAL_RATE = 0.15;
const STUDENT_DEDUCTION = 270000;
const SPOUSE_DEDUCTION = 380000;
const WALL_106 = 1060000;
const WALL_130 = 1300000;
const TREND_STEP = 10000;

function spouseDeductionOf(spouseIncome: number): number {
  if (spouseIncome <= 0) return 0;
  if (spouseIncome >= 2010000) return 0;
  if (spouseIncome <= 1030000) return SPOUSE_DEDUCTION;
  const ratio = (spouseIncome - 1030000) / (2010000 - 1030000);
  return Math.max(0, Math.round((SPOUSE_DEDUCTION * (1 - ratio)) / 10000) * 10000);
}

function calcTakeHome(
  gross: number,
  insured: boolean,
  isStudent: boolean,
  spouseIncome: number,
): WallTakeHome {
  const spouseDeduction = spouseDeductionOf(spouseIncome);
  const studentDeduction = isStudent ? STUDENT_DEDUCTION : 0;
  const employmentDeduction = salaryIncomeDeduction(gross);
  const socialInsurance = insured ? Math.round(gross * SOCIAL_RATE) : 0;

  const taxable = Math.max(
    0,
    gross -
      employmentDeduction -
      BASIC_DEDUCTION -
      socialInsurance -
      studentDeduction -
      spouseDeduction,
  );
  const residentTaxable = Math.max(
    0,
    gross -
      employmentDeduction -
      RESIDENT_BASIC -
      socialInsurance -
      studentDeduction -
      spouseDeduction,
  );

  const incomeTax = Math.round(incomeTaxOf(taxable) * RECONSTRUCTION_RATE);
  const residentTax = gross > 1000000 ? Math.round(residentTaxable * 0.1 + 5000) : 0;
  const takeHome = Math.max(0, Math.round(gross - socialInsurance - incomeTax - residentTax));

  return {
    gross,
    socialInsurance,
    incomeTax,
    residentTax,
    takeHome,
    monthlyTakeHome: Math.round(takeHome / 12),
    insured,
  };
}

function isInsured(gross: number, input: WallInput): boolean {
  if (input.isStudent) {
    // 学生は106万円の加入要件から外れるため、130万円の扶養判定のみ
    return gross >= WALL_130;
  }
  if (input.largeCompany && input.overTwentyHours && gross >= WALL_106) return true;
  return gross >= WALL_130;
}

function applicableWallOf(input: WallInput): number {
  if (input.isStudent) return WALL_130;
  if (input.largeCompany && input.overTwentyHours) return WALL_106;
  return WALL_130;
}

const WALL_ROWS: { wall: number; label: string; description: string }[] = [
  { wall: 1000000, label: "100万円", description: "住民税がかかり始める目安" },
  { wall: 1030000, label: "103万円", description: "所得税の扶養から外れるライン" },
  { wall: 1060000, label: "106万円", description: "51人以上の職場・週20時間以上で社会保険" },
  { wall: 1300000, label: "130万円", description: "社会保険の扶養から外れるライン" },
  { wall: 1500000, label: "150万円", description: "配偶者特別控除が減り始めるライン" },
];

export function useWallSimulation() {
  const [input, setInput] = useState<WallInput>(INITIAL_INPUT);

  const update = useCallback((patch: Partial<WallInput>) => {
    setInput((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => setInput(INITIAL_INPUT), []);

  const summary = useMemo<WallSummary>(() => {
    const gross = input.annualIncome;
    const insured = isInsured(gross, input);
    const current = calcTakeHome(gross, insured, input.isStudent, input.spouseIncome);

    const applicableWall = applicableWallOf(input);
    const wallLabel = applicableWall === WALL_106 ? "106万円" : "130万円";

    const before = calcTakeHome(
      applicableWall - TREND_STEP,
      isInsured(applicableWall - TREND_STEP, input),
      input.isStudent,
      input.spouseIncome,
    );
    const after = calcTakeHome(
      applicableWall + TREND_STEP,
      isInsured(applicableWall + TREND_STEP, input),
      input.isStudent,
      input.spouseIncome,
    );
    const lossAmount = Math.max(0, before.takeHome - after.takeHome);
    const gapToWall = applicableWall - gross;

    let status: WallStatus = "safe";
    if (gross >= applicableWall) status = "insured";
    else if (lossAmount > 0) status = "warning";

    const levels = Array.from(
      new Set([
        WALL_ROWS[0].wall,
        WALL_ROWS[1].wall,
        WALL_106,
        WALL_130,
        WALL_ROWS[4].wall,
        gross,
      ]),
    ).sort((a, b) => a - b);

    const trend: WallTrendRow[] = levels.map((level) => {
      const rowInsured = isInsured(level, input);
      const data = calcTakeHome(level, rowInsured, input.isStudent, input.spouseIncome);
      return {
        gross: level,
        label: `${Math.round(level / 10000).toLocaleString("ja-JP")}万円`,
        takeHome: data.takeHome,
        insured: rowInsured,
        isCurrent: level === gross,
      };
    });

    const walls: WallRow[] = WALL_ROWS.map((row) => ({
      ...row,
      reached: gross >= row.wall,
      remaining: Math.max(0, row.wall - gross),
    }));

    return {
      current,
      insured,
      status,
      applicableWall,
      applicableWallLabel: wallLabel,
      gapToWall,
      lossAmount,
      before,
      after,
      trend,
      walls,
      spouseDeduction: spouseDeductionOf(input.spouseIncome),
      taxTotal: current.incomeTax + current.residentTax,
    };
  }, [input]);

  return { input, update, reset, summary };
}