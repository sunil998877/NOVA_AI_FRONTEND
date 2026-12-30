import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Loader2, Plus } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";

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
const SIZE_OPTIONS = [
  { value: "1-10", label: "1-10 employees" },
  { value: "11-50", label: "11-50 employees" },
  { value: "20-100", label: "20-100 employees" },
  { value: "51-200", label: "51-200 employees" },
  { value: "201-500", label: "201-500 employees" },
  { value: "500+", label: "500+ employees" },
];
const COMPANY_TYPE_OPTIONS = [
  { value: "B2B", label: "B2B" },
  { value: "B2C", label: "B2C" },
  { value: "Both", label: "Both" },
];

function useOutsideClose(ref, open, onClose) {
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        onClose();
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [ref, open, onClose]);
}

function MultiSelectDropdown({ label, required, presets, value = [], onChange, placeholder, error }) {
  const [open, setOpen] = useState(false);
  const [customInput, setCustomInput] = useState("");
  const containerRef = useRef(null);
  const selected = Array.isArray(value) ? value : [];

  useOutsideClose(containerRef, open, () => setOpen(false));

  const allOptions = Array.from(new Set([...presets, ...selected]));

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

  const triggerText =
    selected.length === 0
      ? placeholder || `Select ${label.toLowerCase()}...`
      : selected.length <= 2
        ? selected.join(", ")
        : `${selected.slice(0, 2).join(", ")} +${selected.length - 2} more`;

  return (
    <div ref={containerRef} className="relative space-y-1.5">
      <Label className="text-xs font-semibold uppercase tracking-wide text-foreground">
        {label} {required ? <span className="text-destructive">*</span> : null}
      </Label>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`flex h-11 w-full items-center justify-between gap-2 rounded-xl border bg-background px-3.5 text-left text-sm transition-all ${
          open
            ? "border-primary ring-2 ring-primary/20"
            : error
              ? "border-destructive"
              : "border-input hover:border-primary/50"
        }`}
      >
        <span className={`truncate ${selected.length === 0 ? "text-muted-foreground" : "font-medium text-foreground"}`}>
          {triggerText}
        </span>
        <div className="flex shrink-0 items-center gap-2">
          {selected.length > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/15 px-1.5 text-[11px] font-bold tabular-nums text-primary">
              {selected.length}
            </span>
          )}
          <ChevronDown
            className={`size-4 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180 text-primary" : ""}`}
          />
        </div>
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-40 mt-1.5 overflow-hidden rounded-xl border border-border bg-popover shadow-xl shadow-black/10 animate-in fade-in-0 zoom-in-95 duration-150">
          <div className="flex gap-1.5 border-b border-border/70 bg-muted/30 p-2">
            <Input
              className="h-8 bg-background text-xs"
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
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addCustom}
              className="h-8 shrink-0 px-2.5 text-xs"
            >
              <Plus className="mr-1 size-3.5" />
              Add
            </Button>
          </div>

          <ul className="max-h-60 overflow-y-auto p-1.5 space-y-0.5 scrollbar-thin">
            {allOptions.map((option) => {
              const active = selected.includes(option);
              return (
                <li key={option}>
                  <button
                    type="button"
                    onClick={() => toggleItem(option)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      active
                        ? "bg-primary/15 font-semibold text-primary"
                        : "text-foreground hover:bg-muted/80"
                    }`}
                  >
                    <span className="truncate">{option}</span>
                    {active && <Check className="size-4 shrink-0 text-primary" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function SingleSelectDropdown({ label, options, value, onChange, placeholder }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useOutsideClose(containerRef, open, () => setOpen(false));

  const current = options.find((opt) => opt.value === value);

  return (
    <div ref={containerRef} className="relative space-y-1.5">
      <Label className="text-xs font-semibold uppercase tracking-wide text-foreground">
        {label}
      </Label>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`flex h-11 w-full items-center justify-between gap-2 rounded-xl border bg-background px-3.5 text-left text-sm transition-all ${
          open ? "border-primary ring-2 ring-primary/20" : "border-input hover:border-primary/50"
        }`}
      >
        <span className={`truncate ${current ? "font-medium text-foreground" : "text-muted-foreground"}`}>
          {current ? current.label : placeholder || "Select..."}
        </span>
        <ChevronDown
          className={`size-4 shrink-0 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180 text-primary" : ""}`}
        />
      </button>

      {open && (
        <ul className="absolute left-0 right-0 z-40 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-border bg-popover p-1.5 space-y-0.5 shadow-xl shadow-black/10 animate-in fade-in-0 zoom-in-95 duration-150 scrollbar-thin">
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <li key={opt.value}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    active
                      ? "bg-primary/15 font-semibold text-primary"
                      : "text-foreground hover:bg-muted/80"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {active && <Check className="size-4 shrink-0 text-primary" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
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

  const industryCount = Array.isArray(data.target_industries) ? data.target_industries.length : 0;
  const countryCount = Array.isArray(data.target_countries) ? data.target_countries.length : 0;
  const titleCount = Array.isArray(data.target_titles) ? data.target_titles.length : 0;
  const deptCount = Array.isArray(data.target_departments) ? data.target_departments.length : 0;

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-6">
      <div className="space-y-1 text-center">
        <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Define Your Ideal Customers
        </h2>
        <p className="text-sm text-muted-foreground">
          Choose the companies and decision-makers you want to target.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <MultiSelectDropdown
          label="Target Industries"
          required
          presets={INDUSTRY_PRESETS}
          value={data.target_industries}
          onChange={(val) => {
            onChange({ ...data, target_industries: val });
            if (errors.target_industries) setErrors({ ...errors, target_industries: "" });
          }}
          placeholder="Select or add industries..."
          error={errors.target_industries}
        />

        <MultiSelectDropdown
          label="Target Countries"
          required
          presets={COUNTRY_PRESETS}
          value={data.target_countries}
          onChange={(val) => {
            onChange({ ...data, target_countries: val });
            if (errors.target_countries) setErrors({ ...errors, target_countries: "" });
          }}
          placeholder="Select or add countries..."
          error={errors.target_countries}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label htmlFor="target_regions" className="text-xs font-semibold uppercase tracking-wide text-foreground">
            States / Cities (optional)
          </Label>
          <Input
            id="target_regions"
            className="h-11 rounded-xl"
            placeholder="Austin, California, London"
            value={Array.isArray(data.target_regions) ? data.target_regions.join(", ") : data.target_regions || ""}
            onChange={(e) => onChange({ ...data, target_regions: splitComma(e.target.value) })}
          />
        </div>

        <SingleSelectDropdown
          label="Company Size"
          options={SIZE_OPTIONS}
          value={data.company_size || "20-100"}
          onChange={(val) => onChange({ ...data, company_size: val })}
        />

        <SingleSelectDropdown
          label="Company Type"
          options={COMPANY_TYPE_OPTIONS}
          value={data.company_type || "B2B"}
          onChange={(val) => onChange({ ...data, company_type: val })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <MultiSelectDropdown
          label="Target Job Titles"
          required
          presets={TITLE_PRESETS}
          value={data.target_titles}
          onChange={(val) => {
            onChange({ ...data, target_titles: val });
            if (errors.target_titles) setErrors({ ...errors, target_titles: "" });
          }}
          placeholder="Select or add job titles..."
          error={errors.target_titles}
        />

        <MultiSelectDropdown
          label="Target Departments"
          presets={DEPARTMENT_PRESETS}
          value={data.target_departments}
          onChange={(val) => onChange({ ...data, target_departments: val })}
          placeholder="Select or add departments..."
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="company_keywords" className="text-xs font-semibold uppercase tracking-wide text-foreground">
            Company Keywords
          </Label>
          <div className="overflow-hidden rounded-xl border border-input bg-background transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
            <Textarea
              id="company_keywords"
              rows={3}
              className="rounded-textarea-scroll resize-none rounded-none border-0 bg-transparent px-3.5 py-2.5 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
              placeholder="curriculum, training, lms, enablement"
              value={Array.isArray(data.company_keywords) ? data.company_keywords.join(", ") : data.company_keywords || ""}
              onChange={(e) => onChange({ ...data, company_keywords: splitComma(e.target.value) })}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="excluded_entities" className="text-xs font-semibold uppercase tracking-wide text-foreground">
            Excluded Industries / Companies
          </Label>
          <div className="overflow-hidden rounded-xl border border-input bg-background transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
            <Textarea
              id="excluded_entities"
              rows={3}
              className="rounded-textarea-scroll resize-none rounded-none border-0 bg-transparent px-3.5 py-2.5 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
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
      </div>

      <div className="rounded-xl border border-border/70 bg-secondary/40 p-4">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground">
          Targeting Snapshot
        </div>
        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <div className="rounded-lg border border-border/60 bg-background/80 px-3 py-2">
            <span className="block text-[11px] text-muted-foreground">Industries</span>
            <span className="text-sm font-bold tabular-nums text-foreground">{industryCount}</span>
          </div>
          <div className="rounded-lg border border-border/60 bg-background/80 px-3 py-2">
            <span className="block text-[11px] text-muted-foreground">Countries</span>
            <span className="text-sm font-bold tabular-nums text-foreground">{countryCount}</span>
          </div>
          <div className="rounded-lg border border-border/60 bg-background/80 px-3 py-2">
            <span className="block text-[11px] text-muted-foreground">Job Titles</span>
            <span className="text-sm font-bold tabular-nums text-foreground">{titleCount}</span>
          </div>
          <div className="rounded-lg border border-border/60 bg-background/80 px-3 py-2">
            <span className="block text-[11px] text-muted-foreground">Departments</span>
            <span className="text-sm font-bold tabular-nums text-foreground">{deptCount}</span>
          </div>
        </div>
      </div>

      <div className="mt-auto flex justify-between pt-2">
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
