import { formatYen, type SimResult } from "@/utils/tax";

interface ResultPanelProps {
  currentResult: SimResult;
  whiteResult: SimResult;
  blue65Result: SimResult;
  savings: number;
  alreadyBlue65: boolean;
  isEmployee: boolean;
}

interface BarProps {
  label: string;
  sub: string;
  amount: number;
  max: number;
  tone: "neutral" | "accent";
}

function ComparisonBar({ label, sub, amount, max, tone }: BarProps) {
  const width = (amount / max) * 100;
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
  isEmployee,
}: ResultPanelProps) {
  const maxTax = Math.max(whiteResult.totalTax, blue65Result.totalTax, 1);
  const monthlyTakeHome = currentResult.takeHome / 12;

  const healthDiff = whiteResult.healthInsurance - blue65Result.healthInsurance;

  const rows = [
    { label: "所得税（復興特別所得税込み）", value: currentResult.incomeTax },
    { label: "住民税（均等割を含む）", value: currentResult.residentTax },
    { label: "社会保険料（概算）", value: currentResult.socialInsurance },
    { label: "課税所得（所得税）", value: currentResult.taxableIncome },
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
              65万円控除により、白色申告より税金が年間{formatYen(savings)}少なくなっています。
            </p>
          ) : savings === 0 ? (
            <p className="mt-0.5 text-[13px] font-bold leading-snug text-foreground-950 md:text-sm">
              {currentResult.profit === 0
                ? "売上から経費を引いた利益が出ると、節税額が表示されます。"
                : "この条件では、青色申告に変えても税額は変わりません。"}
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

      {!isEmployee && healthDiff > 0 ? (
        <p className="mt-3 rounded-md bg-background-50 px-3 py-2.5 text-[12px] leading-relaxed text-foreground-700">
          65万円控除にすると、税金のほかに国民健康保険料も年間およそ{formatYen(healthDiff)}下がる見込みです。
        </p>
      ) : null}
      {isEmployee && currentResult.profit > 0 && currentResult.profit <= 200000 ? (
        <p className="mt-3 rounded-md bg-background-50 px-3 py-2.5 text-[12px] leading-relaxed text-foreground-700">
          <b>副業の利益が20万円以下です。</b>
          所得税の確定申告が不要になる場合がありますが、住民税の申告は必要です。上の金額は、確定申告をした場合の計算です。
        </p>
      ) : null}
      <p className="mt-3 rounded-md border border-primary-200 bg-primary-50 px-3 py-2.5 text-[12px] leading-relaxed text-foreground-800">
        <b>青色申告には2つの条件があります。</b>
        副業が「事業所得」にあたること（帳簿がなく小規模な場合などは「雑所得」で対象外）、期限までに税務署へ申請していることです。いま白色申告の人は、2027年3月15日までの申請で令和9年（2027年）分から使えます。
      </p>

      <p className="mt-3 flex items-start gap-1.5 text-[10px] leading-relaxed text-foreground-500">
        <i className="ri-information-line mt-[1px] shrink-0 text-sm text-foreground-400"></i>
        ※詳細設定を未入力の場合は独身・扶養控除なしの目安です。社会保険料は、会社員は年収の15%（高年収では多めに出ます）、フリーランスは国民年金（月17,920円）と国民健康保険の目安（40歳未満・単身）で計算しています。住民税の配偶者・扶養控除は1人33万円です。実際の税額は、ほかの控除や自治体により異なります。
      </p>

      <p className="mt-3 flex items-start gap-1.5 border-t border-background-200 pt-2.5 text-[9.5px] leading-relaxed text-foreground-500">
        <i className="ri-shield-check-line mt-[1px] shrink-0 text-[11px] text-primary-600"></i>
        計算根拠：令和8年分の所得税・令和9年度の住民税（最終確認：2026年12月）
      </p>
    </section>
  );
}