import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import pageMeta from "@/page-meta.json";

// index.html の <title> と同じもの
const HOME_TITLE = "計算JAWS｜税金・手取り・法人DXが30秒でわかる無料ツール集";
const META = pageMeta as Record<string, string[]>;

/** サイト内を移動したとき、ブラウザのタブの題名をそのページのものに変える */
export default function PageTitle() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const key = pathname.replace(/^\/+|\/+$/g, "");
    document.title = key === "" ? HOME_TITLE : META[key]?.[0] ?? "ページが見つかりません｜計算JAWS";
  }, [pathname]);

  return null;
}
