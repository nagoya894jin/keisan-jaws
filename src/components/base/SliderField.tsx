import { useEffect, useId, useRef, useState, type ReactNode } from "react";

interface SliderFieldProps {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  action?: ReactNode;
  unit?: string;
  /** 入力欄の1が、いくつを表すか（万円なら10000） */
  scale?: number;
  /** スライダーが止まる値の一覧。少額を細かく選べるようにしたいときに使う */
  stops?: number[];
  /** 数値入力で使える小数点以下の桁数 */
  decimals?: number;
}

const nf = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 1 });

export default function SliderField({
  label,
  hint,
  value,
  min,
  max,
  step,
  onChange,
  action,
  unit = "万円",
  scale = 10000,
  stops,
  decimals = scale === 1 ? 0 : 1,
}: SliderFieldProps) {
  const id = useId();
  const focused = useRef(false);
  const [draft, setDraft] = useState(String(value / scale));

  // 入力中は文字を書き換えない。それ以外は実際の値に合わせる
  useEffect(() => {
    if (!focused.current) setDraft(String(Math.round((value / scale) * 10) / 10));
  }, [value, scale]);

  const clamp = (v: number) => Math.min(max, Math.max(min, v));

  const type = (text: string) => {
    setDraft(text);
    // 全角数字・カンマも受け付ける
    const half = text
      .replace(/[０-９．]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/[,，\s]/g, "");
    const n = half === "" ? min / scale : Number(half);
    if (!Number.isFinite(n)) return;
    const digits = 10 ** decimals;
    onChange(clamp((Math.round(n * digits) / digits) * scale));
  };

  const blur = () => {
    focused.current = false;
    setDraft(String(Math.round((value / scale) * 10) / 10));
  };

  const list = stops?.filter((s) => s <= max);
  const position = list
    ? list.reduce((best, s, i) => (Math.abs(s - value) < Math.abs(list[best] - value) ? i : best), 0)
    : value;
  const text = (v: number) => `${nf.format(v / scale)}${unit}`;

  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <label htmlFor={id} className="text-[13px] font-bold text-foreground-900">
            {label}
          </label>
          {hint ? <p className="mt-0.5 text-[11px] text-foreground-500">{hint}</p> : null}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <input
            id={id}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={draft}
            onFocus={(e) => {
              focused.current = true;
              e.target.select();
            }}
            onBlur={blur}
            onChange={(e) => type(e.target.value)}
            className="num h-10 w-[88px] rounded-md border border-foreground-400 bg-background-50 px-2 text-right font-heading text-lg font-black text-foreground-950 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200"
          />
          <span className="w-8 text-[12px] font-bold text-foreground-700">{unit}</span>
        </div>
      </div>

      <div className="mt-1.5">
        <input
          type="range"
          className="range-slider"
          min={list ? 0 : min}
          max={list ? list.length - 1 : max}
          step={list ? 1 : step}
          value={position}
          disabled={max <= min}
          aria-label={`${label}のスライダー`}
          aria-valuetext={text(value)}
          onChange={(e) => onChange(clamp(list ? list[Number(e.target.value)] : Number(e.target.value)))}
        />
      </div>

      <div className="mt-0.5 flex items-center justify-between">
        <span className="num text-[10px] text-foreground-500">{text(min)}</span>
        {action ?? <span />}
        <span className="num text-[10px] text-foreground-500">{text(max)}</span>
      </div>
    </div>
  );
}
