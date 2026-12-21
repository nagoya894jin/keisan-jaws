import Reveal from "@/components/base/Reveal";
import { features, steps } from "@/mocks/home";

export default function FeaturesSection() {
  return (
    <section id="features" className="w-full scroll-mt-20 bg-background-100 py-14 md:py-20">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-600">
              Why keisan jaws
            </p>
            <h2 className="mt-2 font-heading text-2xl font-black leading-snug tracking-tight text-foreground-950 md:text-[32px]">
              計算JAWSが選ばれる理由
            </h2>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-foreground-600">
              むずかしい制度を、むずかしいまま見せない。数字を入れて、比べて、判断できるところまでを最短にしています。
            </p>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-4 md:mt-9 md:grid-cols-3 md:gap-5">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 90}>
              <article className="flex h-full flex-col rounded-lg border border-background-300/70 bg-background-50 p-4 md:p-6">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-lg ${
                    index === 1 ? "bg-accent-100 text-accent-700" : "bg-primary-100 text-primary-700"
                  }`}
                >
                  <i className={`${feature.icon} text-xl`}></i>
                </span>
                <h3 className="mt-4 font-heading text-[15px] font-black leading-snug text-foreground-950 md:text-base">
                  {feature.title}
                </h3>
                <p className="mt-2 flex-1 text-[11.5px] leading-[1.9] text-foreground-600">
                  {feature.body}
                </p>
                <p className="mt-4 flex items-center gap-1.5 border-t border-background-200 pt-3 text-[10px] font-bold text-foreground-500">
                  <i className="ri-information-line text-sm text-secondary-500"></i>
                  {feature.meta}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Steps */}
        <div className="mt-5 rounded-lg border border-background-300/70 bg-background-50 p-4 md:mt-6 md:p-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <h3 className="font-heading text-sm font-black text-foreground-950 md:text-base">
              使い方は、3ステップだけ。
            </h3>
            <span className="text-[10.5px] text-foreground-500">
              途中で入力内容が送信されることはありません
            </span>
          </div>

          <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
            {steps.map((step) => (
              <li
                key={step.no}
                className="flex items-start gap-3 rounded-md bg-background-100/80 p-3.5"
              >
                <span className="num flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-foreground-900 font-heading text-[12px] font-black text-background-50">
                  {step.no}
                </span>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-bold text-foreground-950">{step.title}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-foreground-600">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}