import { useMemo } from "react";
import Recommendation from "@/components/feature/Recommendation";
import { config } from "../../../../config.js";
import { calcTakeHome, planOf, type WallInput, type WallSummary } from "@/hooks/useWallSimulation";
import { formatMan } from "@/utils/tax";

interface WallServicesProps {
  input: WallInput;
  summary: WallSummary;
}

const STEP = 10000;
const NOTE = "手取りと年収は概算です。";

/** 扶養内で働ける上限の手取りに、追いつくのに必要な年収 */
function recoverySalary(input: WallInput, limitTakeHome: number): number {
  let gross = input.annualIncome;
  while (calcTakeHome(gross, planOf(gross, input), input.isStudent, input.spouseIncome).takeHome < limitTakeHome) {
    gross += STEP;
  }
  return gross;
}

export default function WallServices({ input, summary }: WallServicesProps) {
  const { insured, gapToWall, applicableWall, current } = summary;
  const limitTakeHome = calcTakeHome(applicableWall - STEP, "none", input.isStudent, input.spouseIncome).takeHome;
  const recovery = useMemo(() => recoverySalary(input, limitTakeHome), [input, limitTakeHome]);
  const { within, over, others } = config.wall;

  if (!insured) {
    return (
      <Recommendation
        title={`扶養のまま、年収をあと約${formatMan(gapToWall)}増やせます`}
        figure={{ label: "1か月あたりにすると", value: `約${(gapToWall / 12 / STEP).toFixed(1)}万円`, note: `${applicableWall / STEP}万円の壁の手前まで働く場合` }}
        body={<p>今の職場でシフトを増やすと、週20時間を超えて社会保険の対象になることがあります。足りない分だけを単発の仕事で足すと、壁の手前で調整しやすくなります。ほかの勤め先の収入も、年収に合計されます。</p>}
        link={within}
        reason="壁までの残りを、少しずつ埋めたい人に。"
        points={["数時間だけの仕事を選べる", "働く日を自分で決められる", "あと少しだけ、の調整がしやすい"]}
        others={others}
        bar={`扶養のまま、あと約${formatMan(gapToWall)}働くには`}
        note={NOTE}
      />
    );
  }

  const behind = recovery > current.gross;
  return (
    <Recommendation
      title={behind ? `年収${formatMan(recovery)}を超えれば、働き損ではなくなります` : "働き損のラインは、もう超えています"}
      figure={
        behind
          ? { label: "いまの年収から、あと", value: formatMan(recovery - current.gross), note: "扶養内の上限で働いたときの手取りに追いつく年収" }
          : { label: "扶養内の上限で働くより、手取りが", value: `年 約${formatMan(current.takeHome - limitTakeHome)}多い` }
      }
      body={<p>社会保険料を払うなら、壁の近くで抑えるより、時給を上げるほうが手取りは増えます。働く時間を変えずに年収を上げる方法も考えてみましょう。</p>}
      link={over}
      reason="壁を気にせず、時給を上げたい人に。"
      points={["希望の時給や曜日を伝えて探せる", "社会保険の入り方も相談できる", "事務などの仕事を紹介してもらえる"]}
      others={others}
      bar={behind ? `年収${formatMan(recovery)}で働き損から抜け出す` : "手取りをさらに増やすには"}
      note={NOTE}
    />
  );
}
