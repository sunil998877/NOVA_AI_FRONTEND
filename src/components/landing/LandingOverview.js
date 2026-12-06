import React from "react";
import { Check } from "lucide-react";
import { cn } from "../../lib/utils";
import { frame } from "./landingTheme";

export function LandingOverview({ dark, acc }) {
  return (
    <section id="campaigns" className={cn("relative left-0 md:left-[calc(-2.5rem-2px)] lg:left-[calc(-3rem-2px)] xl:left-[calc(-3.5rem-2px)] pt-[calc(1.5rem+25px)] pb-12 sm:pt-[calc(2rem+25px)] sm:pb-16 md:pt-28 md:pb-24", dark ? "bg-[#0A0E16]" : "bg-[#f7f5f0]")}>
      <div className={frame}>
        <p className={cn("text-center text-xs font-bold uppercase tracking-[0.18em] md:text-left", acc.text)}>Overview</p>
        <h2
          className={cn(
            "landing-overview-title mt-2 w-full max-w-full text-center text-[2.25rem] font-extrabold leading-[0.98] tracking-tight sm:text-[3.25rem] md:w-max md:max-w-none md:text-left md:text-[4.6rem] md:leading-[0.95] lg:text-[5.5rem] xl:text-[6rem]",
            dark ? "text-white" : "text-neutral-950"
          )}
        >
          See how your campaigns
          <br />
          really perform.
        </h2>

        <div className="mt-[9px] grid items-center gap-10 sm:mt-[13px] lg:mt-[17px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-[7%]">
          <div className="mt-5 md:mt-[35px]">
            <img
              src="/landing/overview-dashboard.jpg"
              alt="NOVA decision engine — next action probabilities for email, call, and wait"
              className="block h-auto w-full rounded-[24px] shadow-2xl transition duration-300 hover:scale-[1.02] md:rounded-[40px]"
              style={{ objectFit: "contain" }}
            />
          </div>

          <div className="pt-5 lg:pt-8">
            <p
              className={cn(
                "max-w-md text-[17px] leading-[1.65] sm:text-lg",
                dark ? "text-slate-400" : "text-[#3d3d3d]"
              )}
            >
              Open the console and the score is already there. Email, call, or wait, with the reason beside it. Consent, suppression, and attempt limits still stop a bad action before it leaves.
            </p>
            <ul className={cn("mt-8 space-y-5 text-[15px] sm:text-base", dark ? "text-slate-400" : "text-[#6b6b6b]")}>
              {[
                "Live open and click rates",
                "A countdown to every scheduled send",
                "Lists, drafts, and sent campaigns in one view",
              ].map((line) => (
                <li key={line} className="flex items-center gap-3.5">
                  <span
                    className={cn(
                      "grid size-7 shrink-0 place-items-center rounded-full",
                      dark ? "bg-[#14b8a6]/20 text-[#14b8a6]" : "bg-[#f4d0c4] text-[#e23c1a]"
                    )}
                  >
                    <Check className="size-3.5" strokeWidth={2.75} />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
