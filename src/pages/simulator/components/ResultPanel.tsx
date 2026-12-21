import { formatYen, type SimResult } from "@/utils/tax";

interface ResultPanelProps {
  currentResult: SimResult;
  whiteResult: SimResult;
  blue65Result: SimResult;
  savings: number;
  alreadyBlue65: boolean;
}

interface BarProps {
  label: string;
  sub: string;
  amount: number;
  max: number;
  tone: "neutral" | "accent";
}

function ComparisonBar({ label, sub, amount, max, tone }: BarProps) {
  const width = Math.max(6, Math.round((amount / max) * 100));
  return (
    <div>
      <div className="flex items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[12px] font-bold text-foreground-900">{label}</p>
          <p className="text-[10px] text-foreground-500">{sub}</p>
        </div>
        <p className="num shrink-0 text-[13px] font-bold text-foreground-900">
          {formatYen(amount)}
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

export default function ResultPanel({
  currentResult,
  whiteResult,
  blue65Result,
  savings,
  alreadyBlue65,
}: ResultPanelProps) {
  const maxTax = Math.max(whiteResult.totalTax, blue65Result.totalTax, 1);
  const monthlyTakeHome = currentResult.takeHome / 12;

  const rows = [
    { label: "所得税（復興特別所得税込み）", value: currentResult.incomeTax },
    { label: "住民税（均等割を含む）", value: currentResult.residentTax },
    { label: "社会保険料（概算）", value: currentResult.socialInsurance },
    { label: "課税所得", value: currentResult.taxableIncome },
  ];

  return (
    <section className="rounded-lg border border-background-300/70 bg-background-100 p-4 md:p-6">
      <header>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-600">
          Step 2 / Result
        </p>
        <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
          あなたの概算結果
        </h2>
      </header>

      {/* 強調バッジ */}
      <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-accent-200 bg-accent-50 px-3.5 py-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-accent-600">
          <i className="ri-sparkling-2-line text-base"></i>
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-700">
            Blue return simulation
          </p>
          {alreadyBlue65 ? (
            <p className="mt-0.5 text-[13px] font-bold leading-snug text-foreground-950 md:text-sm">
              すでに青色申告（65万円）を選択中。最大限の控除が使えています。
            </p>
          ) : (
            <div>
              <p className="mt-0.5 text-[12.5px] font-bold leading-snug text-foreground-950 md:text-[13.5px]">
                青色申告（65万円）に変えると、年間で
              </p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                <span className="num font-heading text-xl font-black leading-none text-accent-600 md:text-2xl">
                  {formatYen(savings)}
                </span>
                <span className="text-[12px] font-bold text-foreground-950">
                  お得になります
                </span>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bento数値カード */}
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-background-50 p-4">
          <p className="flex items-center gap-1 text-[11px] font-bold text-foreground-500">
            <i className="ri-wallet-3-line text-sm text-accent-600"></i>
            手取り額（年間）
          </p>
          <p className="num mt-1.5 font-heading text-[26px] font-black leading-none text-accent-600 md:text-[30px]">
            {formatYen(currentResult.takeHome)}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-[10px] leading-snug text-foreground-500">
            <i className="ri-calendar-line text-[11px]"></i>
            月あたり
            <span className="num font-bold text-foreground-700">
              {formatYen(monthlyTakeHome)}
            </span>
          </p>
        </div>

        <div className="rounded-lg bg-background-50 p-4">
          <p className="flex items-center gap-1 text-[11px] font-bold text-foreground-500">
            <i className="ri-receipt-line text-sm text-primary-600"></i>
            税金合計
          </p>
          <p className="num mt-1.5 font-heading text-[26px] font-black leading-none text-foreground-950 md:text-[30px]">
            {formatYen(currentResult.totalTax)}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-[10px] leading-snug text-foreground-500">
            <i className="ri-calendar-line text-[11px]"></i>
            月あたり
            <span className="num font-bold text-foreground-700">
              {formatYen(currentResult.totalTax / 12)}
            </span>
          </p>
        </div>
      </div>

      {/* 内訳 */}
      <div className="mt-3 rounded-lg bg-background-50 px-4 py-1">
        <dl className="divide-y divide-background-200">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <dt className="text-[11.5px] text-foreground-600">{row.label}</dt>
              <dd className="num shrink-0 text-[12.5px] font-bold text-foreground-900">
                {formatYen(row.value)}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* 比較バー */}
      <div className="mt-4 rounded-lg bg-background-50 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-foreground-700">
            白色申告 vs 青色申告（65万円）
          </p>
          <span className="shrink-0 rounded-full bg-secondary-100 px-2 py-0.5 text-[10px] font-bold text-secondary-700 whitespace-nowrap">
            税金合計で比較
          </span>
        </div>

        <div className="mt-3 space-y-3.5">
          <ComparisonBar
            label="白色申告"
            sub="特別控除なし"
            amount={whiteResult.totalTax}
            max={maxTax}
            tone="neutral"
          />
          <ComparisonBar
            label="青色申告（65万円控除）"
            sub="複式簿記＋電子申告が条件"
            amount={blue65Result.totalTax}
            max={maxTax}
            tone="accent"
          />
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 rounded-md bg-accent-50 px-3 py-2.5">
          <span className="text-[11px] font-bold text-accent-800">
            税金の差額（年間）
          </span>
          <span className="num shrink-0 font-heading text-base font-black text-accent-700">
            −
            {formatYen(Math.max(0, whiteResult.totalTax - blue65Result.totalTax))}
          </span>
        </div>
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[10px] leading-relaxed text-foreground-500">
        <i className="ri-information-line mt-[1px] shrink-0 text-sm text-foreground-400"></i>
        ※詳細設定を未入力の場合は独身・扶養控除なしの目安です。給与所得控除・基礎控除・社会保険料を簡易的に見積もった概算で、実際の税額は所得控除や自治体により異なります。
      </p>

      <p className="mt-3 flex items-start gap-1.5 border-t border-background-200 pt-2.5 text-[9.5px] leading-relaxed text-foreground-500">
        <i className="ri-shield-check-line mt-[1px] shrink-0 text-[11px] text-primary-600"></i>
        計算根拠：令和8年（2026年）度 最新税制・法令ベース（最終確認：2026年12月）
      </p>
    </section>
  );
}