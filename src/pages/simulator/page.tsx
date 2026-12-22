import { Link } from "react-router-dom";
import NextTools from "@/components/feature/NextTools";
import { nextTools } from "@/mocks/next-tools";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import ToolPageHero from "@/components/feature/ToolPageHero";
import SimulatorSection from "./components/SimulatorSection";
import AccountingTools from "./components/AccountingTools";
import GuideSection from "./components/GuideSection";
import FaqSection from "./components/FaqSection";
import { useTaxSimulation } from "@/hooks/useTaxSimulation";

const BADGES = [
  { icon: "ri-timer-flash-line", label: "30秒で結果" },
  { icon: "ri-book-open-line", label: "最新の税制に対応" },
  { icon: "ri-lock-line", label: "入力はブラウザ内のみ" },
];

const RELATED_TOOLS = [
  { to: "/furusato/", label: "ふるさと納税の上限額", icon: "ri-gift-line" },
  { to: "/medical/", label: "医療費控除を計算", icon: "ri-hospital-line" },
];

export default function TaxSimulatorPage() {
  const sim = useTaxSimulation();

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-950">
      <SiteHeader />
      <main>
        <ToolPageHero
          eyebrow="確定申告・節税"
          icon="ri-file-text-line"
          notice="令和8年分 確定申告（基礎控除最大104万円）対応済｜2026年12月更新"
          title={
            <>
              副業の税金、払いすぎてない？
              <br className="hidden sm:block" />
              30秒でわかる手取り＆青色申告節税シミュレーター
            </>
          }
          lead="本業の年収と副業の売上を入れるだけ。手取り額と、白色申告から青色申告（65万円控除）に変えたときの節税額を、その場で概算します。"
          badges={BADGES}
          action={
            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
              <a
                href="#simulator"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-primary-500 px-5 py-3 text-[12.5px] font-bold text-background-50 transition-colors hover:bg-primary-600 whitespace-nowrap"
              >
                シミュレーションを始める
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
        <SimulatorSection sim={sim} />
        <AccountingTools savings={sim.savings} alreadyBlue65={sim.alreadyBlue65} workStyle={sim.input.workStyle} />
        <NextTools items={nextTools.tax} />
        <GuideSection />
        <FaqSection />
        <section className="w-full bg-background-50 pb-12 md:pb-16">
          <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
            <div className="flex flex-col gap-4 rounded-lg border border-background-300/70 bg-background-100 p-4 md:flex-row md:items-center md:justify-between md:p-5">
              <div className="min-w-0">
                <h2 className="font-heading text-sm font-black text-foreground-950">確定申告で、ほかにも税金を減らせます</h2>
                <p className="mt-1 text-[11.5px] leading-relaxed text-foreground-600">
                  ふるさと納税と医療費控除も、同じ確定申告でまとめて手続きできます。
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                {RELATED_TOOLS.map((tool) => (
                  <Link
                    key={tool.to}
                    to={tool.to}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-foreground-200 bg-background-50 px-4 py-2.5 text-[12px] font-bold text-foreground-900 transition-colors hover:bg-background-100"
                  >
                    <i className={`${tool.icon} text-sm`}></i>
                    {tool.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}