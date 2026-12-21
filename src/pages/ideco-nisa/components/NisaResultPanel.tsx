import { formatMan, formatYen } from "@/utils/tax";
import type { NisaInput, NisaSummary } from "@/hooks/useNisaSimulation";

interface NisaResultPanelProps {
  input: NisaInput;
  summary: NisaSummary;
}

export default function NisaResultPanel({ input, summary }: NisaResultPanelProps) {
  const {
    years,
    marginalRate,
    residentRate,
    annualSaving,
    cumulativeSaving,
    idecoPrincipal,
    idecoValue,
    nisaPrincipal,
    nisaValue,
    totalPrincipal,
    totalValue,
    totalGain,
    taxFreeBenefit,
    totalBenefit,
  } = summary;

  const milestones = summary.milestones;
  const maxMilestone = Math.max(...milestones.map((point) => point.total), 1);

  // 積み上げ比較バー（元本＋運用益＋節税メリット）
  const benefitTotal = Math.max(1, totalPrincipal + totalGain + totalBenefit);
  const principalPct = (totalPrincipal / benefitTotal) * 100;
  const gainPct = (totalGain / benefitTotal) * 100;
  const benefitPct = (totalBenefit / benefitTotal) * 100;

  return (
    <section className="rounded-lg border border-background-300/70 bg-background-100 p-4 md:p-6">
      <header>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-600">
          Step 2 / Result
        </p>
        <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">
          節税額と60歳時点の資産
        </h2>
      </header>

      {/* 最上部：エメラルドの強調バッジ */}
      <div className="mt-4 rounded-lg border border-accent-200 bg-accent-50 px-4 py-4">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-500/12 text-accent-600">
            <i className="ri-gift-line text-xl"></i>
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-700">
              iDeCo tax saving
            </p>
            {input.idecoMonthly > 0 ? (
              <p className="mt-1 text-pretty text-[13px] font-bold leading-relaxed text-foreground-950 md:text-[14px]">
                iDeCoで60歳までに合計
                <span className="num mx-1 font-heading text-xl font-black text-accent-700 md:text-[24px]">
                  {formatMan(cumulativeSaving)}
                </span>
                の節税！
              </p>
            ) : (
              <p className="mt-1 text-pretty text-[13px] font-bold leading-relaxed text-foreground-950 md:text-[14px]">
                iDeCoの掛金を入れると、60歳までの節税額がここに表示されます
              </p>
            )}
            <p className="num mt-1 text-[11.5px] font-bold text-accent-700">
              年間 {formatYen(annualSaving)} ／ {years}年間の累計
            </p>
            <p className="num mt-0.5 text-[10.5px] text-foreground-600">
              適用される所得税率 {(marginalRate * 100).toFixed(0)}% ＋ 住民税{(residentRate * 100).toFixed(0)}%
            </p>
          </div>
        </div>
      </div>

      {/* Bento：年間節税額／将来の予想資産総額 */}
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-background-200 bg-background-50 p-4">
          <p className="flex items-center gap-1.5 text-[10.5px] font-bold text-foreground-600">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent-100 text-accent-700">
              <i className="ri-gift-line text-[12px]"></i>
            </span>
            年間節税額
          </p>
          <p className="num mt-2 font-heading text-[26px] font-black leading-none text-accent-700 md:text-[30px]">
            {formatYen(annualSaving)}
          </p>
          <p className="num mt-1.5 text-[10.5px] text-foreground-500">
            年 {formatMan(idecoPrincipal / years)} の掛金 × {((marginalRate + residentRate) * 100).toFixed(0)}%
          </p>
        </div>

        <div className="rounded-lg border border-background-200 bg-background-50 p-4">
          <p className="flex items-center gap-1.5 text-[10.5px] font-bold text-foreground-600">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary-100 text-primary-700">
              <i className="ri-line-chart-line text-[12px]"></i>
            </span>
            60歳時点の予想資産総額
          </p>
          <p className="num mt-2 font-heading text-[26px] font-black leading-none text-foreground-950 md:text-[30px]">
            {formatMan(totalValue)}
          </p>
          <p className="num mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] text-foreground-500">
            <span>元本 {formatMan(totalPrincipal)}</span>
            <span className="text-foreground-300">|</span>
            <span className="text-accent-700">運用益 +{formatMan(totalGain)}</span>
          </p>
        </div>
      </div>

      {/* 元本・運用益・節税メリットの積み上げ比較バー */}
      <div className="mt-3 rounded-lg border border-background-200 bg-background-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-foreground-700">
            元本・運用益・節税メリットの積み上げ
          </p>
          <span className="num rounded-full bg-primary-100 px-2 py-0.5 text-[10px] font-bold text-primary-700 whitespace-nowrap">
            合計 {formatMan(totalPrincipal + totalGain + totalBenefit)}
          </span>
        </div>

        <div className="mt-4 flex h-5 w-full overflow-hidden rounded-md bg-background-200">
          <div
            className="h-full bg-secondary-400 transition-all duration-500 ease-out"
            style={{ width: `${principalPct}%` }}
          ></div>
          <div
            className="h-full bg-primary-500 transition-all duration-500 ease-out"
            style={{ width: `${gainPct}%` }}
          ></div>
          <div
            className="h-full bg-accent-500 transition-all duration-500 ease-out"
            style={{ width: `${benefitPct}%` }}
          ></div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="rounded-md bg-background-100 px-2.5 py-2">
            <p className="flex items-center gap-1 text-[10px] font-bold text-foreground-600">
              <span className="h-2 w-2.5 rounded-sm bg-secondary-400"></span>
              元本
            </p>
            <p className="num mt-1 text-[12.5px] font-bold text-foreground-950">
              {formatMan(totalPrincipal)}
            </p>
          </div>
          <div className="rounded-md bg-background-100 px-2.5 py-2">
            <p className="flex items-center gap-1 text-[10px] font-bold text-foreground-600">
              <span className="h-2 w-2.5 rounded-sm bg-primary-500"></span>
              運用益
            </p>
            <p className="num mt-1 text-[12.5px] font-bold text-foreground-950">
              {formatMan(totalGain)}
            </p>
          </div>
          <div className="rounded-md bg-background-100 px-2.5 py-2">
            <p className="flex items-center gap-1 text-[10px] font-bold text-foreground-600">
              <span className="h-2 w-2.5 rounded-sm bg-accent-500"></span>
              節税・非課税メリット
            </p>
            <p className="num mt-1 text-[12.5px] font-bold text-accent-700">
              {formatMan(totalBenefit)}
            </p>
          </div>
        </div>

        <p className="mt-2 text-[10px] leading-relaxed text-foreground-500">
          節税メリット＝iDeCoの累計節税額
          <span className="num"> {formatMan(cumulativeSaving)}</span> ＋ NISAの非課税メリット
          <span className="num"> {formatMan(taxFreeBenefit)}</span>
        </p>
      </div>

      {/* 積立額の推移 */}
      <div className="mt-3 rounded-lg border border-background-200 bg-background-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-foreground-700">積立額の推移（{years}年間）</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex items-center gap-1 text-[10px] text-foreground-600">
              <span className="h-2 w-4 rounded-sm bg-primary-500"></span>
              元本
            </span>
            <span className="flex items-center gap-1 text-[10px] text-foreground-600">
              <span className="h-2 w-4 rounded-sm bg-accent-500"></span>
              運用益
            </span>
          </div>
        </div>

        <div className="mt-4 flex h-36 items-end gap-1.5 sm:gap-2">
          {milestones.map((point) => {
            const totalHeight = Math.max(6, Math.round((point.total / maxMilestone) * 78));
            const gainShare = point.total > 0 ? (point.gain / point.total) * 100 : 0;
            return (
              <div key={point.year} className="flex h-full flex-1 flex-col items-center justify-end">
                <span className="num mb-1 text-[9px] font-bold text-foreground-600">
                  {Math.round(point.total / 10000).toLocaleString("ja-JP")}
                </span>
                <div
                  className="relative w-full overflow-hidden rounded-t-sm"
                  style={{ height: `${totalHeight}%` }}
                >
                  <div className="absolute inset-x-0 bottom-0 h-full bg-primary-500"></div>
                  <div
                    className="absolute inset-x-0 top-0 bg-accent-500"
                    style={{ height: `${gainShare}%` }}
                  ></div>
                </div>
                <span className="num mt-1 text-[9px] text-foreground-500">{point.age}歳</span>
              </div>
            );
          })}
        </div>
        <p className="mt-2 border-t border-background-200 pt-2 text-[10px] text-foreground-500">
          縦軸の数字は資産額（万円）。年率{input.returnRate.toFixed(1)}%で一定に運用できたと仮定した場合の概算です。
        </p>
      </div>

      {/* iDeCo／新NISAの内訳 */}
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-background-200 bg-background-50 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1 text-[11px] font-bold text-foreground-600">
              <i className="ri-shield-keyhole-line text-sm text-primary-600"></i>
              iDeCo
            </p>
            <span className="num text-[10px] font-bold text-foreground-500 whitespace-nowrap">
              年 {formatMan(summary.idecoAnnual)} 拠出
            </span>
          </div>
          <p className="num mt-1.5 font-heading text-[21px] font-black leading-none text-foreground-950 md:text-[24px]">
            {formatMan(idecoValue)}
          </p>
          <div className="num mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-foreground-500">
            <span>元本 {formatMan(idecoPrincipal)}</span>
            <span className="text-foreground-300">|</span>
            <span className="text-accent-700">
              運用益 {formatMan(Math.max(0, idecoValue - idecoPrincipal))}
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-background-200 bg-background-50 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1 text-[11px] font-bold text-foreground-600">
              <i className="ri-plant-line text-sm text-accent-600"></i>
              新NISA
            </p>
            <span className="num text-[10px] font-bold text-foreground-500 whitespace-nowrap">
              年 {formatMan(summary.nisaAnnual)} 積立
            </span>
          </div>
          <p className="num mt-1.5 font-heading text-[21px] font-black leading-none text-accent-600 md:text-[24px]">
            {formatMan(nisaValue)}
          </p>
          <div className="num mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-foreground-500">
            <span>元本 {formatMan(nisaPrincipal)}</span>
            <span className="text-foreground-300">|</span>
            <span className="text-accent-700">
              非課税で残せる利益 {formatMan(taxFreeBenefit)}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[10px] leading-relaxed text-foreground-500">
        <i className="ri-information-line mt-[1px] text-sm text-foreground-400"></i>
        概算です。iDeCoの節税額は「掛金×（所得税の限界税率＋住民税10%）」で計算し、NISAは運用益への課税20.315%が不要になる分を非課税メリットとして表示しています。iDeCoは受け取り時に課税され、手数料や実際の運用成果によって金額は変わります。NISAは非課税期間が無期限のため、60歳以降も運用を続けられます。
      </p>

      <p className="mt-3 flex items-start gap-1.5 border-t border-background-200 pt-2.5 text-[9.5px] leading-relaxed text-foreground-500">
        <i className="ri-shield-check-line mt-[1px] shrink-0 text-[11px] text-primary-600"></i>
        計算根拠：令和8年（2026年）度 最新税制・新NISA制度ベース（最終確認：2026年12月）
      </p>
    </section>
  );
}