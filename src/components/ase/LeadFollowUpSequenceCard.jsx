import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  CalendarClock,
  CheckCircle2,
  Clock,
  AlertCircle,
  Play,
  Pause,
  StopCircle,
  Eye,
  RotateCcw,
  Video,
  MessageSquare,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Send,
  AlertTriangle,
  Info,
  Phone,
  Mail,
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../ui/dialog";
import { useToast } from "../ui/toast";
import { useSocket } from "../../context/SocketContext";
import { followUpService } from "../../services/followUp.service";
import { cadenceApi } from "../../lib/api";
import { STEP_STATUS_META, formatDue, humanize } from "../../lib/cadence";
import {
  buildFollowUpDisplayState,
  shouldRefreshFollowUpPause,
  shouldRefreshLeadOutreach,
} from "../../lib/leadOutreachSync.mjs";
import { CadenceEnrollDialog } from "./CadenceEnrollDialog";

function formatFollowUpDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    month: "long",
    day: "numeric",
  });
}

const STEP_DEFINITIONS = [
  {
    step: 1,
    offset: "Day 2",
    title: "Helpful in-thread follow-up",
    description: "Reply in existing thread with thoughtful problem inquiry. No calendar link.",
    mode: "REPLY_THREAD",
    icon: MessageSquare,
  },
  {
    step: 2,
    offset: "Day 7",
    title: "Insight & practical benchmark",
    description: "New thread sharing a relevant case study or practical recommendation.",
    mode: "NEW_THREAD",
    icon: Sparkles,
  },
  {
    step: 3,
    offset: "Day 14",
    title: "Addressing objections",
    description: "Address bandwidth & implementation questions with helpful resources.",
    mode: "NEW_THREAD",
    icon: ShieldCheck,
  },
  {
    step: 4,
    offset: "Day 28",
    title: "Personalized video concept",
    description: "Custom video concept with observation, recommendation, and script.",
    mode: "NEW_THREAD",
    icon: Video,
  },
  {
    step: 5,
    offset: "Day 42",
    title: "Polite final check-in",
    description: "Courteous breakup note asking to revisit later, then conclude sequence.",
    mode: "REPLY_THREAD",
    icon: Send,
  },
];

const CADENCE_PAUSABLE = new Set(["ACTIVE", "NEEDS_REVIEW"]);
const CADENCE_RESUMABLE = new Set(["PAUSED", "NEEDS_REVIEW", "HANDOFF", "CALLBACK", "REPLIED"]);

function cadenceActionLabel(action) {
  const act = String(action || "").toUpperCase();
  if (act === "CALL") return "Call";
  if (act === "EMAIL") return "Email";
  if (act === "HUMAN_REVIEW") return "Review";
  if (act === "CLOSE") return "Close";
  return humanize(act);
}

function getCadenceStepBadge(status, channelState) {
  const st = String(status || "").toUpperCase();
  if (st === "DONE") {
    return (
      <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 text-[9px]">
        {channelState === "SENT" ? "Delivered" : "Done"}
      </Badge>
    );
  }
  if (st === "SCHEDULED") {
    return <Badge variant="outline" className="text-blue-500 border-blue-500/30 text-[9px]">Scheduled</Badge>;
  }
  if (st === "EXECUTING" || st === "AWAITING_OUTCOME" || st === "PENDING_APPROVAL") {
    return (
      <Badge className="bg-amber-500/15 text-amber-600 border-amber-500/30 text-[9px]">
        {STEP_STATUS_META[st] || humanize(st)}
      </Badge>
    );
  }
  if (st === "FAILED") {
    return <Badge variant="destructive" className="text-[9px]">Failed</Badge>;
  }
  if (st === "SKIPPED" || st === "CANCELLED") {
    return <Badge variant="outline" className="text-slate-400 border-slate-500/30 text-[9px]">{STEP_STATUS_META[st] || humanize(st)}</Badge>;
  }
  return <Badge variant="outline" className="text-slate-500 border-slate-400/30 text-[9px]">Upcoming</Badge>;
}

