import InputPanel from "./InputPanel";
import ShareResult from "@/components/feature/ShareResult";
import { formatYen } from "@/utils/tax";
import ResultPanel from "./ResultPanel";
import type { useTaxSimulation } from "@/hooks/useTaxSimulation";

interface SimulatorSectionProps {
  sim: ReturnType<typeof useTaxSimulation>;
}

export default function SimulatorSection({ sim }: SimulatorSectionProps) {
  const {
    input,
    update,
    setWorkStyle,
    setFiling,
    autoFillExpenses,
    reset,
    whiteResult,
    blue65Result,
    currentResult,
    savings,
    alreadyBlue65,
  } = sim;

  return (
    <section
      id="simulator"
      className="w-full scroll-mt-20 bg-background-50 py-10 md:py-14"
    >
      <div className="mx-auto w-full max-w-content px-4 md:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-2 md:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-600">
              Simulator
            </p>
            <h2 className="mt-1.5 font-heading text-xl font-black tracking-tight text-foreground-950 md:text-2xl">
              副業・フリーランス 税金＆節税一発シミュレーター
            </h2>
          </div>
          <p className="text-[11px] text-foreground-500 md:text-right">
            スライダーを動かすと、結果がリアルタイムで更新されます。
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-4 md:gap-5 lg:grid-cols-5">
          <div className="min-w-0 lg:col-span-2 lg:sticky lg:top-24">
            <InputPanel
              input={input}
              onUpdate={update}
              onWorkStyleChange={setWorkStyle}
              onFilingChange={setFiling}
              onAutoExpenses={autoFillExpenses}
              onReset={reset}
            />
          </div>
          <div className="min-w-0 lg:col-span-3">
            <ResultPanel
              currentResult={currentResult}
              whiteResult={whiteResult}
              blue65Result={blue65Result}
              savings={savings}
              alreadyBlue65={alreadyBlue65}
              isEmployee={input.workStyle === "employee"}
            />
            {savings > 0 ? (
              <ShareResult
                text={`青色申告（65万円控除）で、税金が年${formatYen(savings)}安くなる目安でした。白色申告のままの人は確かめてみてください。`}
                path="tax"
                tags={["確定申告", "青色申告"]}
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}