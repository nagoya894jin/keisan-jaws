import type { ReactNode } from "react";
import { formatMan, formatYen } from "@/utils/tax";

interface SliderFieldProps {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  action?: ReactNode;
  formatValue?: (value: number) => string;
  formatBound?: (value: number) => string;
}

export default function SliderField({
  label,
  hint,
  value,
  min,
  max,
  step,
  onChange,
  action,
  formatValue = formatYen,
  formatBound = formatMan,
}: SliderFieldProps) {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[13px] font-bold text-foreground-900">{label}</p>
          {hint ? <p className="mt-0.5 text-[11px] text-foreground-500">{hint}</p> : null}
        </div>
        <p className="num font-heading text-lg font-black text-foreground-950 md:text-xl">
          {formatValue(value)}
        </p>
      </div>

      <div className="mt-1.5">
        <input
          type="range"
          className="range-slider"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-label={label}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      </div>

      <div className="mt-0.5 flex items-center justify-between">
        <span className="num text-[10px] text-foreground-400">{formatBound(min)}</span>
        {action ?? <span />}
        <span className="num text-[10px] text-foreground-400">{formatBound(max)}</span>
      </div>
    </div>
  );
}