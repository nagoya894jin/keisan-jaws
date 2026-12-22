import { formatMan, formatYen } from "@/utils/tax";
import type { CareerBreakdown, CareerInput, CareerSummary } from "@/hooks/useCareerSimulation";

interface CareerResultPanelProps {
  input: CareerInput;
  summary: CareerSummary;
}

interface SalaryBarProps {
  label: string;
  sub: string;
  data: CareerBreakdown;
  maxGross: number;
  tone: "neutral" | "accent";
}

function SalaryBar({ label, sub, data, maxGross, tone }: SalaryBarProps) {
  const grossWidth = Math.max(8, Math.round((data.gross / maxGross) * 100));
  const netWidth = Math.max(4, Math.round((data.takeHome / maxGross) * 100));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[12px] font-bold text-foreground-900">{label}</p>
          <p className="num text-[10px] text-foreground-500">
            {sub} ／ 額面のうち手取り {data.netRate.toFixed(1)}%
          </p>
        </div>
        <p className="num shrink-0 text-[13px] font-bold text-foreground-950">
          {formatYen(data.takeHome)}
        </p>
      </div>

      <div className="relative mt-2 h-6 w-full overflow-hidden rounded-md bg-background-200">
        <div
          className="absolute inset-y-0 left-0 rounded-md bg-secondary-200 transition-all duration-500 ease-out"
          style={{ width: `${grossWidth}%` }}
        ></div>
        <div
          className={`absolute inset-y-0 left-0 rounded-md transition-all duration-500 ease-out ${
            tone === "accent" ? "bg-accent-500" : "bg-foreground-400"
          }`}
          style={{ width: `${netWidth}%` }}
        ></div>
      </div>

      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="num text-[10px] text-foreground-600">
          額面 {formatYen(data.gross)}
        </span>
        <span className="num flex items-center gap-1 text-[10px] font-bold text-foreground-600">
          <i className="ri-subtract-line text-[11px] text-foreground-400"></i>
          年間 {formatYen(data.deductions)} 引かれる
        </span>
      </div>
    </div>
  );
}

