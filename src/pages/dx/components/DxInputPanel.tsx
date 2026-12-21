import SliderField from "@/components/base/SliderField";
import { DX_TASKS, type DxInput } from "@/hooks/useDxSimulation";

interface DxInputPanelProps {
  input: DxInput;
  onUpdate: (patch: Partial<DxInput>) => void;
  onToggleTask: (id: DxInput["tasks"][number]) => void;
  onReset: () => void;
}

const formatPeople = (value: number) => `${value}名`;
const formatHourly = (value: number) => `${new Intl.NumberFormat("ja-JP").format(value)}円`;

export default function DxInputPanel({
  input,
  onUpdate,
  onToggleTask,
  onReset,
}: DxInputPanelProps) {
  return (
    <section className="rounded-lg border border-background-300/70 bg-background-50 p-4 md:p-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
            Step 1 / Input
          </p>
          <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
            いまのバックオフィス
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
          label="従業員数"
          hint="アルバイト・パートを含めた全社の人数"
          value={input.employees}
          min={5}
          max={300}
          step={1}
          onChange={(v) => onUpdate({ employees: v })}
          formatValue={formatPeople}
          formatBound={formatPeople}
        />

        <SliderField
          label="バックオフィス担当者数"
          hint="経理・総務・人事など、事務作業を担う人数"
          value={input.staff}
          min={1}
          max={20}
          step={1}
          onChange={(v) => onUpdate({ staff: v })}
          formatValue={formatPeople}
          formatBound={formatPeople}
        />

        <div>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-foreground-900">
                いま手作業で行っている業務
              </p>
              <p className="mt-0.5 text-[11px] text-foreground-500">
                当てはまるものを選んでください（複数選択可）
              </p>
            </div>
            <span className="num shrink-0 rounded-full bg-secondary-100 px-2 py-0.5 text-[10px] font-bold text-secondary-700">
              {input.tasks.length} / {DX_TASKS.length}
            </span>
          </div>

          <div className="mt-2.5 space-y-1.5">
            {DX_TASKS.map((task) => {
              const checked = input.tasks.includes(task.id);
              return (
                <label
                  key={task.id}
                  className={`flex cursor-pointer items-start gap-2.5 rounded-md border px-3 py-2.5 transition-colors ${
                    checked
                      ? "border-accent-300 bg-accent-50/60"
                      : "border-background-300/70 bg-background-50 hover:border-background-400"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    checked={checked}
                    onChange={() => onToggleTask(task.id)}
                  />
                  <span className="mt-[1px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border border-background-400 bg-background-50 transition-colors peer-checked:border-accent-500 peer-checked:bg-accent-500 peer-focus-visible:ring-2 peer-focus-visible:ring-accent-300 [&>i]:opacity-0 peer-checked:[&>i]:opacity-100">
                    <i className="ri-check-line text-[11px] font-bold text-background-50"></i>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <i
                        className={`${task.icon} text-sm ${
                          checked ? "text-accent-600" : "text-foreground-400"
                        }`}
                      ></i>
                      <span className="text-[12.5px] font-bold text-foreground-900">
                        {task.label}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-[10.5px] leading-relaxed text-foreground-500">
                      {task.hint}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>

          {input.tasks.length === 0 ? (
            <p className="mt-2 flex items-start gap-1.5 rounded-md bg-background-100 px-2.5 py-2 text-[10.5px] leading-relaxed text-foreground-600">
              <i className="ri-information-line mt-[1px] text-sm text-foreground-400"></i>
              業務を1つ以上選ぶと、削減時間が計算されます。
            </p>
          ) : null}
        </div>

        <SliderField
          label="担当者の想定時給"
          hint="給与＋社会保険料など会社負担を含めた目安"
          value={input.hourlyRate}
          min={1200}
          max={6000}
          step={100}
          onChange={(v) => onUpdate({ hourlyRate: v })}
          formatValue={formatHourly}
          formatBound={(v) => `${new Intl.NumberFormat("ja-JP").format(v)}円`}
        />
      </div>

      <p className="mt-5 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-foreground-500">
        <i className="ri-lock-line mt-[1px] text-sm text-accent-600"></i>
        入力内容はサーバーに送信されません。ブラウザ内だけで計算しています。
      </p>
    </section>
  );
}