import { useState } from "react";
import Reveal from "@/components/base/Reveal";
import { careerFaqs } from "@/mocks/career-page";

export default function CareerFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="w-full scroll-mt-20 bg-background-100 py-12 md:py-16">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10">
          <Reveal>
            <div className="lg:sticky lg:top-24">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-600">
                FAQ
              </p>
              <h2 className="mt-1.5 font-heading text-xl font-black leading-snug tracking-tight text-foreground-950 md:text-2xl">
                よくある質問
              </h2>
              <p className="mt-2 text-[12px] leading-relaxed text-foreground-600">
                転職と手取りで迷いやすいポイントを5つにまとめました。
              </p>
              <a
                href="#career-simulator"
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-foreground-200 bg-background-50 px-4 py-2.5 text-[12px] font-bold text-foreground-900 transition-colors hover:border-foreground-300 whitespace-nowrap"
              >
                <i className="ri-arrow-left-right-line text-sm text-primary-600"></i>
                もう一度シミュレーションする
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-2">
            <ul className="space-y-2.5">
              {careerFaqs.map((faq, index) => {
                const open = openIndex === index;
                return (
                  <li key={faq.q}>
                    <div
                      className={`rounded-lg border bg-background-50 transition-colors ${
                        open ? "border-primary-200" : "border-background-300/70"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggle(index)}
                        aria-expanded={open}
                        className="flex w-full cursor-pointer items-start gap-3 px-4 py-3.5 text-left"
                      >
                        <span className="mt-[1px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary-100 text-[10px] font-bold text-secondary-700">
                          Q
                        </span>
                        <span className="flex-1 text-[12.5px] font-bold leading-relaxed text-foreground-900 md:text-[13px]">
                          {faq.q}
                        </span>
                        <i
                          className={`mt-[2px] shrink-0 text-lg text-foreground-400 transition-transform duration-300 ${
                            open ? "ri-subtract-line rotate-180" : "ri-add-line"
                          }`}
                        ></i>
                      </button>
                      <div
                        inert={!open}
                        className={`overflow-hidden transition-all duration-300 ease-out ${
                          open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <p className="border-t border-background-200 px-4 py-3 pl-12 text-[11.5px] leading-[1.9] text-foreground-600">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}