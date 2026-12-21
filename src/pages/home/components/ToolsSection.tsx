import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";
import { tools } from "@/mocks/home";

export default function ToolsSection() {
  return (
    <section id="tools" className="w-full scroll-mt-20 bg-background-50 py-14 md:py-20">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary-600">
                Free tools
              </p>
              <h2 className="mt-2 font-heading text-2xl font-black leading-snug tracking-tight text-foreground-950 md:text-[32px]">
                いま知りたい数字から、選んでください。
              </h2>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-foreground-600">
                どれも登録不要・完全無料。入力した数字はサーバーに送信されず、結果はその場でブラウザが計算します。
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-background-300 bg-background-100 px-3 py-1.5 text-[10.5px] font-bold text-foreground-600">
              <i className="ri-lock-line text-sm text-accent-600"></i>
              個人情報の入力は不要です
            </span>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-4 md:mt-9 md:gap-5 lg:grid-cols-12">
          {tools.map((tool, index) => {
            const isWide = tool.layout === "wide";
            const span = isWide ? "lg:col-span-12" : index === 0 ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <Reveal key={tool.id} delay={index * 90} className={span}>
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-lg border border-background-300/80 bg-background-50 transition-colors hover:border-primary-300 ${
                    isWide ? "lg:flex-row" : ""
                  }`}
                >
                  <div
                    className={`relative w-full shrink-0 overflow-hidden bg-background-100 ${
                      isWide
                        ? "aspect-[7/5] sm:aspect-[2/1] lg:aspect-[7/5] lg:w-[40%]"
                        : "aspect-[7/5]"
                    }`}
                  >
                    <img
 onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                      src={tool.image}
                      alt={`${tool.title}のイメージ`}
                      title={`${tool.title} 計算JAWS`}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground-950/12 via-transparent to-transparent"></span>
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-foreground-950/85 px-2.5 py-1 text-[10px] font-bold text-background-50 backdrop-blur-sm">
                      <i className={`${tool.icon} text-[11px]`}></i>
                      {tool.audience}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4 md:p-5 lg:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="inline-flex items-center rounded-full bg-secondary-100 px-2.5 py-1 text-[10px] font-bold text-secondary-900">
                          {tool.tag}
                        </span>
                        <h3 className="mt-2.5 font-heading text-base font-black leading-snug text-foreground-950 md:text-lg">
                          {tool.title}
                        </h3>
                      </div>
                      <span className="num hidden shrink-0 font-heading text-2xl font-black text-background-300 sm:block">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="mt-2 text-[11.5px] leading-[1.85] text-foreground-600 md:text-[12px]">
                      {tool.description}
                    </p>

                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {tool.points.map((point) => (
                        <li
                          key={point}
                          className="inline-flex items-center gap-1 rounded-md border border-background-300/80 bg-background-100 px-2 py-1 text-[10px] font-medium text-foreground-700"
                        >
                          <i className="ri-check-line text-[11px] text-accent-600"></i>
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex-1"></div>

                    <Link
                      to={tool.href}
                      className="mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md bg-primary-500 px-4 py-3 text-[12.5px] font-bold text-background-50 transition-colors hover:bg-primary-600 whitespace-nowrap lg:w-fit lg:px-5"
                    >
                      {tool.cta}
                      <i className="ri-arrow-right-line text-sm"></i>
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}