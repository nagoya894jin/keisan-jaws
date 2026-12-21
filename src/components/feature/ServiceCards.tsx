import Reveal from "@/components/base/Reveal";

export interface Service {
  name: string;
  target: string;
  tagline: string;
  features: string[];
  button: string;
  url: string;
  limited?: string;
  until?: string;
}

const isLive = (s: Service) =>
  Boolean(s.limited) && (!s.until || new Date() <= new Date(`${s.until}T23:59:59+09:00`));

/** config.js の内容から紹介カードを並べる（全ページ共通） */
export default function ServiceCards({ services }: { services: Service[] }) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
      {services
        .filter((s) => /^https?:\/\//.test(s.url))
        .map((s, index) => (
          <Reveal key={s.name} delay={index * 90}>
            <article
              className={`flex h-full flex-col rounded-lg border bg-background-50 p-4 transition-colors md:p-5 ${
                index === 0 ? "border-primary-300" : "border-background-300/70 hover:border-foreground-300"
              }`}
            >
              <span
                className={`flex h-7 w-fit items-center rounded-full px-2.5 text-[11px] font-bold ${
                  index === 0 ? "bg-primary-500 text-background-50" : "bg-secondary-100 text-secondary-700"
                }`}
              >
                {s.target}
              </span>
              <h3 className="mt-3 font-heading text-base font-black leading-snug text-foreground-950">
                {s.name}
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-foreground-600">{s.tagline}</p>
              {isLive(s) ? (
                <p className="mt-3 rounded-md bg-accent-50 px-2.5 py-1.5 text-[12px] font-bold leading-relaxed text-accent-800">
                  {s.limited}
                </p>
              ) : null}
              <ul className="mt-3 flex-1 space-y-1.5">
                {s.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-1.5 text-[12px] leading-relaxed text-foreground-600"
                  >
                    <i className="ri-check-line mt-[1px] shrink-0 text-sm text-accent-600"></i>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={s.url}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={`mt-4 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md px-3 py-3 text-center text-[12.5px] font-bold transition-colors ${
                  index === 0
                    ? "bg-primary-500 text-background-50 hover:bg-primary-600"
                    : "border border-foreground-200 text-foreground-900 hover:bg-background-100"
                }`}
              >
                {s.button}
                <i className="ri-external-link-line text-sm" aria-hidden="true"></i>
                <span className="sr-only">（新しいタブで開きます）</span>
              </a>
            </article>
          </Reveal>
        ))}
    </div>
  );
}
