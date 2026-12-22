import { Link } from "react-router-dom";
import ShareResult from "@/components/feature/ShareResult";
import NextTools from "@/components/feature/NextTools";
import { nextTools } from "@/mocks/next-tools";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import ToolPageHero from "@/components/feature/ToolPageHero";
import DxInputPanel from "./components/DxInputPanel";
import DxResultPanel from "./components/DxResultPanel";
import DxServices from "./components/DxServices";
import DxGuideSection from "./components/DxGuideSection";
import DxFaqSection from "./components/DxFaqSection";
import { useDxSimulation } from "@/hooks/useDxSimulation";

const BADGES = [
  { icon: "ri-building-2-line", label: "中小企業・チーム向け" },
  { icon: "ri-timer-flash-line", label: "30秒でわかる" },
  { icon: "ri-lock-line", label: "入力はブラウザ内のみ" },
];

export default function DxSimulatorPage() {
  const { input, update, toggleTask, reset, summary } = useDxSimulation();

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-950">
      <SiteHeader />
      <main>
        <ToolPageHero
          eyebrow="法人DX・業務改善"
          icon="ri-building-2-line"
          notice="2026年最新版 労務・電帳法／インボイス実務対応｜2026年12月更新"
          title={
            <>
              紙・Excelの勤怠や経理、年間いくら損してる？
              <br className="hidden sm:block" />
              30秒でわかるDX削減コスト試算
            </>
          }
          lead="タイムカードの集計、領収書の貼り付け、請求書の郵送。当たり前になっている手作業を、時間と人件費に換算します。従業員数とチェックだけで、クラウド化したときの削減見込みがわかります。"
          badges={BADGES}
          action={
            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
              <a
                href="#dx-simulator"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-primary-500 px-5 py-3 text-[12.5px] font-bold text-background-50 transition-colors hover:bg-primary-600 whitespace-nowrap"
              >
                ムダ時間を試算する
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

        <section id="dx-simulator" className="w-full scroll-mt-20 bg-background-50 py-8 md:py-12">
          <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
            <div className="mb-5 flex flex-col gap-1.5 md:mb-7 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
                  Simulator
                </p>
                <h2 className="mt-1.5 font-heading text-xl font-black tracking-tight text-foreground-950 md:text-2xl">
                  自社の数字に置き換えると、結果がすぐ変わります
                </h2>
              </div>
              <p className="text-[11px] text-foreground-500 md:text-right">
                まずは概算の数字で構いません。あとから調整できます。
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-4 md:gap-5 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <DxInputPanel
                  input={input}
                  onUpdate={update}
                  onToggleTask={toggleTask}
                  onReset={reset}
                />
              </div>
              <div className="lg:col-span-7">
                <DxResultPanel summary={summary} />
                {summary.savedAnnualHours > 0 ? (
                  <ShareResult text={`紙とExcelの事務作業、クラウドにすると年${summary.savedAnnualHours.toLocaleString("ja-JP")}時間減らせる計算でした。`} path="dx" tags={["業務改善", "DX"]} />
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <DxServices input={input} summary={summary} />
        <NextTools items={nextTools.dx} />
        <DxGuideSection />
        <DxFaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}