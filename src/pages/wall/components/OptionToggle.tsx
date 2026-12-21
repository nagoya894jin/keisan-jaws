interface OptionToggleOption {
  value: string;
  label: string;
  note?: string;
}

interface OptionToggleProps {
  label: string;
  hint?: string;
  value: string;
  options: OptionToggleOption[];
  onChange: (value: string) => void;
  /** 選択肢の並び列数（既定は2列） */
  columns?: 1 | 2;
}

export default function OptionToggle({
  label,
  hint,
  value,
  options,
  onChange,
  columns = 2,
}: OptionToggleProps) {
  return (
    <div>
      <p className="text-[13px] font-bold text-foreground-900">{label}</p>
      {hint ? <p className="mt-0.5 text-[11px] leading-relaxed text-foreground-500">{hint}</p> : null}

      <div className={`mt-2 grid gap-2 ${columns === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
        {options.map((option) => {
          const active = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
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
              {option.note ? (
                <span className="mt-0.5 block text-[10px] leading-relaxed text-foreground-500">
                  {option.note}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}