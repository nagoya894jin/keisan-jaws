import { formatMan, formatYen } from "@/utils/tax";
import type { DxSummary } from "@/hooks/useDxSimulation";

interface DxResultPanelProps {
  summary: DxSummary;
}

const numberFormat = new Intl.NumberFormat("ja-JP");
const formatHours = (value: number) => `${numberFormat.format(value)}時間`;

interface BarProps {
  label: string;
  sub: string;
  hours: number;
  max: number;
  tone: "neutral" | "accent";
}

function HourBar({ label, sub, hours, max, tone }: BarProps) {
  const width = Math.max(hours > 0 ? 4 : 0, Math.round((hours / Math.max(max, 1)) * 100));
  return (
    <div>
      <div className="flex items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[12px] font-bold text-foreground-900">{label}</p>
          <p className="text-[10px] text-foreground-500">{sub}</p>
        </div>
        <p className="num shrink-0 text-[12.5px] font-bold text-foreground-900">
          {formatHours(hours)}
        </p>
      </div>
      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-background-200">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            tone === "accent" ? "bg-accent-500" : "bg-foreground-300"
          }`}
          style={{ width: `${width}%` }}
        ></div>
      </div>
    </div>
  );
}

export default function DxResultPanel({ summary }: DxResultPanelProps) {
  const {
    monthlyHours,
    annualHours,
    savedMonthlyHours,
    savedAnnualHours,
    savedCostAnnual,
    savedCostMonthly,
    remainingMonthlyHours,
    reductionRate,
    breakdown,
  } = summary;

  const hasSaving = savedAnnualHours > 0;

  return (
    <section className="rounded-lg border border-background-300/70 bg-background-100 p-4 md:p-6">
      <header>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-600">
          Step 2 / Result
        </p>
        <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
          DXで戻ってくる時間とコスト
        </h2>
      </header>

      <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-accent-200 bg-accent-50 px-3.5 py-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-accent-600">
          <i
            className={`${hasSaving ? "ri-flashlight-line" : "ri-error-warning-line"} text-base`}
          ></i>
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-700">
            Annual impact
          </p>
          {hasSaving ? (
            <div>
              <p className="mt-0.5 text-[12.5px] font-bold leading-snug text-foreground-950 md:text-[13.5px]">
                クラウド導入で年間
              </p>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
                <span className="flex items-baseline gap-1">
                  <span className="num font-heading text-xl font-black leading-none text-accent-600 md:text-2xl">
                    {formatHours(savedAnnualHours)}
                  </span>
                  <span className="text-[10px] font-bold text-foreground-500">の時間</span>
                </span>
                <span className="flex items-baseline gap-1">
                  <span className="num font-heading text-xl font-black leading-none text-accent-600 md:text-2xl">
                    約{formatMan(savedCostAnnual)}
                  </span>
                  <span className="text-[10px] font-bold text-foreground-500">のコスト</span>
                </span>
              </div>
              <p className="mt-1 text-[11px] font-bold leading-relaxed text-accent-700">
                ムダ時間と人件費、どちらも減ります。
              </p>
            </div>
          ) : (
            <p className="mt-0.5 text-[13px] font-bold leading-snug text-foreground-950 md:text-sm">
              手作業の業務を選ぶと、削減できる時間と人件費が表示されます。
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-background-50 p-4">
          <p className="flex items-center gap-1 text-[11px] font-bold text-foreground-500">
            <i className="ri-timer-line text-sm text-primary-600"></i>
            現在のムダ時間
          </p>
          <p className="num mt-1.5 font-heading text-[24px] font-black leading-none text-foreground-950 md:text-[27px]">
            {formatHours(monthlyHours)}
            <span className="ml-1 text-[11px] font-bold text-foreground-500">/ 月</span>
          </p>
          <div className="mt-2 flex items-baseline gap-1.5 border-t border-background-200 pt-2">
            <span className="text-[10px] text-foreground-500">年間</span>
            <span className="num text-[13px] font-black text-foreground-900">
              {formatHours(annualHours)}
            </span>
          </div>
        </div>

        <div className="rounded-lg bg-background-50 p-4">
          <p className="flex items-center gap-1 text-[11px] font-bold text-foreground-500">
            <i className="ri-money-dollar-circle-line text-sm text-accent-600"></i>
            削減できる人件費
          </p>
          <p className="num mt-1.5 font-heading text-[24px] font-black leading-none text-accent-600 md:text-[27px]">
            {formatMan(savedCostAnnual)}
            <span className="ml-1 text-[11px] font-bold text-foreground-500">/ 年</span>
          </p>
          <div className="mt-2 flex items-baseline gap-1.5 border-t border-background-200 pt-2">
            <span className="text-[10px] text-foreground-500">月あたり</span>
            <span className="num text-[13px] font-black text-foreground-900">
              {formatYen(savedCostMonthly)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-background-50 p-3.5">
          <p className="text-[10px] font-bold text-foreground-500">年間の削減時間</p>
          <p className="num mt-1 font-heading text-lg font-black text-foreground-950">
            {formatHours(savedAnnualHours)}
          </p>
        </div>
        <div className="rounded-lg bg-background-50 p-3.5">
          <p className="text-[10px] font-bold text-foreground-500">削減できる割合</p>
          <p className="num mt-1 font-heading text-lg font-black text-foreground-950">
            {reductionRate}%
          </p>
        </div>
        <div className="rounded-lg bg-background-50 p-3.5">
          <p className="text-[10px] font-bold text-foreground-500">月あたりの削減時間</p>
          <p className="num mt-1 font-heading text-lg font-black text-foreground-950">
            {formatHours(savedMonthlyHours)}
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-lg bg-background-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-foreground-700">
            現状 vs DX後（月あたりの事務作業時間）
          </p>
          <span className="inline-flex items-center gap-1 rounded-full bg-accent-100 px-2 py-0.5 text-[10px] font-bold text-accent-800">
            <i className="ri-arrow-down-line text-[11px]"></i>
            {formatHours(savedMonthlyHours)} 削減
          </span>
        </div>
        <div className="mt-3 space-y-3.5">
          <HourBar
            label="現状"
            sub={`${breakdown.length}種類の手作業`}
            hours={monthlyHours}
            max={monthlyHours}
            tone="neutral"
          />
          <HourBar
            label="DX後"
            sub="クラウド連携で残るのは確認・判断業務"
            hours={remainingMonthlyHours}
            max={monthlyHours}
            tone="accent"
          />
        </div>
      </div>

      <div className="mt-3 rounded-lg bg-background-50 p-4">
        <p className="text-[11px] font-bold text-foreground-700">業務ごとの内訳と削減見込み</p>
        {breakdown.length > 0 ? (
          <ul className="mt-2.5 space-y-2">
            {breakdown.map((item) => (
              <li key={item.id} className="flex items-center gap-2.5">
                <span className="w-[42%] shrink-0 truncate text-[11px] text-foreground-600">
                  {item.label}
                </span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-background-200">
                  <span
                    className="block h-full rounded-full bg-primary-400"
                    style={{ width: `${Math.round(item.ratio * 100)}%` }}
                  ></span>
                </span>
                <span className="num w-[86px] shrink-0 text-right text-[10.5px] font-bold text-foreground-800">
                  {formatHours(item.savedMonthlyHours)}
                  <span className="ml-0.5 text-[9px] font-medium text-foreground-400">/月</span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[11px] text-foreground-500">
            左のカードで手作業の業務を選んでください。
          </p>
        )}
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[10px] leading-relaxed text-foreground-500">
        <i className="ri-information-line mt-[1px] text-sm text-foreground-400"></i>
        概算です。削減時間は手作業にかかる時間に業務ごとの自動化率を掛けて算出しており、クラウドツールの月額費用は含みません。実際の効果は運用ルールや定着率によって変わります。
      </p>

      <p className="mt-3 flex items-start gap-1.5 border-t border-background-200 pt-2.5 text-[9.5px] leading-relaxed text-foreground-500">
        <i className="ri-shield-check-line mt-[1px] shrink-0 text-[11px] text-primary-600"></i>
        計算根拠：業務ごとの作業時間と自動化率を当サイトで仮定した概算です。税金への影響は含みません（最終確認：2026年12月）
      </p>
    </section>
  );
}