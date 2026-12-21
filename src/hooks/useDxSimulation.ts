import { useCallback, useMemo, useState } from "react";

export type DxTaskId = "attendance" | "expense" | "invoice" | "payroll";

export interface DxTaskDef {
  id: DxTaskId;
  label: string;
  hint: string;
  icon: string;
  /** 担当者1人あたりの月間作業時間 */
  perStaffHours: number;
  /** 従業員1人あたりの月間作業時間 */
  perEmployeeHours: number;
  /** クラウド化で削減できる割合 */
  reduction: number;
}

export const DX_TASKS: DxTaskDef[] = [
  {
    id: "attendance",
    label: "紙やExcelの勤怠集計",
    hint: "タイムカードの集計・残業計算・シフト表の転記",
    icon: "ri-calendar-check-line",
    perStaffHours: 2.5,
    perEmployeeHours: 0.08,
    reduction: 0.8,
  },
  {
    id: "expense",
    label: "経費精算・領収書処理",
    hint: "領収書の貼り付け・立替精算・勘定科目の入力",
    icon: "ri-receipt-line",
    perStaffHours: 2,
    perEmployeeHours: 0.1,
    reduction: 0.75,
  },
  {
    id: "invoice",
    label: "請求書発行・郵送",
    hint: "請求書の作成・押印・封入・入金消込の確認",
    icon: "ri-mail-send-line",
    perStaffHours: 2.5,
    perEmployeeHours: 0.06,
    reduction: 0.7,
  },
  {
    id: "payroll",
    label: "給与計算の手入力",
    hint: "勤怠からの転記・控除額の計算・明細の配布",
    icon: "ri-wallet-3-line",
    perStaffHours: 1.5,
    perEmployeeHours: 0.03,
    reduction: 0.6,
  },
];

export interface DxInput {
  employees: number;
  staff: number;
  tasks: DxTaskId[];
  hourlyRate: number;
}

const INITIAL_INPUT: DxInput = {
  employees: 30,
  staff: 2,
  tasks: ["attendance", "expense", "invoice", "payroll"],
  hourlyRate: 2500,
};

export interface DxBreakdownItem {
  id: DxTaskId;
  label: string;
  monthlyHours: number;
  savedMonthlyHours: number;
  ratio: number;
}

export interface DxSummary {
  monthlyHours: number;
  annualHours: number;
  savedMonthlyHours: number;
  savedAnnualHours: number;
  savedCostAnnual: number;
  savedCostMonthly: number;
  remainingMonthlyHours: number;
  reductionRate: number;
  breakdown: DxBreakdownItem[];
}

export function useDxSimulation() {
  const [input, setInput] = useState<DxInput>(INITIAL_INPUT);

  const update = useCallback((patch: Partial<DxInput>) => {
    setInput((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleTask = useCallback((id: DxTaskId) => {
    setInput((prev) => {
      const exists = prev.tasks.includes(id);
      const tasks = exists ? prev.tasks.filter((t) => t !== id) : [...prev.tasks, id];
      return { ...prev, tasks };
    });
  }, []);

  const reset = useCallback(() => setInput(INITIAL_INPUT), []);

  const summary = useMemo<DxSummary>(() => {
    const active = DX_TASKS.filter((task) => input.tasks.includes(task.id));

    const round1 = (n: number) => Math.round(n * 10) / 10;
    const raw = active.map((task) => {
      const hours = task.perStaffHours * input.staff + task.perEmployeeHours * input.employees;
      return { task, hours, saved: hours * task.reduction };
    });

    // 丸めは最後に1回だけ行い、年間の時間と金額がずれないようにする
    const hours = raw.reduce((sum, item) => sum + item.hours, 0);
    const saved = raw.reduce((sum, item) => sum + item.saved, 0);

    return {
      monthlyHours: round1(hours),
      annualHours: Math.round(hours * 12),
      savedMonthlyHours: round1(saved),
      savedAnnualHours: Math.round(saved * 12),
      savedCostAnnual: Math.round(saved * 12 * input.hourlyRate),
      savedCostMonthly: Math.round(saved * input.hourlyRate),
      remainingMonthlyHours: round1(hours - saved),
      reductionRate: hours > 0 ? Math.round((saved / hours) * 100) : 0,
      breakdown: raw.map(({ task, hours: h, saved: sv }) => ({
        id: task.id,
        label: task.label,
        monthlyHours: round1(h),
        savedMonthlyHours: round1(sv),
        ratio: task.reduction,
      })),
    };
  }, [input]);

  return { input, update, toggleTask, reset, summary };
}