import { AnimatedNumber } from "../components/dashboardMotion";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Radar,
  RefreshCw,
  Search,
  Send,
  Sparkles,
  User,
  UserCheck,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { useToast } from "../components/ui/toast";
import { onboardingApi } from "../services/onboardingApi";
import { prospectingService } from "../services/prospecting.service";

const splitList = (val) =>
  String(val || "")
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

const joinList = (arr) => (Array.isArray(arr) ? arr.join(", ") : "");

const getInitials = (name) => {
  const words = String(name || "")
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!words.length) return "CO";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
};

const getEmailStatusBadge = (status) => {
  const key = String(status || "").toLowerCase();
  if (key === "verified") {
    return {
      label: "Verified",
      className: "border-emerald-200 bg-emerald-50 text-emerald-700",
    };
  }
  if (key === "risky") {
    return {
      label: "Risky",
      className: "border-amber-200 bg-amber-50 text-amber-800",
    };
  }
  if (key === "invalid") {
    return {
      label: "Invalid",
      className: "border-red-200 bg-red-50 text-red-700",
    };
  }
  return {
    label: status ? String(status) : "Unverified",
    className: "border-border bg-muted/60 text-muted-foreground",
  };
};

const getQualificationStatusClass = (status) => {
  const key = String(status || "").toUpperCase();
  if (key === "IMPORTED") return "border-primary/25 bg-primary text-primary-foreground";
  if (key === "QUALIFIED") return "border-emerald-200 bg-emerald-600 text-white";
  if (key === "REVIEW") return "border-amber-200 bg-amber-100 text-amber-900";
  return "border-border bg-secondary text-secondary-foreground";
};

const getScoreBadgeClass = (score) => {
  const n = Number(score) || 0;
  if (n >= 80) return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (n >= 60) return "border-primary/25 bg-primary/10 text-primary";
  return "border-border bg-muted text-muted-foreground";
};

const cleanMissingLabel = (item) =>
  String(item || "")
    .replace(/_/g, " ")
    .trim();

const formatCampaignNameIst = (name) => {
  const raw = String(name || "");
  const m = /^Auto Discovery (\d{4})-(\d{2})-(\d{2})T(\d{2})-(\d{2})-(\d{2})$/.exec(raw);
  if (!m) return raw;
  const utcDate = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), Number(m[6])));
  if (Number.isNaN(utcDate.getTime())) return raw;
  const formatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })
    .format(utcDate)
    .replace(/\b(am|pm)\b/gi, (x) => x.toUpperCase());
  return `Auto Discovery ${formatted} IST`;
};

