import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Phone,
  Mail,
  Clock,
  Activity,
  Calendar,
  Building2,
  MapPin,
  Send,
  Sparkles,
  LayoutGrid,
  FileText,
  CheckSquare,
  Paperclip,
  Link2,
  User,
  Users,
  Briefcase,
  ExternalLink,
  ChevronDown,
  RefreshCw,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { useToast } from "../../components/ui/toast";
import { aseService } from "../../services/ase.service";
import { useAuth } from "../../lib/AuthContext";
import { useSocket } from "../../context/SocketContext";
import UnifiedInteractionTimeline from "../../components/ase/UnifiedInteractionTimeline";
import AiGeneratedEmailCard from "../../components/ase/AiGeneratedEmailCard";
import LeadFollowUpSequenceCard from "../../components/ase/LeadFollowUpSequenceCard";
import AssignedRepDropdown from "../../components/ase/AssignedRepDropdown";
import NextBestActionCard from "../../components/ase/NextBestActionCard";
import { ClickToCallButton } from "../../components/ase/ClickToCallButton";
import { AutonomousCallButton } from "../../components/ase/AutonomousCallButton";
import LeadCadenceCard from "../../components/ase/LeadCadenceCard";
import LeadMeetingCard from "../../components/ase/LeadMeetingCard";
import { companyResearchView } from "../../lib/companyResearchView";
import {
  normalizeLeadDetailTab,
  shouldRefreshFollowUpPause,
  shouldRefreshLeadOutreach,
} from "../../lib/leadOutreachSync.mjs";

const BRAIN_EVENT_TYPES = new Set([
  "NOVA_BRAIN_DECISION",
  "DECISION_EVALUATED",
  "ORCHESTRATOR_DECISION",
]);

function consentStatus(consent) {
  const status = String(consent?.status || "UNKNOWN").toUpperCase();
  if (status === "GRANTED" || status === "DENIED") return status;
  return "UNKNOWN";
}

