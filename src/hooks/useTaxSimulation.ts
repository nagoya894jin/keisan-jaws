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
    setInput((prev) => ({ ...prev, ...patch }));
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
      expenses: Math.round((prev.sideRevenue * 0.3) / 10000) * 10000,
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

  const savings = Math.max(
    0,
    Math.round(blue65Result.takeHome - currentResult.takeHome),
  );
  const taxDiff = Math.max(0, whiteResult.totalTax - blue65Result.totalTax);
  const alreadyBlue65 = input.filing === "blue65";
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