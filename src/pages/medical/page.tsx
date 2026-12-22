import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SliderField from "@/components/base/SliderField";
import ShareResult from "@/components/feature/ShareResult";
import NextTools from "@/components/feature/NextTools";
import { nextTools } from "@/mocks/next-tools";
import { formatYen } from "@/utils/tax";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import ToolPageHero from "@/components/feature/ToolPageHero";
import ToolGuideSection from "@/components/feature/ToolGuideSection";
import ToolFaqSection from "@/components/feature/ToolFaqSection";
import DisclaimerSection from "@/components/feature/DisclaimerSection";
import InputCard from "@/components/feature/InputCard";
import PersonFields from "@/components/feature/PersonFields";
import { usePerson } from "@/hooks/usePerson";
import { medicalFaqs, medicalGuides } from "@/mocks/medical-page";
import { medicalRefund } from "@/utils/deduction";
import MedicalResultPanel from "./components/MedicalResultPanel";
import MedicalServices from "./components/MedicalServices";

const BADGES = [
  { icon: "ri-timer-flash-line", label: "登録不要・30秒で完了" },
  { icon: "ri-group-line", label: "家族の医療費も合算" },
  { icon: "ri-lock-line", label: "入力はブラウザ内のみ" },
];
const INITIAL_PAID = 300000;

export default function MedicalSimulatorPage() {
  const { person, update, reset } = usePerson();
  const [paid, setPaid] = useState(INITIAL_PAID);
  const [reimbursed, setReimbursed] = useState(0);
  const result = useMemo(() => medicalRefund(person, paid, reimbursed), [person, paid, reimbursed]);

  const resetAll = () => {
    reset();
    setPaid(INITIAL_PAID);
    setReimbursed(0);
  };

  return (
    <div className="min-h-screen bg-background-50 font-sans text-foreground-950">
      <SiteHeader />
      <main>
        <ToolPageHero
          eyebrow="医療費控除"
          icon="ri-hospital-line"
          notice="2026年（令和8年）分の確定申告に対応｜2026年12月更新"
          title={
            <>
              医療費が多かった年、税金はいくら戻る？
              <br className="hidden sm:block" />
              医療費控除シミュレーター
            </>
          }
          lead="1年間に払った医療費と年収を入れるだけ。レーシックや歯の治療をした人にも使えます。"
          badges={BADGES}
          action={
            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
              <a
                href="#medical-simulator"
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md bg-primary-500 px-5 py-3 text-[12.5px] font-bold text-background-50 transition-colors hover:bg-primary-600"
              >
                戻る金額を計算する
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

        <section id="medical-simulator" className="w-full scroll-mt-20 bg-background-50 py-8 md:py-12">
          <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
            <div className="grid grid-cols-1 items-start gap-4 md:gap-5 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <InputCard title="医療費と年収を入力" onReset={resetAll}>
                  <SliderField
                    label="1年間に払った医療費"
                    hint="2026年1〜12月の分。家族の分も合算"
                    value={paid}
                    min={0}
                    max={3000000}
                    step={10000}
                    onChange={setPaid}
                  />
                  <SliderField
                    label="保険金などで戻った額"
                    hint="入院給付金・高額療養費など。なければ0"
                    value={reimbursed}
                    min={0}
                    max={3000000}
                    step={10000}
                    onChange={setReimbursed}
                  />
                  <PersonFields person={person} onUpdate={update} otherHint="iDeCo・生命保険料控除などの合計。なければ0" />
                </InputCard>
              </div>
              <div className="lg:col-span-7">
                <MedicalResultPanel result={result} paid={paid} reimbursed={reimbursed} />
                {result.totalCut > 0 ? (
                  <ShareResult text={`医療費控除を計算したら、税金が${formatYen(result.totalCut)}安くなる目安でした。家族の分も合算できます。`} path="medical" tags={["医療費控除", "確定申告"]} />
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <MedicalServices person={person} deduction={result.deduction} />
        <NextTools items={nextTools.medical} />

        <ToolGuideSection
          title="対象になる医療費と、申告のしかた"
          lead="同じ治療でも、目的によって対象になるかどうかが変わります。"
          guides={medicalGuides}
          footerTitle="ふるさと納税もした人へ"
          footerBody="確定申告をするとワンストップ特例は無効になります。寄附も一緒に申告しましょう。"
          footerLinks={[
            { to: "/furusato/", label: "ふるさと納税の上限額", icon: "ri-gift-line" },
            { to: "/tax/", label: "副業の税金を計算", icon: "ri-file-text-line" },
          ]}
        />

        <ToolFaqSection
          title="よくある質問"
          lead="医療費控除で迷いやすいポイントを5つにまとめました。"
          faqs={medicalFaqs}
          anchorHref="#medical-simulator"
          anchorLabel="もう一度計算する"
          anchorIcon="ri-hospital-line"
        />

        <DisclaimerSection
          items={[
            "本ツールの計算結果は、公表されている税制をもとにした概算です。実際に戻る税額とは異なる場合があります。",
            "医療費控除の対象になるかどうかは、治療の目的や内容によって変わります。税務署または税理士にご確認ください。",
            "本ツールの利用により生じたいかなる損害についても、当サイトは責任を負いかねます。",
          ]}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
