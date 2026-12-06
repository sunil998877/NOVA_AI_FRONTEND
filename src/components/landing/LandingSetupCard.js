import React from "react";
import { cn } from "../../lib/utils";
import { PhoneMockup } from "./PhoneMockup";

export function LandingSetupCard({ dark, acc }) {
  return (
    <div className="w-full max-w-[360px] shrink-0 sm:w-auto sm:max-w-none">
      <div
        className={cn(
          "w-full overflow-hidden rounded-[2rem] px-4 py-6 sm:w-fit sm:rounded-[40px] sm:px-[calc(1.75rem+40px)] sm:py-9",
          acc.bg
        )}
      >
        <PhoneMockup dark={dark} />
      </div>
    </div>
  );
}
