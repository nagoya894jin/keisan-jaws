import { useEffect, useState } from "react";

/** スマホ用。計算結果を見ている間だけ画面の下に出す、おすすめ欄（#services）への案内 */
export default function RecommendBar({ text }: { text: string }) {
  const [visible, setVisible] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const check = () => {
      const target = document.getElementById("services");
      if (!target) return;
      const before = target.getBoundingClientRect().top > window.innerHeight * 0.8;
      setVisible(before && window.scrollY > 500);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  if (closed || !visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-1 border-t border-background-300 bg-background-50 px-3 py-2 lg:hidden">
      <a
        href="#services"
        className="flex min-h-[48px] min-w-0 flex-1 items-center justify-between gap-2 rounded-md bg-primary-500 px-4 text-background-50"
      >
        <span className="num text-[12.5px] font-bold leading-snug">{text}</span>
        <i className="ri-arrow-down-line shrink-0 text-lg"></i>
      </a>
      <button
        type="button"
        aria-label="案内を閉じる"
        onClick={() => setClosed(true)}
        className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-foreground-500"
      >
        <i className="ri-close-line text-xl"></i>
      </button>
    </div>
  );
}
