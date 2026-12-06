import React from "react";
import { cn } from "../../lib/utils";
import { navFrame } from "./landingTheme";
import { howItWorksContent } from "./howItWorksContent";

export function LandingHowItWorks({ dark, acc }) {
  const { label, headline, body, image, imageAlt } = howItWorksContent;

  return (
    <section
      id="how-it-works"
      className={cn(
        "relative top-0 pt-2 pb-10 sm:pt-4 sm:pb-14 md:top-8 md:mb-8 md:py-2",
        dark ? "bg-[#0A0E16]" : "bg-[#f7f5f0]"
      )}
    >
      <div className={navFrame}>
        <div
          className={cn(
            "relative z-10 grid min-h-0 items-center gap-8 overflow-hidden rounded-[28px] p-5 py-8 sm:gap-12 sm:p-10 sm:py-[calc(2.5rem+35px)] md:min-h-[550px] md:rounded-[40px] lg:grid-cols-[0.88fr_1.12fr] lg:gap-[53px] lg:p-12 xl:p-14 lg:py-[calc(3.5rem+35px)]",
            dark ? "bg-[#161B26]" : "bg-white"
          )}
        >
          <div className="flex flex-col justify-center px-1 text-center sm:px-2 lg:px-4 lg:text-left lg:-translate-x-[20px]">
            <p className={cn("text-xs font-bold uppercase tracking-[0.18em]", acc.text)}>{label}</p>
            <h2
              className={cn(
                "mt-3 text-[2.95rem] font-extrabold leading-[0.95] tracking-tight sm:mt-4 sm:text-[3.75rem] md:text-[4.6rem] lg:text-[5rem] xl:text-[5.5rem]",
                dark ? "text-white" : "text-neutral-950"
              )}
            >
              {headline.map((line) => (
                <span key={line.text} className={cn("block", line.accent && acc.text)}>
                  {line.text}
                </span>
              ))}
            </h2>
            <p
              className={cn(
                "mx-auto mt-5 max-w-lg text-base leading-[1.65] sm:mt-8 sm:text-lg lg:mx-0",
                dark ? "text-slate-400" : "text-[#666666]"
              )}
            >
              {body}
            </p>
          </div>

          <div className="flex min-h-0 min-w-0 items-center justify-center self-stretch md:min-h-[280px] lg:pr-1 lg:translate-x-[20px]">
            <img
              src={image}
              alt={imageAlt}
              className="block h-auto w-full scale-100 rounded-[22px] shadow-2xl transition duration-300 hover:scale-[1.01] md:scale-[0.90] md:rounded-[40px] md:hover:scale-[0.918]"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
