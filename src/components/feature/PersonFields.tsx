import SliderField from "@/components/base/SliderField";
import OptionToggle from "@/pages/wall/components/OptionToggle";
import type { Person } from "@/utils/deduction";

interface PersonFieldsProps {
  person: Person;
  onUpdate: (patch: Partial<Person>) => void;
  /** 「そのほかの控除」の説明 */
  otherHint: string;
}

interface CounterProps {
  label: string;
  hint: string;
  value: number;
  onChange: (value: number) => void;
}

const MAX_COUNT = 5;

function Counter({ label, hint, value, onChange }: CounterProps) {
  const button =
    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-background-300 text-foreground-800 transition-colors hover:bg-background-100 disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[12.5px] font-bold text-foreground-900">{label}</p>
        <p className="mt-0.5 text-[11px] text-foreground-500">{hint}</p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <button type="button" className={button} aria-label={`${label}を1人減らす`} disabled={value <= 0} onClick={() => onChange(value - 1)}>
          <i className="ri-subtract-line"></i>
        </button>
        <span className="num w-10 text-center font-heading text-base font-black text-foreground-950" aria-live="polite">
          {value}人
        </span>
        <button type="button" className={button} aria-label={`${label}を1人増やす`} disabled={value >= MAX_COUNT} onClick={() => onChange(value + 1)}>
          <i className="ri-add-line"></i>
        </button>
      </div>
    </div>
  );
}

export default function PersonFields({ person, onUpdate, otherHint }: PersonFieldsProps) {
  const employee = person.workStyle === "employee";
  return (
    <>
      <OptionToggle
        label="働き方"
        value={person.workStyle}
        onChange={(v) => onUpdate({ workStyle: v === "employee" ? "employee" : "freelance" })}
        options={[
          { value: "employee", label: "会社員・パート", note: "給与をもらっている" },
          { value: "freelance", label: "フリーランス", note: "個人で事業をしている" },
        ]}
      />
      <SliderField
        label={employee ? "2026年の年収" : "2026年の所得"}
        hint={employee ? "賞与込み・税金を引く前の金額" : "売上から、経費と青色申告の控除を引いた金額"}
        value={person.income}
        min={1000000}
        max={20000000}
        step={100000}
        onChange={(v) => onUpdate({ income: v })}
      />
      <OptionToggle
        label="配偶者を扶養していますか？"
        hint="目安は、配偶者の年収が136万円以下の場合です"
        value={person.hasSpouse ? "yes" : "no"}
        onChange={(v) => onUpdate({ hasSpouse: v === "yes" })}
        options={[
          { value: "no", label: "いいえ", note: "独身・共働き" },
          { value: "yes", label: "はい", note: "専業・扶養の範囲で働く" },
        ]}
      />
      <div className="space-y-3">
        <p className="text-[13px] font-bold text-foreground-900">
          扶養している家族（配偶者をのぞく）
          <span className="mt-0.5 block text-[11px] font-normal text-foreground-500">
            15歳以下のお子さんは税額に影響しないので、数えません
          </span>
        </p>
        <Counter label="16〜18歳・23歳以上" hint="高校生、親など" value={person.dependents} onChange={(v) => onUpdate({ dependents: v })} />
        <Counter label="19〜22歳" hint="大学生の年代" value={person.students} onChange={(v) => onUpdate({ students: v })} />
      </div>
      <SliderField
        label="そのほかの控除（年間）"
        hint={otherHint}
        value={person.otherDeduction}
        min={0}
        max={2000000}
        step={10000}
        onChange={(v) => onUpdate({ otherDeduction: v })}
      />
    </>
  );
}
