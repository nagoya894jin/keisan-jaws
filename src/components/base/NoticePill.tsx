interface NoticePillProps {
  /** 「本文｜更新日」の形式。区切り位置で自然に折り返す */
  text: string;
  className?: string;
}

export default function NoticePill({ text, className = "" }: NoticePillProps) {
  const [main, updated] = text.split("｜");

  return (
    <span
      className={`inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-primary-200 bg-primary-100 px-3.5 py-1.5 text-[10px] font-bold leading-relaxed text-primary-800 md:text-[11px] ${className}`}
    >
      <span className="flex min-w-0 items-center gap-1.5">
        <i className="ri-shield-check-fill shrink-0 text-sm text-primary-600"></i>
        <span>{main}</span>
      </span>
      {updated ? (
        <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-primary-700 sm:border-l sm:border-primary-300 sm:pl-2">
          <i className="ri-refresh-line text-[11px]"></i>
          {updated}
        </span>
      ) : null}
    </span>
  );
}