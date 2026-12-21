import AdBanners from "@/components/feature/AdBanners";
import Reveal from "@/components/base/Reveal";
import { config } from "../../../../config.js";
import { formatYen } from "@/utils/tax";

interface AccountingToolsProps {
  savings: number;
}

export default function AccountingTools({ savings }: AccountingToolsProps) {
  return (
    <section id="tools" className="w-full scroll-mt-20 bg-background-100 py-12 md:py-16">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-600">
                Recommended tools
              </p>
              <h2 className="mt-1.5 font-heading text-xl font-black leading-snug tracking-tight text-foreground-950 md:text-2xl">
                この節税額をラクに手に入れる
                <br className="hidden sm:block" />
                おすすめ会計ソフト3選
              </h2>
              <p className="mt-2 text-[12.5px] leading-relaxed text-foreground-600">
                65万円控除の条件になる複式簿記・電子申告を、ソフトの力でかんたんに。
                いまの条件なら年間
                <span className="num mx-1 font-bold text-accent-700">
                  {formatYen(savings)}
                </span>
                の節税が狙えます。
              </p>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-foreground-200 px-2.5 py-1 text-[10px] font-bold text-foreground-500 whitespace-nowrap">
              PR・広告を含みます
            </span>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {config.tax.filter((tool) => /^https?:/.test(tool.url)).map((tool, index) => (
            <Reveal key={tool.name} delay={index * 90}>
              <article
                className={`flex h-full flex-col rounded-lg border bg-background-50 p-4 transition-colors md:p-5 ${
                  tool.highlight
                    ? "border-primary-300"
                    : "border-background-300/70 hover:border-foreground-300"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`flex h-7 shrink-0 items-center rounded-full px-2.5 text-[10px] font-bold ${
                      tool.highlight
                        ? "bg-primary-500 text-background-50"
                        : "bg-secondary-100 text-secondary-700"
                    }`}
                  >
                    {tool.highlight ? "いちばんおすすめ" : `第${tool.rank}位`}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-medium text-foreground-500 whitespace-nowrap">
                    <i className="ri-star-fill text-[11px] text-accent-500"></i>
                    {tool.badge}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-base font-black leading-snug text-foreground-950">
                  {tool.name}
                </h3>
                <p className="mt-1 text-[11.5px] leading-relaxed text-foreground-600">
                  {tool.tagline}
                </p>

                <p className="num mt-3 rounded-md bg-background-100 px-2.5 py-1.5 text-[11px] font-bold text-foreground-800">
                  {tool.price}
                </p>

                <ul className="mt-3 flex-1 space-y-1.5">
                  {tool.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-1.5 text-[11px] leading-relaxed text-foreground-600"
                    >
                      <i className="ri-check-line mt-[1px] shrink-0 text-sm text-accent-600"></i>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={tool.url}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className={`mt-4 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-[12px] font-bold transition-colors whitespace-nowrap ${
                    tool.highlight
                      ? "bg-primary-500 text-background-50 hover:bg-primary-600"
                      : "border border-foreground-200 text-foreground-900 hover:bg-background-100"
                  }`}
                >
                  {tool.cta}
                  <i className="ri-arrow-right-up-line text-sm"></i>
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <AdBanners tags={config.taxBanners} />

        <p className="mt-4 text-[10px] leading-relaxed text-foreground-500">
          ※ 料金は各社の公開情報をもとにした参考価格です。最新のプラン内容・無料期間は必ず公式サイトでご確認ください。当サイトは各社の紹介により報酬を受け取る場合があります。
        </p>
      </div>
    </section>
  );
}