import { formatMan, formatYen } from "@/utils/tax";
import type { UnemploymentSummary } from "@/hooks/useUnemploymentSimulation";

interface UnemploymentResultPanelProps {
  summary: UnemploymentSummary;
}

export default function UnemploymentResultPanel({ summary }: UnemploymentResultPanelProps) {
  const {
    dailyWage,
    benefitRate,
    dailyBenefit,
    benefitDays,
    totalBenefit,
    monthlyBenefit,
    waitingDays,
    restrictionDays,
    totalPeriodDays,
    reemploymentAllowance,
    meetsRequirement,
    capped,
    ageLabel,
    insuredLabel,
    reasonLabel,
  } = summary;

  const segments = [
    { label: "待機期間", days: waitingDays, tone: "bg-background-300", text: "text-foreground-700" },
    { label: "給付制限", days: restrictionDays, tone: "bg-secondary-400", text: "text-foreground-700" },
    { label: "基本手当の受給", days: benefitDays, tone: "bg-accent-500", text: "text-foreground-700" },
  ].filter((segment) => segment.days > 0);

  return (
    <section className="rounded-lg border border-background-300/70 bg-background-100 p-4 md:p-6">
      <header>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-600">
          Step 2 / Result
        </p>
        <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
          もらえる総額とスケジュール
        </h2>
      </header>

      {/* 最上部：エメラルドの強調バッジ */}
      <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-accent-200 bg-accent-50 px-3.5 py-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-500/12 text-accent-600">
          <i className="ri-hand-coin-line text-lg"></i>
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-700">
            Total benefit
          </p>
          <p className="mt-0.5 text-pretty text-[12.5px] font-bold leading-snug text-foreground-950 md:text-[13.5px]">
            {meetsRequirement
              ? `もらえる総額目安：約${formatMan(totalBenefit)}（給付日数${benefitDays}日）`
              : "加入期間が12か月未満のため、受給できない可能性があります"}
          </p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
            <span className="num font-heading text-2xl font-black leading-none text-accent-700 md:text-[28px]">
              {formatYen(totalBenefit)}
            </span>
            <span className="text-[11.5px] font-bold text-foreground-700">（概算）</span>
          </p>
          <p className="num mt-1 text-[11.5px] font-bold text-accent-700">
            基本手当日額 {formatYen(dailyBenefit)} × {benefitDays}日分
          </p>
        </div>
      </div>

      {/* Bento：基本手当日額／1ヶ月あたりの目安額 */}
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-background-200 bg-background-50 p-3.5">
          <p className="flex items-center gap-1.5 text-[10.5px] font-bold text-foreground-600">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent-100 text-accent-700">
              <i className="ri-coins-line text-[12px]"></i>
            </span>
            基本手当日額
          </p>
          <p className="num mt-2 font-heading text-xl font-black leading-none text-foreground-950">
            {formatYen(dailyBenefit)}
          </p>
          <p className="num mt-1.5 text-[10.5px] text-foreground-500">
            賃金日額 {formatYen(dailyWage)} × 給付率 {(benefitRate * 100).toFixed(1)}%
            {capped ? "（上限で調整）" : ""}
          </p>
        </div>

        <div className="rounded-lg border border-background-200 bg-background-50 p-3.5">
          <p className="flex items-center gap-1.5 text-[10.5px] font-bold text-foreground-600">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary-100 text-primary-700">
              <i className="ri-calendar-line text-[12px]"></i>
            </span>
            1ヶ月あたりの目安額
          </p>
          <p className="num mt-2 font-heading text-xl font-black leading-none text-foreground-950">
            {formatYen(monthlyBenefit)}
          </p>
          <p className="mt-1.5 text-[10.5px] text-foreground-500">
            基本手当日額 × 30日で換算した月額
          </p>
        </div>
      </div>

      {/* 受給開始までのスケジュール */}
      <div className="mt-3 rounded-lg border border-background-200 bg-background-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-foreground-700">
            受給開始までのスケジュール目安
          </p>
          <p className="num text-[10px] text-foreground-500">
            合計 {totalPeriodDays}日（約{Math.round(totalPeriodDays / 30)}か月）
          </p>
        </div>

        <div className="mt-3 flex h-7 w-full overflow-hidden rounded-md">
          {segments.map((segment) => (
            <div
              key={segment.label}
              className={`flex items-center justify-center ${segment.tone} transition-all duration-500`}
              style={{ width: `${(segment.days / totalPeriodDays) * 100}%` }}
            >
              {segment.days / totalPeriodDays > 0.16 ? (
                <span className="num px-1 text-[9px] font-bold text-background-50">
                  {segment.days}日
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <ul className="mt-3 space-y-2">
          <li className="flex items-start justify-between gap-2">
            <span className="flex items-start gap-1.5 text-[10.5px] leading-relaxed text-foreground-600">
              <span className="mt-[5px] h-2 w-2 shrink-0 rounded-full bg-background-300"></span>
              待機期間（申請から7日間）
            </span>
            <span className="num shrink-0 text-[10.5px] font-bold text-foreground-800">
              {waitingDays}日
            </span>
          </li>
          <li className="flex items-start justify-between gap-2">
            <span className="flex items-start gap-1.5 text-[10.5px] leading-relaxed text-foreground-600">
              <span className="mt-[5px] h-2 w-2 shrink-0 rounded-full bg-secondary-400"></span>
              給付制限（{reasonLabel}／{restrictionDays > 0 ? "原則1か月" : "なし"}）
            </span>
            <span className="num shrink-0 text-[10.5px] font-bold text-foreground-800">
              {restrictionDays > 0 ? `${restrictionDays}日` : "なし"}
            </span>
          </li>
          <li className="flex items-start justify-between gap-2">
            <span className="flex items-start gap-1.5 text-[10.5px] leading-relaxed text-foreground-600">
              <span className="mt-[5px] h-2 w-2 shrink-0 rounded-full bg-accent-500"></span>
              基本手当の受給（4週間に1回の認定）
            </span>
            <span className="num shrink-0 text-[10.5px] font-bold text-foreground-800">
              {benefitDays}日
            </span>
          </li>
        </ul>

        <p className="mt-3 border-t border-background-200 pt-2.5 text-[10.5px] leading-relaxed text-foreground-500">
          退職日の翌日から起算して、待機7日のあと給付制限を経て支給が始まる流れです。申請が遅れた分だけ受給できる日が減るため、離職票が届いたら早めにハローワークで手続きしましょう。
        </p>
      </div>

      {/* 条件と金額の内訳 */}
      <div className="mt-3 rounded-lg border border-background-200 bg-background-50 p-4">
        <p className="text-[11px] font-bold text-foreground-700">計算に使った条件</p>
        <div className="mt-2.5 space-y-2">
          {[
            { label: "退職時の年齢", value: ageLabel },
            { label: "雇用保険の加入期間", value: insuredLabel },
            { label: "退職理由", value: reasonLabel },
            { label: "賃金日額（離職前6か月の平均）", value: formatYen(dailyWage) },
            { label: "基本手当日額", value: `${formatYen(dailyBenefit)}（${benefitDays}日）` },
            { label: "受給総額（概算）", value: formatYen(totalBenefit) },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 border-b border-background-200/70 pb-2 last:border-b-0 last:pb-0"
            >
              <span className="text-[11px] leading-snug text-foreground-600">{row.label}</span>
              <span className="num shrink-0 text-[11.5px] font-bold text-foreground-900">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {meetsRequirement ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-accent-50/70 px-4 py-3">
          <p className="text-[10.5px] leading-relaxed text-foreground-700">
            早めに再就職した場合の再就職手当（目安）
          </p>
          <p className="num text-[12.5px] font-bold text-accent-700">
            約 {formatMan(reemploymentAllowance)}
          </p>
        </div>
      ) : null}

      <p className="mt-3 flex items-start gap-1.5 text-[10px] leading-relaxed text-foreground-500">
        <i className="ri-information-line mt-[1px] text-sm text-foreground-400"></i>
        概算です。賃金日額は離職前6か月の賃金合計を180で割った金額、給付率は50〜80%の範囲で簡易的に計算しています。年齢区分別の上限額・所定給付日数は目安で、実際の支給額と日数はハローワークが決定します。
      </p>

      <p className="mt-3 flex items-start gap-1.5 border-t border-background-200 pt-2.5 text-[9.5px] leading-relaxed text-foreground-500">
        <i className="ri-shield-check-line mt-[1px] shrink-0 text-[11px] text-primary-600"></i>
        計算根拠：令和8年（2026年）最新 雇用保険基本手当日額表ベース（最終確認：2026年12月）
      </p>
    </section>
  );
}