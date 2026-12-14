import React from "react";
import { Check } from "lucide-react";
import { cn } from "../../../lib/utils";

export const ONBOARDING_STEPS = [
  { id: 1, title: "Company & Product" },
  { id: 2, title: "Ideal Customer" },
  { id: 3, title: "Buying Signals" },
  { id: 4, title: "Outreach Config" },
];

export default function StepProgress({ currentStep, maxReachableStep = 4, onStepSelect }) {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex items-center justify-between gap-2">
        {ONBOARDING_STEPS.map((item, idx) => {
          const isCompleted = currentStep > item.id;
          const isCurrent = currentStep === item.id;
          const clickable = Boolean(onStepSelect && item.id <= maxReachableStep);
          return (
            <React.Fragment key={item.id}>
              <button
                type="button"
                disabled={!clickable}
                onClick={() => clickable && onStepSelect(item.id)}
                className={cn(
                  "flex flex-col items-center gap-1.5 text-center transition focus:outline-none",
                  clickable ? "cursor-pointer" : "cursor-default"
                )}
              >
                <span
                  className={cn(
                    "flex size-9 items-center justify-center rounded-full border-2 text-xs font-semibold transition-all",
                    isCompleted
                      ? "border-primary bg-primary text-primary-foreground shadow-sm shadow-primary/25"
                      : isCurrent
                        ? "border-primary bg-primary/10 text-primary ring-4 ring-primary/15"
                        : "border-border bg-card text-muted-foreground"
                  )}
                >
                  {isCompleted ? <Check className="size-4" /> : item.id}
                </span>
                <span
                  className={cn(
                    "text-[11px] font-medium sm:text-xs",
                    isCurrent || isCompleted ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {item.title}
                </span>
              </button>
              {idx < ONBOARDING_STEPS.length - 1 && (
                <div
                  className={cn(
                    "h-0.5 flex-1 rounded-full transition-colors -mt-5",
                    currentStep > item.id ? "bg-primary" : "bg-border"
                  )}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
