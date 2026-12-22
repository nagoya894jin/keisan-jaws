import { Link } from "react-router-dom";
import ShareResult from "@/components/feature/ShareResult";
import NextTools from "@/components/feature/NextTools";
import { nextTools } from "@/mocks/next-tools";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import ToolPageHero from "@/components/feature/ToolPageHero";
import ToolGuideSection from "@/components/feature/ToolGuideSection";
import ToolFaqSection from "@/components/feature/ToolFaqSection";
import WallInputPanel from "./components/WallInputPanel";
import WallResultPanel from "./components/WallResultPanel";
import WallServices from "./components/WallServices";
import { useWallSimulation } from "@/hooks/useWallSimulation";
import { wallFaqs, wallGuides } from "@/mocks/wall-page";

const BADGES = [
  { icon: "ri-timer-flash-line", label: "登録不要・30秒で完了" },
  { icon: "ri-shield-check-line", label: "週20時間・130万の壁を判定" },
  { icon: "ri-lock-line", label: "入力はブラウザ内のみ" },
];

export default function WallSimulatorPage() {
  const { input, update, reset, summary } = useWallSimulation();

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-950">
      <SiteHeader />
      <main>
        <ToolPageHero
          eyebrow="年収の壁"
          icon="ri-barricade-line"
          notice="2026年（令和8年）最新税制改正 対応済｜2026年12月更新"
          title={
            <>
              結局いくらまで働けば得？
              <br className="hidden sm:block" />
              2026年最新『年収の壁』手取り＆働き損チェッカー
            </>
          }
          lead="登録不要・30秒で完了。パート・アルバイトの社会保険と税金の壁を一発シミュレーション。"
          badges={BADGES}
          action={
            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
              <a
                href="#wall-simulator"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-primary-500 px-5 py-3 text-[12.5px] font-bold text-background-50 transition-colors hover:bg-primary-600 whitespace-nowrap"
              >
                手取りをチェックする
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
          id="wall-simulator"
          className="w-full scroll-mt-20 bg-background-50 py-8 md:py-12"
        >
          <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
            <div className="mb-5 flex flex-col gap-1.5 md:mb-7 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
                  Simulator
                </p>
                <h2 className="mt-1.5 text-balance font-heading text-xl font-black tracking-tight text-foreground-950 md:text-2xl">
                  年収を動かすと、結果がリアルタイムで変わります
                </h2>
              </div>
              <p className="text-[11px] text-foreground-500 md:text-right">
                賞与を含む年間の見込み年収で計算しています。
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-4 md:gap-5 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <WallInputPanel input={input} onUpdate={update} onReset={reset} />
              </div>
              <div className="lg:col-span-7">
                <WallResultPanel summary={summary} />
                <ShareResult text="2026年の「年収の壁」、あといくら働けるかを確かめました。106万円の壁は、もうなくなっています。" path="wall" tags={["年収の壁", "扶養"]} />
              </div>
            </div>
          </div>
        </section>

        <WallServices input={input} summary={summary} />
        <NextTools items={nextTools.wall} />

        <ToolGuideSection
          title="2026年最新改正で変わった「税金の壁」と「社会保険の壁」"
          lead="「週20時間」と130万円の違いを押さえると、働き方の判断がぐっとラクになります。"
          guides={wallGuides}
          footerTitle="世帯全体の手取りも一緒に確認したい方へ"
          footerBody="扶養を外れたときの税金と、法人側のコストは別のツールで試算できます。"
          footerLinks={[
            { to: "/tax/", label: "税金シミュレーター", icon: "ri-file-text-line" },
            { to: "/dx/", label: "法人DX 試算ツール", icon: "ri-building-2-line" },
          ]}
        />

        <ToolFaqSection
          title="よくある質問"
          lead="年収の壁と社会保険で迷いやすいポイントを5つにまとめました。"
          faqs={wallFaqs}
          anchorHref="#wall-simulator"
          anchorLabel="もう一度チェックする"
          anchorIcon="ri-barricade-line"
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
                  "本ツールの計算結果は、公表されている税制・社会保険制度をもとにした概算です。実際の税額・保険料・加入判定とは異なる場合があります。",
                  "社会保険の加入判定は、勤務先の規模・労働時間・雇用期間など個別の条件によって変わります。最終的な判断は勤務先または年金事務所・税務署にご確認ください。",
                  "制度改正や保険料率の改定により、計算内容は予告なく更新・変更されることがあります。",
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