import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ページ遷移時にスクロール位置を先頭へ戻す。
 * ヒーローのアニメーションが必ず1フレーム目から始まり、
 * ページ途中の位置で開いてしまう問題を防ぐ。
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}