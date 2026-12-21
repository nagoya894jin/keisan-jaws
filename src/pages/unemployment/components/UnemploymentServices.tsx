import AdBanners from "@/components/feature/AdBanners";
import Reveal from "@/components/base/Reveal";
import { config } from "../../../../config.js";
import { formatMan } from "@/utils/tax";

const services = config.unemployment.filter((service) => /^https?:/.test(service.url));

interface UnemploymentServicesProps {
  totalBenefit: number;
}

export default function UnemploymentServices({ totalBenefit }: UnemploymentServicesProps) {
  return (
    <section id="services" className="w-full scroll-mt-20 bg-background-100 py-12 md:py-16">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-600">
                Recommended services
              </p>
              <h2 className="mt-1.5 text-balance font-heading text-xl font-black leading-snug tracking-tight text-foreground-950 md:text-2xl">
                退職後のキャリア＆収入アップを支援する
                <br className="hidden sm:block" />
                おすすめ転職サービス{services.length}選
              </h2>
              <p className="mt-2 text-pretty text-[12.5px] leading-relaxed text-foreground-600">
                {totalBenefit > 0 ? (
                  <>
                    いまの条件なら受給総額は約
                    <span className="num mx-1 font-bold text-accent-700">
                      {formatMan(totalBenefit)}
                    </span>
                    。給付日数を残して再就職すると、さらに再就職手当を受け取れる余地があります。
                  </>
                ) : (
                  <>
                    加入期間が短い場合でも、離職理由によっては受給できることがあります。まずは相談先で条件を確認してみましょう。
                  </>
                )}
              </p>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-foreground-200 px-2.5 py-1 text-[10px] font-bold text-foreground-500 whitespace-nowrap">
              PR・広告を含みます
            </span>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {services.map((service, index) => (
            <Reveal key={service.name} delay={index * 90}>
              <article
                className={`flex h-full flex-col rounded-lg border bg-background-50 p-4 transition-colors md:p-5 ${
                  service.highlight
                    ? "border-primary-300"
                    : "border-background-300/70 hover:border-foreground-300"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`flex h-7 shrink-0 items-center rounded-full px-2.5 text-[10px] font-bold ${
                      service.highlight
                        ? "bg-primary-500 text-background-50"
                        : "bg-secondary-100 text-secondary-700"
                    }`}
                  >
                    {service.highlight ? "いちばんおすすめ" : `第${service.rank}位`}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-medium text-foreground-500 whitespace-nowrap">
                    <i className="ri-star-fill text-[11px] text-accent-500"></i>
                    {service.badge}
                  </span>
                </div>

                <h3 className="mt-3 text-balance font-heading text-base font-black leading-snug text-foreground-950">
                  {service.name}
                </h3>
                <p className="mt-1 text-pretty text-[11.5px] leading-relaxed text-foreground-600">
                  {service.tagline}
                </p>

                <p className="num mt-3 rounded-md bg-background-100 px-2.5 py-1.5 text-[11px] font-bold text-foreground-800">
                  {service.price}
                </p>

                <ul className="mt-3 flex-1 space-y-1.5">
                  {service.features.map((feature) => (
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
                  href={service.url}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className={`mt-4 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-[12px] font-bold transition-colors whitespace-nowrap ${
                    service.highlight
                      ? "bg-primary-500 text-background-50 hover:bg-primary-600"
                      : "border border-foreground-200 text-foreground-900 hover:bg-background-100"
                  }`}
                >
                  {service.cta}
                  <i className="ri-arrow-right-up-line text-sm"></i>
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <AdBanners tags={config.unemploymentBanners} />

        <p className="mt-4 text-[10px] leading-relaxed text-foreground-500">
          ※ 各サービスの内容は公開情報をもとにした参考情報です。最新の条件は必ず公式サイトでご確認ください。当サイトは各社の紹介により報酬を受け取る場合があります。
        </p>
      </div>
    </section>
  );
}