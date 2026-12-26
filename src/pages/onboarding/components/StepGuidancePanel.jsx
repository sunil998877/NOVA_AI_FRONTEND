import React from "react";
import { ArrowRight, Bot, CheckCircle2, Layers, Lightbulb, Sparkles } from "lucide-react";
import { Card, CardContent } from "../../../components/ui/card";

const STEP_GUIDANCE = {
  1: {
    heading: "Hey! Welcome to the first step",
    introBefore: "Hey! I'm",
    introAfter:
      "again, and I'll guide you in shaping your sales profile. Let's define your company and offer so I can find the right prospects.",
    items: [
      {
        title: "Website Auto-Fill (Optional)",
        description:
          "Enter your company or product URL and click Analyze Website with AI. I'll scan your site and pre-fill key details—or you can fill them manually.",
      },
      {
        title: "Company Name & Website",
        description:
          "Add your official company name and main domain. I use this identity when researching prospects and personalizing outreach messages.",
      },
      {
        title: "Product / Service Name & Website",
        description:
          "Specify the exact product or service you are promoting. A dedicated product link helps me extract sharper value points.",
      },
      {
        title: "Product Description & Problems Solved",
        description:
          "Briefly explain what you sell and the core pain points you solve. This powers both ICP matching and personalized cold emails.",
      },
      {
        title: "Pricing, Main Offer & UVP",
        description:
          "Share your pricing model, main call-to-action offer (e.g. 14-day pilot), and what sets you apart to improve reply rates.",
      },
    ],
    tipsTitle: "Tips for Better AI Outreach",
    tips: [
      "Include your main customer pain point in Problems Solved for sharper cold email hooks.",
      "Keep your Product Description concrete—mention who it's for and the outcome it delivers.",
      "A low-friction offer like a quick pilot or demo usually converts better than a hard sell.",
    ],
    tipNote:
      "You can return to Sellbird anytime to update your company profile, offer, or value proposition.",
  },
  2: {
    heading: "Now let's define your ideal customer",
    introBefore: "Great start! I'm",
    introAfter:
      ", and I'll use these targeting rules to filter out noise and focus discovery on high-fit companies and decision-makers.",
    items: [
      {
        title: "Target Industries",
        description:
          "Select preset industries or add custom niches. I'll prioritize companies operating directly in these markets.",
      },
      {
        title: "Target Countries & Regions",
        description:
          "Choose the countries you want to prospect in. Optionally narrow down to specific states or cities for local outreach.",
      },
      {
        title: "Company Size & Type",
        description:
          "Pick the ideal employee range and whether you sell B2B, B2C, or both so lead sizing matches your sales motion.",
      },
      {
        title: "Target Job Titles & Departments",
        description:
          "Choose decision-maker titles like Founder, CEO, or VP and relevant departments so I enrich the right contacts.",
      },
      {
        title: "Keywords & Exclusions",
        description:
          "Add positive keywords to refine company matching and exclude competitors or unwanted industries from discovery.",
      },
    ],
    tipsTitle: "Targeting Best Practices",
    tips: [
      "Start with 2–4 core industries and 1–2 countries to keep discovered leads tightly qualified.",
      "Add competitor domains under Exclusions so Sellbird never prospects your rivals.",
      "Pick decision-maker titles that own budget or feel the pain directly.",
    ],
    tipNote:
      "Tighter ICP rules improve both lead qualification scores and email reply rates.",
  },
  3: {
    heading: "Choose signals to spot hot leads",
    introBefore: "Almost there! I'm",
    introAfter:
      "—let's pick the buying intent signals and quality rules I should check before adding prospects to your pipeline.",
    items: [
      {
        title: "Buying Signal Types",
        description:
          "Select intent signals like hiring, expansion, product launches, or tech adoption. I'll look for verified proof on public sites.",
      },
      {
        title: "Other Custom Signals",
        description:
          "Add niche triggers unique to your market (e.g. ISO certification or new RFPs) so I score relevant accounts higher.",
      },
      {
        title: "Max Contacts & Min Score",
        description:
          "Limit how many decision-makers to pull per company and set the minimum qualification score (0–100) for auto-import.",
      },
      {
        title: "Verification & Evidence Options",
        description:
          "Keep email verification and source evidence enabled to ensure deliverability and transparent reasons for every lead.",
      },
      {
        title: "Company Discovery Sources",
        description:
          "Toggle the enabled discovery providers you want me to search. Configure API keys in Prospecting Settings to unlock more.",
      },
    ],
    tipsTitle: "Lead Quality Checklist",
    tips: [
      "A minimum score of 60–70 gives a good balance between lead volume and fit.",
      "Limiting contacts to 2–3 per company prevents over-emailing the same account.",
      "Source evidence helps your sales team trust why each prospect was qualified.",
    ],
    tipNote:
      "Qualified leads are automatically tagged as SELLBIRD in Lead Operations so you can spot them instantly.",
  },
  4: {
    heading: "Almost done! Set up outreach",
    introBefore: "Final step! I'm",
    introAfter:
      "—configure how and when I should reach out to qualified leads, then review your setup before launching.",
    items: [
      {
        title: "Select Outreach Channels",
        description:
          "Enable connected channels like Email, Voice Bot, or WhatsApp. Unconnected channels show what credentials are needed first.",
      },
      {
        title: "Campaign Goal & Daily Limit",
        description:
          "Choose your main objective (such as booking meetings or getting replies) and cap daily email sends to protect sender health.",
      },
      {
        title: "Timezone & Working Hours",
        description:
          "Set your preferred sending timezone and daily active window so outreach arrives at appropriate business hours.",
      },
      {
        title: "Approval & Follow-up Rules",
        description:
          "Decide whether first outreach requires manual approval and whether automated follow-ups should run for non-responders.",
      },
      {
        title: "Review Summary & Complete Setup",
        description:
          "Double-check your company, ICP, signals, and score threshold in the summary box, then click Complete Setup to launch.",
      },
    ],
    tipsTitle: "Before You Launch",
    tips: [
      "Keep first-outreach approval enabled until you've reviewed a few sample AI drafts.",
      "Start with a moderate daily sending limit (20–40/day) to maintain high deliverability.",
      "Match working hours to your target country's timezone for higher open rates.",
    ],
    tipNote:
      "Once launched, Sellbird discovers companies in the background and imports qualified leads straight into your pipeline.",
  },
};

