import React, { useState } from "react";
import { ArrowRight, Globe, Loader2, Sparkles } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";

const splitProblems = (value) =>
  String(value || "")
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);

export default function CompanyProductStep({
  data,
  onChange,
  onAnalyzeWebsite,
  analyzing,
  saving,
  onNext,
}) {
  const [errors, setErrors] = useState({});

  const validateAndContinue = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!String(data.company_name || "").trim()) nextErrors.company_name = "Company Name is required.";
    if (!String(data.product_name || "").trim()) nextErrors.product_name = "Product / Service Name is required.";
    if (!String(data.product_description || "").trim()) nextErrors.product_description = "Product Description is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onNext();
  };

  return (
    <form onSubmit={validateAndContinue} className="space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Let&apos;s set up your prospecting engine
        </h2>
        <p className="text-sm text-muted-foreground">Tell us about your company and what you sell.</p>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-primary/20 bg-accent/50 p-4 sm:flex-row sm:items-end">
        <div className="flex-1 space-y-1.5">
          <Label htmlFor="analyze_url" className="text-xs font-semibold uppercase tracking-wide text-accent-foreground">
            Website Auto-Fill
          </Label>
          <div className="relative">
            <Globe className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="analyze_url"
              className="bg-card pl-9"
              placeholder="https://orion.evokeai.com"
              value={data.company_website || data.product_website_url || ""}
              onChange={(e) =>
                onChange({
                  ...data,
                  company_website: e.target.value,
                  product_website_url: data.product_website_url || e.target.value,
                })
              }
            />
          </div>
        </div>
        <Button
          type="button"
          variant="default"
          disabled={analyzing}
          onClick={() => onAnalyzeWebsite(data.product_website_url || data.company_website)}
          className="shrink-0 rounded-lg shadow-sm shadow-primary/20"
        >
          {analyzing ? <Loader2 className="mr-2 size-4 animate-spin" /> : <Sparkles className="mr-2 size-4" />}
          Analyze Website with AI
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="company_name">Company Name *</Label>
          <Input
            id="company_name"
            placeholder="Evoke AI"
            value={data.company_name || ""}
            onChange={(e) => {
              onChange({ ...data, company_name: e.target.value });
              if (errors.company_name) setErrors({ ...errors, company_name: "" });
            }}
          />
          {errors.company_name && <p className="text-xs text-destructive">{errors.company_name}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="company_website">Company Website</Label>
          <Input
            id="company_website"
            placeholder="https://evokeai.com"
            value={data.company_website || ""}
            onChange={(e) => onChange({ ...data, company_website: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="product_name">Product / Service Name *</Label>
          <Input
            id="product_name"
            placeholder="Orion Course Creator"
            value={data.product_name || ""}
            onChange={(e) => {
              onChange({ ...data, product_name: e.target.value });
              if (errors.product_name) setErrors({ ...errors, product_name: "" });
            }}
          />
          {errors.product_name && <p className="text-xs text-destructive">{errors.product_name}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="product_website_url">Product Website</Label>
          <Input
            id="product_website_url"
            placeholder="https://orion.evokeai.com"
            value={data.product_website_url || ""}
            onChange={(e) => onChange({ ...data, product_website_url: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="product_description">Product Description *</Label>
        <Textarea
          id="product_description"
          rows={3}
          placeholder="AI-assisted course authoring platform for EdTech teams and corporate training departments."
          value={data.product_description || ""}
          onChange={(e) => {
            onChange({ ...data, product_description: e.target.value });
            if (errors.product_description) setErrors({ ...errors, product_description: "" });
          }}
        />
        {errors.product_description && <p className="text-xs text-destructive">{errors.product_description}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="problems_solved">Problems Solved</Label>
        <Input
          id="problems_solved"
          placeholder="Slow curriculum production, fragmented LMS workflows, manual quiz creation"
          value={Array.isArray(data.problems_solved) ? data.problems_solved.join(", ") : data.problems_solved || ""}
          onChange={(e) => onChange({ ...data, problems_solved: splitProblems(e.target.value) })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label htmlFor="product_pricing">Pricing Model</Label>
          <Input
            id="product_pricing"
            placeholder="Subscription / Per seat"
            value={data.product_pricing || ""}
            onChange={(e) => onChange({ ...data, product_pricing: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="main_offer">Main Offer</Label>
          <Input
            id="main_offer"
            placeholder="14-day guided pilot"
            value={data.main_offer || ""}
            onChange={(e) => onChange({ ...data, main_offer: e.target.value })}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="unique_value_proposition">Unique Value Proposition</Label>
          <Input
            id="unique_value_proposition"
            placeholder="Cut course build time by 60%"
            value={data.unique_value_proposition || ""}
            onChange={(e) => onChange({ ...data, unique_value_proposition: e.target.value })}
          />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit" disabled={saving} className="rounded-full px-6 shadow-md shadow-primary/20">
          {saving ? <Loader2 className="mr-2 size-4 animate-spin" /> : null}
          Continue
          <ArrowRight className="ml-2 size-4" />
        </Button>
      </div>
    </form>
  );
}
