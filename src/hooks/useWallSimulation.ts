import { useCallback, useMemo, useState } from "react";
import { calcTaxes, NATIONAL_PENSION, nationalHealthInsurance, salaryIncomeDeduction } from "@/utils/tax";

export interface WallInput {
  /** 現在の見込み年収（円） */
  annualIncome: number;
  /** 勤務先の従業員数が51人以上か */
  largeCompany: boolean;
  /** 週の所定労働時間が20時間以上か */
  overTwentyHours: boolean;
  /** 学生かどうか（週20時間以上でも勤務先の社会保険の対象外） */
  isStudent: boolean;
  /** 19〜22歳か（扶養のラインが150万円になる） */
  age19to22: boolean;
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
  /** 勤務先の社会保険か、扶養から外れて自分で払うか */
  plan: InsurancePlan;
}

/** none=扶養内、company=勤務先の社会保険、own=国民健康保険など */
export type InsurancePlan = "none" | "company" | "own";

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
  age19to22: false,
  spouseIncome: 0,
};

const SOCIAL_RATE = 0.15;
const WALL_130 = 1300000;
/** 19歳以上23歳未満（配偶者を除く）の扶養のライン。2025年10月から */
const WALL_150 = 1500000;
const TREND_STEP = 10000;
const MAN = 10000;

/**
 * 配偶者控除・配偶者特別控除（令和8年分。本人の合計所得900万円以下の場合）
 * 左から、配偶者の合計所得の上限／所得税の控除額／住民税の控除額（万円）
 */
const SPOUSE_TABLE = [
  [95, 38, 33], [100, 36, 33], [105, 31, 31], [110, 26, 26], [115, 21, 21],
  [120, 16, 16], [125, 11, 11], [130, 6, 6], [133, 3, 3],
];

function spouseDeductionOf(spouseGross: number) {
  // 0円は「未入力」として扱う
  if (spouseGross <= 0) return { income: 0, resident: 0, gap: 0 };
  const income = spouseGross - salaryIncomeDeduction(spouseGross);
  const row = SPOUSE_TABLE.find(([limit]) => income <= limit * MAN);
  if (!row) return { income: 0, resident: 0, gap: 0 };
  return {
    income: row[1] * MAN,
    resident: row[2] * MAN,
    // 調整控除に使う差額（配偶者控除にあたる場合）
    gap: income <= 62 * MAN ? 5 * MAN : 0,
  };
}

export function calcTakeHome(
  gross: number,
  plan: InsurancePlan,
  isStudent: boolean,
  spouseIncome: number,
): WallTakeHome {
  const total = gross - salaryIncomeDeduction(gross);
  const spouse = spouseDeductionOf(spouseIncome);
  // 勤労学生控除：合計所得89万円以下（給与だけなら年収163万円以下）
  const student = isStudent && total <= 89 * MAN;
  const insured = plan !== "none";
  // 扶養から外れた場合は国民健康保険＋国民年金。学生の国民年金は扶養の有無で変わらないので含めない
  const socialInsurance =
    plan === "company"
      ? Math.round(gross * SOCIAL_RATE)
      : plan === "own"
        ? nationalHealthInsurance(total) + (isStudent ? 0 : NATIONAL_PENSION)
        : 0;
  const { incomeTax, residentTax } = calcTaxes(total, socialInsurance, false, 0, {
    income: spouse.income + (student ? 27 * MAN : 0),
    resident: spouse.resident + (student ? 26 * MAN : 0),
    gap: spouse.gap + (student ? 1 * MAN : 0),
  });
  const takeHome = gross - socialInsurance - incomeTax - residentTax;

  return {
    gross,
    socialInsurance,
    incomeTax,
    residentTax,
    takeHome,
    monthlyTakeHome: Math.round(takeHome / 12),
    insured,
    plan,
  };
}

/**
 * 週20時間以上・51人以上・学生以外は、年収にかかわらず社会保険に加入する
 * （月額8.8万円＝106万円の要件は2026年10月1日に撤廃）
 */
const insuredByHours = (input: WallInput) =>
  !input.isStudent && input.largeCompany && input.overTwentyHours;

const dependentWall = (input: WallInput) =>
  input.isStudent && input.age19to22 ? WALL_150 : WALL_130;

export function planOf(gross: number, input: WallInput): InsurancePlan {
  if (insuredByHours(input)) return "company";
  return gross >= dependentWall(input) ? "own" : "none";
}

/** 住民税119万円・社会保険130万円・所得税178万円の節目 */
const WALL_ROWS: { wall: number; label: string; description: string }[] = [
  { wall: 1000000, label: "100万円", description: "比較用" },
  { wall: 1190000, label: "119万円", description: "超えると住民税がかかり始める目安" },
  { wall: 1300000, label: "130万円", description: "社会保険の扶養から外れるライン" },
  { wall: 1500000, label: "150万円", description: "19〜22歳の学生が社会保険の扶養から外れるライン" },
  { wall: 1780000, label: "178万円", description: "超えると所得税がかかり始めるライン" },
];

export function useWallSimulation() {
  const [input, setInput] = useState<WallInput>(INITIAL_INPUT);

  const update = useCallback((patch: Partial<WallInput>) => {
    setInput((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => setInput(INITIAL_INPUT), []);

  const summary = useMemo<WallSummary>(() => {
    const gross = input.annualIncome;
    const plan = planOf(gross, input);
    const insured = plan !== "none";
    const current = calcTakeHome(gross, plan, input.isStudent, input.spouseIncome);

    const byHours = insuredByHours(input);
    const applicableWall = dependentWall(input);
    const wallLabel = byHours ? "週20時間" : `${applicableWall / MAN}万円`;

    const before = calcTakeHome(
      applicableWall - TREND_STEP,
      planOf(applicableWall - TREND_STEP, input),
      input.isStudent,
      input.spouseIncome,
    );
    const after = calcTakeHome(
      applicableWall + TREND_STEP,
      planOf(applicableWall + TREND_STEP, input),
      input.isStudent,
      input.spouseIncome,
    );
    const lossAmount = Math.max(0, before.takeHome - after.takeHome);
    const gapToWall = applicableWall - gross;

    let status: WallStatus = "safe";
    if (insured) status = "insured";
    else if (lossAmount > 0) status = "warning";

    const levels = Array.from(
      new Set([...WALL_ROWS.map((row) => row.wall), gross]),
    ).sort((a, b) => a - b);

    const trend: WallTrendRow[] = levels.map((level) => {
      const rowPlan = planOf(level, input);
      const data = calcTakeHome(level, rowPlan, input.isStudent, input.spouseIncome);
      return {
        gross: level,
        label: `${Math.round(level / 10000).toLocaleString("ja-JP")}万円`,
        takeHome: data.takeHome,
        insured: rowPlan !== "none",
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
      spouseDeduction: spouseDeductionOf(input.spouseIncome).income,
      taxTotal: current.incomeTax + current.residentTax,
    };
  }, [input]);

  return { input, update, reset, summary };
}