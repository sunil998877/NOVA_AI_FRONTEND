import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Globe, Loader2, Sparkles, ArrowRight, ArrowLeft, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Badge } from "../../components/ui/badge";
import { useToast } from "../../components/ui/toast";
import { prospectingService } from "../../services/prospecting.service";

const splitList = (val) =>
  String(val || "")
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

const joinList = (arr) => (Array.isArray(arr) ? arr.join(", ") : "");

const STEPS = [
  { id: 1, title: "Company & Product" },
  { id: 2, title: "Ideal Customer Profile" },
  { id: 3, title: "Signals & Contacts" },
  { id: 4, title: "Outreach Config" },
];

export default function ProspectingWizard() {
  const navigate = useNavigate();
  const { success, error: toastError } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [step, setStep] = useState(1);
  const [readiness, setReadiness] = useState({});

  const [companyInfo, setCompanyInfo] = useState({
    company_name: "",
    company_website: "",
    product_name: "",
    product_website_url: "",
    product_description: "",
    problems_solved: [],
    product_pricing: "",
    main_offer: "",
    unique_value_proposition: "",
  });

  const [icpConfig, setIcpConfig] = useState({
    target_industries: [],
    target_countries: [],
    target_regions: [],
    company_size: "10-100",
    company_type: "B2B",
    business_categories: [],
    company_keywords: [],
    target_titles: ["Founder", "CEO", "Co-Founder", "Director"],
    excluded_industries: [],
    excluded_companies: [],
  });

  const [signalsConfig, setSignalsConfig] = useState({
    buying_signals: ["hiring", "tech_adoption", "growth_indicator"],
    hiring_signals: [],
    expansion_signals: true,
    launch_signals: true,
    tech_adoption_signals: true,
    relevant_problems: [],
    contact_sources: ["website", "schema", "hunter"],
    max_contacts_per_company: 2,
    email_verification_preference: true,
    phone_enrichment_preference: false,
    min_qualification_score: 60,
    qualification_rules: {
      industry_weight: 20,
      size_weight: 10,
      geo_weight: 15,
      product_weight: 15,
      signals_weight: 15,
      contact_weight: 10,
      email_weight: 15,
    },
  });

  const [outreachConfig, setOutreachConfig] = useState({
    channels: {
      email: { enabled: false, daily_limit: 30 },
      voice: { enabled: false, daily_limit: 20 },
      whatsapp: { enabled: false, daily_limit: 20 },
    },
    campaign_goal: "book_meeting",
    approval_required_first_outreach: true,
    daily_sending_limits: { email: 30, voice: 20, whatsapp: 20 },
    follow_up_preferences: { enabled: true, max_followups: 3 },
    sending_timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
    contact_frequency_limits: { min_days_between_touches: 3 },
  });

  useEffect(() => {
    prospectingService
      .getOnboarding()
      .then((res) => {
        const p = res?.profile || {};
        setReadiness(res?.channelReadiness || {});
        if (p.onboarding_step && p.onboarding_step >= 1 && p.onboarding_step <= 4) {
          setStep(p.onboarding_step);
        }
        if (p.company_info && Object.keys(p.company_info).length) {
          setCompanyInfo((prev) => ({ ...prev, ...p.company_info }));
        }
        if (p.icp_config && Object.keys(p.icp_config).length) {
          setIcpConfig((prev) => ({ ...prev, ...p.icp_config }));
        }
        if (p.signals_contact_config && Object.keys(p.signals_contact_config).length) {
          setSignalsConfig((prev) => ({ ...prev, ...p.signals_contact_config }));
        }
        if (p.outreach_config && Object.keys(p.outreach_config).length) {
          setOutreachConfig((prev) => ({ ...prev, ...p.outreach_config }));
        }
      })
      .catch((err) => toastError("Load failed", err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleAnalyzeWebsite = async () => {
    const target = companyInfo.product_website_url || companyInfo.company_website;
    if (!target) {
      toastError("Website required", "Enter a company or product website URL first.");
      return;
    }
    try {
      setAnalyzing(true);
      const res = await prospectingService.analyzeWebsite(target, companyInfo.company_name);
      const ex = res?.extracted || {};
      setCompanyInfo((prev) => ({
        ...prev,
        company_name: ex.company_name || prev.company_name,
        company_website: ex.company_website || prev.company_website,
        product_name: ex.product_name || prev.product_name,
        product_website_url: ex.product_website_url || prev.product_website_url,
        product_description: ex.product_description || prev.product_description,
        problems_solved: ex.problems_solved?.length ? ex.problems_solved : prev.problems_solved,
        product_pricing: ex.product_pricing || prev.product_pricing,
        main_offer: ex.main_offer || prev.main_offer,
        unique_value_proposition: ex.unique_value_proposition || prev.unique_value_proposition,
      }));
      if (ex.target_industries?.length && !icpConfig.target_industries.length) {
        setIcpConfig((prev) => ({ ...prev, target_industries: ex.target_industries }));
      }
      success("Website analyzed", "Review and edit the extracted details before saving.");
    } catch (err) {
      toastError("Analysis failed", err.message);
    } finally {
      setAnalyzing(false);
    }
  };

  const persistStep = async (nextStep, completed = false) => {
    try {
      setSaving(true);
      const res = await prospectingService.saveOnboarding({
        onboarding_step: nextStep,
        onboarding_completed: completed,
        company_info: companyInfo,
        icp_config: icpConfig,
        signals_contact_config: signalsConfig,
        outreach_config: outreachConfig,
      });
      if (res?.channelReadiness) setReadiness(res.channelReadiness);
      if (completed) {
        try {
          localStorage.setItem("nova_prospecting_wizard_dismissed", "1");
        } catch (_) {}
        success("Setup saved", "AI Prospecting profile saved. No outreach messages were sent.");
        navigate("/prospecting/campaigns");
      } else {
        setStep(nextStep);
        success("Progress saved", `Step ${step} saved.`);
      }
    } catch (err) {
      toastError("Save failed", err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="flex min-h-svh w-full items-center justify-center bg-background p-6 text-sm text-muted-foreground">Loading prospecting setup...</div>;
  }

  return (
    <div className="min-h-svh w-full bg-background px-4 py-6 text-foreground sm:px-8 sm:py-8 lg:px-12">
      <div className="flex w-full flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Prospecting Setup Wizard</h1>
          <p className="text-sm text-muted-foreground">
            Configure your product, Ideal Customer Profile, buying signals, and outreach guardrails.
          </p>
        </div>
        <Button variant="outline" onClick={() => navigate("/prospecting/overview")}>
          Back to Overview
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {STEPS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStep(s.id)}
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
              step === s.id
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full border text-[11px]">{s.id}</span>
            <span>{s.title}</span>
          </button>
        ))}
      </div>

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 1: Company & Product Information</CardTitle>
            <CardDescription>
              Provide your website URL to auto-extract product information, then review and edit.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-2 rounded-lg border bg-muted/30 p-3 md:flex-row md:items-end">
              <div className="flex-1 space-y-1">
                <Label>Company Website</Label>
                <Input
                  placeholder="https://yourcompany.com"
                  value={companyInfo.company_website}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, company_website: e.target.value })}
                />
              </div>
              <Button type="button" variant="secondary" disabled={analyzing} onClick={handleAnalyzeWebsite}>
                {analyzing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Analyze Website
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <Label>Company Name</Label>
                <Input
                  value={companyInfo.company_name}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, company_name: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>Product / Service Name</Label>
                <Input
                  value={companyInfo.product_name}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, product_name: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>Product Website URL</Label>
                <Input
                  value={companyInfo.product_website_url}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, product_website_url: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>Product Pricing</Label>
                <Input
                  placeholder="e.g. $299/month or custom enterprise"
                  value={companyInfo.product_pricing}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, product_pricing: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label>Product Description</Label>
              <Textarea
                rows={3}
                value={companyInfo.product_description}
                onChange={(e) => setCompanyInfo({ ...companyInfo, product_description: e.target.value })}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <Label>Main Offer</Label>
                <Input
                  placeholder="e.g. 15-minute workflow audit or 14-day free trial"
                  value={companyInfo.main_offer}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, main_offer: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>Unique Value Proposition</Label>
                <Input
                  value={companyInfo.unique_value_proposition}
                  onChange={(e) => setCompanyInfo({ ...companyInfo, unique_value_proposition: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label>Problems Solved (comma-separated)</Label>
              <Input
                placeholder="e.g. slow lead response, manual prospecting, low reply rates"
                value={joinList(companyInfo.problems_solved)}
                onChange={(e) => setCompanyInfo({ ...companyInfo, problems_solved: splitList(e.target.value) })}
              />
            </div>

            <div className="flex justify-end">
              <Button disabled={saving} onClick={() => persistStep(2)}>
                Save & Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 2: Ideal Customer Profile (ICP)</CardTitle>
            <CardDescription>Define target industries, geographies, company traits, and exclusions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <Label>Target Industries (comma-separated)</Label>
                <Input
                  placeholder="e.g. Software, EdTech, Marketing"
                  value={joinList(icpConfig.target_industries)}
                  onChange={(e) => setIcpConfig({ ...icpConfig, target_industries: splitList(e.target.value) })}
                />
              </div>
              <div className="space-y-1">
                <Label>Target Countries (comma-separated)</Label>
                <Input
                  placeholder="e.g. USA, Canada, UK"
                  value={joinList(icpConfig.target_countries)}
                  onChange={(e) => setIcpConfig({ ...icpConfig, target_countries: splitList(e.target.value) })}
                />
              </div>
              <div className="space-y-1">
                <Label>Target Cities / Regions (optional)</Label>
                <Input
                  placeholder="e.g. Austin, New York, London"
                  value={joinList(icpConfig.target_regions)}
                  onChange={(e) => setIcpConfig({ ...icpConfig, target_regions: splitList(e.target.value) })}
                />
              </div>
              <div className="space-y-1">
                <Label>Company Size</Label>
                <Input
                  placeholder="e.g. 20-100"
                  value={icpConfig.company_size}
                  onChange={(e) => setIcpConfig({ ...icpConfig, company_size: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>Company Type</Label>
                <select
                  className="h-9 w-full rounded-md border bg-background px-3 text-sm"
                  value={icpConfig.company_type}
                  onChange={(e) => setIcpConfig({ ...icpConfig, company_type: e.target.value })}
                >
                  <option value="B2B">B2B</option>
                  <option value="B2C">B2C</option>
                  <option value="Both">Both</option>
                </select>
              </div>
              <div className="space-y-1">
                <Label>Business Categories</Label>
                <Input
                  placeholder="e.g. SaaS, Consulting, Agency"
                  value={joinList(icpConfig.business_categories)}
                  onChange={(e) => setIcpConfig({ ...icpConfig, business_categories: splitList(e.target.value) })}
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label>Company Keywords</Label>
              <Input
                placeholder="e.g. automation, analytics, cloud"
                value={joinList(icpConfig.company_keywords)}
                onChange={(e) => setIcpConfig({ ...icpConfig, company_keywords: splitList(e.target.value) })}
              />
            </div>

            <div className="space-y-1">
              <Label>Target Decision-Maker Job Titles</Label>
              <Input
                value={joinList(icpConfig.target_titles)}
                onChange={(e) => setIcpConfig({ ...icpConfig, target_titles: splitList(e.target.value) })}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <Label>Excluded Industries</Label>
                <Input
                  value={joinList(icpConfig.excluded_industries)}
                  onChange={(e) => setIcpConfig({ ...icpConfig, excluded_industries: splitList(e.target.value) })}
                />
              </div>
              <div className="space-y-1">
                <Label>Excluded Companies / Domains</Label>
                <Input
                  value={joinList(icpConfig.excluded_companies)}
                  onChange={(e) => setIcpConfig({ ...icpConfig, excluded_companies: splitList(e.target.value) })}
                />
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Previous
              </Button>
              <Button disabled={saving} onClick={() => persistStep(3)}>
                Save & Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 3: Buying Signals & Contact Discovery</CardTitle>
            <CardDescription>
              Configure observable signals, contact extraction sources, verification preferences, and qualification score threshold.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <Label>Buying Signal Types (comma-separated)</Label>
                <Input
                  value={joinList(signalsConfig.buying_signals)}
                  onChange={(e) => setSignalsConfig({ ...signalsConfig, buying_signals: splitList(e.target.value) })}
                />
              </div>
              <div className="space-y-1">
                <Label>Hiring Role Keywords</Label>
                <Input
                  placeholder="e.g. Instructional Designer, Head of Growth"
                  value={joinList(signalsConfig.hiring_signals)}
                  onChange={(e) => setSignalsConfig({ ...signalsConfig, hiring_signals: splitList(e.target.value) })}
                />
              </div>
              <div className="space-y-1">
                <Label>Contact Sources</Label>
                <Input
                  value={joinList(signalsConfig.contact_sources)}
                  onChange={(e) => setSignalsConfig({ ...signalsConfig, contact_sources: splitList(e.target.value) })}
                />
              </div>
              <div className="space-y-1">
                <Label>Relevant Business Problems</Label>
                <Input
                  value={joinList(signalsConfig.relevant_problems)}
                  onChange={(e) => setSignalsConfig({ ...signalsConfig, relevant_problems: splitList(e.target.value) })}
                />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <label className="flex items-center gap-2 rounded-md border p-3 text-sm">
                <input
                  type="checkbox"
                  checked={Boolean(signalsConfig.expansion_signals)}
                  onChange={(e) => setSignalsConfig({ ...signalsConfig, expansion_signals: e.target.checked })}
                />
                Company expansion signals
              </label>
              <label className="flex items-center gap-2 rounded-md border p-3 text-sm">
                <input
                  type="checkbox"
                  checked={Boolean(signalsConfig.launch_signals)}
                  onChange={(e) => setSignalsConfig({ ...signalsConfig, launch_signals: e.target.checked })}
                />
                New product/service launches
              </label>
              <label className="flex items-center gap-2 rounded-md border p-3 text-sm">
                <input
                  type="checkbox"
                  checked={Boolean(signalsConfig.tech_adoption_signals)}
                  onChange={(e) => setSignalsConfig({ ...signalsConfig, tech_adoption_signals: e.target.checked })}
                />
                Technology adoption signals
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-1">
                <Label>Max Contacts per Company</Label>
                <Input
                  type="number"
                  min={1}
                  max={10}
                  value={signalsConfig.max_contacts_per_company}
                  onChange={(e) =>
                    setSignalsConfig({ ...signalsConfig, max_contacts_per_company: Number(e.target.value) || 2 })
                  }
                />
              </div>
              <div className="space-y-1">
                <Label>Min Qualification Score (0-100)</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={signalsConfig.min_qualification_score}
                  onChange={(e) =>
                    setSignalsConfig({ ...signalsConfig, min_qualification_score: Number(e.target.value) || 60 })
                  }
                />
              </div>
              <div className="flex flex-col justify-end gap-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={Boolean(signalsConfig.email_verification_preference)}
                    onChange={(e) =>
                      setSignalsConfig({ ...signalsConfig, email_verification_preference: e.target.checked })
                    }
                  />
                  Verify discovered emails
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={Boolean(signalsConfig.phone_enrichment_preference)}
                    onChange={(e) =>
                      setSignalsConfig({ ...signalsConfig, phone_enrichment_preference: e.target.checked })
                    }
                  />
                  Enrich phone numbers (where permitted)
                </label>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(2)}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Previous
              </Button>
              <Button disabled={saving} onClick={() => persistStep(4)}>
                Save & Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 4: Outreach Configuration</CardTitle>
            <CardDescription>
              Channels remain inactive unless their credentials and operational requirements are configured. Completing setup does not send outreach automatically.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 md:grid-cols-3">
              {[
                { key: "email", label: "Email Outreach" },
                { key: "voice", label: "AI Voice Bot (Plivo)" },
                { key: "whatsapp", label: "WhatsApp Outreach" },
              ].map((ch) => {
                const statusInfo = readiness?.[ch.key] || { configured: false, status: "NOT_CONFIGURED", missing: [] };
                const enabled = Boolean(outreachConfig.channels?.[ch.key]?.enabled);
                return (
                  <div key={ch.key} className="rounded-lg border p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{ch.label}</span>
                      <Badge variant={statusInfo.configured ? "default" : "secondary"}>
                        {statusInfo.configured ? "Configured" : "Not Configured"}
                      </Badge>
                    </div>
                    <label className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        disabled={!statusInfo.configured}
                        checked={enabled && statusInfo.configured}
                        onChange={(e) =>
                          setOutreachConfig({
                            ...outreachConfig,
                            channels: {
                              ...outreachConfig.channels,
                              [ch.key]: { ...outreachConfig.channels[ch.key], enabled: e.target.checked },
                            },
                          })
                        }
                      />
                      Enable {ch.label}
                    </label>
                    {!statusInfo.configured && statusInfo.missing?.length > 0 && (
                      <p className="text-[11px] text-amber-600 flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3 shrink-0" />
                        Missing: {statusInfo.missing.join(", ")}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <Label>Campaign Goal</Label>
                <select
                  className="h-9 w-full rounded-md border bg-background px-3 text-sm"
                  value={outreachConfig.campaign_goal}
                  onChange={(e) => setOutreachConfig({ ...outreachConfig, campaign_goal: e.target.value })}
                >
                  <option value="book_meeting">Book a meeting</option>
                  <option value="start_free_trial">Start a free trial</option>
                  <option value="get_reply">Get a reply</option>
                  <option value="generate_qualified_opportunities">Generate qualified opportunities</option>
                </select>
              </div>
              <div className="space-y-1">
                <Label>Sending Time Zone</Label>
                <Input
                  value={outreachConfig.sending_timezone}
                  onChange={(e) => setOutreachConfig({ ...outreachConfig, sending_timezone: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>Daily Email Limit</Label>
                <Input
                  type="number"
                  min={1}
                  max={500}
                  value={outreachConfig.daily_sending_limits?.email ?? 30}
                  onChange={(e) =>
                    setOutreachConfig({
                      ...outreachConfig,
                      daily_sending_limits: { ...outreachConfig.daily_sending_limits, email: Number(e.target.value) || 30 },
                    })
                  }
                />
              </div>
              <div className="space-y-1">
                <Label>Min Days Between Touches</Label>
                <Input
                  type="number"
                  min={1}
                  max={30}
                  value={outreachConfig.contact_frequency_limits?.min_days_between_touches ?? 3}
                  onChange={(e) =>
                    setOutreachConfig({
                      ...outreachConfig,
                      contact_frequency_limits: { min_days_between_touches: Number(e.target.value) || 3 },
                    })
                  }
                />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <label className="flex items-center gap-2 rounded-md border p-3 text-sm">
                <input
                  type="checkbox"
                  checked={Boolean(outreachConfig.approval_required_first_outreach)}
                  onChange={(e) =>
                    setOutreachConfig({ ...outreachConfig, approval_required_first_outreach: e.target.checked })
                  }
                />
                Require human approval before first outreach
              </label>
              <label className="flex items-center gap-2 rounded-md border p-3 text-sm">
                <input
                  type="checkbox"
                  checked={Boolean(outreachConfig.follow_up_preferences?.enabled)}
                  onChange={(e) =>
                    setOutreachConfig({
                      ...outreachConfig,
                      follow_up_preferences: { ...outreachConfig.follow_up_preferences, enabled: e.target.checked },
                    })
                  }
                />
                Enable ASE follow-up sequences
              </label>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(3)}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Previous
              </Button>
              <Button disabled={saving} onClick={() => persistStep(4, true)}>
                <CheckCircle2 className="mr-2 h-4 w-4" /> Complete Setup
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
      </div>
    </div>
  );
}
