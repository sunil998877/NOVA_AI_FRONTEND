import React from "react";
import { Card, CardContent } from "../../../components/ui/card";

export default function OnboardingCard({ children }) {
  return (
    <Card className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border-border/80 bg-card/95 shadow-xl shadow-primary/5 backdrop-blur-sm">
      <div className="h-1 w-full bg-gradient-to-r from-primary/60 via-primary to-primary/60" />
      <CardContent className="p-5 sm:p-8">{children}</CardContent>
    </Card>
  );
}
