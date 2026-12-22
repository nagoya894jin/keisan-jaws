import { useMemo, useState } from "react";
import AdBanners from "@/components/feature/AdBanners";
import RecommendBar from "@/components/feature/RecommendBar";
import { config } from "../../../../config.js";
import { requiredSalary, type CareerInput } from "@/hooks/useCareerSimulation";
import { formatMan } from "@/utils/tax";

interface CareerServicesProps {
  input: CareerInput;
  /** 転職後と現在の、年間の手取りの差 */
  diff: number;
}

const TARGETS = [10000, 30000, 50000];
const MAN = 10000;
const man = (value: number) => Math.round(value / MAN).toLocaleString("ja-JP");

/** 計算結果に合わせた見出しと説明 */
function copyOf(diff: number) {
  const amount = formatMan(Math.abs(diff));
  if (Math.abs(diff) < MAN) {
    return {
      title: "手取りは、ほとんど変わりません",
      body: "年収以外の条件で選ぶ転職になりそうです。もっと高い年収をねらえるのか、先に相場を見ておくと判断しやすくなります。",
    };
  }
  if (diff < 0) {
    return {
      title: `手取りが年${amount}減る転職です`,
      body: "決める前に、その提示額が自分の経歴に見合っているか確かめておきましょう。相場より低ければ、年収を交渉する材料になります。",
    };
  }
  return {
    title: `手取りは年${amount}増えます。その提示額は、相場どおり？`,
    body: "今より増えても、相場より低いことはあります。返事をする前に、自分の適正年収と比べてみましょう。",
  };
}

export default function CareerServices({ input, diff }: CareerServicesProps) {
  const [target, setTarget] = useState(TARGETS[1]);
  const needed = useMemo(() => requiredSalary(input, target), [input, target]);
  const copy = copyOf(diff);
  const main = config.salaryMain;
  const others = config.salary.filter((service) => /^https?:/.test(service.url));
  const rows = [
    { label: "いまの年収", value: input.currentSalary, bar: "bg-foreground-400" },
    { label: "必要な年収", value: needed, bar: "bg-accent-500" },
  ];

  return (
    <section id="services" className="w-full scroll-mt-20 bg-background-100 py-12 md:py-16">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="font-heading text-xl font-black leading-snug tracking-tight text-foreground-950 md:text-2xl">
            返事をする前に、確かめたい2つの数字
          </h2>
          <span className="inline-flex w-fit shrink-0 items-center whitespace-nowrap rounded-full border border-foreground-200 px-2.5 py-1 text-[10px] font-bold text-foreground-500">
            PR・広告を含みます
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-2">
          <article className="flex flex-col rounded-lg border border-background-300/70 bg-background-50 p-4 md:p-6">
            <h3 className="font-heading text-base font-black leading-snug text-foreground-950 md:text-lg">
              手取りを増やすには、年収いくら必要？
            </h3>
            <div className="mt-3 grid grid-cols-3 gap-2" role="group" aria-label="増やしたい手取り（月）">
              {TARGETS.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={target === value}
                  onClick={() => setTarget(value)}
                  className={`num h-11 cursor-pointer rounded-md border text-[12.5px] font-bold transition-colors ${
                    target === value
                      ? "border-primary-400 bg-primary-50 text-primary-700"
                      : "border-background-300 text-foreground-800 hover:bg-background-100"
                  }`}
                >
                  月＋{value / MAN}万円
                </button>
              ))}
            </div>
            <p className="mt-5 text-[11.5px] font-bold text-foreground-600">必要な年収（額面）</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1" aria-live="polite">
              <span className="num font-heading text-[34px] font-black leading-none text-accent-700 md:text-[40px]">
                {man(needed)}
                <span className="text-xl">万円</span>
              </span>
              <span className="num text-[12px] font-bold text-foreground-700">
                いまより＋{man(needed - input.currentSalary)}万円
              </span>
            </p>
            <div className="mt-5 space-y-3">
              {rows.map((row) => (
                <div key={row.label}>
                  <p className="num flex justify-between text-[11px] font-bold text-foreground-700">
                    <span>{row.label}</span>
                    <span>{man(row.value)}万円</span>
                  </p>
                  <div className="mt-1 h-4 overflow-hidden rounded-sm bg-background-200/70">
                    <div
                      className={`h-full rounded-sm transition-all duration-500 ${row.bar}`}
                      style={{ width: `${(row.value / needed) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[10.5px] leading-relaxed text-foreground-500">
              上で入力した年齢と賞与の条件で計算した概算です。
            </p>
          </article>

          {/^https?:/.test(main.url) ? (
            <article className="flex flex-col rounded-lg border-2 border-primary-400 bg-background-50 p-4 md:p-6">
              <h3 className="font-heading text-base font-black leading-snug text-foreground-950 md:text-lg">
                {copy.title}
              </h3>
              <p className="mt-2 text-[12px] leading-[1.9] text-foreground-600">{copy.body}</p>
              <p className="mt-4 text-[11.5px] font-bold text-foreground-900">{main.name}で分かること</p>
              <ul className="mt-2 flex-1 space-y-2">
                {main.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-foreground-800">
                    <i className="ri-check-line mt-[1px] shrink-0 text-base text-accent-600"></i>
                    {point}
                  </li>
                ))}
              </ul>
              <a
                href={main.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="mt-5 inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-md bg-primary-500 px-5 py-3 text-[15px] font-bold text-background-50 transition-colors hover:bg-primary-600"
              >
                {main.cta}
                <i className="ri-arrow-right-up-line text-lg"></i>
              </a>
              <p className="mt-2 text-center text-[11px] text-foreground-500">{main.note}</p>
            </article>
          ) : null}
        </div>

        {others.length > 0 ? (
          <div className="mt-5">
            <p className="text-[11.5px] font-bold text-foreground-700">ほかの進め方</p>
            <ul className="mt-1 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
              {others.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.url}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    className="inline-flex min-h-[44px] cursor-pointer flex-wrap items-center gap-x-1.5 text-[12px] text-foreground-600 hover:text-foreground-950"
                  >
                    {service.purpose}
                    <span className="font-bold text-primary-600 underline underline-offset-2">{service.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {config.ads.dodachallenge.tag ? (
          <div className="mt-8 border-t border-background-300/70 pt-6 text-center">
            <p className="text-[11.5px] font-bold text-foreground-700">障害のある方の転職には</p>
            <AdBanners tags={[config.ads.dodachallenge.tag]} />
          </div>
        ) : null}

        <p className="mt-4 text-[10px] leading-relaxed text-foreground-500">
          ※ 各サービスの内容は公開情報をもとにした参考情報です。最新の求人・サポート内容は必ず公式サイトでご確認ください。当サイトは各社の紹介により報酬を受け取る場合があります。
        </p>
      </div>
      <RecommendBar text={diff < 0 ? "決める前に、適正年収を確かめる" : "その提示額が相場どおりか確かめる"} />
    </section>
  );
}