function ConsentChip({ label, consent }) {
  const status = consentStatus(consent);
  const tone =
    status === "GRANTED"
      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
      : status === "DENIED"
        ? "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400"
        : "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300";
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide ${tone}`}>
      {label} {status}
    </span>
  );
}

function EmailVerificationChip({ status }) {
  const norm = String(status || "").toLowerCase().trim();
  if (!norm || norm === "unknown") return null;
  if (norm === "verified" || norm === "deliverable") {
    return (
      <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
        Verified
      </span>
    );
  }
  if (norm === "catch_all") {
    return (
      <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300">
        Catch-All
      </span>
    );
  }
  if (norm === "invalid") {
    return (
      <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400">
        Invalid
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
      Risky
    </span>
  );
}

function PhoneVerificationChip({ phone, validation, status }) {
  if (!phone) return null;
  const v = String(validation || "").toUpperCase();
  const s = String(status || "").toLowerCase();
  const isVerified = v === "VALID" || s.startsWith("verified") || s === "company_main" || String(phone).trim().startsWith("+");
  if (!isVerified) return null;
  return (
    <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
      Verified
    </span>
  );
}

export default function AseLeadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { socket } = useSocket();
  const { success, error: toastError } = useToast();
  const [data, setData] = useState(null);
  const [brainDecision, setBrainDecision] = useState(null);
  const [teamReps, setTeamReps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [activeTab, setActiveTab] = useState(() => normalizeLeadDetailTab(searchParams.get("tab")));
  const [refreshTick, setRefreshTick] = useState(0);
  const [loadError, setLoadError] = useState(null);
  const [refreshingResearch, setRefreshingResearch] = useState(false);
  const retriedResearchFor = useRef(null);

  const toastedLoadErrorFor = useRef(null);

  const fetchLead = useCallback(async (isInitial = false) => {
    if (!id) return;
    if (isInitial) {
      setLoading(true);
    }
    try {
      const res = await aseService.getLead(id);
      setData(res);
      setLoadError(null);
      toastedLoadErrorFor.current = null;
      aseService.getLeadDecision(id).then((dRes) => setBrainDecision(dRes?.decision || null)).catch(() => { });
    } catch (err) {
      if (isInitial) {
        const message = err.message || "Could not load lead detail";
        setLoadError(message);
        if (toastedLoadErrorFor.current !== String(id)) {
          toastedLoadErrorFor.current = String(id);
          toastError("Error", message);
        }
      }
    } finally {
      setLoading(false);
    }
  }, [id, toastError]);

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam) {
      setActiveTab(normalizeLeadDetailTab(tabParam));
    }
  }, [searchParams]);

  const handleOutreachUpdated = useCallback(async () => {
    setRefreshTick((n) => n + 1);
    await fetchLead(false);
  }, [fetchLead]);

  useEffect(() => {
    toastedLoadErrorFor.current = null;
    fetchLead(true);
    aseService.getTeamReps().then(setTeamReps).catch(() => { });
  }, [id]);

  useEffect(() => {
    if (!id) return undefined;
    const writing = data?.lead?.metadata?.outreach_status === "writing"
      && !data?.lead?.metadata?.outreach_email?.subject;
    const timer = setInterval(() => {
      fetchLead(false);
    }, writing ? 3000 : 8000);
    return () => clearInterval(timer);
  }, [id, fetchLead, data?.lead?.metadata?.outreach_status, data?.lead?.metadata?.outreach_email?.subject]);

  useEffect(() => {
    if (!socket || !id) return undefined;
    const onLeadEvent = (envelope) => {
      const leadId = envelope?.lead_id ?? envelope?.leadId ?? envelope?.payload?.lead_id;
      const matchesLead = leadId != null && String(leadId) === String(id);
      if (leadId != null && !matchesLead) return;
      const type = String(envelope?.event_type || envelope?.eventType || "").toUpperCase();
      const shouldSyncOutreach = shouldRefreshLeadOutreach(envelope, id);
      if (
        shouldSyncOutreach
        || BRAIN_EVENT_TYPES.has(type)
        || type.includes("DECISION")
        || type === "ACTIONCOMPLETED"
        || type === "ACTIONDISPATCHED"
        || type === "CHANNELOUTCOMERECEIVED"
        || type === "EMAIL_OPENED"
        || type === "EMAILOPENED"
        || type.includes("RESEARCH")
        || type.includes("EMAIL_DRAFT")
        || type.includes("PERSONALIZATION")
      ) {
        if (shouldSyncOutreach) {
          setRefreshTick((n) => n + 1);
        }
        fetchLead(false);
      }
    };
    const onFollowUpPaused = (payload) => {
      if (shouldRefreshFollowUpPause(payload, id)) {
        setRefreshTick((n) => n + 1);
        fetchLead(false);
      }
    };
    const refreshSoft = () => {
      setRefreshTick((n) => n + 1);
      fetchLead(false);
    };
    socket.on("ase:lead_event", onLeadEvent);
    socket.on("followup:paused", onFollowUpPaused);
    socket.on("company_research_started", refreshSoft);
    socket.on("company_research_completed", refreshSoft);
    socket.on("company_research_failed", refreshSoft);
    socket.on("email_personalization_started", refreshSoft);
    socket.on("email_personalization_completed", refreshSoft);
    return () => {
      socket.off("ase:lead_event", onLeadEvent);
      socket.off("followup:paused", onFollowUpPaused);
      socket.off("company_research_started", refreshSoft);
      socket.off("company_research_completed", refreshSoft);
      socket.off("company_research_failed", refreshSoft);
      socket.off("email_personalization_started", refreshSoft);
      socket.off("email_personalization_completed", refreshSoft);
    };
  }, [socket, id, fetchLead]);

  const refreshResearch = useCallback(async () => {
    if (!id || refreshingResearch) return;
    setRefreshingResearch(true);
    try {
      await aseService.refreshIntelligence(id);
      await fetchLead(false);
    } catch (err) {
      toastError("Research", err.message || "Could not refresh company intelligence");
    } finally {
      setRefreshingResearch(false);
    }
  }, [id, refreshingResearch, fetchLead, toastError]);

  useEffect(() => {
    const view = companyResearchView(data?.lead?.metadata?.company_research);
    if (!id || !view?.ungrounded || retriedResearchFor.current === String(id)) return undefined;
    retriedResearchFor.current = String(id);
    refreshResearch();
    return undefined;
  }, [id, data?.lead?.metadata?.company_research, refreshResearch]);

  const handleStateChange = async (newStatus) => {
    try {
      setUpdating(true);
      await aseService.updateLead(id, { status: newStatus });
      success("State Updated", `Lead transitioned to ${newStatus}`);
      setRefreshTick((n) => n + 1);
      fetchLead();
    } catch (err) {
      toastError("Error", err.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleRepAssign = async (repId) => {
    try {
      setUpdating(true);
      await aseService.updateLead(id, { assigned_rep_id: repId });
      const repObj = teamReps.find((r) => r.id === repId);
      success("Rep Assigned", repObj ? `Assigned to ${repObj.fullName}` : "Lead marked as Unassigned");
      fetchLead();
    } catch (err) {
      toastError("Error", err.message || "Failed to update assigned rep");
    } finally {
      setUpdating(false);
    }
  };

  const handleDncToggle = async () => {
    if (!data?.lead) return;
    const nextVal = !data.lead.do_not_contact;
    try {
      setUpdating(true);
      await aseService.updateLead(id, {
        do_not_contact: nextVal ? 1 : 0,
        status: nextVal ? "SUPPRESSED_DNC" : "CONTACTED",
      });
      success("Updated", nextVal ? "Lead marked DNC" : "Lead removed from DNC");
      setRefreshTick((n) => n + 1);
      fetchLead();
    } catch (err) {
      toastError("Error", err.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleHoldCadence = async () => {
    success("On hold", "Automated email and calls are paused until you click Unhold.");
    setRefreshTick((n) => n + 1);
    await fetchLead();
  };

  const handleUnholdCadence = async () => {
    success("Hold cleared", "This lead is active again. ASE will not send a duplicate of a completed action.");
    setRefreshTick((n) => n + 1);
    await fetchLead();
  };

  const getInitials = (name) => {
    if (!name) return "LD";
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  };

  if (!data?.lead && loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Activity className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  const { lead, timeline = [] } = data || {};
  const researchView = companyResearchView(lead?.metadata?.company_research);
  if (!lead) {
    return (
      <div className="p-8 text-center text-muted-foreground border border-dashed rounded-xl bg-card">
        <p className="text-sm font-semibold">{loadError || "This lead could not be loaded."}</p>
        <Link to="/ase/leads" className="mt-3 inline-block text-xs text-primary hover:underline">
          Back to leads
        </Link>
      </div>
    );
  }

  const initials = getInitials(lead.name);
  const metaCity = lead.metadata?.company_city ? String(lead.metadata.company_city).replace(/\b\w/g, (c) => c.toUpperCase()) : "";
  const metaCountry = (lead.metadata?.company_country || lead.segment_attributes?.country)
    ? String(lead.metadata?.company_country || lead.segment_attributes?.country).replace(/\b\w/g, (c) => c.toUpperCase())
    : "";
  const locationText =
    lead.location
    || (lead.city ? `${lead.city}${lead.state ? `, ${lead.state}` : ""}` : "")
    || [metaCity, metaCountry].filter(Boolean).join(", ")
    || "—";
  const companyLink = lead.company_domain || lead.metadata?.company_website || lead.metadata?.company_domain || "";
  const jobTitleText = lead.job_title || lead.metadata?.contact_job_title || lead.segment_attributes?.jobTitle || `P-${lead.priority || 50}`;

  const tabs = [
    { id: "overview", label: "Overview", icon: LayoutGrid },
    { id: "timeline", label: "Interaction Timeline", icon: Clock },
    { id: "sequence", label: "Follow-Up Sequence", icon: Send },
    { id: "cadence", label: "Cadence", icon: Phone },
    { id: "email", label: "Email", icon: Mail },
    { id: "meeting", label: "Handoff & Meeting", icon: Calendar },
    { id: "insights", label: "AI Insights", icon: Sparkles },
  ];

  return (
    <div className="flex flex-col gap-4 w-full min-w-0">
      <div className="rounded-2xl border border-gray-200/90 dark:border-border bg-white dark:bg-card px-6 py-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 w-full">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-12 h-12 rounded-full bg-[#e0e2fd] text-[#4338ca] font-semibold flex items-center justify-center text-base shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-[22px] leading-tight font-bold tracking-tight text-gray-900 dark:text-foreground">
                {lead.name}
              </h1>
              <span className="inline-flex items-center rounded-full bg-[#dcfce7] dark:bg-emerald-950/40 px-3 py-0.5 text-xs font-medium text-[#15803d] dark:text-emerald-400">
                {lead.status === "INTERESTED" ? "Interested" : lead.status?.replace(/_/g, " ")?.toLowerCase()?.replace(/^\w/, (c) => c.toUpperCase())}
              </span>
              {!["CLOSED_WON", "CLOSED_LOST", "CLOSED_UNQUALIFIED", "SUPPRESSED_DNC"].includes(String(lead.status || "").toUpperCase()) && (
                <span className="inline-flex items-center rounded-full bg-[#f1f3f5] dark:bg-muted px-3 py-0.5 text-xs font-medium text-[#4b5563] dark:text-muted-foreground">
                  Active
                </span>
              )}
              <span className="inline-flex items-center rounded-full bg-[#f1f3f5] dark:bg-muted px-3 py-0.5 text-xs font-medium text-[#4b5563] dark:text-muted-foreground">
                Priority {lead.priority ?? "—"}
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-x-5 gap-y-1 text-sm text-gray-600 dark:text-muted-foreground flex-wrap">
              {lead.company && <span className="font-normal">{lead.company}</span>}
              {lead.email && (
                <a href={`mailto:${lead.email}`} className="hover:text-gray-900 dark:hover:text-foreground">
                  {lead.email}
                </a>
              )}
              {lead.phone && (
                <a href={`tel:${lead.phone}`} className="hover:text-gray-900 dark:hover:text-foreground">
                  {lead.phone}
                </a>
              )}
              {locationText && <span>{locationText}</span>}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap lg:flex-nowrap shrink-0">
          {lead.phone && (
            <>
              <ClickToCallButton lead={lead} disabled={updating} />
              <AutonomousCallButton lead={lead} variant="header" disabled={updating} onStarted={handleOutreachUpdated} />
            </>
          )}
          <div className="inline-flex rounded-xl border border-gray-200 dark:border-border bg-white dark:bg-card overflow-hidden shadow-xs divide-x divide-gray-200 dark:divide-border">
            <button
              type="button"
              disabled={updating}
              onClick={() => handleStateChange("INTERESTED")}
              className="h-10 px-4 text-sm font-medium text-gray-700 dark:text-foreground hover:bg-gray-50 dark:hover:bg-muted/50 transition-colors"
            >
              Interested
            </button>
            <button
              type="button"
              disabled={updating}
              onClick={() => handleStateChange("CLOSED_WON")}
              className="h-10 px-4 text-sm font-medium text-gray-700 dark:text-foreground hover:bg-gray-50 dark:hover:bg-muted/50 transition-colors"
            >
              Won
            </button>
            <button
              type="button"
              disabled={updating}
              onClick={() => handleStateChange("CLOSED_LOST")}
              className="h-10 px-4 text-sm font-medium text-[#ef4444] hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
            >
              Lost
            </button>
          </div>
        </div>
      </div>

      <NextBestActionCard
        lead={lead}
        brainDecision={brainDecision}
        timeline={timeline}
        operatingMode={data?.operatingMode}
        pendingApproval={data?.pendingApproval}
        nbaFromApi={data?.nba}
        updating={updating}
        onBusy={setUpdating}
        onHold={handleHoldCadence}
        onUnhold={handleUnholdCadence}
        onPreview={() => setActiveTab("email")}
        onExecuted={async () => {
          success(
            data?.operatingMode === "AI_RECOMMENDED" ? "Approved" : "Action Executed",
            data?.operatingMode === "AI_RECOMMENDED"
              ? "Approved action is running now."
              : "Next action has been executed."
          );
          setRefreshTick((n) => n + 1);
          await fetchLead();
        }}
        onOpenCallbacks={() => navigate("/ase/callbacks")}
        onChooseAnother={() => setActiveTab("insights")}
        onError={(err) => toastError("Couldn't update", err.message || "Please try again.")}
      />

      <div className="border-b border-border/70 flex items-center gap-1 overflow-x-auto no-scrollbar w-full">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${isActive
                ? "border-violet-600 text-violet-600 dark:text-violet-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "overview" && (
        <div className="space-y-5 w-full">
          <div className="space-y-0.5">
            <h2 className="text-lg font-bold tracking-tight text-foreground">Lead Overview</h2>
            <p className="text-xs text-muted-foreground">Key information and current status</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 w-full overflow-visible">
            <div className="rounded-2xl border border-border/80 bg-card p-3.5 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-orange-500/10 dark:bg-orange-950/40 text-orange-500 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-medium text-muted-foreground block">Email</span>
                  <span className="text-xs font-bold text-foreground truncate block">{lead.email}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap justify-end shrink-0">
                <EmailVerificationChip status={lead.metadata?.email_verification_status} />
                <ConsentChip label="Consent" consent={lead.email_consent} />
              </div>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-3.5 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-blue-500/10 dark:bg-blue-950/40 text-blue-500 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-medium text-muted-foreground block">Company</span>
                  <span className="text-xs font-bold text-foreground truncate block">{lead.company || "—"}</span>
                </div>
              </div>
              {companyLink ? (
                <a
                  href={companyLink.startsWith("http") ? companyLink : `https://${companyLink}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground p-1.5 rounded-lg hover:bg-muted/50 transition-colors shrink-0"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  className="text-muted-foreground hover:text-foreground p-1.5 rounded-lg hover:bg-muted/50 transition-colors shrink-0"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-3.5 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-blue-500/10 dark:bg-blue-950/40 text-blue-500 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-medium text-muted-foreground block">Phone</span>
                  <span className="text-xs font-bold text-foreground font-mono block">{lead.phone || "—"}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap justify-end shrink-0">
                <PhoneVerificationChip phone={lead.phone} validation={lead.phone_validation} status={lead.metadata?.phone_status} />
                <ConsentChip label="Voice" consent={lead.voice_consent} />
              </div>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-3.5 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-rose-500/10 dark:bg-rose-950/40 text-rose-500 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-medium text-muted-foreground block">Location</span>
                  <span className="text-xs font-bold text-foreground truncate block">{locationText}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-3.5 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-purple-500/10 dark:bg-purple-950/40 text-purple-500 flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-medium text-muted-foreground block">Job Title</span>
                  <span className="text-xs font-bold text-foreground truncate block">{jobTitleText}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-3.5 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-purple-500/10 dark:bg-purple-950/40 text-purple-500 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-medium text-muted-foreground block">Lead Status</span>
                </div>
              </div>
              <div className="relative">
                <select
                  value={lead.status}
                  onChange={(e) => handleStateChange(e.target.value)}
                  disabled={updating}
                  className="appearance-none bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800/60 rounded-full pl-6 pr-8 py-1.5 text-xs font-bold cursor-pointer focus:outline-none shadow-2xs"
                >
                  <option value="NEW">New</option>
                  <option value="QUEUED">Queued</option>
                  <option value="CONTACTED">Contacted</option>
                  <option value="ENGAGED">Engaged</option>
                  <option value="INTERESTED">Interested</option>
                  <option value="CALLBACK_SCHEDULED">Callback scheduled</option>
                  <option value="NO_RESPONSE">No response</option>
                  <option value="SUPPRESSED_DNC">Do not contact</option>
                  <option value="CLOSED_WON">Closed Won</option>
                  <option value="CLOSED_LOST">Closed Lost</option>
                </select>
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-500 pointer-events-none" />
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 pointer-events-none" />
              </div>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-3.5 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 dark:bg-emerald-950/40 text-emerald-500 flex items-center justify-center shrink-0">
                  <Link2 className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-medium text-muted-foreground block">Source</span>
                  <span className="text-xs font-bold text-foreground uppercase tracking-wider block">{lead.source || "CSV_IMPORT"}</span>
                </div>
              </div>
            </div>

            <div className="relative z-20 rounded-2xl border border-border/80 bg-card p-3.5 flex items-center justify-between shadow-2xs overflow-visible">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 dark:bg-amber-950/40 text-amber-500 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-medium text-muted-foreground block">Assigned Rep</span>
                </div>
              </div>
              <AssignedRepDropdown
                value={lead.assigned_rep_id}
                reps={teamReps}
                onChange={handleRepAssign}
                disabled={updating}
              />
            </div>
          </div>

          <LeadCadenceCard lead={lead} refreshKey={refreshTick} onUpdated={handleOutreachUpdated} />

          <LeadMeetingCard lead={lead} />

          <UnifiedInteractionTimeline timeline={timeline} lead={lead} />
        </div>
      )}

      {activeTab === "cadence" && (
        <div className="w-full">
          <LeadCadenceCard lead={lead} refreshKey={refreshTick} onUpdated={handleOutreachUpdated} />
        </div>
      )}

      {activeTab === "meeting" && (
        <div className="w-full">
          <LeadMeetingCard lead={lead} />
        </div>
      )}

      {activeTab === "timeline" && (
        <div className="w-full">
          <UnifiedInteractionTimeline timeline={timeline} lead={lead} />
        </div>
      )}

      {activeTab === "sequence" && (
        <div className="w-full">
          <LeadFollowUpSequenceCard lead={lead} refreshKey={refreshTick} onUpdated={handleOutreachUpdated} />
        </div>
      )}

      {activeTab === "email" && (
        <div className="w-full">
          <AiGeneratedEmailCard lead={lead} onLeadUpdated={handleOutreachUpdated} />
        </div>
      )}

      {activeTab === "insights" && (
        <div className="w-full space-y-6">
          {researchView ? (
            <Card className="border-primary/30 bg-primary/5 w-full">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base flex items-center gap-2 text-primary">
                    <Sparkles className="w-4 h-4 text-primary" />
                    AI Company Intelligence
                  </CardTitle>
                  <div className="flex items-center gap-1.5">
                    {researchView.qualityStatus && (
                      <Badge variant="outline" className="text-[10px] font-mono">
                        {researchView.qualityStatus}
                      </Badge>
                    )}
                    <Badge variant="outline" className="text-[10px] font-mono">
                      {researchView.source || "ai_analyzed"}
                    </Badge>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-7 px-2 text-[10px]"
                      disabled={refreshingResearch}
                      onClick={refreshResearch}
                    >
                      <RefreshCw className={`w-3 h-3 mr-1 ${refreshingResearch ? "animate-spin" : ""}`} />
                      Retry
                    </Button>
                  </div>
                </div>
                <CardDescription className="text-xs">
                  Target organization researched prior to email drafting & dispatch.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                {researchView.domain && (
                  <div>
                    <span className="font-semibold text-muted-foreground block text-[11px]">Resolved Domain</span>
                    <p className="mt-0.5 text-foreground/90">{researchView.domain}</p>
                  </div>
                )}
                {(researchView.ungrounded || lead.metadata.company_research.qualityStatus === "INSUFFICIENT_EVIDENCE") && (
                  <p className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-2 text-amber-800">
                    No verified public website yet. Personalized claims are withheld from calls and email until a source is found.
                  </p>
                )}
                <div>
                  <span className="font-semibold text-muted-foreground block text-[11px]">Executive Summary</span>
                  <p className="mt-0.5 text-foreground/90">{researchView.summary || "No verified company summary is available."}</p>
                </div>
                {researchView.inference && (
                  <div>
                    <span className="font-semibold text-muted-foreground block text-[11px]">Unverified inference (not used in outreach)</span>
                    <p className="mt-0.5 text-foreground/90">{researchView.inference}</p>
                  </div>
                )}
                {researchView.coreServices && (
                  <div>
                    <span className="font-semibold text-muted-foreground block text-[11px]">Core Offerings & Solutions</span>
                    <p className="mt-0.5 text-foreground/90">{researchView.coreServices}</p>
                  </div>
                )}
                {researchView.targetAudience && (
                  <div>
                    <span className="font-semibold text-muted-foreground block text-[11px]">Target Market</span>
                    <p className="mt-0.5 text-foreground/90">{researchView.targetAudience}</p>
                  </div>
                )}
                {researchView.growthOpportunity && (
                  <div className="rounded-md p-2.5 bg-background/60 border border-primary/20">
                    <span className="font-semibold text-primary block text-[11px]">Autonomous Outreach Hook</span>
                    <p className="mt-0.5 text-foreground">{researchView.growthOpportunity}</p>
                  </div>
                )}
                {researchView.sources.length > 0 && (
                  <div>
                    <span className="font-semibold text-muted-foreground block text-[11px]">Evidence Sources</span>
                    <ul className="mt-1 space-y-1">
                      {researchView.sources.map((source) => (
                        <li key={source.url}>
                          <a href={source.url} target="_blank" rel="noreferrer" className="text-primary underline-offset-2 hover:underline">
                            {source.title || source.url}
                          </a>
                          {source.retrievedAt && (
                            <span className="ml-1.5 text-[10px] text-muted-foreground">
                              retrieved {new Date(source.retrievedAt).toLocaleString()}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="p-8 text-center text-muted-foreground border border-dashed rounded-xl bg-card">
              No company intelligence records generated yet for this prospect.
            </div>
          )}
        </div>
      )}

      {(activeTab === "notes" || activeTab === "tasks" || activeTab === "meetings" || activeTab === "files") && (
        <div className="p-12 text-center text-muted-foreground border border-dashed rounded-2xl bg-card">
          <p className="text-sm font-semibold capitalize">No {activeTab} yet</p>
          <p className="text-xs text-muted-foreground mt-1">Items added to {activeTab} will appear here.</p>
        </div>
      )}
    </div>
  );
}
