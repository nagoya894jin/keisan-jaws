import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import HeroCanvas from "@/components/feature/HeroCanvas";
import NoticePill from "@/components/base/NoticePill";

interface Badge {
  icon: string;
  label: string;
}

interface ToolPageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  badges: Badge[];
  icon: string;
  action?: ReactNode;
  /** タイトル直上に表示する制度対応ピル */
  notice: string;
}

export default function ToolPageHero({
  eyebrow,
  title,
  lead,
  badges,
  icon,
  action,
  notice,
}: ToolPageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-background-50 pb-9 pt-20 md:pb-12 md:pt-24">
      {/* トップページと同じスクロール連動アニメーション背景 */}
      <div className="absolute inset-0">
        <img
 onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
          src="https://readdy.ai/api/search-image?query=Minimal%20bright%20abstract%20background%20with%20soft%20white%20and%20pale%20silver%20gradients%2C%20subtle%20deep%20navy%20geometric%20lines%20and%20faint%20emerald%20green%20accents%2C%20thin%20translucent%20grid%20pattern%2C%20clean%20modern%20editorial%20fintech%20aesthetic%2C%20airy%20high%20key%20lighting%2C%20lots%20of%20empty%20space%2C%20no%20text&width=1600&height=900&seq=keisanjaws-tool-hero-01&orientation=landscape"
          alt="計算JAWS シミュレーターの背景"
          title="計算JAWS 無料 シミュレーター 背景"
          className="h-full w-full object-cover object-top"
        />
      </div>
      <HeroCanvas mode="page" />

      {/* 文字が読みやすいように白のベールを重ねる */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, oklch(var(--background-50) / 0.94) 0%, oklch(var(--background-50) / 0.78) 55%, oklch(var(--background-50) / 0.32) 100%)",
        }}
      ></div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-background-50 to-transparent"></div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background-50 to-transparent"></div>

      <div className="relative mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <nav className="flex flex-wrap items-center gap-1.5 text-[11px] text-foreground-600">
          <Link to="/" className="cursor-pointer transition-colors hover:text-foreground-950">
            計算JAWS
          </Link>
          <i className="ri-arrow-right-s-line text-xs"></i>
          <span className="font-medium text-foreground-800">{eyebrow}</span>
        </nav>

        <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <NoticePill text={notice} />

            <h1 className="mt-4 text-balance font-heading text-[23px] font-black leading-[1.4] tracking-tight text-foreground-950 sm:text-3xl sm:leading-[1.36] md:text-[38px] md:leading-[1.32]">
              {title}
            </h1>
            <p className="mt-3 text-pretty text-[12.5px] leading-[1.9] text-foreground-700 md:text-[13.5px]">
              {lead}
            </p>

            <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              {badges.map((badge) => (
                <li
                  key={badge.label}
                  className="flex items-center gap-1.5 text-[10.5px] font-medium text-foreground-700"
                >
                  <i className={`${badge.icon} text-sm text-accent-600`}></i>
                  {badge.label}
                </li>
              ))}
            </ul>
          </div>

          {action ? (
            <div className="shrink-0">
              <span className="mb-2 hidden items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-foreground-500 lg:flex">
                <i className={`${icon} text-xs text-primary-600`}></i>
                {eyebrow}
              </span>
              {action}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}