export default function LeadFollowUpSequenceCard({ lead, refreshKey = 0, onUpdated }) {
  const { success, error: toastError } = useToast();
  const { socket } = useSocket();
  const [journey, setJourney] = useState({ enrollments: [], tasks: [], cadence: null });
  const [loading, setLoading] = useState(true);
  const [previewTask, setPreviewTask] = useState(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [stopModalOpen, setStopModalOpen] = useState(false);
  const [stopReason, setStopReason] = useState("");
  const [cadenceEnrollOpen, setCadenceEnrollOpen] = useState(false);
  const didMountSyncRef = useRef(false);
  const leadId = lead?.id;

  const loadJourney = useCallback(async (isInitial = false) => {
    if (!leadId) return;
    try {
      if (isInitial) {
        setLoading(true);
      }
      const data = await followUpService.getLeadJourney(leadId);
      let next = data || { enrollments: [], tasks: [], cadence: null };
      if (next.cadence === undefined) {
        const cadRes = await cadenceApi.getLead(leadId).catch(() => null);
        next = { ...next, cadence: cadRes?.data || null };
      }
      setJourney(next);
    } catch (_) {
    } finally {
      if (isInitial) {
        setLoading(false);
      }
    }
  }, [leadId]);

  useEffect(() => {
    if (leadId) {
      loadJourney(true);
    }
  }, [leadId, loadJourney]);

  useEffect(() => {
    if (!leadId) return undefined;
    const timer = setInterval(() => {
      loadJourney(false);
    }, 8000);
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        loadJourney(false);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [leadId, loadJourney]);

  useEffect(() => {
    if (!didMountSyncRef.current) {
      didMountSyncRef.current = true;
      return;
    }
    loadJourney(false);
  }, [refreshKey, lead?.status, lead?.do_not_contact, lead?.metadata?.outreach_email?.sent_at, loadJourney]);

  useEffect(() => {
    if (!socket || !leadId) return undefined;
    const onLeadEvent = (envelope) => {
      if (shouldRefreshLeadOutreach(envelope, leadId)) {
        loadJourney(false);
      }
    };
    const onFollowUpPaused = (payload) => {
      if (shouldRefreshFollowUpPause(payload, leadId)) {
        loadJourney(false);
      }
    };
    socket.on("ase:lead_event", onLeadEvent);
    socket.on("followup:paused", onFollowUpPaused);
    return () => {
      socket.off("ase:lead_event", onLeadEvent);
      socket.off("followup:paused", onFollowUpPaused);
    };
  }, [socket, leadId, loadJourney]);

  const display = buildFollowUpDisplayState({
    lead,
    journey,
    cadence: journey?.cadence || null,
  });
  const isCadenceMode = display.mode === "cadence";
  const activeEnrollment = journey.enrollments?.find((e) => e.status === "ACTIVE" || e.status === "active") || journey.enrollments?.[0] || null;
  const tasks = journey.tasks || [];

  const completedStepsCount = isCadenceMode
    ? display.doneCount
    : tasks.filter((t) => t.status === "SENT").length;
  const remainingStepsCount = isCadenceMode
    ? display.remainingCount
    : Math.max(0, 5 - completedStepsCount);
  const nextScheduledTask = [...tasks]
    .filter((t) => t.status === "SCHEDULED" || t.status === "PENDING")
    .sort((a, b) => new Date(a.scheduled_at) - new Date(b.scheduled_at))[0];
  const lastExecutedTask = [...tasks].filter((t) => t.sent_at).sort((a, b) => new Date(b.sent_at) - new Date(a.sent_at))[0];

  const handleEnroll = async () => {
    if (!lead?.id) return;
    if (isCadenceMode) {
      setCadenceEnrollOpen(true);
      return;
    }
    try {
      setActionLoading(true);
      await followUpService.enrollLead(lead.id, {
        subject: lead.metadata?.outreach_email?.subject,
        research: lead.metadata?.company_research,
      });
      success("Lead Enrolled", "5-step date-wise follow-up sequence activated.");
      await loadJourney(false);
      if (onUpdated) onUpdated();
    } catch (err) {
      toastError("Enrollment Error", err.message || "Failed to enroll lead");
    } finally {
      setActionLoading(false);
    }
  };

  const handlePause = async () => {
    if (isCadenceMode) {
      try {
        setActionLoading(true);
        await cadenceApi.pause(lead.id, "Paused from follow-up sequence");
        success("Cadence Paused", "Future scheduled cadence steps safely paused.");
        await loadJourney(false);
        if (onUpdated) onUpdated();
      } catch (err) {
        toastError("Pause Error", err.message);
      } finally {
        setActionLoading(false);
      }
      return;
    }
    if (!activeEnrollment) return;
    try {
      setActionLoading(true);
      await followUpService.pauseAutomation({
        scope: "lead",
        id: activeEnrollment.id,
        reason: "Manually paused via lead card",
      });
      success("Sequence Paused", "Future scheduled touches safely deferred.");
      await loadJourney(false);
      if (onUpdated) onUpdated();
    } catch (err) {
      toastError("Pause Error", err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleResume = async () => {
    if (isCadenceMode) {
      try {
        setActionLoading(true);
        await cadenceApi.resume(lead.id, "Resumed from follow-up sequence");
        success("Cadence Resumed", "Smart cadence follow-up is now active.");
        await loadJourney(false);
        if (onUpdated) onUpdated();
      } catch (err) {
        toastError("Resume Error", err.message);
      } finally {
        setActionLoading(false);
      }
      return;
    }
    if (!activeEnrollment) return;
    try {
      setActionLoading(true);
      await followUpService.resumeAutomation({
        scope: "lead",
        id: activeEnrollment.id,
      });
      success("Sequence Resumed", "Automated sequence is now active.");
      await loadJourney(false);
      if (onUpdated) onUpdated();
    } catch (err) {
      toastError("Resume Error", err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmStop = async () => {
    if (isCadenceMode) {
      try {
        setActionLoading(true);
        await cadenceApi.stop(lead.id, stopReason || "Stopped from follow-up sequence");
        setStopModalOpen(false);
        success("Cadence Stopped", "Cadence follow-up sequence stopped.");
        await loadJourney(false);
        if (onUpdated) onUpdated();
      } catch (err) {
        toastError("Stop Error", err.message);
      } finally {
        setActionLoading(false);
      }
      return;
    }
    if (!activeEnrollment) return;
    try {
      setActionLoading(true);
      await followUpService.stopAutomation({
        scope: "lead",
        id: activeEnrollment.id,
        reason: stopReason || "Stopped by user via lead card",
      });
      setStopModalOpen(false);
      success("Sequence Stopped", "Follow-up sequence stopped. Audit records preserved.");
      await loadJourney(false);
      if (onUpdated) onUpdated();
    } catch (err) {
      toastError("Stop Error", err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleOpenCadencePreview = (item) => {
    if (!item?.draft) return;
    setPreviewTask({
      step_number: item.day ? `Day ${item.day}` : item.title,
      subject: item.draft.subject,
      body_text: item.draft.text,
    });
  };

  const handleOpenPreview = async (task) => {
    setPreviewTask(task);
    if (!task.body_text) {
      try {
        setPreviewLoading(true);
        const preview = await followUpService.previewTask(task.id);
        setPreviewTask({ ...task, ...preview });
      } catch (_) {
      } finally {
        setPreviewLoading(false);
      }
    }
  };

  const handleRetry = async (taskId) => {
    try {
      setActionLoading(true);
      await followUpService.retryTask(taskId);
      success("Task Queued", "Follow-up touch queued for immediate dispatch.");
      await loadJourney(false);
    } catch (err) {
      toastError("Retry Error", err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const isDncOrSuppressed = lead?.status === "dnc" || lead?.status === "unsubscribed" || lead?.status === "SUPPRESSED_DNC" || Boolean(lead?.do_not_contact) || lead?.is_unsubscribed === true;

  const getComputedStatus = () => {
    if (isDncOrSuppressed) return "Suppressed";
    if (isCadenceMode) {
      if (!display.enrollment) return "Pending Enrollment";
      const cst = String(display.enrollment.status || "").toUpperCase();
      if (cst === "ACTIVE") return "Active";
      if (cst === "PAUSED" || cst === "REPLIED" || cst === "NEEDS_REVIEW" || cst === "CALLBACK" || cst === "HANDOFF") return "Paused";
      if (cst === "COMPLETED") return "Completed";
      if (cst === "STOPPED") return "Stopped";
      return humanize(cst);
    }
    if (!activeEnrollment) return "Pending Enrollment";
    const st = activeEnrollment.status?.toLowerCase() || "";
    if (st === "active") return "Active";
    if (st.includes("paused") || st === "replied") return "Paused";
    if (st === "completed") return "Completed";
    if (st.includes("stopped") || st === "cancelled") return "Stopped";
    if (st === "failed") return "Failed";
    return activeEnrollment.status;
  };

  const computedStatus = getComputedStatus();

  const getStatusBadge = () => {
    switch (computedStatus) {
      case "Active":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]/60">
            <span className="w-2 h-2 rounded-full bg-[#10B981] inline-block shrink-0" />
            Active
          </span>
        );
      case "Pending Enrollment":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
            <span className="w-2 h-2 rounded-full bg-slate-400 inline-block shrink-0" />
            Pending Enrollment
          </span>
        );
      case "Paused":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-2 h-2 rounded-full bg-amber-500 inline-block shrink-0" />
            Paused
          </span>
        );
      case "Completed":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block shrink-0" />
            Completed
          </span>
        );
      case "Stopped":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">
            <span className="w-2 h-2 rounded-full bg-rose-500 inline-block shrink-0" />
            Stopped
          </span>
        );
      case "Suppressed":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">
            <span className="w-2 h-2 rounded-full bg-rose-500 inline-block shrink-0" />
            Suppressed (DNC)
          </span>
        );
      case "Failed":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200">
            <span className="w-2 h-2 rounded-full bg-rose-500 inline-block shrink-0" />
            Failed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
            {computedStatus}
          </span>
        );
    }
  };

  const getTaskStatusBadge = (taskStatus) => {
    switch (taskStatus) {
      case "SENT":
        return <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 text-[9px]">Delivered</Badge>;
      case "SCHEDULED":
        return <Badge variant="outline" className="text-blue-500 border-blue-500/30 text-[9px]">Scheduled</Badge>;
      case "PROCESSING":
        return <Badge className="bg-amber-500/15 text-amber-600 border-amber-500/30 text-[9px]">Sending...</Badge>;
      case "BLOCKED_REPLY":
        return <Badge className="bg-amber-500/15 text-amber-600 border-amber-500/30 text-[9px]">Blocked (Reply)</Badge>;
      case "BLOCKED_COMPLIANCE":
        return <Badge variant="destructive" className="text-[9px]">Blocked (DNC)</Badge>;
      case "FAILED":
        return <Badge variant="destructive" className="text-[9px]">Failed</Badge>;
      case "SKIPPED":
        return <Badge variant="outline" className="text-slate-400 border-slate-500/30 text-[9px]">Skipped</Badge>;
      case "CANCELLED":
        return <Badge variant="outline" className="text-slate-400 text-[9px]">Cancelled</Badge>;
      default:
        return <Badge variant="outline" className="text-[9px]">{taskStatus}</Badge>;
    }
  };

  const cadenceStatus = String(display.enrollment?.status || "").toUpperCase();
  const isPausedState = isCadenceMode ? (display.open && CADENCE_RESUMABLE.has(cadenceStatus)) : computedStatus === "Paused";
  const isActiveState = isCadenceMode ? (display.open && CADENCE_PAUSABLE.has(cadenceStatus)) : computedStatus === "Active";
  const canStartCadence = isCadenceMode && (!display.enrollment || !display.open) && !isDncOrSuppressed;
  const canStopSequence = isCadenceMode ? display.open : (activeEnrollment && (isActiveState || isPausedState));

  return (
    <>
      <div className="bg-card border border-slate-200/90 dark:border-border rounded-2xl shadow-xs overflow-hidden">
        <div className="p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-accent/30 text-accent-foreground flex items-center justify-center shrink-0">
              {isCadenceMode ? <Phone className="w-6 h-6 stroke-[1.8]" /> : <CalendarClock className="w-6 h-6 stroke-[1.8]" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-[17px] sm:text-lg font-bold text-slate-900 dark:text-foreground tracking-tight">
                  {isCadenceMode ? "Automated Cadence Follow-Up" : "Automated Cold Email Follow-Up"}
                </h2>
                {getStatusBadge()}
                {isCadenceMode && display.enrollment?.status && (
                  <Badge variant="outline" className="text-[10px]">
                    {humanize(display.enrollment.status)}
                  </Badge>
                )}
              </div>
              <p className="text-slate-500 dark:text-muted-foreground text-xs sm:text-[13px] mt-1 font-normal leading-normal">
                {isCadenceMode
                  ? `Smart cadence follow-up plan (${display.policyName}${display.timezone ? ` · ${display.timezone}` : ""})`
                  : "5-step date-wise progression calculated from initial send timestamp (Day 2, 7, 14, 28, 42)"}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3 flex-wrap">
            {isActiveState && (
              <button
                type="button"
                onClick={handlePause}
                disabled={actionLoading}
                className="bg-accent/30 hover:bg-accent text-accent-foreground border border-primary/20 rounded-xl px-4 py-2 text-sm font-semibold flex items-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                <Pause className="w-4 h-4 fill-accent-foreground text-accent-foreground" />
                <span>Pause</span>
              </button>
            )}

            {isPausedState && (
              <button
                type="button"
                onClick={handleResume}
                disabled={actionLoading}
                className="bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#059669] border border-[#A7F3D0] rounded-xl px-4 py-2 text-sm font-semibold flex items-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                <Play className="w-4 h-4 fill-[#059669] text-[#059669]" />
                <span>Resume</span>
              </button>
            )}

            {((!isCadenceMode && !activeEnrollment && !isDncOrSuppressed) || canStartCadence) && (
              <button
                type="button"
                onClick={handleEnroll}
                disabled={actionLoading || (isCadenceMode && !lead?.phone && !lead?.phone_e164)}
                className="bg-accent/30 hover:bg-accent text-accent-foreground border border-primary/20 rounded-xl px-4 py-2 text-sm font-semibold flex items-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                <Play className="w-4 h-4 fill-accent-foreground text-accent-foreground" />
                <span>{isCadenceMode ? (display.enrollment ? "Start New Cadence" : "Start Cadence") : "Enroll in Follow-Up"}</span>
              </button>
            )}

            {canStopSequence && (
              <button
                type="button"
                onClick={() => {
                  setStopReason("");
                  setStopModalOpen(true);
                }}
                disabled={actionLoading}
                className="bg-card hover:bg-accent/30 dark:hover:bg-muted text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-border rounded-xl px-4 py-2 text-sm font-medium flex items-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                <span className="w-4 h-4 rounded-full border-2 border-slate-700 dark:border-slate-300 flex items-center justify-center shrink-0">
                  <span className="w-1.5 h-1.5 rounded-[1px] bg-slate-700 dark:bg-slate-300" />
                </span>
                <span>Stop Sequence</span>
              </button>
            )}
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-border/60 p-5 sm:p-6 bg-slate-50/30 dark:bg-muted/10 space-y-4">

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-muted/20 p-2.5 rounded-lg border border-border/50">
            <div>
              <span className="text-[11px] text-muted-foreground block">Sequence Step</span>
              <span className="font-semibold text-foreground">
                Step {isCadenceMode ? display.currentStepNumber : (activeEnrollment?.current_step || 1)} of {isCadenceMode ? display.totalCount : 5}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-muted-foreground block">Steps Progress</span>
              <span className="font-semibold text-emerald-600">
                {completedStepsCount} done / {remainingStepsCount} remaining
              </span>
            </div>
            <div>
              <span className="text-[11px] text-muted-foreground block">Next Due Action</span>
              <span className="font-semibold text-foreground flex items-center gap-1 font-mono text-[11px]">
                <Clock className="w-3 h-3 text-primary inline" />
                {isCadenceMode
                  ? (display.nextItem?.dueAt
                      ? formatDue(display.nextItem.dueAt, display.timezone)
                      : (display.enrollment?.status === "COMPLETED" ? "Concluded" : "None"))
                  : (nextScheduledTask?.scheduled_at
                      ? formatFollowUpDate(nextScheduledTask.scheduled_at)
                      : (activeEnrollment?.status === "COMPLETED" ? "Concluded" : "None"))}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-muted-foreground block">Last Successful Execution</span>
              <span className="font-semibold text-foreground font-mono text-[11px]">
                {isCadenceMode
                  ? (display.lastDoneItem?.completedAt ? formatDue(display.lastDoneItem.completedAt, display.timezone) : "None")
                  : (lastExecutedTask?.sent_at ? formatFollowUpDate(lastExecutedTask.sent_at) : "None")}
              </span>
            </div>
          </div>

          {isDncOrSuppressed && (
            <div className="rounded-md bg-rose-500/10 border border-rose-500/30 p-2.5 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span><strong>Skipped from follow-ups:</strong> Lead is marked as Do Not Contact (DNC) or Unsubscribed. Compliance engine prevents all dispatches.</span>
            </div>
          )}

          {!isCadenceMode && !activeEnrollment && !isDncOrSuppressed && (
            <div className="rounded-md bg-blue-500/10 border border-blue-500/30 p-2.5 text-xs text-blue-700 dark:text-blue-300 flex items-center gap-2">
              <Info className="w-4 h-4 shrink-0" />
              <span><strong>Automatic Enrollment:</strong> Lead is eligible. Sequence activates automatically once the initial campaign cold email is dispatched.</span>
            </div>
          )}

          {isCadenceMode && !display.enrollment && !isDncOrSuppressed && (
            <div className="rounded-md bg-blue-500/10 border border-blue-500/30 p-2.5 text-xs text-blue-700 dark:text-blue-300 flex items-center gap-2">
              <Info className="w-4 h-4 shrink-0" />
              <span><strong>Smart Cadence Follow-Up:</strong> This lead has a phone number, so follow-ups are managed by Smart Cadence instead of the email-only sequence.</span>
            </div>
          )}

          {isCadenceMode && display.enrollment?.status_reason && (
            <div className="rounded-md bg-amber-500/10 border border-amber-500/30 p-2.5 text-xs text-amber-700 dark:text-amber-300 flex items-center justify-between">
              <span><strong>Status:</strong> {display.enrollment.status_reason}</span>
              <Badge variant="outline" className="text-[9px]">{humanize(display.enrollment.status)}</Badge>
            </div>
          )}

          {!isCadenceMode && activeEnrollment?.paused_reason && (
            <div className="rounded-md bg-amber-500/10 border border-amber-500/30 p-2.5 text-xs text-amber-700 dark:text-amber-300 flex items-center justify-between">
              <span><strong>Notice:</strong> {activeEnrollment.paused_reason}</span>
              <Badge variant="outline" className="text-[9px]">Reply Guard Active</Badge>
            </div>
          )}

          {!isCadenceMode && activeEnrollment?.stopped_reason && (
            <div className="rounded-md bg-rose-500/10 border border-rose-500/30 p-2.5 text-xs text-rose-700 dark:text-rose-300 flex items-center justify-between">
              <span><strong>Stopped Reason:</strong> {activeEnrollment.stopped_reason}</span>
              <Badge variant="outline" className="text-[9px]">Inactive</Badge>
            </div>
          )}

          {isCadenceMode ? (
            <div className="space-y-2">
              {display.items.map((item, idx) => {
                const isDone = item.status === "DONE";
                const isCurrent = ["SCHEDULED", "PENDING_APPROVAL", "EXECUTING", "AWAITING_OUTCOME"].includes(item.status);
                const dueLabel = item.dueAt ? formatDue(item.dueAt, display.timezone) : null;
                const doneLabel = item.completedAt ? formatDue(item.completedAt, display.timezone) : null;

                return (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between p-3 rounded-lg border transition-all ${isDone
                      ? "bg-emerald-500/5 border-emerald-500/20"
                      : isCurrent
                        ? "bg-primary/5 border-primary/40 ring-1 ring-primary/20"
                        : "bg-background border-border/70"
                      }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${isDone
                          ? "bg-emerald-500 text-white"
                          : isCurrent
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                          }`}
                      >
                        {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-xs text-foreground">
                            {item.title}
                          </span>
                          <Badge variant="outline" className="text-[9px] font-mono inline-flex items-center gap-1">
                            {item.action === "CALL" && <Phone className="w-2.5 h-2.5" />}
                            {item.action === "EMAIL" && <Mail className="w-2.5 h-2.5" />}
                            {cadenceActionLabel(item.action)}
                          </Badge>
                          {getCadenceStepBadge(item.status, item.channelState)}
                        </div>
                        <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right text-xs">
                        {isDone && doneLabel ? (
                          <div className="text-emerald-600 font-medium text-[11px]">
                            {item.channelState === "SENT" ? "Sent" : "Done"} {doneLabel}
                          </div>
                        ) : dueLabel ? (
                          <div className="text-muted-foreground text-[11px] flex items-center gap-1 justify-end">
                            <Clock className="w-3 h-3 text-primary" />
                            <span>{item.isPlanned ? "Est." : "Due"} {dueLabel}</span>
                          </div>
                        ) : (
                          <span className="text-muted-foreground text-[11px]">
                            {item.isPlanned ? "Planned" : "Unscheduled"}
                          </span>
                        )}
                      </div>

                      {item.draft?.subject && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleOpenCadencePreview(item)}
                          className="h-7 px-2 text-xs gap-1"
                          title="Preview Cadence Email"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
            {STEP_DEFINITIONS.map((def) => {
              const task = tasks.find((t) => t.step_number === def.step);
              const isDone = task?.status === "SENT";
              const isCurrent = activeEnrollment?.current_step === def.step && activeEnrollment?.status === "ACTIVE";
              const scheduledFormatted = formatFollowUpDate(task?.scheduled_at);
              const sentFormatted = formatFollowUpDate(task?.sent_at);

              return (
                <div
                  key={def.step}
                  className={`flex items-center justify-between p-3 rounded-lg border transition-all ${isDone
                    ? "bg-emerald-500/5 border-emerald-500/20"
                    : isCurrent
                      ? "bg-primary/5 border-primary/40 ring-1 ring-primary/20"
                      : "bg-background border-border/70"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${isDone
                        ? "bg-emerald-500 text-white"
                        : isCurrent
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                        }`}
                    >
                      {isDone ? <CheckCircle2 className="w-4 h-4" /> : def.step}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-xs text-foreground">
                          {def.offset}: {def.title}
                        </span>
                        <Badge variant="outline" className="text-[9px] font-mono">
                          {def.mode === "REPLY_THREAD" ? "In-Thread" : "New Thread"}
                        </Badge>
                        {task && getTaskStatusBadge(task.status)}
                      </div>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {def.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right text-xs">
                      {isDone ? (
                        <div className="text-emerald-600 font-medium text-[11px]">
                          Sent {sentFormatted}
                        </div>
                      ) : scheduledFormatted ? (
                        <div className="text-muted-foreground text-[11px] flex items-center gap-1 justify-end">
                          <Clock className="w-3 h-3 text-primary" />
                          <span>Due {scheduledFormatted}</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-[11px]">Unscheduled</span>
                      )}
                    </div>

                    {task && (
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleOpenPreview(task)}
                          className="h-7 px-2 text-xs gap-1"
                          title="Preview Email Content"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </Button>
                        {task.status === "FAILED" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleRetry(task.id)}
                            className="h-7 px-2 text-xs gap-1 text-primary"
                            title="Retry dispatch"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Retry</span>
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          )}
        </div>
      </div>

      <Dialog open={stopModalOpen} onOpenChange={setStopModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base flex items-center gap-2 text-rose-600">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              Stop Follow-Up Sequence
            </DialogTitle>
            <DialogDescription className="text-xs">
              Are you sure you want to stop follow-ups for {lead?.name || lead?.email || "this prospect"}? Pending tasks will be cancelled, but all historical sent records are kept.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 pt-2">
            <div>
              <label className="text-xs font-semibold text-foreground">Reason for Stopping</label>
              <Input
                value={stopReason}
                onChange={(e) => setStopReason(e.target.value)}
                placeholder="e.g., Lead requested phone call, deal closed elsewhere"
                className="h-8 text-xs mt-1"
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0 pt-2">
            <Button size="sm" variant="outline" onClick={() => setStopModalOpen(false)} className="text-xs h-8">
              Cancel
            </Button>
            <Button size="sm" variant="destructive" onClick={handleConfirmStop} disabled={actionLoading} className="text-xs h-8">
              Stop Sequence
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(previewTask)} onOpenChange={(open) => !open && setPreviewTask(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-base flex items-center gap-2">
              <CalendarClock className="w-4 h-4 text-primary" />
              Follow-Up Step {previewTask?.step_number} Preview
            </DialogTitle>
            <DialogDescription className="text-xs">
              Personalized cold email content generated for {lead?.company || "lead"}
            </DialogDescription>
          </DialogHeader>

          {previewLoading ? (
            <div className="py-8 text-center text-xs text-muted-foreground">Generating preview content...</div>
          ) : previewTask ? (
            <div className="space-y-3 pt-2">
              <div className="rounded-md bg-muted/40 border border-border/70 p-2 text-xs">
                <span className="font-semibold text-muted-foreground mr-1.5">Subject:</span>
                <span className="font-medium text-foreground">{previewTask.subject || "Subject line..."}</span>
              </div>

              {previewTask.video_concept && (
                <div className="rounded-md bg-primary/5 border border-primary/20 p-3 text-xs space-y-1.5">
                  <span className="font-semibold text-primary flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5" />
                    Video Script Outline (For Human Review)
                  </span>
                  <p><strong>Hook:</strong> {previewTask.video_concept.openingHook}</p>
                  <p><strong>Observation:</strong> {previewTask.video_concept.observation}</p>
                  <p><strong>Recommendation:</strong> {previewTask.video_concept.recommendation}</p>
                  <p><strong>Call to Action:</strong> {previewTask.video_concept.cta}</p>
                </div>
              )}

              <div className="rounded-md border border-border/80 p-3 text-sm leading-relaxed whitespace-pre-wrap font-sans text-foreground/90 bg-background max-h-60 overflow-y-auto">
                {previewTask.body_text || "No body drafted yet."}
              </div>

              {previewTask.last_error && (
                <div className="rounded-md bg-rose-500/10 border border-rose-500/30 p-2 text-xs text-rose-600">
                  <strong>Last Error:</strong> {previewTask.last_error}
                </div>
              )}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
      <CadenceEnrollDialog
        lead={lead}
        open={cadenceEnrollOpen}
        onOpenChange={setCadenceEnrollOpen}
        onEnrolled={() => {
          loadJourney(false);
          if (onUpdated) onUpdated();
        }}
      />
    </>
  );
}
