import { useCallback, useMemo, useState } from "react";
import { simulate, type FilingType, type SimInput, type WorkStyle } from "@/utils/tax";

const INITIAL_INPUT: SimInput = {
  workStyle: "employee",
  mainIncome: 5000000,
  sideRevenue: 1000000,
  expenses: 200000,
  filing: "white",
  hasSpouse: false,
  dependents: 0,
};

export function useTaxSimulation() {
  const [input, setInput] = useState<SimInput>(INITIAL_INPUT);

  const update = useCallback((patch: Partial<SimInput>) => {
    setInput((prev) => {
      const next = { ...prev, ...patch };
      // 経費は売上額まで
      return { ...next, expenses: Math.min(next.expenses, next.sideRevenue) };
    });
  }, []);

  const setWorkStyle = useCallback(
    (workStyle: WorkStyle) => update({ workStyle }),
    [update],
  );

  const setFiling = useCallback(
    (filing: FilingType) => update({ filing }),
    [update],
  );

  const autoFillExpenses = useCallback(() => {
    setInput((prev) => ({
      ...prev,
      expenses: Math.round((prev.sideRevenue * 0.3) / 1000) * 1000,
    }));
  }, []);

  const reset = useCallback(() => setInput(INITIAL_INPUT), []);

  const whiteResult = useMemo(() => simulate(input, "white"), [input]);
  const blue10Result = useMemo(() => simulate(input, "blue10"), [input]);
  const blue65Result = useMemo(() => simulate(input, "blue65"), [input]);
  const currentResult = useMemo(
    () => simulate(input, input.filing),
    [input],
  );

  const alreadyBlue65 = input.filing === "blue65";
  // 節税額＝税金（所得税＋住民税）の差。すでに65万円控除なら白色申告との差
  const savings = Math.max(
    0,
    (alreadyBlue65 ? whiteResult : currentResult).totalTax - blue65Result.totalTax,
  );
  const taxDiff = Math.max(0, whiteResult.totalTax - blue65Result.totalTax);
  const hasPersonalSettings = input.hasSpouse || input.dependents > 0;

  return {
    input,
    update,
    setWorkStyle,
    setFiling,
    autoFillExpenses,
    reset,
    whiteResult,
    blue10Result,
    blue65Result,
    currentResult,
    savings,
    taxDiff,
    alreadyBlue65,
    hasPersonalSettings,
  };
}