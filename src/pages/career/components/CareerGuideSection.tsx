import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import { careerGuides } from "@/mocks/career-page";

export default function CareerGuideSection() {
  return (
    <section id="guide" className="w-full scroll-mt-20 bg-background-50 py-14 md:py-20">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-600">
              Know how
            </p>
            <h2 className="mt-2 font-heading text-2xl font-black leading-snug tracking-tight text-foreground-950 md:text-[30px]">
              額面と手取りの差、3つのポイント
            </h2>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-foreground-600">
              内定承諾の前に確認しておきたい、手取りの増え方がゆるやかになる理由をまとめました。
            </p>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-4 md:mt-9 md:grid-cols-3 md:gap-5">
          {careerGuides.map((guide, index) => (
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

        <div className="mt-5 flex flex-col gap-4 rounded-lg border border-background-300/70 bg-background-100 p-4 md:flex-row md:items-center md:justify-between md:p-5">
          <div>
            <p className="font-heading text-sm font-black text-foreground-950">
              副業や会社のコストも含めて考えたい方は
            </p>
            <p className="mt-1 text-[11.5px] text-foreground-600">
              税金・節税と法人DXのツールも、同じように無料で試せます。
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Link
              to="/tax-simulator"
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-primary-500 px-4 py-2.5 text-[12px] font-bold text-background-50 transition-colors hover:bg-primary-600 whitespace-nowrap"
            >
              <i className="ri-file-text-line text-sm"></i>
              税金シミュレーター
            </Link>
            <Link
              to="/dx-simulator"
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md border border-foreground-200 bg-background-50 px-4 py-2.5 text-[12px] font-bold text-foreground-900 transition-colors hover:bg-background-100 whitespace-nowrap"
            >
              <i className="ri-building-2-line text-sm"></i>
              法人DX 試算ツール
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}