export default function StepGuidancePanel({ step = 1 }) {
  const safeStep = Math.max(1, Math.min(Number(step) || 1, 4));
  const content = STEP_GUIDANCE[safeStep] || STEP_GUIDANCE[1];

  return (
    <Card className="relative flex h-full flex-col overflow-hidden rounded-2xl border-border/80 bg-card/95 shadow-xl shadow-primary/5 backdrop-blur-sm">
      <div className="h-1 w-full bg-gradient-to-r from-primary/40 via-primary to-primary/40" />
      <CardContent className="flex flex-1 flex-col gap-6 p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-2.5">
            <h2 className="flex flex-wrap items-center gap-1.5 text-xl font-bold tracking-tight text-foreground">
              <span>{content.heading}</span>
              <Sparkles className="size-4 shrink-0 text-primary" />
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {content.introBefore}{" "}
              <span className="inline-flex items-center rounded-md bg-primary/15 px-1.5 py-0.5 text-xs font-semibold text-primary">
                Sellbird
              </span>{" "}
              {content.introAfter}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="relative flex size-20 shrink-0 items-center justify-center rounded-full border-2 border-primary/50 bg-gradient-to-br from-primary/20 via-accent to-background shadow-md shadow-primary/15"
          >
            <div className="flex size-16 items-center justify-center rounded-full bg-card ring-1 ring-border">
              <Bot className="size-8 text-primary" />
            </div>
            <span className="absolute bottom-1 right-1 flex size-4 items-center justify-center rounded-full border-2 border-card bg-primary">
              <span className="size-1.5 rounded-full bg-primary-foreground" />
            </span>
          </div>
        </div>

        <div className="space-y-5 border-t border-border/70 pt-5">
          <div className="flex items-center gap-2.5">
            <div className="flex size-7 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
              <Layers className="size-3.5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">
              Step-by-Step Guidance
            </span>
          </div>

          <ol className="space-y-4">
            {content.items.map((item, idx) => (
              <li key={`${safeStep}-${idx}`} className="flex items-start gap-3.5">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/15 text-xs font-bold tabular-nums text-primary">
                  {idx + 1}
                </span>
                <div className="min-w-0 space-y-1">
                  <h3 className="text-sm font-semibold leading-snug text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {safeStep === 3 && (
          <div className="my-auto space-y-2.5 rounded-xl border border-border/80 bg-background/70 p-4">
            <span className="block text-xs font-bold uppercase tracking-wider text-foreground">
              What Happens Next
            </span>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              {[
                { label: "Discover", sub: "ICP match" },
                { label: "Verify", sub: "Signals & email" },
                { label: "Score", sub: "0–100 fit" },
                { label: "Import", sub: "SELLBIRD tag" },
              ].map((stage, idx, arr) => (
                <React.Fragment key={stage.label}>
                  <div className="min-w-[68px] flex-1 rounded-lg border border-border/70 bg-card px-2 py-1.5 text-center">
                    <span className="block font-semibold text-foreground">{stage.label}</span>
                    <span className="block text-[10px] text-muted-foreground">{stage.sub}</span>
                  </div>
                  {idx < arr.length - 1 && (
                    <ArrowRight className="size-3 shrink-0 text-primary/70" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        <div className={`${safeStep === 3 ? "" : "mt-auto "}space-y-3 rounded-xl border border-primary/20 bg-accent/40 p-4`}>
          <div className="flex items-center gap-2">
            <Lightbulb className="size-4 shrink-0 text-primary" />
            <span className="text-xs font-bold uppercase tracking-wider text-accent-foreground">
              {content.tipsTitle}
            </span>
          </div>
          <ul className="space-y-2">
            {content.tips.map((tip, idx) => (
              <li key={`${safeStep}-tip-${idx}`} className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85">
                <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
          <p className="border-t border-primary/15 pt-2.5 text-[11px] leading-relaxed text-muted-foreground">
            {content.tipNote}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
