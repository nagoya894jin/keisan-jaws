import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import { dxGuides } from "@/mocks/dx-page";

const STEPS = ["業務の棚卸し", "1業務だけクラウド化", "効果を測って横展開"];

export default function DxGuideSection() {
  return (
    <section id="guide" className="w-full scroll-mt-20 bg-background-50 py-14 md:py-20">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-600">
              Know how
            </p>
            <h2 className="mt-2 font-heading text-2xl font-black leading-snug tracking-tight text-foreground-950 md:text-[30px]">
              導入前に知っておきたい、3つのこと
            </h2>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-foreground-600">
              ツールを入れること自体が目的にならないように、費用対効果と進め方を押さえておきましょう。
            </p>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-4 md:mt-9 md:grid-cols-3 md:gap-5">
          {dxGuides.map((guide, index) => (
            <Reveal key={guide.title} delay={index * 90}>
              <article className="flex h-full flex-col rounded-lg border border-background-300/70 bg-background-50 p-4 md:p-5">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-md ${
                    index === 1 ? "bg-primary-100 text-primary-700" : "bg-accent-100 text-accent-700"
                  }`}
                >
                  <i className={`${guide.icon} text-lg`}></i>
                </span>
                <h3 className="mt-3.5 font-heading text-[15px] font-black leading-snug text-foreground-950">
                  {guide.title}
                </h3>
                <p className="mt-2 flex-1 text-[11.5px] leading-[1.9] text-foreground-600">
                  {guide.body}
                </p>
                <p className="mt-4 border-t border-background-200 pt-3 text-[10px] font-bold text-foreground-500">
                  {guide.meta}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 rounded-lg border border-background-300/70 bg-background-100 p-4 md:grid-cols-12 md:items-center md:p-5">
          <div className="md:col-span-7">
            <p className="font-heading text-sm font-black text-foreground-950">
              DXは「ツールを入れること」ではなく、順番が大事です
            </p>
            <ol className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
              {STEPS.map((step, index) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="num flex h-5 w-5 items-center justify-center rounded-full bg-foreground-900 text-[10px] font-bold text-background-50">
                    {index + 1}
                  </span>
                  <span className="text-[11px] font-medium text-foreground-700">{step}</span>
                  {index < STEPS.length - 1 ? (
                    <i className="ri-arrow-right-s-line text-sm text-foreground-400"></i>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row md:col-span-5 md:justify-end">
            <Link
              to="/tax-simulator"
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md border border-foreground-200 bg-background-50 px-4 py-2.5 text-[12px] font-bold text-foreground-900 transition-colors hover:bg-background-100 whitespace-nowrap"
            >
              <i className="ri-file-text-line text-sm"></i>
              税金ツール
            </Link>
            <Link
              to="/career-simulator"
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-primary-500 px-4 py-2.5 text-[12px] font-bold text-background-50 transition-colors hover:bg-primary-600 whitespace-nowrap"
            >
              <i className="ri-arrow-left-right-line text-sm"></i>
              転職手取りツール
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}