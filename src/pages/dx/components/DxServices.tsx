import Recommendation from "@/components/feature/Recommendation";
import { config } from "../../../../config.js";
import type { DxInput, DxSummary } from "@/hooks/useDxSimulation";
import { formatMan } from "@/utils/tax";

interface DxServicesProps {
  input: DxInput;
  summary: DxSummary;
}

export default function DxServices({ input, summary }: DxServicesProps) {
  const { misoca, kanbei } = config.ads;
  const invoice = summary.breakdown.find((item) => item.id === "invoice");
  const total = `年間 約${formatMan(summary.savedCostAnnual)}`;

  if (invoice) {
    const hours = Math.round(invoice.savedMonthlyHours * 12);
    return (
      <Recommendation
        title={`請求書だけで、年${hours.toLocaleString("ja-JP")}時間減らせます`}
        figure={{ label: "請求書の作業を減らして浮く人件費", value: `年 約${formatMan(invoice.savedMonthlyHours * 12 * input.hourlyRate)}`, note: `選んだ業務をすべて減らすと、${total}` }}
        body={<p>全部を一度に変えようとすると、社内の調整で止まりがちです。取引先に送るだけの請求書は、担当者だけで始めやすい業務です。まず1つ減らしてから、ほかの業務へ広げるのがおすすめです。</p>}
        ad={misoca}
        reason="請求書の作成から送付までを減らしたい会社に。"
        points={["画面に入力するだけで請求書ができる", "メールで送れて、郵送の手間が減る", "見積書や納品書も作れる"]}
        more={[{ why: "契約書の印刷・押印・郵送もなくすなら", ad: kanbei }]}
        others={config.dx}
        bar={`請求書の作業を年${hours.toLocaleString("ja-JP")}時間減らす方法`}
        note="削減できる時間と金額は概算です。"
      />
    );
  }

  return (
    <Recommendation
      title={summary.savedCostAnnual > 0 ? `${total}の削減に、契約書の手間も加えませんか` : "契約書の印刷と郵送から減らす"}
      body={<p>契約書を紙で交わしていると、印刷・押印・郵送・保管の手間がかかります。電子契約なら、画面の上で終わります。紙の契約書に必要な収入印紙もいりません。</p>}
      ad={kanbei}
      reason="紙の契約書を減らしたい会社に。"
      points={["印刷・押印・郵送がいらない", "収入印紙の費用がかからない", "契約書をデータで探せる"]}
      more={[{ why: "請求書の作成と送付も減らすなら", ad: misoca }]}
      others={config.dx}
      bar="契約書の手間を減らす方法を見る"
      note="削減できる時間と金額は概算です。"
    />
  );
}
