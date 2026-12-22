import { useMemo } from "react";
import { formatYen } from "@/utils/tax";
import { furusatoLimit, type Person } from "@/utils/deduction";

const LEVELS = [300, 400, 500, 600, 700, 800, 1000, 1200].map((v) => v * 10000);
/** 自己負担がこの額を超えたら注意を出す */
const BURDEN_NOTICE = 2500;

/** 100円単位に丸めて表示する */
const about = (value: number) => formatYen(Math.round(value / 100) * 100);

export default function FurusatoResultPanel({ person }: { person: Person }) {
  const result = useMemo(() => furusatoLimit(person), [person]);
  const table = useMemo(
    () => LEVELS.map((income) => ({ income, limit: furusatoLimit({ ...person, income }).limit })),
    [person],
  );
  const incomeWord = person.workStyle === "employee" ? "年収" : "所得";
  const max = Math.max(...table.map((row) => row.limit), 1);
  const over = result.burden > BURDEN_NOTICE;

  return (
    <section className="rounded-lg border border-background-300/70 bg-background-100 p-4 md:p-6">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-600">Step 2 / Result</p>
      <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
        2026年に寄附できる上限額の目安
      </h2>

      <div className="mt-4 rounded-lg border border-accent-200 bg-accent-50 px-4 py-4">
        <p className="text-[11px] font-bold text-foreground-700">上限額（1年間の合計）</p>
        <p className="num mt-1.5 font-heading text-[34px] font-black leading-none text-accent-700 md:text-[42px]" aria-live="polite">
          {formatYen(result.limit)}
        </p>
        <p className="mt-3 border-t border-accent-200 pt-2.5 text-[11.5px] leading-[1.85] text-foreground-700">
          {result.limit === 0
            ? "この条件では住民税の所得割がかからないため、寄附をしても税金は安くなりません。"
            : `上限まで寄附すると、税金が合計 約${about(result.incomeTaxCut + result.residentTaxCut)}安くなり、自己負担は約${about(result.burden)}です。`}
        </p>
      </div>

      {over ? (
        <div className="warn-surface warn-line mt-3 flex items-start gap-2 rounded-lg border px-4 py-3">
          <i className="ri-alert-line warn-ink mt-[1px] text-sm"></i>
          <p className="text-[11px] leading-[1.85] text-foreground-700">
            所得税の税率が変わる境目に近いため、上限まで寄附すると自己負担が2,000円より多くなります。気になる場合は、少なめに寄附してください。
          </p>
        </div>
      ) : null}

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          { label: "所得税から", value: result.incomeTaxCut, note: "確定申告をした場合に戻る額" },
          { label: "住民税から", value: result.residentTaxCut, note: "2027年6月からの1年分が安くなる" },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-background-200 bg-background-50 p-3.5">
            <p className="text-[10.5px] font-bold text-foreground-600">{item.label}</p>
            <p className="num mt-2 font-heading text-xl font-black leading-none text-foreground-950">約{about(item.value)}</p>
            <p className="mt-1.5 text-[10.5px] text-foreground-500">{item.note}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[10.5px] leading-relaxed text-foreground-500">
        ワンストップ特例（確定申告なしで済む手続き）を使うと、全額が住民税から引かれます。
      </p>

      <div className="mt-3 rounded-lg border border-background-200 bg-background-50 p-4">
        <p className="text-[11px] font-bold text-foreground-700">同じ家族構成での{incomeWord}別の早見表</p>
        <ul className="mt-3 space-y-2">
          {table.map((row) => (
            <li key={row.income} className="flex items-center gap-3">
              <span className="num w-[68px] shrink-0 text-[11px] font-bold text-foreground-700">
                {(row.income / 10000).toLocaleString("ja-JP")}万円
              </span>
              <span className="h-3 flex-1 overflow-hidden rounded-sm bg-background-200/70">
                <span className="block h-full rounded-sm bg-accent-500" style={{ width: `${(row.limit / max) * 100}%` }}></span>
              </span>
              <span className="num w-[78px] shrink-0 text-right text-[11.5px] font-bold text-foreground-950">
                {formatYen(row.limit)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[10px] leading-relaxed text-foreground-500">
        <i className="ri-information-line mt-[1px] text-sm text-foreground-400"></i>
        概算です。社会保険料は{person.workStyle === "employee" ? "年収の15%" : "国民年金と国民健康保険の目安"}で計算しています。住宅ローン控除、株の利益、退職金、70歳以上の扶養の上乗せは含みません。とくに住宅ローン控除がある場合は、上限が下がることがあります。
      </p>
      <p className="mt-3 flex items-start gap-1.5 border-t border-background-200 pt-2.5 text-[9.5px] leading-relaxed text-foreground-500">
        <i className="ri-shield-check-line mt-[1px] shrink-0 text-[11px] text-primary-600"></i>
        計算根拠：令和8年分の所得税・令和9年度の住民税（最終確認：2026年12月）
      </p>
    </section>
  );
}
