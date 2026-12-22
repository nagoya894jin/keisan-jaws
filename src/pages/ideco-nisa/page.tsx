import { Link } from "react-router-dom";
import ShareResult from "@/components/feature/ShareResult";
import NextTools from "@/components/feature/NextTools";
import { nextTools } from "@/mocks/next-tools";
import { formatYen } from "@/utils/tax";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import ToolPageHero from "@/components/feature/ToolPageHero";
import ToolGuideSection from "@/components/feature/ToolGuideSection";
import ToolFaqSection from "@/components/feature/ToolFaqSection";
import NisaInputPanel from "./components/NisaInputPanel";
import NisaResultPanel from "./components/NisaResultPanel";
import NisaServices from "./components/NisaServices";
import { useNisaSimulation } from "@/hooks/useNisaSimulation";
import { nisaFaqs, nisaGuides } from "@/mocks/nisa-page";

const BADGES = [
  { icon: "ri-timer-flash-line", label: "登録不要・30秒で完了" },
  { icon: "ri-gift-line", label: "年間の節税額がわかる" },
  { icon: "ri-lock-line", label: "入力はブラウザ内のみ" },
];

export default function NisaSimulatorPage() {
  const { input, update, reset, summary } = useNisaSimulation();

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-950">
      <SiteHeader />
      <main>
        <ToolPageHero
          eyebrow="iDeCo・新NISA"
          icon="ri-plant-line"
          notice="2026年（令和8年）最新税制・新NISA制度 対応済｜2026年12月更新"
          title={
            <>
              iDeCoと新NISAでいくら得する？
              <br className="hidden sm:block" />
              30秒でわかる節税額＆将来資産シミュレーター
            </>
          }
          lead="毎月の積立額を入れるだけ。所得税・住民税の節税インパクトと将来の運用益をグラフで見える化。"
          badges={BADGES}
          action={
            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
              <a
                href="#nisa-simulator"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-primary-500 px-5 py-3 text-[12.5px] font-bold text-background-50 transition-colors hover:bg-primary-600 whitespace-nowrap"
              >
                節税額を試算する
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
          id="nisa-simulator"
          className="w-full scroll-mt-20 bg-background-50 py-8 md:py-12"
        >
          <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
            <div className="mb-5 flex flex-col gap-1.5 md:mb-7 md:flex-row md:items-end md:justify-between">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
                  Simulator
                </p>
                <h2 className="mt-1.5 font-heading text-xl font-black tracking-tight text-foreground-950 md:text-2xl">
                  積立額を動かすと、節税額と資産がリアルタイムで変わります
                </h2>
              </div>
              <p className="text-[11px] text-foreground-500 md:text-right">
                利回りは仮定の数字です。運用成果を保証するものではありません。
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-4 md:gap-5 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5">
                <NisaInputPanel input={input} onUpdate={update} onReset={reset} />
              </div>
              <div className="min-w-0 lg:col-span-7">
                <NisaResultPanel input={input} summary={summary} />
                {summary.annualSaving > 0 ? (
                  <ShareResult text={`iDeCoの節税額を計算したら、年${formatYen(summary.annualSaving)}の目安でした。`} path="ideco-nisa" tags={["iDeCo", "新NISA"]} />
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <NisaServices input={input} summary={summary} />
        <NextTools items={nextTools.nisa} />

        <ToolGuideSection
          title="iDeCoと新NISA、押さえておきたい3つのポイント"
          lead="制度の違いがわかると、掛金の配分が決めやすくなります。"
          guides={nisaGuides}
          footerTitle="税金の全体像も確認したい方へ"
          footerBody="確定申告や手取りのシミュレーターと合わせて使うと、手取りベースで考えやすくなります。"
          footerLinks={[
            { to: "/tax/", label: "税金シミュレーター", icon: "ri-file-text-line" },
            { to: "/salary/", label: "手取り比較", icon: "ri-arrow-left-right-line" },
          ]}
        />

        <ToolFaqSection
          title="よくある質問"
          lead="iDeCoと新NISAで迷いやすいポイントを5つにまとめました。"
          faqs={nisaFaqs}
          anchorHref="#nisa-simulator"
          anchorLabel="もう一度試算する"
          anchorIcon="ri-plant-line"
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
                  "本ツールの計算結果は、公表されている税制・iDeCoおよび新NISAの制度をもとにした概算です。実際の節税額・手数料・受取額とは異なる場合があります。",
                  "表示される利回りは入力条件にもとづく仮定の数字であり、将来の運用成果や資産額を保証するものではありません。投資信託は元本を割り込む可能性があります。",
                  "iDeCoの掛金上限や受取時の課税、新NISAの年間投資枠は、勤務先の企業年金の有無や制度改正によって変わります。最終的な判断は金融機関・税務署・年金事務所にご確認ください。",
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