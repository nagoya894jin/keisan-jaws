import { formatMan, formatYen } from "@/utils/tax";
import type { WallStatus, InsurancePlan, WallSummary } from "@/hooks/useWallSimulation";

interface WallResultPanelProps {
  summary: WallSummary;
}

const STATUS_STYLE: Record<
  WallStatus,
  { wrap: string; chip: string; iconWrap: string; icon: string; amount: string }
> = {
  safe: {
    wrap: "border-accent-200 bg-accent-50",
    chip: "bg-accent-100 text-accent-800",
    iconWrap: "bg-accent-500/12 text-accent-600",
    icon: "ri-shield-check-line",
    amount: "text-accent-700",
  },
  warning: {
    wrap: "warn-surface warn-line border",
    chip: "warn-chip",
    iconWrap: "warn-dot",
    icon: "ri-error-warning-line",
    amount: "warn-ink",
  },
  insured: {
    wrap: "warn-surface warn-line border",
    chip: "warn-chip",
    iconWrap: "warn-dot",
    icon: "ri-shield-line",
    amount: "warn-ink",
  },
};

function statusCopy(status: WallStatus, gap: number, loss: number, wall: string, plan: InsurancePlan) {
  if (status === "safe") {
    return loss > 0
      ? `いまは扶養内の安全圏。${wall}の壁まであと${formatMan(gap)}で、超えると手取りが約${formatMan(loss)}減る可能性があります。`
      : `いまは扶養内の安全圏。${wall}の壁まであと${formatMan(gap)}。超えても手取りは増える見込みです。`;
  }
  if (status === "warning") {
    return `あと${formatMan(gap)}働くと「働き損ゾーン」に入ります。${wall}を超えた瞬間に手取りが約${formatMan(loss)}減る計算です。`;
  }
  if (plan === "own") {
    return `年収が${wall}以上のため扶養から外れ、国民健康保険などを自分で払う計算です。${wall}の手前と比べると、超えた直後の手取りは約${formatMan(loss)}減ります。`;
  }
  return `${wall}以上働いているため社会保険に加入済みです。目先の手取りは増えにくいものの、将来の年金額は増えていきます。`;
}

