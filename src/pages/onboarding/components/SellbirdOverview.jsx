import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Edit3,
  Globe,
  Mail,
  MessageSquare,
  PhoneCall,
  Radar,
  Send,
  Sparkles,
  Target,
  UserCheck,
} from "lucide-react";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { prospectingService } from "../../../services/prospecting.service";

const GOAL_LABELS = {
  book_meeting: "Book a Meeting",
  get_reply: "Generate Replies",
  start_free_trial: "Promote Free Trial",
  generate_qualified_leads: "Generate Qualified Leads",
};

const SIGNAL_LABELS = {
  hiring: "Hiring / New Roles",
  expansion: "Business Expansion",
  product_launch: "Product Launch",
  tech_adoption: "Tech Adoption",
  funding: "Funding / Investment",
  training_program: "Training Programs",
};

export default function SellbirdOverview({
  companyInfo = {},
  icpConfig = {},
  signalsConfig = {},
  outreachConfig = {},
  onEditStep,
  onGoFindLeads,
}) {
  const [overview, setOverview] = useState(null);

  useEffect(() => {
    let active = true;
    prospectingService
      .getOverview()
      .then((res) => {
        if (active) setOverview(res);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const metrics = overview?.metrics || {};
  const channels = outreachConfig.channels || {};
  const enabledChannels = [
    channels.email?.enabled ? { key: "email", label: "Email", icon: Mail } : null,
    channels.voice?.enabled ? { key: "voice", label: "Voice Bot", icon: PhoneCall } : null,
    channels.whatsapp?.enabled ? { key: "whatsapp", label: "WhatsApp", icon: MessageSquare } : null,
  ].filter(Boolean);

  const industries = Array.isArray(icpConfig.target_industries) ? icpConfig.target_industries : [];
  const countries = Array.isArray(icpConfig.target_countries) ? icpConfig.target_countries : [];
  const titles = Array.isArray(icpConfig.target_titles) ? icpConfig.target_titles : [];
  const signals = Array.isArray(signalsConfig.buying_signals) ? signalsConfig.buying_signals : [];

  return (
    <div className="flex w-full flex-col gap-6">
      <Card className="overflow-hidden rounded-2xl border-border/80 bg-card/95 shadow-lg shadow-primary/5">
        <div className="h-1 w-full bg-gradient-to-r from-primary/60 via-primary to-primary/60" />
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Sellbird Active
              </span>
              {companyInfo.company_name && (
                <Badge variant="outline" className="text-xs font-medium">
                  {companyInfo.company_name}
                </Badge>
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Sellbird Autonomous Sales Engine
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Your setup is complete and saved. Sellbird uses this profile to discover ICP-matched companies, verify contacts, and import qualified leads into your pipeline.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              onClick={() => onEditStep(1)}
              className="rounded-full gap-1.5 px-5"
            >
              <Edit3 className="size-4" />
              Edit Setup
            </Button>
            <Button
              type="button"
              onClick={onGoFindLeads}
              className="rounded-full gap-1.5 px-6 shadow-md shadow-primary/20"
            >
              Go to Find Leads
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-2xl border-border/80 bg-card/95">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              Companies Discovered
            </CardTitle>
            <Building2 className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums">{metrics.companiesDiscovered ?? 0}</div>
            <p className="mt-1 text-xs text-muted-foreground">
              {metrics.companiesProfiled ?? 0} websites profiled
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border/80 bg-card/95">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              Buying Signals
            </CardTitle>
            <Sparkles className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums">{metrics.buyingSignalsDetected ?? 0}</div>
            <p className="mt-1 text-xs text-muted-foreground">Evidence-backed signals found</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border/80 bg-card/95">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              Decision Makers
            </CardTitle>
            <UserCheck className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums">{metrics.decisionMakersFound ?? 0}</div>
            <p className="mt-1 text-xs text-muted-foreground">
              {metrics.emailsVerified ?? 0} verified emails
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border/80 bg-card/95">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              Qualified & Imported
            </CardTitle>
            <CheckCircle2 className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums">{metrics.qualifiedProspects ?? 0}</div>
            <p className="mt-1 text-xs text-muted-foreground">
              {metrics.leadsImported ?? 0} imported as SELLBIRD
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="rounded-2xl border-border/80 bg-card/95">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Globe className="size-4" />
              </div>
              <CardTitle className="text-base">Company & Product</CardTitle>
            </div>
            <Button type="button" variant="ghost" size="sm" onClick={() => onEditStep(1)} className="h-8 gap-1 text-xs">
              <Edit3 className="size-3.5" />
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Company</span>
                <span className="font-semibold text-foreground">{companyInfo.company_name || "—"}</span>
              </div>
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Product</span>
                <span className="font-semibold text-foreground">{companyInfo.product_name || "—"}</span>
              </div>
            </div>
            {(companyInfo.company_website || companyInfo.product_website_url) && (
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Website</span>
                <span className="truncate block text-xs text-primary">
                  {companyInfo.product_website_url || companyInfo.company_website}
                </span>
              </div>
            )}
            {companyInfo.product_description && (
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Description</span>
                <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                  {companyInfo.product_description}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border/80 bg-card/95">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Target className="size-4" />
              </div>
              <CardTitle className="text-base">Ideal Customer Profile (ICP)</CardTitle>
            </div>
            <Button type="button" variant="ghost" size="sm" onClick={() => onEditStep(2)} className="h-8 gap-1 text-xs">
              <Edit3 className="size-3.5" />
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div>
              <span className="mb-1 block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Target Industries ({industries.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {industries.length ? industries.slice(0, 6).map((item) => (
                  <Badge key={item} variant="secondary" className="text-[11px] font-normal">{item}</Badge>
                )) : <span className="text-muted-foreground">—</span>}
                {industries.length > 6 && <Badge variant="outline" className="text-[11px]">+{industries.length - 6} more</Badge>}
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Countries</span>
                <span className="font-medium text-foreground">{countries.join(", ") || "—"}</span>
              </div>
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Company Size / Type</span>
                <span className="font-medium text-foreground">
                  {icpConfig.company_size || "20-100"} · {icpConfig.company_type || "B2B"}
                </span>
              </div>
            </div>
            <div>
              <span className="mb-1 block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Decision Makers
              </span>
              <span className="font-medium text-foreground">
                {titles.slice(0, 5).join(", ") || "—"}
                {titles.length > 5 ? ` +${titles.length - 5} more` : ""}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border/80 bg-card/95">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Radar className="size-4" />
              </div>
              <CardTitle className="text-base">Buying Signals & Scoring</CardTitle>
            </div>
            <Button type="button" variant="ghost" size="sm" onClick={() => onEditStep(3)} className="h-8 gap-1 text-xs">
              <Edit3 className="size-3.5" />
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="flex flex-wrap gap-1.5">
              {signals.length ? signals.map((s) => (
                <Badge key={s} variant="secondary" className="text-[11px] font-normal">
                  {SIGNAL_LABELS[s] || s}
                </Badge>
              )) : <span className="text-muted-foreground">No signals selected</span>}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Min Qualification Score</span>
                <span className="font-semibold text-foreground tabular-nums">{signalsConfig.min_qualification_score ?? 60} / 100</span>
              </div>
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Max Contacts / Company</span>
                <span className="font-semibold text-foreground tabular-nums">{signalsConfig.max_contacts_per_company ?? 2}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border/80 bg-card/95">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Send className="size-4" />
              </div>
              <CardTitle className="text-base">Outreach Configuration</CardTitle>
            </div>
            <Button type="button" variant="ghost" size="sm" onClick={() => onEditStep(4)} className="h-8 gap-1 text-xs">
              <Edit3 className="size-3.5" />
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="flex flex-wrap gap-1.5">
              {enabledChannels.length ? enabledChannels.map(({ key, label, icon: Icon }) => (
                <Badge key={key} variant="outline" className="gap-1.5 border-primary/30 bg-primary/10 text-primary text-[11px]">
                  <Icon className="size-3" />
                  {label}
                </Badge>
              )) : <span className="text-muted-foreground">No channels enabled yet</span>}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Campaign Goal</span>
                <span className="font-semibold text-foreground">
                  {GOAL_LABELS[outreachConfig.campaign_goal] || outreachConfig.campaign_goal || "Book a Meeting"}
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Daily Limit</span>
                <span className="font-semibold text-foreground tabular-nums">
                  {outreachConfig.daily_sending_limits?.email ?? 30} emails / day
                </span>
              </div>
            </div>
            <div className="text-muted-foreground">
              {outreachConfig.sending_timezone || "UTC"} · {outreachConfig.outreach_working_hours?.start || "09:00"} – {outreachConfig.outreach_working_hours?.end || "18:00"}
              {outreachConfig.approval_required_first_outreach !== false ? " · Approval required" : " · Auto-send enabled"}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
