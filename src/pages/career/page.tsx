import { Link } from "react-router-dom";
import ShareResult from "@/components/feature/ShareResult";
import NextTools from "@/components/feature/NextTools";
import { nextTools } from "@/mocks/next-tools";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import ToolPageHero from "@/components/feature/ToolPageHero";
import CareerInputPanel from "./components/CareerInputPanel";
import CareerResultPanel from "./components/CareerResultPanel";
import CareerServices from "./components/CareerServices";
import CareerGuideSection from "./components/CareerGuideSection";
import CareerFaqSection from "./components/CareerFaqSection";
import { useCareerSimulation } from "@/hooks/useCareerSimulation";

const BADGES = [
  { icon: "ri-timer-flash-line", label: "2つの年収を入れるだけ" },
  { icon: "ri-line-chart-line", label: "額面と手取りの差がわかる" },
  { icon: "ri-lock-line", label: "入力はブラウザ内のみ" },
];

export default function CareerSimulatorPage() {
  const { input, update, reset, summary } = useCareerSimulation();

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-950">
      <SiteHeader />
      <main>
        <ToolPageHero
          eyebrow="転職・年収"
          icon="ri-arrow-left-right-line"
          notice="2026年（令和8年）最新税制・社会保険料率 対応済｜2026年12月更新"
          title={
            <>
              年収50万アップで、手取りは月いくら増える？
              <br className="hidden sm:block" />
              転職ビフォー・アフター手取り比較
            </>
          }
          lead="内定年収が上がっても、手取りは思ったほど増えないことがあります。現在と転職後の年収を入れるだけで、税金と社会保険料を差し引いた「本当の差」をその場で概算します。"
          badges={BADGES}
          action={
            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
              <a
                href="#career-simulator"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-primary-500 px-5 py-3 text-[12.5px] font-bold text-background-50 transition-colors hover:bg-primary-600 whitespace-nowrap"
              >
                手取りを比べてみる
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
          id="career-simulator"
          className="w-full scroll-mt-20 bg-background-50 py-8 md:py-12"
        >
          <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
            <div className="mb-5 flex flex-col gap-1.5 md:mb-7 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
                  Simulator
                </p>
                <h2 className="mt-1.5 font-heading text-xl font-black tracking-tight text-foreground-950 md:text-2xl">
                  年収を動かすと、結果がリアルタイムで変わります
                </h2>
              </div>
              <p className="text-[11px] text-foreground-500 md:text-right">
                賞与を含む年収ベースで入力してください。
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-4 md:gap-5 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <CareerInputPanel input={input} onUpdate={update} onReset={reset} />
              </div>
              <div className="lg:col-span-7">
                <CareerResultPanel input={input} summary={summary} />
                <ShareResult text="転職後の手取り、額面だけ見ていると意外と増えません。返事をする前に、社会保険料と税金を引いた差額を確かめました。" path="salary" tags={["転職", "手取り"]} />
              </div>
            </div>
          </div>
        </section>

        <CareerServices input={input} diff={summary.diff} />
        <NextTools items={nextTools.salary} />
        <CareerGuideSection />
        <CareerFaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}