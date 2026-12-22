import AdBanners from "@/components/feature/AdBanners";
import { config } from "../../../../config.js";

export default function FurusatoServices() {
  if (config.furusatoBanners.length === 0) return null;
  return (
    <section id="services" className="w-full scroll-mt-20 bg-background-100 py-12 md:py-16">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-balance font-heading text-xl font-black leading-snug tracking-tight text-foreground-950 md:text-2xl">
              上限額がわかったら、返礼品を選ぶ
            </h2>
            <p className="mt-2 text-[12.5px] leading-relaxed text-foreground-600">
              2026年分になるのは、12月31日までに支払いが終わった寄附です。受付の締め切りが早い自治体もあります。
            </p>
          </div>
          <span className="inline-flex w-fit shrink-0 items-center whitespace-nowrap rounded-full border border-foreground-200 px-2.5 py-1 text-[10px] font-bold text-foreground-500">
            PR・広告を含みます
          </span>
        </div>
        <AdBanners tags={config.furusatoBanners} />
        <p className="mt-4 text-[10px] leading-relaxed text-foreground-500">
          ※ キャンペーンの内容・期間・条件は変わることがあります。必ずリンク先の公式サイトでご確認ください。当サイトは各社の紹介により報酬を受け取る場合があります。
        </p>
      </div>
    </section>
  );
}
