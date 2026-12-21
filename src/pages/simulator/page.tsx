import { Link } from "react-router-dom";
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

export default function TaxSimulatorPage() {
  const sim = useTaxSimulation();

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-950">
      <SiteHeader />
      <main>
        <ToolPageHero
          eyebrow="確定申告・節税"
          icon="ri-file-text-line"
          notice="2026年（令和8年）最新税制改正（基礎控除 最大104万円）対応済｜2026年12月更新"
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
        <AccountingTools savings={sim.savings} />
        <GuideSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}