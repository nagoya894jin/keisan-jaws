const SITE = "https://nagoya894jin.github.io/keisan-jaws/";

interface ShareResultProps {
  /** 投稿文。年収などの入力内容は入れない */
  text: string;
  /** このページの場所（例：tax） */
  path: string;
  /** #を付けないハッシュタグ */
  tags: string[];
  /** 金額から年収が分かるページだけに入れる注意 */
  caution?: string;
}

/** 計算結果を、Xの投稿画面に入れた状態で開く（投稿するかは本人が決める） */
export default function ShareResult({ text, path, tags, caution }: ShareResultProps) {
  const query = new URLSearchParams({ text: `${text}\n`, url: `${SITE}${path}/`, hashtags: [...tags, "計算JAWS"].join(",") });
  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-lg border border-background-300/70 bg-background-50 px-4 py-3">
      <p className="text-[11px] leading-relaxed text-foreground-600">
        投稿する前に文章を直せます。
        <br />
        {caution ?? "年収などの入力内容は入りません。"}
      </p>
      <a
        href={`https://x.com/intent/post?${query}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-foreground-950 px-5 text-[13px] font-bold text-background-50 transition-colors hover:bg-foreground-800"
      >
        <i className="ri-twitter-x-line text-base"></i>
        結果をポストする
      </a>
    </div>
  );
}
