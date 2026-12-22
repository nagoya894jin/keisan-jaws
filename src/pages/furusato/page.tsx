import { Link } from "react-router-dom";
import ShareResult from "@/components/feature/ShareResult";
import NextTools from "@/components/feature/NextTools";
import { nextTools } from "@/mocks/next-tools";
import { formatYen } from "@/utils/tax";
import { furusatoLimit } from "@/utils/deduction";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import ToolPageHero from "@/components/feature/ToolPageHero";
import ToolGuideSection from "@/components/feature/ToolGuideSection";
import ToolFaqSection from "@/components/feature/ToolFaqSection";
import DisclaimerSection from "@/components/feature/DisclaimerSection";
import InputCard from "@/components/feature/InputCard";
import PersonFields from "@/components/feature/PersonFields";
import { usePerson } from "@/hooks/usePerson";
import { furusatoFaqs, furusatoGuides } from "@/mocks/furusato-page";
import FurusatoResultPanel from "./components/FurusatoResultPanel";
import FurusatoServices from "./components/FurusatoServices";

const BADGES = [
  { icon: "ri-timer-flash-line", label: "登録不要・30秒で完了" },
  { icon: "ri-shield-check-line", label: "令和8年分の税制に対応" },
  { icon: "ri-lock-line", label: "入力はブラウザ内のみ" },
];

export default function FurusatoSimulatorPage() {
  const { person, update, reset } = usePerson();
  const { limit } = furusatoLimit(person);

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-950">
      <SiteHeader />
      <main>
        <ToolPageHero
          eyebrow="ふるさと納税"
          icon="ri-gift-line"
          notice="2026年分は12月31日の支払い完了まで｜2026年12月更新"
          title={
            <>
              ふるさと納税、今年はいくらまで？
              <br className="hidden sm:block" />
              上限額シミュレーター
            </>
          }
          lead="年収と家族構成を選ぶだけ。自己負担2,000円に収まる寄附の上限額がわかります。"
          badges={BADGES}
          action={
            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
              <a
                href="#furusato-simulator"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-primary-500 px-5 py-3 text-[12.5px] font-bold text-background-50 transition-colors hover:bg-primary-600"
              >
                上限額を計算する
                <i className="ri-arrow-down-line text-sm"></i>
              </a>
              <Link
                to="/"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-foreground-200 bg-background-50 px-5 py-3 text-[12.5px] font-bold text-foreground-800 transition-colors hover:border-foreground-300 hover:bg-background-100"
              >
                <i className="ri-apps-2-line text-sm"></i>
                ツール一覧へ戻る
              </Link>
            </div>
          }
        />

        <section id="furusato-simulator" className="w-full scroll-mt-20 bg-background-50 py-8 md:py-12">
          <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
            <div className="grid grid-cols-1 items-start gap-4 md:gap-5 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <InputCard title="年収と家族構成を入力" onReset={reset}>
                  <PersonFields person={person} onUpdate={update} otherHint="iDeCo・医療費控除・生命保険料控除などの合計。なければ0" />
                </InputCard>
              </div>
              <div className="lg:col-span-7">
                <FurusatoResultPanel person={person} />
                {limit > 0 ? (
                  <ShareResult text={`今年のふるさと納税、わたしの上限の目安は${formatYen(limit)}でした。12月31日の支払いまでが今年分です。`} path="furusato" tags={["ふるさと納税"]} caution="上限額から年収を推測されたくない人は、金額を消してください。" />
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <FurusatoServices person={person} />
        <NextTools items={nextTools.furusato} />

        <ToolGuideSection
          title="年末に間に合わせるための3つの注意点"
          lead="締め切りと手続きを間違えると、税金が安くなりません。"
          guides={furusatoGuides}
          footerTitle="医療費が多かった人は、こちらも"
          footerBody="医療費控除を使うと、ふるさと納税の手続きも確定申告にまとめる必要があります。"
          footerLinks={[
            { to: "/medical/", label: "医療費控除を計算", icon: "ri-hospital-line" },
            { to: "/ideco-nisa/", label: "iDeCo・NISAを試算", icon: "ri-plant-line" },
          ]}
        />

        <ToolFaqSection
          title="よくある質問"
          lead="ふるさと納税で迷いやすいポイントを5つにまとめました。"
          faqs={furusatoFaqs}
          anchorHref="#furusato-simulator"
          anchorLabel="もう一度計算する"
          anchorIcon="ri-gift-line"
        />

        <DisclaimerSection
          items={[
            "本ツールの計算結果は、公表されている税制をもとにした概算です。実際の上限額とは異なる場合があります。",
            "正確な上限額は、お住まいの市区町村の住民税担当窓口にご確認ください。",
            "本ツールの利用により生じたいかなる損害についても、当サイトは責任を負いかねます。",
          ]}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
