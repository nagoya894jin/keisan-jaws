import SliderField from "@/components/base/SliderField";
import OptionToggle from "@/pages/wall/components/OptionToggle";
import { formatMan, formatYen } from "@/utils/tax";
import {
  AGE_BAND_LABEL,
  INSURED_BAND_LABEL,
  type AgeBand,
  type InsuredBand,
  type LeaveReason,
  type UnemploymentInput,
} from "@/hooks/useUnemploymentSimulation";

interface UnemploymentInputPanelProps {
  input: UnemploymentInput;
  onUpdate: (patch: Partial<UnemploymentInput>) => void;
  onReset: () => void;
}

const AGE_OPTIONS = (Object.keys(AGE_BAND_LABEL) as AgeBand[]).map((value) => ({
  value,
  label: AGE_BAND_LABEL[value],
  note:
    value === "under30"
      ? "上限額 7,095円"
      : value === "age30"
        ? "上限額 7,880円"
        : value === "age45"
          ? "上限額 8,710円"
          : "上限額 7,424円",
}));

const INSURED_OPTIONS = (Object.keys(INSURED_BAND_LABEL) as InsuredBand[]).map((value) => ({
  value,
  label: INSURED_BAND_LABEL[value],
  note:
    value === "under1"
      ? "12か月未満は受給できない場合があります"
      : value === "oneToFive"
        ? "自己都合は90日が基本"
        : value === "fiveToTen"
          ? "自己都合は90日が基本"
          : value === "tenToTwenty"
            ? "自己都合は120日"
            : "自己都合は150日",
}));

const REASON_OPTIONS: { value: LeaveReason; label: string; note: string }[] = [
  { value: "self", label: "自己都合", note: "給付制限 2か月" },
  { value: "company", label: "会社都合", note: "制限なし・日数多め" },
];

export default function UnemploymentInputPanel({
  input,
  onUpdate,
  onReset,
}: UnemploymentInputPanelProps) {
  const totalWage = input.monthlyWage * 6;

  return (
    <section className="rounded-lg border border-background-300/70 bg-background-50 p-4 md:p-6">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
            Step 1 / Input
          </p>
          <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
            退職の条件を入力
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
        <OptionToggle
          label="退職時の年齢"
          hint="年齢区分によって所定給付日数と日額の上限が変わります"
          columns={2}
          value={input.ageBand}
          onChange={(v) => onUpdate({ ageBand: v as AgeBand })}
          options={AGE_OPTIONS}
        />

        <SliderField
          label="退職前6か月の平均月給（額面）"
          hint="残業代・各種手当を含む、税金や社会保険料を差し引く前の金額"
          value={input.monthlyWage}
          min={150000}
          max={600000}
          step={10000}
          formatValue={formatMan}
          formatBound={formatMan}
          onChange={(v) => onUpdate({ monthlyWage: v })}
        />

        <OptionToggle
          label="雇用保険の加入期間"
          hint="被保険者期間の合計です。自己都合は12か月以上が受給の基本条件"
          columns={1}
          value={input.insuredBand}
          onChange={(v) => onUpdate({ insuredBand: v as InsuredBand })}
          options={INSURED_OPTIONS}
        />

        <OptionToggle
          label="退職理由"
          hint="給付日数と給付制限の有無が変わります"
          columns={2}
          value={input.reason}
          onChange={(v) => onUpdate({ reason: v as LeaveReason })}
          options={REASON_OPTIONS}
        />
      </div>

      <div className="mt-5 rounded-lg bg-background-100 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-foreground-600">離職前6か月の賃金合計</p>
          <p className="num font-heading text-base font-black text-foreground-950">
            {formatYen(totalWage)}
          </p>
        </div>
        <p className="num mt-1 text-[10.5px] text-foreground-500">
          賃金日額（合計 ÷ 180）は 約 {formatYen(totalWage / 180)}
        </p>
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-foreground-500">
        <i className="ri-lock-line mt-[1px] text-sm text-accent-600"></i>
        入力内容はサーバーに送信されません。ブラウザ内だけで計算しています。
      </p>
    </section>
  );
}