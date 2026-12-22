import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { label: "確定申告", sub: "税金＆節税", href: "/tax/", icon: "ri-file-text-line" },
  { label: "ふるさと納税", sub: "上限額", href: "/furusato/", icon: "ri-gift-line" },
  { label: "医療費控除", sub: "戻る税金", href: "/medical/", icon: "ri-hospital-line" },
  { label: "転職手取り", sub: "年収リアル比較", href: "/salary/", icon: "ri-arrow-left-right-line" },
  { label: "年収の壁", sub: "扶養・働き損", href: "/wall/", icon: "ri-barricade-line" },
  { label: "iDeCo・NISA", sub: "節税・資産形成", href: "/ideco-nisa/", icon: "ri-plant-line" },
  { label: "失業保険", sub: "給付総額", href: "/unemployment/", icon: "ri-hand-coin-line" },
  { label: "法人DX", sub: "業務改善", href: "/dx/", icon: "ri-building-2-line" },
];

export default function SiteHeader() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-background-300/70 bg-background-50/92 backdrop-blur-md"
          : "border-b border-transparent bg-background-50/60 backdrop-blur-sm"
      }`}
    >
      <nav className="w-full px-4 md:px-6 lg:px-10">
        <div className="flex h-16 items-center justify-between gap-4 md:h-[72px]">
          <Link to="/" className="flex shrink-0 cursor-pointer items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground-900 text-background-50">
              <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" width="30" height="30" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-heading text-[17px] font-black tracking-tight text-foreground-950">
                計算JAWS
              </span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-foreground-500">
                keisan jaws
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 xl:flex">
            {NAV_ITEMS.map((item) => {
              const active = `${location.pathname.replace(/\/$/, "")}/` === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-background-200/90 text-foreground-950"
                      : "text-foreground-700 hover:bg-background-200/70 hover:text-foreground-950"
                  }`}
                >
                  <i className={`${item.icon} text-sm text-secondary-500`}></i>
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center gap-2 2xl:flex">
            <Link
              to="/tax/"
              className="inline-flex items-center gap-1.5 rounded-md bg-primary-500 px-4 py-2.5 text-[13px] font-bold text-background-50 transition-colors hover:bg-primary-600 cursor-pointer whitespace-nowrap"
            >
              無料で計算する
              <i className="ri-arrow-right-line text-sm"></i>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={open}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-background-300/70 text-foreground-900 hover:bg-background-200 xl:hidden"
          >
            <i className={`text-xl ${open ? "ri-close-line" : "ri-menu-line"}`}></i>
          </button>
        </div>

        {open && (
          <div className="border-t border-background-300/70 pb-4 pt-2 xl:hidden">
            <p className="px-1 pb-1 pt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-foreground-500">
              無料ツール
            </p>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-2 rounded-md px-1 py-2.5 cursor-pointer"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-foreground-800">
                  <i className={`${item.icon} text-base text-secondary-500`}></i>
                  {item.label}
                </span>
                <span className="text-[10px] text-foreground-500">{item.sub}</span>
              </Link>
            ))}
            <Link
              to="/tax/"
              onClick={() => setOpen(false)}
              className="mt-3 flex items-center justify-center gap-1.5 rounded-md bg-primary-500 px-4 py-3 text-sm font-bold text-background-50 cursor-pointer whitespace-nowrap"
            >
              無料で計算する
              <i className="ri-arrow-right-line text-sm"></i>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}