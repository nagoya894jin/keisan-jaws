import Reveal from "@/components/base/Reveal";
import { guideCards } from "@/mocks/tax-page";

export default function GuideSection() {
  return (
    <section id="guide" className="w-full scroll-mt-20 bg-background-50 py-12 md:py-16">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
              Guide
            </p>
            <h2 className="mt-1.5 font-heading text-xl font-black leading-snug tracking-tight text-foreground-950 md:text-2xl">
              知っておきたい青色申告の基礎
            </h2>
            <p className="mt-2 text-[12.5px] leading-relaxed text-foreground-600">
              むずかしく見える制度も、ポイントは3つだけ。仕組みを押さえるだけで、節税の判断がぐっと早くなります。
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {guideCards.map((card, index) => (
            <Reveal key={card.title} delay={index * 90}>
              <article className="h-full rounded-lg border border-background-300/70 bg-background-100 p-4 md:p-5">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-md ${
                    index === 1
                      ? "bg-accent-100 text-accent-700"
                      : "bg-primary-100 text-primary-700"
                  }`}
                >
                  <i className={`${card.icon} text-lg`}></i>
                </span>
                <h3 className="mt-3.5 font-heading text-[15px] font-black leading-snug text-foreground-950">
                  {card.title}
                </h3>
                <p className="mt-2 text-[11.5px] leading-[1.85] text-foreground-600">
                  {card.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}