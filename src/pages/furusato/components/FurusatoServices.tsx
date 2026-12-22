import { useMemo } from "react";
import Recommendation from "@/components/feature/Recommendation";
import { config } from "../../../../config.js";
import { daysToDeadline } from "@/utils/deadline";
import { furusatoLimit, type Person } from "@/utils/deduction";
import { formatYen } from "@/utils/tax";

/** 返礼品は、寄附額の3割以下と決められている */
const GIFT_RATE = 0.3;

export default function FurusatoServices({ person }: { person: Person }) {
  const { limit } = useMemo(() => furusatoLimit(person), [person]);
  const days = daysToDeadline();
  // 寄附しても税金が安くならない人にはすすめない
  if (limit === 0) return null;

  return (
    <Recommendation
      title={`${formatYen(limit)}までの寄附で、返礼品を選べます`}
      figure={{ label: "もらえる返礼品の目安", value: `最大 約${formatYen(limit * GIFT_RATE)}分`, note: "返礼品は寄附額の3割以下と決められています" }}
      body={
        <p>
          {days > 0 ? <strong className="font-bold text-foreground-950">今年分の締め切りは12月31日、今日を入れてあと{days}日です。</strong> : null}
          支払いまで終わった寄附が対象です。自己負担は約2,000円なので、ふだん買うお米やお肉を選ぶと、家計の助けになります。
        </p>
      }
      ad={config.ads.furusatohonpo}
      reason="お米・お肉・海鮮など、食べ物から選びたい人に。"
      points={["上限額に合わせて返礼品を選べる", "申し込みから支払いまでネットで終わる", "寄附先が5つまでなら確定申告なしも可能"]}
      more={[{ why: "めずらしい返礼品を選びたいなら", ad: config.ads.whisky }]}
      bar={`${formatYen(limit)}の枠で返礼品を選ぶ`}
      note="キャンペーンの内容・期間・条件は変わることがあります。お酒は20歳になってから。"
    />
  );
}
