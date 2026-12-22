import { Link } from "react-router-dom";
import ShareResult from "@/components/feature/ShareResult";
import NextTools from "@/components/feature/NextTools";
import { nextTools } from "@/mocks/next-tools";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import ToolPageHero from "@/components/feature/ToolPageHero";
import ToolGuideSection from "@/components/feature/ToolGuideSection";
import ToolFaqSection from "@/components/feature/ToolFaqSection";
import UnemploymentInputPanel from "./components/UnemploymentInputPanel";
import UnemploymentResultPanel from "./components/UnemploymentResultPanel";
import UnemploymentServices from "./components/UnemploymentServices";
import { useUnemploymentSimulation } from "@/hooks/useUnemploymentSimulation";
import { unemploymentFaqs, unemploymentGuides } from "@/mocks/unemployment-page";

const BADGES = [
  { icon: "ri-timer-flash-line", label: "登録不要・30秒で完了" },
  { icon: "ri-calendar-check-line", label: "給付日数と総額がわかる" },
  { icon: "ri-lock-line", label: "入力はブラウザ内のみ" },
];

export default function UnemploymentSimulatorPage() {
  const { input, update, reset, summary } = useUnemploymentSimulation();

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-950">
      <SiteHeader />
      <main>
        <ToolPageHero
          eyebrow="失業保険"
          icon="ri-hand-coin-line"
          notice="2026年（令和8年）最新 雇用保険制度 対応済｜2026年12月更新"
          title={
            <>
              会社を辞めたらいくらもらえる？
              <br className="hidden sm:block" />
              30秒でわかる失業保険（基本手当）総額シミュレーター
            </>
          }
          lead="退職前の月給と勤続年数を入れるだけ。受給総額・日額・給付日数をパッと試算。"
          badges={BADGES}
          action={
            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
              <a
                href="#unemployment-simulator"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-primary-500 px-5 py-3 text-[12.5px] font-bold text-background-50 transition-colors hover:bg-primary-600 whitespace-nowrap"
              >
                給付額を計算する
                <i className="ri-arrow-down-line text-sm"></i>
              </a>
              <Link
                to="/"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md border border-foreground-200 bg-background-50 px-5 py-3 text-[12.5px] font-bold text-foreground-800 transition-colors hover:border-foreground-300 hover:bg-background-100 whitespace-nowrap"
              >
                <i className="ri-apps-2-line text-sm"></i>
                ツール一覧へ戻る
              </Link>
            </div>
          }
        />

        <section
          id="unemployment-simulator"
          className="w-full scroll-mt-20 bg-background-50 py-8 md:py-12"
        >
          <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
            <div className="mb-5 flex flex-col gap-1.5 md:mb-7 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
                  Simulator
                </p>
                <h2 className="mt-1.5 text-balance font-heading text-xl font-black tracking-tight text-foreground-950 md:text-2xl">
                  条件を変えると、給付額がリアルタイムで変わります
                </h2>
              </div>
              <p className="text-[11px] text-foreground-500 md:text-right">
                賞与は含めず、月給ベースで計算しています。
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-4 md:gap-5 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <UnemploymentInputPanel input={input} onUpdate={update} onReset={reset} />
              </div>
              <div className="lg:col-span-7">
                <UnemploymentResultPanel summary={summary} />
                <ShareResult text="失業手当が何日分、いくらもらえるか、30秒で目安が分かりました。辞める前に確かめておくと安心です。" path="unemployment" tags={["失業保険", "退職"]} />
              </div>
            </div>
          </div>
        </section>

        <UnemploymentServices summary={summary} monthlyWage={input.monthlyWage} />
        <NextTools items={nextTools.unemployment} />

        <ToolGuideSection
          title="知っておきたい、失業保険の3つのポイント"
          lead="自己都合と会社都合の違い、再就職手当、ハローワークの流れを整理しました。"
          guides={unemploymentGuides}
          footerTitle="退職後の手取りも確認したい方へ"
          footerBody="再就職後の手取りや、扶養内での働き方もあわせて試算できます。"
          footerLinks={[
            { to: "/salary/", label: "手取り比較", icon: "ri-arrow-left-right-line" },
            { to: "/wall/", label: "年収の壁チェッカー", icon: "ri-barricade-line" },
          ]}
        />

        <ToolFaqSection
          title="よくある質問"
          lead="失業保険で迷いやすいポイントを5つにまとめました。"
          faqs={unemploymentFaqs}
          anchorHref="#unemployment-simulator"
          anchorLabel="もう一度計算する"
          anchorIcon="ri-hand-coin-line"
        />

        <section className="w-full bg-background-50 pb-12 md:pb-16">
          <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
            <div className="rounded-lg border border-background-300/70 bg-background-100 p-4 md:p-5">
              <h2 className="flex items-center gap-2 font-heading text-[13px] font-black text-foreground-950">
                <i className="ri-error-warning-line text-sm text-foreground-500"></i>
                免責事項
              </h2>
              <ul className="mt-2.5 space-y-1.5">
                {[
                  "本ツールの計算結果は、公表されている雇用保険制度をもとにした概算です。実際の基本手当日額・所定給付日数・受給期間とは異なる場合があります。",
                  "受給資格の有無や給付日数は、離職理由・被保険者期間・年齢などの個別条件によって変わります。最終的な決定はハローワーク（公共職業安定所）が行います。",
                  "制度改正や賃金日額の上限改定により、計算内容は予告なく更新・変更されることがあります。",
                  "本ツールの利用により生じたいかなる損害についても、当サイトは責任を負いかねます。",
                ].map((text) => (
                  <li
                    key={text}
                    className="flex items-start gap-1.5 text-[10.5px] leading-[1.9] text-foreground-600"
                  >
                    <i className="ri-subtract-line mt-[3px] shrink-0 text-[11px] text-foreground-400"></i>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}