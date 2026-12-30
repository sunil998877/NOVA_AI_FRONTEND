import React from "react";
import { Card, CardContent } from "../../../components/ui/card";

export default function OnboardingCard({ children }) {
  return (
    <Card className="relative flex h-full w-full flex-col overflow-visible rounded-2xl border-border/80 bg-card/95 shadow-xl shadow-primary/5 backdrop-blur-sm">
      <div className="h-1 w-full rounded-t-2xl bg-gradient-to-r from-primary/60 via-primary to-primary/60" />
      <CardContent className="flex flex-1 flex-col p-5 sm:p-8 lg:p-10">{children}</CardContent>
    </Card>
  );
}
