import { Link } from "react-router-dom";

interface NextToolsProps {
  items: { to: string; question: string; label: string; icon: string }[];
}

/** 計算が終わった人を、関係のある次のツールへ案内する */
export default function NextTools({ items }: NextToolsProps) {
  return (
    <section className="w-full bg-background-50 pt-10 md:pt-14">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <h2 className="font-heading text-lg font-black text-foreground-950 md:text-xl">続けて計算する</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex cursor-pointer items-center gap-3.5 rounded-lg border border-background-300 bg-background-50 p-4 transition-colors hover:border-primary-300 hover:bg-primary-50"
            >
              <i className={`${item.icon} shrink-0 text-2xl text-primary-600`}></i>
              <span className="min-w-0 flex-1">
                <span className="block text-[13.5px] font-bold leading-snug text-foreground-950">{item.question}</span>
                <span className="mt-0.5 block text-[11px] text-foreground-600">{item.label}</span>
              </span>
              <i className="ri-arrow-right-line shrink-0 text-lg text-foreground-500"></i>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
