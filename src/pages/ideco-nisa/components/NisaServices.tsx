import Recommendation from "@/components/feature/Recommendation";
import { config } from "../../../../config.js";
import { formatMan, formatYen } from "@/utils/tax";
import type { NisaInput, NisaSummary } from "@/hooks/useNisaSimulation";

interface NisaServicesProps {
  input: NisaInput;
  summary: NisaSummary;
}

const NOTE = "投資には元本割れの可能性があります。iDeCoは原則60歳まで引き出せません。";

export default function NisaServices({ input, summary }: NisaServicesProps) {
  const { matsui, dmmkabu } = config.ads;
  const { annualSaving, taxFreeBenefit, years } = summary;

  if (annualSaving > 0) {
    return (
      <Recommendation
        title={`iDeCoを始めると、税金が年${formatYen(annualSaving)}安くなります`}
        figure={{ label: "1か月あたりの節税", value: formatYen(annualSaving / 12), note: `月${formatMan(input.idecoMonthly)}を積み立てた場合の概算` }}
        body={
          <p>
            安くなるのは、掛金を出した月の分だけです。さかのぼって積み立てることはできないので、始めた月から節税が積み上がります。まずは資料を取り寄せて、内容を確かめるところからで大丈夫です。
          </p>
        }
        ad={matsui}
        reason="iDeCoを始める証券会社の候補です。資料請求から始められます。"
        points={["掛金の全額が、税金の計算から引かれる", "増えた分に税金がかからない", "受け取るときにも控除がある"]}
        more={[{ why: "いつでも引き出せるNISAも始めるなら", ad: dmmkabu }]}
        bar={`年${formatYen(annualSaving)}の節税を始めるには`}
        note={NOTE}
      />
    );
  }

  return (
    <Recommendation
      title={taxFreeBenefit > 0 ? `NISAなら、${years}年で税金が約${formatMan(taxFreeBenefit)}かかりません` : "少ない金額から、NISAで始める"}
      body={<p>ふつうの口座では、増えた分に約20%の税金がかかります。NISAの口座なら、この税金がかかりません。iDeCoと違って、必要になったらいつでも引き出せます。</p>}
      ad={dmmkabu}
      reason="NISAの口座を開く証券会社の候補です。"
      points={["増えた分に税金がかからない", "いつでも引き出せる", "積立の金額はあとから変えられる"]}
      more={[{ why: "節税しながら老後に備えるなら", ad: matsui }]}
      bar="NISAの始め方を見る"
      note={NOTE}
    />
  );
}
