import { useState } from "react";
import SliderField from "@/components/base/SliderField";
import OptionToggle from "./OptionToggle";
import { formatMan, formatYen } from "@/utils/tax";
import type { WallInput } from "@/hooks/useWallSimulation";

interface WallInputPanelProps {
  input: WallInput;
  onUpdate: (patch: Partial<WallInput>) => void;
  onReset: () => void;
}

const formatIncome = (value: number) => formatMan(value);
const formatSpouse = (value: number) =>
  value === 0 ? "収入なし（専業）" : formatMan(value);

export default function WallInputPanel({ input, onUpdate, onReset }: WallInputPanelProps) {
  const [spouseOpen, setSpouseOpen] = useState(false);
  const monthly = Math.round(input.annualIncome / 12);

  return (
    <section className="rounded-lg border border-background-300/70 bg-background-50 p-4 md:p-6">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
            Step 1 / Input
          </p>
          <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
            いまの働き方を入力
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

      <div className="mt-5 space-y-6">
        <SliderField
          label="現在の見込み年収"
          hint="今年1年間で受け取る見込みの給与（賞与込み）です"
          value={input.annualIncome}
          min={500000}
          max={2500000}
          step={50000}
          formatValue={formatIncome}
          formatBound={formatIncome}
          onChange={(v) => onUpdate({ annualIncome: v })}
        />

        <OptionToggle
          label="勤務先の従業員数"
          hint="106万円の壁は、従業員51人以上の職場だけに適用されます"
          value={input.largeCompany ? "large" : "small"}
          onChange={(v) => onUpdate({ largeCompany: v === "large" })}
          options={[
            { value: "large", label: "51人以上", note: "106万円から社会保険" },
            { value: "small", label: "50人以下", note: "130万円から社会保険" },
          ]}
        />

        <OptionToggle
          label="週の所定労働時間"
          hint="週20時間以上かどうかも、社会保険の加入判定に入ります"
          value={input.overTwentyHours ? "over" : "under"}
          onChange={(v) => onUpdate({ overTwentyHours: v === "over" })}
          options={[
            { value: "over", label: "20時間以上", note: "加入条件に該当しやすい" },
            { value: "under", label: "20時間未満", note: "扶養内で働きやすい" },
          ]}
        />

        <OptionToggle
          label="学生ですか？"
          hint="学生は106万円の加入要件から外れ、130万円の扶養判定だけが対象になります"
          value={input.isStudent ? "yes" : "no"}
          onChange={(v) => onUpdate({ isStudent: v === "yes" })}
          options={[
            { value: "no", label: "いいえ", note: "一般の被扶養者として判定" },
            { value: "yes", label: "はい", note: "勤労学生控除も反映" },
          ]}
        />

        <div className="rounded-lg border border-background-300/70 bg-background-100/60">
          <button
            type="button"
            onClick={() => setSpouseOpen((prev) => !prev)}
            aria-expanded={spouseOpen}
            className="flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-3 text-left"
          >
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-1.5">
                <span className="text-[12.5px] font-bold text-foreground-900">
                  配偶者の年収目安
                </span>
                <span className="rounded-full bg-secondary-100 px-1.5 py-0.5 text-[9.5px] font-bold text-secondary-700">
                  任意
                </span>
              </span>
              <span className="mt-0.5 block text-[10.5px] text-foreground-500">
                {formatSpouse(input.spouseIncome)}・配偶者控除の判定に使います
              </span>
            </span>
            <i
              className={`shrink-0 text-lg text-foreground-400 transition-transform duration-300 ${
                spouseOpen ? "ri-subtract-line rotate-180" : "ri-add-line"
              }`}
            ></i>
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ease-out ${
              spouseOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="border-t border-background-200 px-3.5 py-4">
              <SliderField
                label="配偶者の年収"
                value={input.spouseIncome}
                min={0}
                max={12000000}
                step={500000}
                formatValue={formatSpouse}
                formatBound={formatMan}
                onChange={(v) => onUpdate({ spouseIncome: v })}
              />
              <p className="mt-2 text-[10px] leading-relaxed text-foreground-500">
                未入力（収入なし）のままで問題ありません。配偶者控除・配偶者特別控除の目安だけに使用します。
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-lg bg-background-100 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-foreground-600">この条件の年収見込み</p>
          <p className="num font-heading text-base font-black text-foreground-950">
            {formatMan(input.annualIncome)}
          </p>
        </div>
        <p className="num mt-1 text-[10.5px] text-foreground-500">
          月あたり約 {formatYen(monthly)}（賞与を含む年間ベース）
        </p>
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-foreground-500">
        <i className="ri-lock-line mt-[1px] text-sm text-accent-600"></i>
        入力内容はサーバーに送信されません。ブラウザ内だけで計算しています。
      </p>
    </section>
  );
}