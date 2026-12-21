import { Link } from "react-router-dom";
import HeroCanvas from "@/components/feature/HeroCanvas";
import NoticePill from "@/components/base/NoticePill";

const BADGES = [
  { icon: "ri-hand-coin-line", label: "完全無料・登録不要" },
  { icon: "ri-timer-flash-line", label: "30秒で結果が出る" },
  { icon: "ri-shield-check-line", label: "最新制度に対応" },
];

export default function HeroSection() {
  return (
    <section className="relative h-[180vh] w-full bg-background-50">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Fallback still image (also shown while frames are being prepared) */}
        <div className="absolute inset-0">
          <img
 onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
            src="https://readdy.ai/api/search-image?query=Minimal%20bright%20abstract%20background%20with%20soft%20white%20and%20pale%20silver%20gradients%2C%20faint%20deep%20navy%20and%20emerald%20green%20geometric%20shapes%20floating%20lightly%2C%20thin%20blue%20grid%20lines%2C%20clean%20modern%20fintech%20editorial%20aesthetic%2C%20large%20empty%20center%20space%2C%20airy%20and%20high%20key%20lighting%2C%20no%20text&width=1600&height=900&seq=keisanjaws-hero-01&orientation=landscape"
            alt="計算JAWS 無料シミュレーターの背景"
            title="計算JAWS 無料 税金 手取り DX シミュレーター"
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Scroll-scrubbed animation */}
        <HeroCanvas />

        {/* Soft veil for text legibility */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, oklch(var(--background-50) / 0.9) 0%, oklch(var(--background-50) / 0.66) 52%, oklch(var(--background-50) / 0.14) 100%)",
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background-50 to-transparent"></div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background-50 to-transparent"></div>

        <div className="relative z-10 mx-auto flex h-full w-full max-w-content flex-col items-center justify-center px-4 pb-10 pt-16 md:px-6 md:pt-[72px] lg:px-10">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-background-50/85 px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-primary-700 backdrop-blur-sm">
              <i className="ri-flashlight-fill text-accent-500"></i>
              働く人・中小企業のための無料ツール集
            </span>

            <NoticePill
              text="2026年（令和8年）最新税制・法令 完全対応｜2026年12月更新"
              className="mt-3 bg-background-50/85 text-[10.5px] backdrop-blur-sm md:text-[11.5px]"
            />

            <h1 className="mt-5 max-w-4xl text-balance font-heading text-[27px] font-black leading-[1.36] tracking-tight text-foreground-950 sm:text-4xl sm:leading-[1.32] md:mt-6 md:text-[46px] md:leading-[1.3]">
              めんどくさいお金と業務の計算を、
              <br className="hidden sm:block" />
              <span className="relative mt-1 inline-block">
                <span className="relative z-10">30秒</span>
                <span className="absolute inset-x-0 bottom-[0.08em] z-0 h-[0.42em] bg-accent-200/70"></span>
              </span>
              でスッキリ。
            </h1>

            <p className="mt-4 max-w-2xl text-pretty text-[13px] leading-relaxed text-foreground-700 md:mt-5 md:text-[15px]">
              登録不要・完全無料。副業の税金から転職の手取り、会社のDX効果まで一発シミュレーション。
            </p>

            <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center md:mt-8">
              <a
                href="#tools"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-primary-500 px-6 py-3.5 text-sm font-bold text-background-50 transition-colors hover:bg-primary-600 whitespace-nowrap"
              >
                ツールを選ぶ
                <i className="ri-arrow-down-line text-base"></i>
              </a>
              <Link
                to="/tax/"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-foreground-200 bg-background-50/85 px-6 py-3.5 text-sm font-bold text-foreground-800 backdrop-blur-sm transition-colors hover:border-foreground-300 hover:bg-background-100 whitespace-nowrap"
              >
                <i className="ri-file-text-line text-base text-primary-600"></i>
                確定申告ツールを開く
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 md:mt-9">
              {BADGES.map((badge) => (
                <li
                  key={badge.label}
                  className="flex items-center gap-1.5 text-[11px] font-medium text-foreground-600 md:text-xs"
                >
                  <i className={`${badge.icon} text-sm text-accent-600`}></i>
                  {badge.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-foreground-500">
              Scroll
            </span>
            <span className="flex h-9 w-5 items-start justify-center rounded-full border border-foreground-400/50 p-1">
              <span className="h-2 w-1 animate-bounce rounded-full bg-foreground-500"></span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}