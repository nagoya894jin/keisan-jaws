interface DisclaimerSectionProps {
  items: string[];
}

export default function DisclaimerSection({ items }: DisclaimerSectionProps) {
  return (
    <section className="w-full bg-background-50 pb-12 md:pb-16">
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <div className="rounded-lg border border-background-300/70 bg-background-100 p-4 md:p-5">
          <h2 className="flex items-center gap-2 font-heading text-[13px] font-black text-foreground-950">
            <i className="ri-error-warning-line text-sm text-foreground-500"></i>
            免責事項
          </h2>
          <ul className="mt-2.5 space-y-1.5">
            {items.map((text) => (
              <li key={text} className="flex items-start gap-1.5 text-[10.5px] leading-[1.9] text-foreground-600">
                <i className="ri-subtract-line mt-[3px] shrink-0 text-[11px] text-foreground-400"></i>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
