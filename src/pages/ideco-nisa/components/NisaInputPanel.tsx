import SliderField from "@/components/base/SliderField";
import { formatMan, formatYen } from "@/utils/tax";
import { IDECO_LIMITS, WORKER_OPTIONS } from "@/hooks/useNisaSimulation";
import type { NisaInput, WorkerType } from "@/hooks/useNisaSimulation";

interface NisaInputPanelProps {
  input: NisaInput;
  onUpdate: (patch: Partial<NisaInput>) => void;
  onReset: () => void;
}

const formatAge = (value: number) => `${value}歳`;
const formatRate = (value: number) => `${value.toFixed(1)}%`;

export default function NisaInputPanel({ input, onUpdate, onReset }: NisaInputPanelProps) {
  const years = Math.max(1, 60 - input.age);
  const monthlyTotal = input.idecoMonthly + input.nisaMonthly;
  const idecoLimit = IDECO_LIMITS[input.workerType];
  const overLimit = input.idecoMonthly > idecoLimit;

  return (
    <section className="rounded-lg border border-background-300/70 bg-background-50 p-4 md:p-6">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
            Step 1 / Input
          </p>
          <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
            積立の条件を入力する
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
          label="現在の年齢"
          hint="60歳までの運用期間で計算します"
          value={input.age}
          min={20}
          max={59}
          step={1}
          formatValue={formatAge}
          formatBound={formatAge}
          onChange={(v) => onUpdate({ age: v })}
        />

        <SliderField
          label="現在の年収（額面）"
          hint="所得税率（限界税率）の判定に使います"
          value={input.annualIncome}
          min={2000000}
          max={15000000}
          step={100000}
          onChange={(v) => onUpdate({ annualIncome: v })}
        />

        <div>
          <p className="text-[13px] font-bold text-foreground-900">働き方</p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-foreground-500">
            区分によってiDeCoの掛金上限が変わります
          </p>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {WORKER_OPTIONS.map((option) => {
              const active = input.workerType === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onUpdate({ workerType: option.value as WorkerType })}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-md border px-2.5 py-2.5 text-left transition-colors ${
                    active
                      ? "border-primary-400 bg-primary-50"
                      : "border-background-300 bg-background-50 hover:border-foreground-300 hover:bg-background-100"
                  }`}
                >
                  <span
                    className={`block text-[11.5px] font-bold leading-snug ${
                      active ? "text-primary-700" : "text-foreground-800"
                    }`}
                  >
                    {option.label}
                  </span>
                  <span className="num mt-0.5 block text-[9.5px] leading-relaxed text-foreground-500">
                    {option.note}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <SliderField
          label="毎月のiDeCo積立額"
          hint="掛金は全額が所得控除になります"
          value={input.idecoMonthly}
          min={0}
          max={68000}
          step={1000}
          action={
            <span className="num text-[10px] font-bold text-accent-700">
              年 {formatMan(input.idecoMonthly * 12)} を所得控除
            </span>
          }
          onChange={(v) => onUpdate({ idecoMonthly: v })}
        />

        {overLimit ? (
          <p className="-mt-3 flex items-start gap-1.5 rounded-md border border-background-300 bg-background-100 px-2.5 py-2 text-[10px] leading-relaxed text-foreground-600">
            <i className="ri-information-line mt-[1px] shrink-0 text-[12px] text-primary-600"></i>
            この働き方の掛金上限は月{formatMan(idecoLimit)}です。上限を超えた分は拠出できません。
          </p>
        ) : null}

        <SliderField
          label="毎月の新NISA積立額"
          hint="つみたて投資枠は年120万円まで。運用益が非課税になります"
          value={input.nisaMonthly}
          min={0}
          max={300000}
          step={5000}
          action={
            <span className="num text-[10px] font-bold text-foreground-600">
              年 {formatMan(input.nisaMonthly * 12)} を積立
            </span>
          }
          onChange={(v) => onUpdate({ nisaMonthly: v })}
        />

        <SliderField
          label="想定利回り（年率）"
          hint="運用は変動します。控えめな数字でも試してみてください"
          value={input.returnRate}
          min={1}
          max={7}
          step={0.5}
          formatValue={formatRate}
          formatBound={formatRate}
          onChange={(v) => onUpdate({ returnRate: v })}
        />
      </div>

      <div className="mt-5 rounded-lg bg-background-100 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-foreground-600">毎月の積立合計</p>
          <p className="num font-heading text-base font-black text-foreground-950">
            {formatYen(monthlyTotal)}
          </p>
        </div>
        <p className="num mt-1 text-[10.5px] text-foreground-500">
          60歳まで {years}年間 ／ 元本合計 {formatMan(monthlyTotal * 12 * years)}
        </p>
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-foreground-500">
        <i className="ri-lock-line mt-[1px] text-sm text-accent-600"></i>
        入力内容はサーバーに送信されません。ブラウザ内だけで計算しています。
      </p>
    </section>
  );
}