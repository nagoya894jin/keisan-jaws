import Recommendation from "@/components/feature/Recommendation";
import { config } from "../../../../config.js";
import { formatMan } from "@/utils/tax";
import type { UnemploymentSummary } from "@/hooks/useUnemploymentSimulation";

interface UnemploymentServicesProps {
  summary: UnemploymentSummary;
  monthlyWage: number;
}

export default function UnemploymentServices({ summary, monthlyWage }: UnemploymentServicesProps) {
  const allowance = summary.reemploymentAllowance;
  const wage = formatMan(monthlyWage);
  const eligible = allowance > 0;

  return (
    <Recommendation
      title={eligible ? "早く次の仕事が決まると、お祝い金のような手当が出ます" : "失業手当に頼れないかもしれないので、次の仕事を早めに"}
      figure={
        eligible
          ? { label: "再就職手当の目安", value: `約${formatMan(allowance)}`, note: "もらえる日数を3分の2以上残して就職した場合。ほかにも条件があります" }
          : undefined
      }
      body={
        <p>
          {eligible ? "ただし、急いで決めて給料が下がるのは避けたいところです。" : ""}
          これまでの月給{wage}が、自分の経歴に見合っていたとは限りません。応募の前に相場を知っておくと、希望年収を決めやすくなります。
        </p>
      }
      link={config.salaryMain}
      reason="次の仕事の希望年収を決めたい人に。"
      points={config.salaryMain.points}
      more={[{ why: "障害のある方の転職には", ad: config.ads.dodachallenge }]}
      others={config.salary}
      bar={eligible ? `早く決まると約${formatMan(allowance)}の手当` : "次の仕事の探し方を見る"}
      note="手当の条件はハローワークでご確認ください。"
    />
  );
}
