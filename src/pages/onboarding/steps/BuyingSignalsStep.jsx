import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Info, Loader2, Plus, Radar, X } from "lucide-react";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";

const SIGNAL_OPTIONS = [
  { id: "hiring", label: "Hiring / New Job Roles", desc: "Open roles on ATS job boards and careers pages" },
  { id: "expansion", label: "Business Expansion", desc: "New locations, offices, or market launches" },
  { id: "product_launch", label: "New Product Launch", desc: "Recent product or feature announcements" },
  { id: "tech_adoption", label: "Technology Adoption", desc: "Detected CRM, analytics, LMS, or marketing tools" },
  { id: "funding", label: "Funding / Investment", desc: "Capital raises and growth announcements" },
  { id: "training_program", label: "New Training Programs", desc: "Academies, certifications, or onboarding programs" },
];

export default function BuyingSignalsStep({
  data,
  onChange,
  discoveryProviders = [],
  saving,
  onBack,
  onNext,
}) {
  const [customSignal, setCustomSignal] = useState("");
  const selectedSignals = Array.isArray(data.buying_signals) ? data.buying_signals : [];
  const customSignals = Array.isArray(data.custom_signals) ? data.custom_signals : [];
  const selectedSources = Array.isArray(data.discovery_sources)
    ? data.discovery_sources
    : ["osm"];

  const toggleSignal = (id) => {
    const next = selectedSignals.includes(id)
      ? selectedSignals.filter((s) => s !== id)
      : [...selectedSignals, id];
    onChange({
      ...data,
      buying_signals: next,
      expansion_signals: next.includes("expansion"),
      launch_signals: next.includes("product_launch"),
      tech_adoption_signals: next.includes("tech_adoption"),
    });
  };

  const addCustomSignal = () => {
    const trimmed = customSignal.trim();
    if (!trimmed) return;
    if (!customSignals.includes(trimmed)) {
      onChange({ ...data, custom_signals: [...customSignals, trimmed] });
    }
    setCustomSignal("");
  };

  const toggleSource = (key) => {
    const next = selectedSources.includes(key)
      ? selectedSources.filter((s) => s !== key)
      : [...selectedSources, key];
    onChange({ ...data, discovery_sources: next.length ? next : ["osm"] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Find Companies Showing Buying Intent
        </h2>
        <p className="text-sm text-muted-foreground">Choose which business signals NOVA should track.</p>
      </div>

      <div className="rounded-xl border border-primary/20 bg-accent/40 p-4 text-xs leading-relaxed text-foreground">
        <div className="mb-1 flex items-center gap-1.5 font-semibold text-accent-foreground">
          <Info className="size-4" />
          How NOVA AI Prospecting Works
        </div>
        NOVA discovers companies matching your ICP, inspects their public websites and ATS feeds, extracts real decision-makers, verifies email deliverability, and scores every prospect with verifiable evidence before transferring qualified leads into NOVA Lead Operations.
      </div>

      <div className="space-y-2.5">
        <Label>Buying Signal Types</Label>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {SIGNAL_OPTIONS.map((opt) => {
            const active = selectedSignals.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggleSignal(opt.id)}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-primary bg-primary/10 shadow-xs"
                    : "border-border bg-card hover:border-primary/40"
                }`}
              >
                <Radar className={`mt-0.5 size-4 shrink-0 ${active ? "text-primary" : "text-muted-foreground"}`} />
                <div>
                  <div className="text-sm font-medium text-foreground">{opt.label}</div>
                  <div className="text-xs text-muted-foreground">{opt.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Other Custom Signals</Label>
        <div className="flex gap-2">
          <Input
            placeholder="e.g. ISO certification, new LMS RFP, seasonal hiring"
            value={customSignal}
            onChange={(e) => setCustomSignal(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addCustomSignal();
              }
            }}
          />
          <Button type="button" variant="outline" size="sm" onClick={addCustomSignal}>
            <Plus className="mr-1 size-3.5" /> Add
          </Button>
        </div>
        {customSignals.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {customSignals.map((sig) => (
              <Badge key={sig} variant="secondary" className="gap-1 pr-1.5">
                {sig}
                <button
                  type="button"
                  onClick={() => onChange({ ...data, custom_signals: customSignals.filter((x) => x !== sig) })}
                >
                  <X className="size-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="max_contacts">Maximum Contacts Per Company</Label>
          <Input
            id="max_contacts"
            type="number"
            min={1}
            max={10}
            value={data.max_contacts_per_company ?? 2}
            onChange={(e) => onChange({ ...data, max_contacts_per_company: Math.max(1, Math.min(10, Number(e.target.value) || 2)) })}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="min_score">Minimum Lead Qualification Score (0-100)</Label>
          <Input
            id="min_score"
            type="number"
            min={0}
            max={100}
            value={data.min_qualification_score ?? 60}
            onChange={(e) => onChange({ ...data, min_qualification_score: Math.max(0, Math.min(100, Number(e.target.value) || 60)) })}
          />
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        <label className="flex items-center gap-2 rounded-lg border bg-card p-3 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={data.email_verification_preference !== false}
            onChange={(e) => onChange({ ...data, email_verification_preference: e.target.checked })}
          />
          Email Verification
        </label>
        <label className="flex items-center gap-2 rounded-lg border bg-card p-3 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(data.phone_enrichment_preference)}
            onChange={(e) => onChange({ ...data, phone_enrichment_preference: e.target.checked })}
          />
          Phone Enrichment
        </label>
        <label className="flex items-center gap-2 rounded-lg border bg-card p-3 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={data.require_source_evidence !== false}
            onChange={(e) => onChange({ ...data, require_source_evidence: e.target.checked })}
          />
          Require Source Evidence
        </label>
      </div>

      <div className="space-y-2">
        <Label>Company Discovery Sources</Label>
        <div className="flex flex-wrap gap-2">
          {(discoveryProviders.length
            ? discoveryProviders
            : [{ provider_key: "osm", label: "OpenStreetMap (Overpass)", enabled: true }]
          ).map((prov) => {
            const active = selectedSources.includes(prov.provider_key);
            const configured = prov.provider_key === "osm" || prov.enabled || prov.configured_secret_keys?.length > 0;
            return (
              <button
                key={prov.provider_key}
                type="button"
                disabled={!configured}
                onClick={() => toggleSource(prov.provider_key)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-primary bg-primary/10 text-primary"
                    : configured
                      ? "border-border bg-card text-foreground hover:border-primary/40"
                      : "border-border/60 bg-muted/40 text-muted-foreground opacity-60 cursor-not-allowed"
                }`}
              >
                <span>{prov.label || prov.provider_key}</span>
                {!configured && <span className="text-[10px]">(Key needed)</span>}
              </button>
            );
          })}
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