export default function CareerResultPanel({ summary }: CareerResultPanelProps) {
  const { current, offer, diff, monthlyDiff, grossDiff, fiveYearDiff } = summary;
  const increased = diff >= 0;
  const maxGross = Math.max(current.gross, offer.gross, 1);

  const rows: { label: string; now: number; next: number; strong?: boolean }[] = [
    { label: "額面年収", now: current.gross, next: offer.gross },
    { label: "社会保険料（概算）", now: current.socialInsurance, next: offer.socialInsurance },
    { label: "所得税（復興特別所得税込み）", now: current.incomeTax, next: offer.incomeTax },
    { label: "住民税（均等割を含む）", now: current.residentTax, next: offer.residentTax },
    { label: "手取り（年間）", now: current.takeHome, next: offer.takeHome, strong: true },
  ];

  return (
    <section className="rounded-lg border border-background-300/70 bg-background-100 p-4 md:p-6">
      <header>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-600">
          Step 2 / Result
        </p>
        <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
          ビフォー・アフターの手取り
        </h2>
      </header>

      <div className={`mt-4 flex items-start gap-2.5 rounded-lg border px-3.5 py-3.5 ${increased ? "border-accent-200 bg-accent-50" : "warn-surface warn-line"}`}>
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${increased ? "bg-accent-500/10 text-accent-600" : "warn-dot"}`}>
          <i
            className={`${increased ? "ri-arrow-up-circle-line" : "ri-arrow-down-circle-line"} text-lg`}
          ></i>
        </span>
        <div className="min-w-0">
          <p className={`text-[10px] font-bold uppercase tracking-[0.14em] ${increased ? "text-accent-700" : "warn-ink"}`}>
            Take home difference
          </p>
          <div>
            <p className="mt-0.5 text-[12.5px] font-bold leading-snug text-foreground-950 md:text-[13.5px]">
              転職後の手取りは年間で
            </p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
              <span className={`num font-heading text-xl font-black leading-none md:text-2xl ${increased ? "text-accent-600" : "warn-ink"}`}>
                {increased ? "＋" : "−"}
                {formatYen(Math.abs(diff))}
              </span>
              <span className="text-[12px] font-bold text-foreground-950">
                {increased ? "アップ" : "ダウン"}
              </span>
            </p>
          </div>
          <p className={`num mt-0.5 text-[11.5px] font-bold ${increased ? "text-accent-700" : "warn-ink"}`}>
            月あたり {increased ? "＋" : "−"}
            {formatYen(Math.abs(monthlyDiff))} の変化
          </p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-background-50 p-4">
          <p className="flex items-center gap-1 text-[11px] font-bold text-foreground-500">
            <i className="ri-wallet-3-line text-sm text-foreground-400"></i>
            現在の手取り
          </p>
          <p className="num mt-1.5 font-heading text-[23px] font-black leading-none text-foreground-900 md:text-[26px]">
            {formatYen(current.takeHome)}
          </p>
          <div className="num mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-foreground-500">
            <span>月 {formatYen(current.takeHomeMonthly)}</span>
            <span className="text-foreground-300">|</span>
            <span>額面 {formatMan(current.gross)}</span>
          </div>
        </div>

        <div className="rounded-lg bg-background-50 p-4">
          <p className="flex items-center gap-1 text-[11px] font-bold text-foreground-500">
            <i className="ri-rocket-2-line text-sm text-accent-600"></i>
            転職後の手取り
          </p>
          <p className="num mt-1.5 font-heading text-[23px] font-black leading-none text-accent-600 md:text-[26px]">
            {formatYen(offer.takeHome)}
          </p>
          <div className="num mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-foreground-500">
            <span>月 {formatYen(offer.takeHomeMonthly)}</span>
            <span className="text-foreground-300">|</span>
            <span>額面 {formatMan(offer.gross)}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-background-50 p-3.5">
          <p className="text-[10px] font-bold text-foreground-500">額面の差</p>
          <p className="num mt-1 font-heading text-lg font-black text-foreground-950">
            {grossDiff >= 0 ? "＋" : "−"}
            {formatMan(Math.abs(grossDiff))}
          </p>
        </div>
        <div className="rounded-lg bg-background-50 p-3.5">
          <p className="text-[10px] font-bold text-foreground-500">手取りの差（月）</p>
          <p className={`num mt-1 font-heading text-lg font-black ${increased ? "text-accent-600" : "warn-ink"}`}>
            {monthlyDiff >= 0 ? "＋" : "−"}
            {formatYen(Math.abs(monthlyDiff))}
          </p>
        </div>
        <div className="rounded-lg bg-background-50 p-3.5">
          <p className="text-[10px] font-bold text-foreground-500">5年間の累計差</p>
          <p className="num mt-1 font-heading text-lg font-black text-foreground-950">
            {fiveYearDiff >= 0 ? "＋" : "−"}
            {formatMan(Math.abs(fiveYearDiff))}
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-background-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-foreground-700">額面と手取りの差を比べる</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex items-center gap-1 text-[10px] text-foreground-600">
              <span className="h-2 w-4 rounded-sm bg-foreground-400"></span>
              現在の手取り
            </span>
            <span className="flex items-center gap-1 text-[10px] text-foreground-600">
              <span className="h-2 w-4 rounded-sm bg-accent-500"></span>
              転職後の手取り
            </span>
            <span className="flex items-center gap-1 text-[10px] text-foreground-600">
              <span className="h-2 w-4 rounded-sm bg-secondary-200"></span>
              税金・社会保険料
            </span>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <SalaryBar
            label="現在の勤務先"
            sub={`賞与${inputBonusLabel(summary, "current")}`}
            data={current}
            maxGross={maxGross}
            tone="neutral"
          />
          <SalaryBar
            label="転職後の勤務先"
            sub={`賞与${inputBonusLabel(summary, "offer")}`}
            data={offer}
            maxGross={maxGross}
            tone="accent"
          />
        </div>

        <p className="mt-3 border-t border-background-200 pt-2.5 text-[10.5px] leading-relaxed text-foreground-500">
          バーの濃い部分が手取り、薄い部分が税金と社会保険料です。額面が増えるほど、薄い部分の割合も少しずつ大きくなります。
        </p>
      </div>

      <div className="mt-3 overflow-hidden rounded-lg bg-background-50">
        <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-2 border-b border-background-200 px-4 py-2.5">
          <span className="text-[10px] font-bold uppercase tracking-wide text-foreground-500">
            項目
          </span>
          <span className="text-right text-[10px] font-bold text-foreground-500">現在</span>
          <span className="text-right text-[10px] font-bold text-accent-700">転職後</span>
        </div>
        {rows.map((row) => (
          <div
            key={row.label}
            className={`grid grid-cols-[1.6fr_1fr_1fr] gap-2 border-b border-background-200/70 px-4 py-2.5 last:border-b-0 ${
              row.strong ? "bg-accent-50/60" : ""
            }`}
          >
            <span
              className={`text-[11px] leading-snug ${
                row.strong ? "font-bold text-foreground-900" : "text-foreground-600"
              }`}
            >
              {row.label}
            </span>
            <span className="num text-right text-[11.5px] font-bold text-foreground-800">
              {formatYen(row.now)}
            </span>
            <span className="num text-right text-[11.5px] font-bold text-accent-700">
              {formatYen(row.next)}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[10px] leading-relaxed text-foreground-500">
        <i className="ri-information-line mt-[1px] text-sm text-foreground-400"></i>
        概算です。給与所得控除・基礎控除・社会保険料（健康保険・介護保険・厚生年金・雇用保険の本人負担分）を簡易的に見積もっています。協会けんぽの全国平均料率・独身の場合で計算しており、扶養状況・加入する健康保険・お住まいの自治体・みなし残業の有無などで実際の金額は変わります。
      </p>

      <p className="mt-3 flex items-start gap-1.5 border-t border-background-200 pt-2.5 text-[9.5px] leading-relaxed text-foreground-500">
        <i className="ri-shield-check-line mt-[1px] shrink-0 text-[11px] text-primary-600"></i>
        計算根拠：令和8年分の所得税・令和9年度の住民税・令和8年度の保険料率（最終確認：2026年12月）
      </p>
    </section>
  );
}

function inputBonusLabel(summary: CareerSummary, key: "current" | "offer") {
  const data = key === "current" ? summary.current : summary.offer;
  if (data.bonusCount === 0) return "なし";
  return `年2回・1回あたり${formatMan(data.bonusPerPayment)}`;
}