export default function WallResultPanel({ summary }: WallResultPanelProps) {
  const {
    current,
    status,
    applicableWallLabel,
    gapToWall,
    lossAmount,
    trend,
    taxTotal,
    spouseDeduction,
  } = summary;

  const style = STATUS_STYLE[status];
  const chipLabel =
    status === "safe" ? "安全圏" : status === "warning" ? "働き損ゾーン" : current.plan === "own" ? "扶養の対象外" : "社会保険 加入済み";
  const maxGross = Math.max(...trend.map((row) => row.gross), 1);

  return (
    <section className="rounded-lg border border-background-300/70 bg-background-100 p-4 md:p-6">
      <header>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-600">
          Step 2 / Result
        </p>
        <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
          現在の手取りと働き損の判定
        </h2>
      </header>

      {/* 最上部：現在の手取り額（年・月）＋判定バッジ */}
      <div className={`mt-4 rounded-lg border px-4 py-4 ${style.wrap}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-foreground-700">現在の手取り額</p>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold whitespace-nowrap ${style.chip}`}
          >
            <i
              className={`${
                status === "safe" ? "ri-checkbox-circle-fill" : "ri-alert-fill"
              } text-[11px]`}
            ></i>
            {chipLabel}
          </span>
        </div>

        <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span
            className={`num font-heading text-[28px] font-black leading-none md:text-[34px] ${style.amount}`}
          >
            {formatYen(current.takeHome)}
          </span>
          <span className="text-[11.5px] font-bold text-foreground-700">／ 年</span>
        </p>
        <p className="num mt-1.5 text-[12px] font-bold text-foreground-800">
          月あたり {formatYen(current.monthlyTakeHome)}
          <span className="ml-2 font-medium text-foreground-500">
            年収 {formatMan(current.gross)}
          </span>
        </p>

        <div className={`mt-3 flex items-start gap-2 border-t pt-2.5 ${status === "safe" ? "border-accent-200" : "warn-line"}`}>
          <i className={`${style.icon} mt-[1px] text-sm ${style.amount}`}></i>
          <p className="text-[11px] leading-[1.85] text-foreground-700">
            {statusCopy(status, gapToWall, lossAmount, applicableWallLabel, current.plan)}
          </p>
        </div>
      </div>

      {/* Bento：所得税・住民税／社会保険料 */}
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-background-200 bg-background-50 p-3.5">
          <p className="flex items-center gap-1.5 text-[10.5px] font-bold text-foreground-600">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-secondary-100 text-secondary-700">
              <i className="ri-file-text-line text-[12px]"></i>
            </span>
            所得税・住民税
          </p>
          <p className="num mt-2 font-heading text-xl font-black leading-none text-foreground-950">
            {formatYen(taxTotal)}
          </p>
          <p className="num mt-1.5 text-[10.5px] text-foreground-500">
            所得税 {formatYen(current.incomeTax)} ／ 住民税 {formatYen(current.residentTax)}
          </p>
        </div>

        <div className="rounded-lg border border-background-200 bg-background-50 p-3.5">
          <p className="flex items-center gap-1.5 text-[10.5px] font-bold text-foreground-600">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary-100 text-primary-700">
              <i className="ri-shield-line text-[12px]"></i>
            </span>
            社会保険料
          </p>
          <p
            className={`num mt-2 font-heading text-xl font-black leading-none ${
              current.insured ? "text-foreground-950" : "text-accent-700"
            }`}
          >
            {current.insured ? formatYen(current.socialInsurance) : "0円"}
          </p>
          <p className="mt-1.5 text-[10.5px] text-foreground-500">
            {current.plan === "company"
              ? "本人負担の目安（年収の15%で概算）"
              : current.plan === "own"
                ? "国民健康保険・国民年金の目安（学生は健康保険のみ）"
                : "扶養内のため負担なし"}
          </p>
        </div>
      </div>

      {/* 年収別の手取り推移 */}
      <div className="mt-3 rounded-lg border border-background-200 bg-background-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-foreground-700">年収別の手取り推移</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex items-center gap-1 text-[10px] text-foreground-600">
              <span className="h-2 w-4 rounded-sm bg-accent-500"></span>
              手取り（扶養内）
            </span>
            <span className="flex items-center gap-1 text-[10px] text-foreground-600">
              <span className="warn-bar h-2 w-4 rounded-sm"></span>
              手取り（社会保険料の負担あり）
            </span>
          </div>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {trend.map((row) => {
            const trackWidth = Math.max(12, Math.round((row.gross / maxGross) * 100));
            const netWidth = Math.max(4, Math.round((row.takeHome / maxGross) * 100));
            return (
              <div key={row.gross}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                  <span className="flex items-center gap-1.5">
                    <span
                      className={`num text-[11px] font-bold ${
                        row.isCurrent ? "text-foreground-950" : "text-foreground-700"
                      }`}
                    >
                      {row.label}
                    </span>
                    {row.isCurrent ? (
                      <span className="rounded-full bg-primary-100 px-1.5 py-0.5 text-[9px] font-bold text-primary-700 whitespace-nowrap">
                        現在
                      </span>
                    ) : null}
                  </span>
                  <span
                    className={`num text-[11px] font-bold ${
                      row.isCurrent ? "text-foreground-950" : "text-foreground-600"
                    }`}
                  >
                    {formatYen(row.takeHome)}
                  </span>
                </div>
                <div
                  className={`relative mt-1 h-4 overflow-hidden rounded-md ${
                    row.isCurrent ? "bg-background-200" : "bg-background-200/70"
                  }`}
                  style={{ width: `${trackWidth}%` }}
                >
                  <div
                    className={`absolute inset-y-0 left-0 rounded-md transition-all duration-500 ease-out ${
                      row.insured ? "warn-bar" : "bg-accent-500"
                    }`}
                    style={{ width: `${Math.min(100, (netWidth / trackWidth) * 100)}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-3 border-t border-background-200 pt-2.5 text-[10.5px] leading-relaxed text-foreground-500">
          バーの長さが年収、塗りの部分が手取りです。社会保険料を払う年収（オレンジ）では、塗りが短くなることがあります。
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-background-200 bg-background-50 px-4 py-3">
        <p className="text-[10.5px] leading-relaxed text-foreground-600">
          配偶者控除・配偶者特別控除の対象額（世帯側の目安）
        </p>
        <p className="num text-[12px] font-bold text-foreground-950">{formatMan(spouseDeduction)}</p>
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[10px] leading-relaxed text-foreground-500">
        <i className="ri-information-line mt-[1px] text-sm text-foreground-400"></i>
        概算です。給与所得控除・基礎控除・住民税（所得割10%・均等割5,000円）・社会保険料（勤務先で加入する場合は本人負担15%相当、扶養から外れる場合は国民年金 月17,920円＋国民健康保険の目安）を簡易的に見積もっています。実際の加入判定は勤務先・年金事務所の確認が必要です。
      </p>

      <p className="mt-3 flex items-start gap-1.5 border-t border-background-200 pt-2.5 text-[9.5px] leading-relaxed text-foreground-500">
        <i className="ri-shield-check-line mt-[1px] shrink-0 text-[11px] text-primary-600"></i>
        計算根拠：令和8年（2026年）度 最新税制・社会保険制度ベース（最終確認：2026年12月）
      </p>
    </section>
  );
}