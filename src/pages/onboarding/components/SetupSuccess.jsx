import React from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "../../../components/ui/button";
import OnboardingCard from "./OnboardingCard";

export default function SetupSuccess({ onGoDashboard, onGoLeads }) {
  return (
    <OnboardingCard>
      <div className="flex flex-col items-center py-6 text-center animate-in fade-in-50 zoom-in-95 duration-300">
        <div className="relative mb-5 flex size-20 items-center justify-center rounded-full bg-primary/10 text-primary">
          <span className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
          <CheckCircle2 className="relative size-10 text-primary" />
        </div>
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
          <Sparkles className="size-3.5" />
          Discovery Started Automatically
        </div>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Your NOVA AI Prospecting Engine is Active!
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          NOVA is discovering matching companies in the background, enriching contacts, and automatically importing qualified leads into Lead Management & ASE.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {onGoLeads && (
            <Button size="lg" variant="outline" className="rounded-full px-6" onClick={onGoLeads}>
              View Lead Operations
            </Button>
          )}
          <Button size="lg" className="rounded-full px-8 shadow-md shadow-primary/20" onClick={onGoDashboard}>
            Go to Dashboard
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </OnboardingCard>
  );
}
