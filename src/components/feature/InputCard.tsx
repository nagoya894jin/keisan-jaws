import type { ReactNode } from "react";

interface InputCardProps {
  title: string;
  onReset: () => void;
  children: ReactNode;
}

export default function InputCard({ title, onReset, children }: InputCardProps) {
  return (
    <section className="rounded-lg border border-background-300/70 bg-background-50 p-4 md:p-6">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">Step 1 / Input</p>
          <h2 className="mt-1 font-heading text-lg font-black text-foreground-950 md:text-xl">{title}</h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-md border border-background-300/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground-600 transition-colors hover:bg-background-100 hover:text-foreground-900"
        >
          <i className="ri-refresh-line text-sm"></i>
          リセット
        </button>
      </header>
      <div className="mt-5 space-y-6">{children}</div>
      <p className="mt-5 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-foreground-500">
        <i className="ri-lock-line mt-[1px] text-sm text-accent-600"></i>
        入力内容はサーバーに送信されません。ブラウザ内だけで計算しています。
      </p>
    </section>
  );
}
