import SliderField from "@/components/base/SliderField";
import type { BonusMonths, CareerInput } from "@/hooks/useCareerSimulation";

interface CareerInputPanelProps {
  input: CareerInput;
  onUpdate: (patch: Partial<CareerInput>) => void;
  onReset: () => void;
}

const BONUS_OPTIONS: { value: BonusMonths; label: string }[] = [
  { value: 0, label: "なし" },
  { value: 2, label: "2か月分" },
  { value: 4, label: "4か月分" },
];

export default function CareerInputPanel({ input, onUpdate, onReset }: CareerInputPanelProps) {
  return (
    <section className="rounded-lg border border-background-300/70 bg-background-50 p-4 md:p-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
            Step 1 / Input
          </p>
          <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
            年収と条件を入力する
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
          label="現在の年収（額面）"
          hint="源泉徴収票の「支払金額」を目安にしてください"
          value={input.currentSalary}
          min={2000000}
          max={20000000}
          step={100000}
          onChange={(v) => onUpdate({ currentSalary: v })}
        />

        <SliderField
          label="転職後の希望年収（額面）"
          hint="内定・求人票に記載の年収ベース"
          value={input.offerSalary}
          min={2000000}
          max={20000000}
          step={100000}
          onChange={(v) => onUpdate({ offerSalary: v })}
        />

        <div>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-foreground-900">年齢</p>
              <p className="mt-0.5 text-[11px] text-foreground-500">
                40〜64歳は介護保険料が加算されます
              </p>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[
              { value: false, label: "40歳未満", note: "介護保険料なし" },
              { value: true, label: "40〜64歳", note: "介護保険料あり" },
            ].map((option) => {
              const active = input.ageOver40 === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => onUpdate({ ageOver40: option.value })}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-md border px-3 py-2.5 text-left transition-colors ${
                    active
                      ? "border-primary-400 bg-primary-50"
                      : "border-background-300 bg-background-50 hover:border-foreground-300 hover:bg-background-100"
                  }`}
                >
                  <span
                    className={`block text-[12px] font-bold ${
                      active ? "text-primary-700" : "text-foreground-800"
                    }`}
                  >
                    {option.label}
                  </span>
                  <span className="mt-0.5 block text-[10px] text-foreground-500">{option.note}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-foreground-900">賞与の割合</p>
              <p className="mt-0.5 text-[11px] text-foreground-500">
                年収のうち、賞与で受け取る月数
              </p>
            </div>
          </div>
          <div className="mt-2 inline-flex w-full flex-wrap gap-1 rounded-full border border-background-300 bg-background-100 px-1 py-1">
            {BONUS_OPTIONS.map((option) => {
              const active = input.bonusMonths === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => onUpdate({ bonusMonths: option.value })}
                  aria-pressed={active}
                  className={`flex-1 cursor-pointer rounded-full px-3 py-2 text-[11.5px] font-bold transition-colors whitespace-nowrap ${
                    active
                      ? "bg-background-50 text-foreground-950"
                      : "text-foreground-500 hover:text-foreground-800"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-lg bg-background-100 p-3.5">
        <p className="flex items-start gap-1.5 text-[10.5px] leading-relaxed text-foreground-600">
          <i className="ri-lightbulb-line mt-[1px] text-sm text-accent-600"></i>
          年収が上がると税率と社会保険料も一緒に上がるため、手取りの増加は額面の増加より小さくなります。差額の内訳は右の結果カードで確認できます。
        </p>
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-foreground-500">
        <i className="ri-lock-line mt-[1px] text-sm text-accent-600"></i>
        入力内容はサーバーに送信されません。ブラウザ内だけで計算しています。
      </p>
    </section>
  );
}