import Recommendation from "@/components/feature/Recommendation";
import { config } from "../../../../config.js";
import { formatYen, type WorkStyle } from "@/utils/tax";

interface AccountingToolsProps {
  savings: number;
  alreadyBlue65: boolean;
  workStyle: WorkStyle;
}

export default function AccountingTools({ savings, alreadyBlue65, workStyle }: AccountingToolsProps) {
  const { freee, moneyforward, yayoi } = config.ads;
  const employee = workStyle === "employee";
  const candidates = [
    { why: "帳簿づけが初めてなら", ad: freee },
    { why: "給与と副業をまとめて申告するなら", ad: moneyforward },
    { why: "青色申告に絞ったソフトなら", ad: yayoi },
  ];
  const main = employee ? moneyforward : freee;

  let title = `青色申告に変えると、税金が年${formatYen(savings)}安くなります`;
  let bar = `年${formatYen(savings)}の節税に必要なものを見る`;
  if (savings === 0) {
    title = "利益が出始める前に、帳簿の準備を";
    bar = "申告の準備に必要なものを見る";
  } else if (alreadyBlue65) {
    title = `65万円控除で、税金が年${formatYen(savings)}安くなっています`;
    bar = "65万円控除を続けるコツを見る";
  }

  return (
    <Recommendation
      title={title}
      figure={savings > 0 ? { label: "この節税が5年続くと", value: formatYen(savings * 5), note: "今の条件が変わらない場合の概算" } : undefined}
      body={
        <>
          <p>65万円の控除を受けるには、複式簿記（お金の動きを2つの面から記録する帳簿）と、e-Taxでの申告が必要です。手書きでは大変ですが、会計ソフトなら取引を入れるだけで両方できます。</p>
          {alreadyBlue65 ? null : (
            <p className="mt-2">青色申告には、税務署への事前の届け出も必要です。まだの人は、2027年3月15日までに出すと2027年分から使えます（始めたばかりの人は、開業から2か月以内）。</p>
          )}
        </>
      }
      ad={main}
      reason={employee ? "会社の給与と副業を、まとめて申告する人に。" : "はじめて自分で帳簿をつける人に。"}
      points={["銀行やカードの明細を自動で取り込む", "青色申告の決算書まで作れる", "e-Taxでの申告に対応"]}
      more={candidates.filter((item) => item.ad !== main)}
      bar={bar}
      note="料金やプランによって、使える機能が変わります。"
    />
  );
}
