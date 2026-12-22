import { useCallback, useState } from "react";
import type { Person } from "@/utils/deduction";

const INITIAL: Person = {
  workStyle: "employee",
  income: 5000000,
  hasSpouse: false,
  dependents: 0,
  students: 0,
  otherDeduction: 0,
};

/** ふるさと納税と医療費控除で共通の、年収・家族構成の入力 */
export function usePerson() {
  const [person, setPerson] = useState<Person>(INITIAL);
  const update = useCallback((patch: Partial<Person>) => setPerson((prev) => ({ ...prev, ...patch })), []);
  const reset = useCallback(() => setPerson(INITIAL), []);
  return { person, update, reset };
}
