import { useState } from "react";
import SliderField from "@/components/base/SliderField";
import {
  FILING_OPTIONS,
  type FilingType,
  type SimInput,
  type WorkStyle,
} from "@/utils/tax";

interface InputPanelProps {
  input: SimInput;
  onUpdate: (patch: Partial<SimInput>) => void;
  onWorkStyleChange: (style: WorkStyle) => void;
  onFilingChange: (filing: FilingType) => void;
  onAutoExpenses: () => void;
  onReset: () => void;
}

const TABS: { id: WorkStyle; label: string; icon: string }[] = [
  { id: "employee", label: "会社員＋副業", icon: "ri-briefcase-4-line" },
  { id: "freelance", label: "フリーランス専業", icon: "ri-user-star-line" },
];

const DEPENDENT_OPTIONS = [0, 1, 2, 3, 4, 5];

const range = (from: number, to: number, step: number) => {
  const list: number[] = [];
  for (let v = from; v <= to; v += step) list.push(v * 10000);
  return list;
};
// 副業でよく使う300万円までは5万円きざみ、それ以上は粗くする
const SALES_STOPS = [...range(0, 300, 5), ...range(310, 1000, 10), ...range(1050, 3000, 50)];

export default function InputPanel({
  input,
  onUpdate,
  onWorkStyleChange,
  onFilingChange,
  onAutoExpenses,
  onReset,
}: InputPanelProps) {
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const isEmployee = input.workStyle === "employee";

  return (
    <section className="rounded-lg border border-background-300/70 bg-background-50 p-4 md:p-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
            Step 1 / Input
          </p>
          <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
            条件を入力する
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-background-300/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground-600 transition-colors hover:bg-background-100 hover:text-foreground-900 whitespace-nowrap"
        >
          <i className="ri-refresh-line text-sm"></i>
          リセット
        </button>
      </header>

      {/* 働き方タブ */}
      <div className="mt-5">
        <p className="mb-2 text-[11px] font-bold text-foreground-500">働き方</p>
        <div className="flex items-center gap-1 rounded-full bg-background-200/80 p-1">
          {TABS.map((tab) => {
            const active = input.workStyle === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onWorkStyleChange(tab.id)}
                aria-pressed={active}
                className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-[12px] font-bold transition-colors md:text-[13px] whitespace-nowrap ${
                  active
                    ? "bg-foreground-900 text-background-50"
                    : "text-foreground-600 hover:text-foreground-900"
                }`}
              >
                <i className={`${tab.icon} text-sm`}></i>
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* スライダー群 */}
      <div className="mt-6 space-y-6">
        {isEmployee ? (
          <SliderField
            label="本業の年収（額面）"
            hint="源泉徴収票の「支払金額」を目安に"
            value={input.mainIncome}
            min={0}
            max={20000000}
            step={100000}
            onChange={(v) => onUpdate({ mainIncome: v })}
          />
        ) : null}

        <SliderField
          label={isEmployee ? "副業の年間売上" : "事業の年間売上"}
          hint="経費を差し引く前の金額です"
          value={input.sideRevenue}
          min={0}
          max={30000000}
          step={50000}
          stops={SALES_STOPS}
          onChange={(v) => onUpdate({ sideRevenue: v })}
        />

        <SliderField
          label="年間の経費"
          hint="PC・通信費・書籍・家賃按分など"
          value={input.expenses}
          min={0}
          max={input.sideRevenue}
          step={input.sideRevenue > 5000000 ? 100000 : 10000}
          onChange={(v) => onUpdate({ expenses: v })}
          action={
            <button
              type="button"
              onClick={onAutoExpenses}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-primary-200 bg-primary-50 px-3 py-1.5 text-[11px] font-bold text-primary-700 transition-colors hover:bg-primary-100 whitespace-nowrap"
            >
              <i className="ri-magic-line text-[11px]"></i>
              売上の30%を自動入力
            </button>
          }
        />
      </div>

      {/* 申告方法 */}
      <div className="mt-6 rounded-lg bg-background-100 p-3.5">
        <p className="text-[11px] font-bold text-foreground-500">
          現在の申告方法
        </p>
        <div className="mt-2.5 space-y-1.5">
          {FILING_OPTIONS.map((option) => {
            const active = input.filing === option.id;
            return (
              <label
                key={option.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-md border px-3 py-2.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-400 ${
                  active
                    ? "border-primary-400 bg-primary-50"
                    : "border-transparent bg-background-50 hover:border-background-300"
                }`}
              >
                <input
                  type="radio"
                  name="filing"
                  value={option.id}
                  checked={active}
                  onChange={() => onFilingChange(option.id)}
                  className="sr-only"
                />
                <span
                  className={`mt-[2px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                    active ? "border-primary-500" : "border-foreground-300"
                  }`}
                >
                  {active ? (
                    <span className="h-2 w-2 rounded-full bg-primary-500"></span>
                  ) : null}
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-bold text-foreground-900">
                    {option.label}
                  </span>
                  <span className="mt-0.5 block text-[10.5px] leading-snug text-foreground-500">
                    {option.note}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 詳細設定アコーディオン */}
      <div className="mt-3 overflow-hidden rounded-lg border border-background-300/70 bg-background-100">
        <button
          type="button"
          onClick={() => setAdvancedOpen((prev) => !prev)}
          aria-expanded={advancedOpen}
          className="flex w-full cursor-pointer items-center gap-2 px-3.5 py-3 text-left"
        >
          <i className="ri-settings-3-line text-sm text-foreground-500"></i>
          <span className="flex-1 text-[12px] font-bold text-foreground-800">
            詳細設定（任意）
          </span>
          <span className="hidden text-[10px] text-foreground-500 sm:block">
            配偶者控除・扶養控除
          </span>
          <i
            className={`text-base text-foreground-400 transition-transform duration-300 ${
              advancedOpen ? "ri-arrow-up-s-line" : "ri-arrow-down-s-line"
            }`}
          ></i>
        </button>

        <div
          className={`grid transition-all duration-300 ease-out ${
            advancedOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden" inert={!advancedOpen}>
            <div className="space-y-3 border-t border-background-200 px-3.5 py-3.5">
              <div className="flex items-start justify-between gap-3 rounded-md bg-background-50 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="text-[12px] font-bold text-foreground-900">
                    配偶者控除あり
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-snug text-foreground-500">
                    所得控除＋38万円。配偶者の年収が給与だけで136万円以下の場合
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={input.hasSpouse}
                  aria-label="配偶者控除あり"
                  onClick={() => onUpdate({ hasSpouse: !input.hasSpouse })}
                  className={`relative mt-[2px] h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors ${
                    input.hasSpouse ? "bg-accent-500" : "bg-foreground-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-4 w-4 rounded-full bg-background-50 transition-all duration-200 ${
                      input.hasSpouse ? "left-[18px]" : "left-0.5"
                    }`}
                  ></span>
                </button>
              </div>

              <div className="rounded-md bg-background-50 px-3 py-2.5">
                <p className="text-[12px] font-bold text-foreground-900">
                  16歳以上の扶養家族
                </p>
                <p className="mt-0.5 text-[10.5px] leading-snug text-foreground-500">
                  1人につき＋38万円。15歳以下は対象外なので数えません
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {DEPENDENT_OPTIONS.map((count) => {
                    const active = input.dependents === count;
                    return (
                      <button
                        key={count}
                        type="button"
                        onClick={() => onUpdate({ dependents: count })}
                        aria-pressed={active}
                        className={`num flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[12px] font-bold transition-colors ${
                          active
                            ? "bg-foreground-900 text-background-50"
                            : "border border-background-300 bg-background-50 text-foreground-700 hover:border-foreground-300"
                        }`}
                      >
                        {count}
                      </button>
                    );
                  })}
                  <span className="num self-center text-[10.5px] text-foreground-500">
                    {input.dependents}人
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-foreground-500">
        <i className="ri-lock-line mt-[1px] text-sm text-accent-600"></i>
        入力内容はサーバーに送信されません。ブラウザ内だけで計算しています。
      </p>
    </section>
  );
}