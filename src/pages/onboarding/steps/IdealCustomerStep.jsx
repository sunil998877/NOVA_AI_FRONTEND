import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Loader2, Plus, X } from "lucide-react";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";

const INDUSTRY_PRESETS = ["EdTech", "SaaS", "Software", "Marketing", "Healthcare", "Financial Services", "Consulting", "Logistics", "E-Commerce"];
const COUNTRY_PRESETS = ["USA", "United Kingdom", "Canada", "India", "Australia", "Germany", "Singapore"];
const TITLE_PRESETS = [
  "Founder",
  "CEO",
  "Co-Founder",
  "Training Manager",
  "Head of Learning and Development",
  "Director of Education",
  "Academic Director",
  "VP of Marketing",
  "Operations Director",
];
const DEPARTMENT_PRESETS = ["Executive", "Learning & Development", "Education", "Marketing", "Sales", "Operations", "Engineering"];
const SIZE_OPTIONS = ["1-10", "11-50", "20-100", "51-200", "201-500", "500+"];

function TagSelector({ label, required, presets, value = [], onChange, placeholder, error }) {
  const [customInput, setCustomInput] = useState("");
  const selected = Array.isArray(value) ? value : [];

  const toggleItem = (item) => {
    if (selected.includes(item)) {
      onChange(selected.filter((x) => x !== item));
    } else {
      onChange([...selected, item]);
    }
  };

  const addCustom = () => {
    const trimmed = customInput.trim();
    if (!trimmed) return;
    if (!selected.includes(trimmed)) {
      onChange([...selected, trimmed]);
    }
    setCustomInput("");
  };

  return (
    <div className="space-y-2">
      <Label>
        {label} {required ? "*" : ""}
      </Label>
      <div className="flex flex-wrap gap-1.5">
        {presets.map((preset) => {
          const active = selected.includes(preset);
          return (
            <button
              key={preset}
              type="button"
              onClick={() => toggleItem(preset)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-xs"
                  : "border-border bg-secondary/50 text-foreground hover:border-primary/40"
              }`}
            >
              {preset}
            </button>
          );
        })}
      </div>

      <div className="flex gap-2">
        <Input
          placeholder={placeholder || `Add custom ${label.toLowerCase()}...`}
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addCustom();
            }
          }}
        />
        <Button type="button" variant="outline" size="sm" onClick={addCustom} className="shrink-0">
          <Plus className="mr-1 size-3.5" /> Add
        </Button>
      </div>

      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {selected.map((tag) => (
            <Badge key={tag} variant="secondary" className="gap-1 pr-1.5">
              <span>{tag}</span>
              <button
                type="button"
                aria-label={`Remove ${tag}`}
                onClick={() => toggleItem(tag)}
                className="rounded-full p-0.5 hover:bg-muted"
              >
                <X className="size-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

const splitComma = (text) =>
  String(text || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

export default function IdealCustomerStep({ data, onChange, saving, onBack, onNext }) {
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!Array.isArray(data.target_industries) || data.target_industries.length === 0) {
      nextErrors.target_industries = "Select at least one target industry.";
    }
    if (!Array.isArray(data.target_countries) || data.target_countries.length === 0) {
      nextErrors.target_countries = "Select at least one target country.";
    }
    if (!Array.isArray(data.target_titles) || data.target_titles.length === 0) {
      nextErrors.target_titles = "Select at least one target decision-maker title.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Define Your Ideal Customers
        </h2>
        <p className="text-sm text-muted-foreground">
          Choose the companies and decision-makers you want to target.
        </p>
      </div>

      <TagSelector
        label="Target Industries"
        required
        presets={INDUSTRY_PRESETS}
        value={data.target_industries}
        onChange={(val) => {
          onChange({ ...data, target_industries: val });
          if (errors.target_industries) setErrors({ ...errors, target_industries: "" });
        }}
        placeholder="Add custom industry (e.g. Higher Education)"
        error={errors.target_industries}
      />

      <TagSelector
        label="Target Countries"
        required
        presets={COUNTRY_PRESETS}
        value={data.target_countries}
        onChange={(val) => {
          onChange({ ...data, target_countries: val });
          if (errors.target_countries) setErrors({ ...errors, target_countries: "" });
        }}
        placeholder="Add country"
        error={errors.target_countries}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label htmlFor="target_regions">Target States / Cities (optional)</Label>
          <Input
            id="target_regions"
            placeholder="Austin, California, London"
            value={Array.isArray(data.target_regions) ? data.target_regions.join(", ") : data.target_regions || ""}
            onChange={(e) => onChange({ ...data, target_regions: splitComma(e.target.value) })}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="company_size">Company Size</Label>
          <select
            id="company_size"
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
            value={data.company_size || "20-100"}
            onChange={(e) => onChange({ ...data, company_size: e.target.value })}
          >
            {SIZE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt} employees
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="company_type">Company Type</Label>
          <select
            id="company_type"
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
            value={data.company_type || "B2B"}
            onChange={(e) => onChange({ ...data, company_type: e.target.value })}
          >
            <option value="B2B">B2B</option>
            <option value="B2C">B2C</option>
            <option value="Both">Both</option>
          </select>
        </div>
      </div>

      <TagSelector
        label="Target Job Titles"
        required
        presets={TITLE_PRESETS}
        value={data.target_titles}
        onChange={(val) => {
          onChange({ ...data, target_titles: val });
          if (errors.target_titles) setErrors({ ...errors, target_titles: "" });
        }}
        placeholder="Add custom job title"
        error={errors.target_titles}
      />

      <TagSelector
        label="Target Departments"
        presets={DEPARTMENT_PRESETS}
        value={data.target_departments}
        onChange={(val) => onChange({ ...data, target_departments: val })}
        placeholder="Add department"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="company_keywords">Company Keywords</Label>
          <Input
            id="company_keywords"
            placeholder="curriculum, training, lms, enablement"
            value={Array.isArray(data.company_keywords) ? data.company_keywords.join(", ") : data.company_keywords || ""}
            onChange={(e) => onChange({ ...data, company_keywords: splitComma(e.target.value) })}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="excluded_entities">Excluded Industries or Companies</Label>
          <Input
            id="excluded_entities"
            placeholder="gambling, competitor.com"
            value={[
              ...(Array.isArray(data.excluded_industries) ? data.excluded_industries : []),
              ...(Array.isArray(data.excluded_companies) ? data.excluded_companies : []),
            ].join(", ")}
            onChange={(e) => {
              const items = splitComma(e.target.value);
              onChange({ ...data, excluded_companies: items, excluded_industries: [] });
            }}
          />
        </div>
      </div>

      <div className="flex justify-between pt-2">
        <Button type="button" variant="outline" onClick={onBack} className="rounded-full px-5">
          <ArrowLeft className="mr-2 size-4" />
          Back
        </Button>
        <Button type="submit" disabled={saving} className="rounded-full px-6 shadow-md shadow-primary/20">
          {saving ? <Loader2 className="mr-2 size-4 animate-spin" /> : null}
          Continue
          <ArrowRight className="ml-2 size-4" />
        </Button>
      </div>
    </form>
  );
}
