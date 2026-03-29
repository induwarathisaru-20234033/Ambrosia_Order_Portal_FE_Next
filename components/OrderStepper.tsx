import { TrackingStep } from "@/lib/types";

interface OrderStepperProps {
  steps: TrackingStep[];
}

export default function OrderStepper({ steps }: OrderStepperProps) {
  return (
    <div className="space-y-4 py-4">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <div key={step.name} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold ${
                  step.completed
                    ? "border-[#efb05f] bg-[#efb05f] text-white"
                    : "border-white/50 bg-white/10 text-white"
                }`}
              >
                {step.completed && !step.current ? "✓" : index + 1}
              </div>
              {!isLast ? (
                <div className="mt-1 h-10 w-0.5 bg-white/40" />
              ) : null}
            </div>
            <div className="pt-1">
              <p className="text-sm font-semibold text-white">{step.name}</p>
              <p className="text-xs text-white/70">
                {step.current
                  ? "Current order stage"
                  : step.completed
                    ? "Completed"
                    : "Waiting"}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