export default function FindLeads() {
  const navigate = useNavigate();
  const { success, error: toastError } = useToast();

  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [importingId, setImportingId] = useState(null);
  const [activeTab, setActiveTab] = useState("prospects");
  const [prospectQuery, setProspectQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [expandedIds, setExpandedIds] = useState({});

  const [industriesText, setIndustriesText] = useState("SaaS, Software");
  const [countriesText, setCountriesText] = useState("USA");
  const [regionsText, setRegionsText] = useState("");
  const [keywordsText, setKeywordsText] = useState("");
  const [titlesText, setTitlesText] = useState("Founder, CEO, Co-Founder");
  const [targetCount, setTargetCount] = useState(10);
  const [minScore, setMinScore] = useState(60);

  const [overview, setOverview] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [qualifications, setQualifications] = useState([]);
  const [companyQuery, setCompanyQuery] = useState("");

  const loadData = useCallback(async (searchText = "") => {
    try {
      const [ov, compRes, quals] = await Promise.all([
        prospectingService.getOverview().catch(() => null),
        prospectingService.listCompanies({ q: searchText, limit: 50 }).catch(() => ({ data: [] })),
        prospectingService.listQualifications({ limit: 50 }).catch(() => []),
      ]);
      setOverview(ov);
      setCompanies(compRes?.data || []);
      setQualifications(Array.isArray(quals) ? quals : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    onboardingApi
      .getOnboarding()
      .then((res) => {
        const icp = res?.profile?.icp_config || {};
        const sig = res?.profile?.signals_contact_config || {};
        if (icp.target_industries?.length) setIndustriesText(joinList(icp.target_industries));
        if (icp.target_countries?.length) setCountriesText(joinList(icp.target_countries));
        if (icp.target_regions?.length) setRegionsText(joinList(icp.target_regions));
        if (icp.company_keywords?.length) setKeywordsText(joinList(icp.company_keywords));
        if (icp.target_titles?.length) setTitlesText(joinList(icp.target_titles));
        if (sig.min_qualification_score != null) setMinScore(Number(sig.min_qualification_score) || 60);
      })
      .catch(() => {});
    loadData("");
  }, [loadData]);

  const recentCampaigns = overview?.recentCampaigns || [];
  const hasRunning = recentCampaigns.some((c) => {
    if (c.status !== "RUNNING") return false;
    const started = new Date(c.started_at || c.created_at || 0).getTime();
    return !started || (Date.now() - started) < 6 * 60 * 1000;
  });

  useEffect(() => {
    if (!hasRunning) return undefined;
    const timer = setInterval(() => {
      loadData(companyQuery);
    }, 4000);
    return () => clearInterval(timer);
  }, [hasRunning, companyQuery, loadData]);

  const handleFindLeads = async (e) => {
    e.preventDefault();
    const targetIndustries = splitList(industriesText);
    const targetCountries = splitList(countriesText);
    if (!targetIndustries.length || !targetCountries.length) {
      toastError("Criteria required", "Provide at least one target industry and target country.");
      return;
    }
    try {
      setRunning(true);
      await prospectingService.runAutoDiscovery({
        targetCount: Math.max(1, Math.min(Number(targetCount) || 10, 50)),
        minScore: Math.max(0, Math.min(Number(minScore) || 60, 100)),
        save_icp: true,
        icp_config: {
          target_industries: targetIndustries,
          target_countries: targetCountries,
          target_regions: splitList(regionsText),
          company_keywords: splitList(keywordsText),
          target_titles: splitList(titlesText),
        },
      });
      success("Lead discovery started", "Matching companies are being researched and qualified leads will auto-import into Lead Operations & ASE.");
      await loadData(companyQuery);
    } catch (err) {
      toastError("Discovery failed", err.message || "Could not start lead discovery.");
    } finally {
      setRunning(false);
    }
  };

  const handleManualImport = async (qualificationId) => {
    try {
      setImportingId(qualificationId);
      const res = await prospectingService.importQualification(qualificationId, { consentEmail: false });
      success("Imported to NOVA", `Lead #${res.leadId} added to Lead Operations & ASE.`);
      await loadData(companyQuery);
    } catch (err) {
      toastError("Import failed", err.message || "Could not import prospect.");
    } finally {
      setImportingId(null);
    }
  };

  const metrics = overview?.metrics || {};
  const activeProviders = overview?.activeProviders || ["osm"];

  const toggleExpanded = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredQualifications = useMemo(() => {
    const qText = prospectQuery.trim().toLowerCase();
    return qualifications.filter((q) => {
      if (statusFilter !== "ALL" && String(q.status || "").toUpperCase() !== statusFilter) {
        return false;
      }
      if (!qText) return true;
      const haystack = [
        q.company_name,
        q.company_domain,
        q.company_industry,
        q.company_country,
        q.contact_name,
        q.contact_title,
        q.contact_email,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(qText);
    });
  }, [qualifications, prospectQuery, statusFilter]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Find Leads</h1>
          <p className="text-sm text-muted-foreground">
            Discover B2B companies matching your ICP, enrich decision-makers, and automatically transfer qualified leads into Lead Operations & ASE.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => loadData(companyQuery)} className="rounded-full whitespace-nowrap">
            <RefreshCw className={`mr-1.5 size-4 ${hasRunning ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate("/leads")} className="rounded-full whitespace-nowrap">
            Lead Operations
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate("/ase/leads")} className="rounded-full whitespace-nowrap">
            ASE Lead Store
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-lg">Target Company Criteria</CardTitle>
              <CardDescription>
                Uses your saved onboarding profile. Changes saved here apply immediately to discovery & auto-import.
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted-foreground">Active sources:</span>
              {activeProviders.map((p) => (
                <Badge key={p} variant="secondary" className="uppercase text-[11px]">
                  {p}
                </Badge>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleFindLeads} className="grid gap-4 md:grid-cols-6">
            <div className="space-y-1.5 md:col-span-2">
              <Label>Target Industries</Label>
              <Input
                value={industriesText}
                onChange={(e) => setIndustriesText(e.target.value)}
                placeholder="SaaS, EdTech, Marketing"
              />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <Label>Target Countries</Label>
              <Input
                value={countriesText}
                onChange={(e) => setCountriesText(e.target.value)}
                placeholder="India, USA"
              />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <Label>Cities / Regions (optional)</Label>
              <Input
                value={regionsText}
                onChange={(e) => setRegionsText(e.target.value)}
                placeholder="Chandigarh, Bengaluru, Austin"
              />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <Label>Target Job Titles</Label>
              <Input
                value={titlesText}
                onChange={(e) => setTitlesText(e.target.value)}
                placeholder="Founder, CEO, Director"
              />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <Label>Company Keywords (optional)</Label>
              <Input
                value={keywordsText}
                onChange={(e) => setKeywordsText(e.target.value)}
                placeholder="B2B, software, cloud"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Target Companies</Label>
              <Input
                type="number"
                min={1}
                max={50}
                value={targetCount}
                onChange={(e) => setTargetCount(Number(e.target.value) || 10)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Min Score</Label>
              <Input
                type="number"
                min={0}
                max={100}
                value={minScore}
                onChange={(e) => setMinScore(Number(e.target.value) || 60)}
              />
            </div>
            <div className="md:col-span-6 flex items-center justify-end pt-1">
              <Button type="submit" disabled={running} className="rounded-full px-6">
                {running ? <Loader2 className="mr-2 size-4 animate-spin" /> : <Radar className="mr-2 size-4" />}
                {running ? "Starting Discovery..." : "Find & Import Leads"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="dashboard-summary grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Companies Discovered</CardTitle>
            <Building2 className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums"><AnimatedNumber value={metrics.companiesDiscovered ?? 0} /></div>
            <p className="mt-1 text-xs text-muted-foreground">{metrics.companiesProfiled ?? 0} websites profiled</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Buying Signals</CardTitle>
            <Sparkles className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums"><AnimatedNumber value={metrics.buyingSignalsDetected ?? 0} /></div>
            <p className="mt-1 text-xs text-muted-foreground">Evidence-backed site & hiring signals</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Contacts Found</CardTitle>
            <UserCheck className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums"><AnimatedNumber value={metrics.decisionMakersFound ?? 0} /></div>
            <p className="mt-1 text-xs text-muted-foreground">{metrics.emailsVerified ?? 0} verified emails</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer transition hover:border-primary/40" onClick={() => navigate("/leads")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Qualified & Imported</CardTitle>
            <CheckCircle2 className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums"><AnimatedNumber value={metrics.qualifiedProspects ?? 0} /></div>
            <p className="mt-1 text-xs text-muted-foreground">{metrics.leadsImported ?? 0} imported to NOVA / ASE</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-border/80 bg-card p-3 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex flex-wrap rounded-lg bg-muted/60 p-1">
          {[
            { id: "prospects", label: `Prospects & Leads (${qualifications.length})` },
            { id: "companies", label: `Discovered Companies (${companies.length})` },
            { id: "runs", label: `Discovery Runs (${recentCampaigns.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "prospects" && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:flex-none">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={prospectQuery}
                onChange={(e) => setProspectQuery(e.target.value)}
                placeholder="Search company, email, country..."
                className="h-8 w-full pl-8 text-xs sm:w-60"
              />
            </div>
            <div className="inline-flex items-center gap-1 rounded-lg bg-muted/50 p-0.5">
              {[
                { id: "ALL", label: "All" },
                { id: "IMPORTED", label: "Imported" },
                { id: "QUALIFIED", label: "Qualified" },
                { id: "REVIEW", label: "Review" },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStatusFilter(st.id)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    statusFilter === st.id
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "companies" && (
          <div className="flex gap-2">
            <Input
              value={companyQuery}
              onChange={(e) => setCompanyQuery(e.target.value)}
              placeholder="Filter companies..."
              className="h-8 w-56 text-xs"
            />
            <Button variant="outline" size="sm" onClick={() => loadData(companyQuery)} className="h-8">
              Filter
            </Button>
          </div>
        )}
      </div>

      {loading ? (
        <Card className="border-border/80">
          <CardContent className="flex items-center gap-2.5 p-8 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin text-primary" />
            Loading lead discovery data...
          </CardContent>
        </Card>
      ) : activeTab === "prospects" ? (
        <div className="grid gap-3.5">
          {filteredQualifications.length === 0 ? (
            <Card className="border-border/80">
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                {qualifications.length === 0
                  ? "No qualified prospects yet. Adjust your criteria above and click Find & Import Leads."
                  : "No prospects match your current search or status filter."}
              </CardContent>
            </Card>
          ) : (
            filteredQualifications.map((q) => {
              const emailStatus = getEmailStatusBadge(q.email_verification_status);
              const isExpanded = Boolean(expandedIds[q.id]);
              const explanationText = String(q.explanation || "").trim();
              const hasLongExplanation = explanationText.length > 210;
              const hasRealContact =
                q.contact_name &&
                !String(q.contact_name).toLowerCase().endsWith(" contact");

              return (
                <Card
                  key={q.id}
                  className="overflow-hidden border-border/80 bg-card shadow-xs transition-all hover:border-primary/35 hover:shadow-sm"
                >
                  <CardContent className="space-y-3.5 p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex min-w-0 items-start gap-3.5">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-xs font-bold tracking-tight text-primary">
                          {getInitials(q.company_name)}
                        </div>
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-semibold leading-snug text-foreground">
                              {q.company_name}
                            </h3>
                            {q.company_domain && (
                              <a
                                href={q.company_website || `https://${q.company_domain}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                              >
                                <Globe className="size-3" />
                                {q.company_domain}
                              </a>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                            {q.company_industry && (
                              <span className="inline-flex items-center gap-1">
                                <Building2 className="size-3.5 text-muted-foreground/80" />
                                {q.company_industry}
                              </span>
                            )}
                            {q.company_country && (
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="size-3.5 text-muted-foreground/80" />
                                {q.company_country}
                              </span>
                            )}
                            {q.company_size && <span>Size: {q.company_size}</span>}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold tabular-nums ${getScoreBadgeClass(
                            q.score
                          )}`}
                        >
                          Score {q.score}/100
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${getQualificationStatusClass(
                            q.status
                          )}`}
                        >
                          {q.status}
                        </span>
                        {q.nova_lead_id ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => navigate(`/ase/leads/${q.nova_lead_id}`)}
                            className="h-8 rounded-lg border-border/90 font-medium hover:border-primary/50 hover:bg-primary/5"
                          >
                            View Lead #{q.nova_lead_id}
                            <ArrowRight className="ml-1.5 size-3.5" />
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            disabled={importingId === q.id || !q.contact_email}
                            onClick={() => handleManualImport(q.id)}
                            className="h-8 rounded-lg"
                          >
                            {importingId === q.id ? (
                              <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                            ) : (
                              <Send className="mr-1.5 size-3.5" />
                            )}
                            {q.contact_email ? "Import to NOVA" : "No Email Found"}
                          </Button>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border/70 bg-muted/30 px-3 py-2 text-xs">
                      <div className="inline-flex items-center gap-1.5 font-medium text-foreground">
                        <User className="size-3.5 text-primary" />
                        <span>{hasRealContact ? q.contact_name : "Company Contact"}</span>
                        {q.contact_title && q.contact_title !== "Company Contact" && (
                          <span className="rounded bg-background px-1.5 py-0.5 text-[11px] font-normal text-muted-foreground border border-border/70">
                            {q.contact_title}
                          </span>
                        )}
                      </div>

                      {q.contact_email && (
                        <>
                          <span className="text-border">|</span>
                          <div className="inline-flex flex-wrap items-center gap-1.5">
                            <Mail className="size-3.5 text-muted-foreground" />
                            <span className="font-medium text-foreground">{q.contact_email}</span>
                            <span
                              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${emailStatus.className}`}
                            >
                              {emailStatus.label}
                            </span>
                          </div>
                        </>
                      )}

                      {q.contact_phone && (
                        <>
                          <span className="text-border">|</span>
                          <div className="inline-flex items-center gap-1.5 text-foreground">
                            <Phone className="size-3.5 text-muted-foreground" />
                            <span>{q.contact_phone}</span>
                          </div>
                        </>
                      )}
                    </div>

                    {explanationText && (
                      <div className="rounded-lg border border-border/60 bg-background/70 px-3.5 py-2.5">
                        <p
                          className={`text-xs leading-relaxed text-foreground/80 ${
                            !isExpanded && hasLongExplanation ? "line-clamp-2" : ""
                          }`}
                        >
                          {explanationText}
                        </p>
                        {hasLongExplanation && (
                          <button
                            type="button"
                            onClick={() => toggleExpanded(q.id)}
                            className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
                          >
                            {isExpanded ? (
                              <>
                                Show less <ChevronUp className="size-3.5" />
                              </>
                            ) : (
                              <>
                                Read full qualification notes <ChevronDown className="size-3.5" />
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    )}

                    {Array.isArray(q.missing_info) && q.missing_info.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700">
                          <AlertCircle className="size-3.5" />
                          Missing:
                        </span>
                        {q.missing_info.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800"
                          >
                            {cleanMissingLabel(item)}
                          </span>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      ) : activeTab === "companies" ? (
        <div className="grid gap-3">
          {companies.length === 0 ? (
            <Card className="border-border/80">
              <CardContent className="p-8 text-center text-sm text-muted-foreground">No companies discovered yet.</CardContent>
            </Card>
          ) : (
            companies.map((c) => (
              <Card key={c.id} className="border-border/80 bg-card shadow-xs transition-all hover:border-primary/30">
                <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-xs font-bold text-primary">
                      {getInitials(c.name)}
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-foreground">{formatCampaignNameIst(c.name)}</span>
                        {c.domain && <Badge variant="outline">{c.domain}</Badge>}
                        <Badge variant="secondary">{c.profile_status}</Badge>
                        <Badge variant="outline" className="uppercase text-[10px]">
                          {c.source}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {[c.industry, c.city, c.country].filter(Boolean).join(" · ") || "No industry or location details"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {c.website && (
                      <Button asChild size="sm" variant="outline" className="h-8 rounded-lg">
                        <a href={c.website} target="_blank" rel="noreferrer">
                          Website <ExternalLink className="ml-1.5 size-3" />
                        </a>
                      </Button>
                    )}
                    {c.source_url && (
                      <Button asChild size="sm" variant="ghost" className="h-8 rounded-lg text-muted-foreground">
                        <a href={c.source_url} target="_blank" rel="noreferrer">
                          Source <ExternalLink className="ml-1.5 size-3" />
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      ) : (
        <div className="grid gap-3">
          {recentCampaigns.length === 0 ? (
            <Card className="border-border/80">
              <CardContent className="p-8 text-center text-sm text-muted-foreground">No discovery runs started yet.</CardContent>
            </Card>
          ) : (
            recentCampaigns.map((c) => (
              <Card key={c.id} className="border-border/80 bg-card shadow-xs">
                <CardContent className="flex flex-col gap-3 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-foreground">{formatCampaignNameIst(c.name)}</span>
                      <Badge variant={c.status === "COMPLETED" ? "default" : "secondary"}>{c.status}</Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(c.discovery_providers || []).map((p) => (
                        <Badge key={p} variant="outline" className="uppercase text-[10px]">
                          {p}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {[
                      { label: "Discovered", val: c.stats?.companies_discovered ?? 0 },
                      { label: "Profiled", val: c.stats?.companies_profiled ?? 0 },
                      { label: "Contacts", val: c.stats?.contacts_found ?? 0 },
                      { label: "Qualified", val: c.stats?.qualified_count ?? 0 },
                      { label: "Imported", val: c.stats?.leads_imported ?? 0 },
                    ].map((stat) => (
                      <span
                        key={stat.label}
                        className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-muted/40 px-2.5 py-1 text-muted-foreground"
                      >
                        <span>{stat.label}</span>
                        <strong className="font-semibold tabular-nums text-foreground">{stat.val}</strong>
                      </span>
                    ))}
                  </div>
                  {c.last_error && <div className="text-xs font-medium text-destructive">{c.last_error}</div>}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
}
