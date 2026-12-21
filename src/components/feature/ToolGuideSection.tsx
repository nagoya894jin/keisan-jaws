import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";

export interface GuideCard {
  icon: string;
  title: string;
  body: string;
  meta: string;
}

export interface GuideFooterLink {
  to: string;
  label: string;
  icon: string;
}

interface ToolGuideSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  lead: string;
  guides: GuideCard[];
  footerTitle: string;
  footerBody: string;
  footerLinks: GuideFooterLink[];
  background?: "base" | "tint";
}

export default function ToolGuideSection({
  id = "guide",
  eyebrow = "Know how",
  title,
  lead,
  guides,
  footerTitle,
  footerBody,
  footerLinks,
  background = "base",
}: ToolGuideSectionProps) {
  const sectionBg = background === "tint" ? "bg-background-100" : "bg-background-50";

  return (
    <section id={id} className={`w-full scroll-mt-20 ${sectionBg} py-14 md:py-20`}>
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-600">
              {eyebrow}
            </p>
            <h2 className="mt-2 text-balance font-heading text-2xl font-black leading-snug tracking-tight text-foreground-950 md:text-[30px]">
              {title}
            </h2>
            <p className="mt-2.5 text-pretty text-[12.5px] leading-relaxed text-foreground-600">
              {lead}
            </p>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-4 md:mt-9 md:grid-cols-3 md:gap-5">
          {guides.map((guide, index) => (
            <Reveal key={guide.title} delay={index * 90}>
              <article className="flex h-full flex-col rounded-lg border border-background-300/70 bg-background-50 p-4 md:p-5">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-md ${
                    index === 1 ? "bg-primary-100 text-primary-700" : "bg-accent-100 text-accent-700"
                  }`}
                >
                  <i className={`${guide.icon} text-lg`}></i>
                </span>
                <h3 className="mt-3.5 text-balance font-heading text-[15px] font-black leading-snug text-foreground-950">
                  {guide.title}
                </h3>
                <p className="mt-2 flex-1 text-pretty text-[11.5px] leading-[1.9] text-foreground-600">
                  {guide.body}
                </p>
                <p className="mt-4 border-t border-background-200 pt-3 text-[10px] font-bold text-foreground-500">
                  {guide.meta}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-4 rounded-lg border border-background-300/70 bg-background-100 p-4 md:flex-row md:items-center md:justify-between md:p-5">
          <div className="min-w-0">
            <p className="text-balance font-heading text-sm font-black text-foreground-950">
              {footerTitle}
            </p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-foreground-600">{footerBody}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            {footerLinks.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-[12px] font-bold transition-colors whitespace-nowrap ${
                  index === 0
                    ? "bg-primary-500 text-background-50 hover:bg-primary-600"
                    : "border border-foreground-200 bg-background-50 text-foreground-900 hover:bg-background-100"
                }`}
              >
                <i className={`${link.icon} text-sm`}></i>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}