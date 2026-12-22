import { useMemo } from "react";
import { Link } from "react-router-dom";
import Recommendation from "@/components/feature/Recommendation";
import { config } from "../../../../config.js";
import { daysToDeadline } from "@/utils/deadline";
import { furusatoLimit, type Person } from "@/utils/deduction";
import { formatYen } from "@/utils/tax";

interface MedicalServicesProps {
  person: Person;
  /** 医療費控除の額 */
  deduction: number;
}

/** 医療費控除を使ったあとの、ふるさと納税の上限額をすすめる（2026年分の締め切りまで） */
export default function MedicalServices({ person, deduction }: MedicalServicesProps) {
  const { limit } = useMemo(
    () => furusatoLimit({ ...person, otherDeduction: person.otherDeduction + deduction }),
    [person, deduction],
  );
  const days = daysToDeadline();
  if (limit === 0 || days === 0) return null;

  return (
    <Recommendation
      title="確定申告をするなら、ふるさと納税も一緒に"
      figure={{ label: deduction > 0 ? "医療費控除を使ったあとの寄附の上限額" : "今年の寄附の上限額", value: formatYen(limit), note: "自己負担が約2,000円に収まる目安" }}
      body={
        <p>
          医療費控除とふるさと納税は、1回の確定申告でまとめて手続きできます。
          <strong className="font-bold text-foreground-950">今年分の締め切りは12月31日、今日を入れてあと{days}日です。</strong>
          くわしい条件は
          <Link to="/furusato/" className="font-bold text-primary-600 underline underline-offset-2">ふるさと納税の計算ページ</Link>
          で確認できます。
        </p>
      }
      ad={config.ads.furusatohonpo}
      reason="お米・お肉・海鮮など、返礼品を選べます。"
      points={["返礼品の目安は、寄附額の3割まで", "申し込みから支払いまでネットで終わる", "寄附の証明書を確定申告に使える"]}
      bar={`ふるさと納税は${formatYen(limit)}までできます`}
      note="キャンペーンの内容・期間・条件は変わることがあります。"
    />
  );
}
