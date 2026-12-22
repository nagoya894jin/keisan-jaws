import { formatYen } from "@/utils/tax";
import type { MedicalResult } from "@/utils/deduction";

interface MedicalResultPanelProps {
  result: MedicalResult;
  paid: number;
  reimbursed: number;
}

export default function MedicalResultPanel({ result, paid, reimbursed }: MedicalResultPanelProps) {
  const short = Math.max(0, result.threshold - Math.max(0, paid - reimbursed));
  const rows = [
    { label: "払った医療費", value: formatYen(paid) },
    { label: "保険金などで戻った額", value: reimbursed > 0 ? `−${formatYen(reimbursed)}` : "0円" },
    { label: "差し引く額（10万円か、所得の5%の少ないほう）", value: `−${formatYen(result.threshold)}` },
  ];
  let message = "医療費控除の対象ですが、もともとの税金が少ないため、安くなる額はありません。";
  if (result.deduction === 0) {
    message = `医療費があと${formatYen(short)}を超えると、控除を受けられます。生計が同じ家族の分も合算できます。`;
  } else if (result.totalCut > 0) {
    message = "所得税は確定申告のあとに振り込まれ、住民税は2027年6月からの1年分が安くなります。";
  }

  return (
    <section className="rounded-lg border border-background-300/70 bg-background-100 p-4 md:p-6">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-600">Step 2 / Result</p>
      <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">安くなる税金の目安</h2>

      <div className="mt-4 rounded-lg border border-accent-200 bg-accent-50 px-4 py-4">
        <p className="text-[11px] font-bold text-foreground-700">所得税と住民税の合計</p>
        <p className="num mt-1.5 font-heading text-[34px] font-black leading-none text-accent-700 md:text-[42px]" aria-live="polite">
          {formatYen(result.totalCut)}
        </p>
        <p className="mt-3 border-t border-accent-200 pt-2.5 text-[11.5px] leading-[1.85] text-foreground-700">{message}</p>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          { label: "戻ってくる所得税", value: result.incomeTaxCut, note: "確定申告で指定した口座に入る" },
          { label: "安くなる住民税", value: result.residentTaxCut, note: "振り込みではなく、請求額が減る" },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-background-200 bg-background-50 p-3.5">
            <p className="text-[10.5px] font-bold text-foreground-600">{item.label}</p>
            <p className="num mt-2 font-heading text-xl font-black leading-none text-foreground-950">{formatYen(item.value)}</p>
            <p className="mt-1.5 text-[10.5px] text-foreground-500">{item.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-background-200 bg-background-50 p-4">
        <p className="text-[11px] font-bold text-foreground-700">医療費控除の計算</p>
        <dl className="mt-2.5 space-y-2">
          {rows.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-3 text-[11.5px]">
              <dt className="text-foreground-600">{row.label}</dt>
              <dd className="num shrink-0 font-bold text-foreground-900">{row.value}</dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-3 border-t border-background-200 pt-2.5">
            <dt className="text-[12px] font-bold text-foreground-900">医療費控除の額（最高200万円）</dt>
            <dd className="num shrink-0 font-heading text-base font-black text-foreground-950">{formatYen(result.deduction)}</dd>
          </div>
        </dl>
        <p className="mt-2.5 text-[10.5px] leading-relaxed text-foreground-500">
          この額がそのまま戻るのではなく、この額にかかるはずだった税金が安くなります。
        </p>
      </div>

      <p className="mt-3 flex items-start gap-1.5 text-[10px] leading-relaxed text-foreground-500">
        <i className="ri-information-line mt-[1px] text-sm text-foreground-400"></i>
        概算です。社会保険料は、会社員は年収の15%、フリーランスは国民年金と国民健康保険の目安で計算しています。住宅ローン控除は含みません。所得税が住宅ローン控除でゼロになっている場合は、戻る額が減ります。
      </p>
      <p className="mt-3 flex items-start gap-1.5 border-t border-background-200 pt-2.5 text-[9.5px] leading-relaxed text-foreground-500">
        <i className="ri-shield-check-line mt-[1px] shrink-0 text-[11px] text-primary-600"></i>
        計算根拠：令和8年分の所得税・令和9年度の住民税（最終確認：2026年12月）
      </p>
    </section>
  );
}
