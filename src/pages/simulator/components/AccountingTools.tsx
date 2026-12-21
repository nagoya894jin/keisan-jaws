import Reveal from "@/components/base/Reveal";
import ServiceCards from "@/components/feature/ServiceCards";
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
                この節税額（年間{formatYen(savings)}）を、ラクに手に入れるなら
                <br className="hidden sm:block" />
                クラウド会計ソフト3つを比較
              </h2>
              <p className="mt-2 text-[12.5px] leading-relaxed text-foreground-600">
                65万円控除の条件になる複式簿記・電子申告を、ソフトの力でかんたんに。
                簿記の知識がなくても、画面の案内にそって帳簿と申告書を作れます。
              </p>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-foreground-200 px-2.5 py-1 text-[10px] font-bold text-foreground-500 whitespace-nowrap">
              PR・広告を含みます
            </span>
          </div>
        </Reveal>

        <ServiceCards services={config.tax} />

        <p className="mt-4 text-[10px] leading-relaxed text-foreground-500">
          ※「PR」の表示どおり、このコーナーには広告（アフィリエイト）を含みます。申し込みがあると、当サイトが報酬を受け取る場合があります。料金や内容は変わることがあるため、各公式サイトでご確認ください。
        </p>
      </div>
    </section>
  );
}