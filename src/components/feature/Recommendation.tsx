import type { ReactNode } from "react";
import RecommendBar from "@/components/feature/RecommendBar";

export interface Ad {
  name: string;
  /** バナーのタグ */
  tag: string;
  /** 文字の広告（テキスト）のタグ。入れるとボタンの形で表示する */
  textTag?: string;
}

export interface PlainLink {
  name: string;
  url: string;
  cta: string;
  note: string;
}

interface RecommendationProps {
  /** 計算結果から作る見出しと説明 */
  title: string;
  body: ReactNode;
  /** いちばん伝えたい数字 */
  figure?: { label: string; value: string; note?: string };
  /** おすすめするサービス。広告（ad）か、ふつうのリンク（link）のどちらか */
  ad?: Ad;
  link?: PlainLink;
  /** このサービスをすすめる理由 */
  reason: string;
  points: string[];
  /** 2番目以降の広告と、その一言 */
  more?: { why: string; ad: Ad }[];
  /** 文字だけの小さなリンク */
  others?: { purpose: string; name: string; url: string }[];
  /** スマホの下に出す案内の文 */
  bar: string;
  note: string;
}

/** 広告タグは規約で変えられないので、もらったままの形で表示する */
function AdTag({ ad }: { ad: Ad }) {
  return <div className="w-fit max-w-full [&_img]:max-w-full" dangerouslySetInnerHTML={{ __html: ad.tag }} />;
}

export default function Recommendation({
  title,
  body,
  figure,
  ad,
  link,
  reason,
  points,
  more = [],
  others = [],
  bar,
  note,
}: RecommendationProps) {
  const extra = more.filter((item) => item.ad.tag);
  const name = ad?.name ?? link?.name;

  return (
    <section id="services" className="w-full scroll-mt-16 bg-background-100 py-10 md:py-14">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[13px] font-bold text-primary-700">あなたへのおすすめ</p>
          <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-foreground-200 px-2.5 py-1 text-[10px] font-bold text-foreground-500">
            PR・広告を含みます
          </span>
        </div>

        <article className="mt-3 grid grid-cols-1 gap-6 rounded-lg border-2 border-primary-400 bg-background-50 p-4 md:p-7 lg:grid-cols-[1fr_auto] lg:gap-10">
          <div className="min-w-0">
            <h2 className="font-heading text-xl font-black leading-snug tracking-tight text-foreground-950 md:text-[26px]">
              {title}
            </h2>
            {figure ? (
              <div className="mt-4">
                <p className="text-[11.5px] font-bold text-foreground-600">{figure.label}</p>
                <p className="num mt-1 font-heading text-[34px] font-black leading-none text-accent-700 md:text-[42px]">
                  {figure.value}
                </p>
                {figure.note ? <p className="mt-1.5 text-[11px] text-foreground-500">{figure.note}</p> : null}
              </div>
            ) : null}
            <div className="mt-4 text-[12.5px] leading-[1.9] text-foreground-700">{body}</div>
          </div>

          <div className="flex flex-col lg:w-[340px]">
            <p className="font-heading text-[17px] font-black text-foreground-950">{name}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-foreground-600">{reason}</p>
            {ad ? (
              <div className="mt-3 flex justify-center lg:justify-start">
                <AdTag ad={ad} />
              </div>
            ) : null}
            {ad?.textTag ? (
              <div
                className="mt-3 [&_a]:flex [&_a]:min-h-[52px] [&_a]:items-center [&_a]:justify-center [&_a]:rounded-md [&_a]:bg-primary-500 [&_a]:px-5 [&_a]:py-3 [&_a]:text-[15px] [&_a]:font-bold [&_a]:text-background-50"
                dangerouslySetInnerHTML={{ __html: ad.textTag }}
              />
            ) : null}
            <ul className="mt-3 space-y-1.5">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-2 text-[12px] leading-relaxed text-foreground-800">
                  <i className="ri-check-line mt-[1px] shrink-0 text-base text-accent-600"></i>
                  {point}
                </li>
              ))}
            </ul>
            {link ? (
              <>
                <a
                  href={link.url}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="mt-4 inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-md bg-primary-500 px-5 py-3 text-[15px] font-bold text-background-50 transition-colors hover:bg-primary-600"
                >
                  {link.cta}
                  <i className="ri-arrow-right-up-line text-lg"></i>
                </a>
                <p className="mt-2 text-center text-[11px] text-foreground-500">{link.note}</p>
              </>
            ) : null}
          </div>
        </article>

        {extra.length > 0 ? (
          <div className="mt-6 flex flex-wrap justify-center gap-x-10 gap-y-7">
            {extra.map((item) => (
              <div key={item.ad.name} className="w-fit max-w-full">
                <p className="max-w-[336px] text-[11.5px] leading-relaxed text-foreground-600">
                  {item.why}
                  <span className="block font-heading text-[14px] font-black text-foreground-950">{item.ad.name}</span>
                </p>
                <div className="mt-2">
                  <AdTag ad={item.ad} />
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {others.length > 0 ? (
          <ul className="mt-5 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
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
        ) : null}

        <p className="mt-5 text-[10px] leading-relaxed text-foreground-500">
          ※ {note}最新の内容は必ず公式サイトでご確認ください。当サイトは各社の紹介により報酬を受け取る場合があります。
        </p>
      </div>
      <RecommendBar text={bar} />
    </section>
  );
}
