import React, { useCallback, useEffect, useState } from "react";
import {
  Bot,
  ChevronDown,
  ChevronUp,
  Loader2,
  Mail,
  Pause,
  Phone,
  PhoneCall,
  Play,
  ShieldCheck,
  Square,
  UserCheck,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { useToast } from "../ui/toast";
import { cadenceApi } from "../../lib/api";
import { ENROLLMENT_META, STEP_STATUS_META, formatDue, humanize, stepLabel } from "../../lib/cadence";
import { CadenceEnrollDialog } from "./CadenceEnrollDialog";

function formatStepClock(value, timezone) {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: timezone || undefined,
    });
  } catch {
    return formatDue(value, timezone);
  }
}

function stepVisuals(step) {
  const action = String(step.action || "").toUpperCase();
  if (action === "EMAIL") {
    return {
      Icon: Mail,
      iconBg: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
      dotColor: "border-blue-500 bg-blue-100 dark:bg-blue-950",
      badgeClass: "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900",
    };
  }
  if (action === "CALL") {
    return {
      Icon: PhoneCall,
      iconBg: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
      dotColor: "border-violet-500 bg-violet-100 dark:bg-violet-950",
      badgeClass: "bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/40 dark:text-violet-300 dark:border-violet-900",
    };
  }
  if (action === "HUMAN_REVIEW") {
    return {
      Icon: UserCheck,
      iconBg: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
      dotColor: "border-amber-500 bg-amber-100 dark:bg-amber-950",
      badgeClass: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900",
    };
  }
  return {
    Icon: Bot,
    iconBg: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
    dotColor: "border-slate-400 bg-slate-100 dark:bg-slate-800",
    badgeClass: "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-700",
  };
}

function CadenceStepCards({ steps, timezone }) {
  const [expanded, setExpanded] = useState(() => new Set());

  const toggle = (id) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="relative pl-24 pr-1 py-2 space-y-3">
      <div className="absolute left-[78px] top-6 bottom-6 w-0.5 bg-border/70" />
      {steps.map((step) => {
        const visuals = stepVisuals(step);
        const IconComp = visuals.Icon;
        const open = expanded.has(step.id);
        const when = step.completed_at || step.due_at;

        return (
          <div key={step.id} className="relative">
            <div className="absolute -left-24 w-[68px] text-right text-[11px] font-semibold text-muted-foreground pt-4">
              {formatStepClock(when, timezone)}
            </div>
            <div className={`absolute -left-[19px] top-[22px] w-2.5 h-2.5 rounded-full border-2 bg-background z-10 ${visuals.dotColor}`} />

            <div className="w-full bg-card hover:bg-muted/10 border border-border/75 rounded-xl p-3.5 shadow-xs transition-all">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${visuals.iconBg}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-foreground tracking-tight">{stepLabel(step)}</span>
                      <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${visuals.badgeClass}`}>
                        {STEP_STATUS_META[step.status] || humanize(step.status)}
                      </span>
                      {step.channel_state && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono border bg-muted/50 text-muted-foreground">
                          {step.channel_state}
                        </span>
                      )}
                    </div>
                    {step.decision_reason && (
                      <p className="text-xs text-muted-foreground leading-snug">{step.decision_reason}</p>
                    )}
                    <p className="text-[11px] text-muted-foreground">
                      {formatDue(when, timezone)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 shrink-0">
                  <div className="text-right space-y-1 hidden sm:block">
                    <p className="text-xs font-semibold text-foreground/80">By: NOVA System</p>
                    <p className="text-xs text-muted-foreground">
                      {step.action === "CALL" ? "Smart call cadence" : step.action === "EMAIL" ? "Cadence email" : "Cadence policy"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggle(step.id)}
                    className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors mt-0.5"
                    aria-label="Toggle details"
                  >
                    {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {open && (
                <div className="mt-3 pt-3 border-t border-border/50 text-xs space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                    <span className="font-semibold text-foreground/80">Step details</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20 font-semibold text-[10px]">
                      Lead timezone
                    </span>
                  </div>
                  <div className="rounded-lg border border-border/70 bg-muted/30 overflow-hidden font-mono text-[11px]">
                    <table className="w-full text-left border-collapse">
                      <tbody>
                        {[
                          ["action", step.action],
                          ["purpose", step.purpose],
                          ["status", step.status],
                          ["channel_state", step.channel_state],
                          ["due_at", step.due_at],
                          ["completed_at", step.completed_at],
                          ["decision_reason", step.decision_reason],
                          ["decided_by", step.decided_by],
                        ].filter(([, v]) => v != null && v !== "").map(([k, v], idx) => (
                          <tr key={k} className={idx % 2 === 0 ? "bg-muted/40" : "bg-transparent"}>
                            <td className="py-2 px-3 font-semibold text-foreground/80 whitespace-nowrap w-1/3 border-b border-border/40 align-top">{k}:</td>
                            <td className="py-2 px-3 text-foreground/90 border-b border-border/40 break-all align-top">{String(v)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const PAUSABLE = new Set(["ACTIVE", "NEEDS_REVIEW"]);
const RESUMABLE = new Set(["PAUSED", "NEEDS_REVIEW", "HANDOFF", "CALLBACK", "REPLIED"]);

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-border/70 bg-background/60 px-3 py-2 min-w-0">
      <span className="block text-[11px] text-muted-foreground">{label}</span>
      <span className="block text-xs font-semibold text-foreground truncate" title={typeof value === "string" ? value : undefined}>{value || "—"}</span>
    </div>
  );
}

function cadenceScoreColor(score) {
  if (score >= 65) return "text-emerald-600";
  if (score >= 60) return "text-amber-600";
  return "text-destructive";
}

function cadenceBandLabel(band, score) {
  const b = String(band || "").toUpperCase();
  if (b === "EXCELLENT" || score >= 90) return "Excellent";
  if (b === "GOOD" || score >= 65) return "Good";
  if (b === "NEEDS_IMPROVEMENT" || score >= 60) return "Needs Improvement";
  if (b === "POOR" || score < 60) return "Poor";
  return band || "";
}

function CadenceQualityMeter({ score, band }) {
  if (score == null) return null;
  const width = Math.max(0, Math.min(100, Number(score)));
  return (
    <div className="flex items-center gap-2 min-w-[140px]">
      <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
        <div
          className={`h-full rounded-full ${width >= 65 ? "bg-emerald-500" : width >= 60 ? "bg-amber-500" : "bg-destructive"}`}
          style={{ width: `${width}%` }}
        />
      </div>
      <span className={`text-xs font-semibold tabular-nums ${cadenceScoreColor(score)}`}>
        {score}/100 · {cadenceBandLabel(band, score)}
      </span>
    </div>
  );
}

function EmailApproval({ step, timezone, busy, onApprove, onReject }) {
  const draft = step.draft || {};
  const [subject, setSubject] = useState(draft.subject || "");
  const [text, setText] = useState(draft.text || "");
  const research = draft.research || {};
  const breakdown = draft.quality_breakdown || {};
  const warnings = Array.isArray(draft.validation_warnings) ? draft.validation_warnings : [];
  const risk = draft.risk || null;
  const isAiDraft = draft.generator === "ai" || String(draft.generator || "").includes("openai");
  const edited = subject !== (draft.subject || "") || text !== (draft.text || "");

  return (
    <div className="rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/60 dark:bg-amber-950/20 p-3 space-y-2.5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="text-xs font-semibold flex items-center gap-1.5">
          <Mail className="w-3.5 h-3.5" /> {stepLabel(step)} waiting for approval
        </span>
        <span className="text-[11px] text-muted-foreground">Sends at {formatDue(step.due_at, timezone)} or now if overdue</span>
      </div>
      {draft.needsReview && Array.isArray(draft.reviewReasons) && draft.reviewReasons.length > 0 && (
        <ul className="text-[11px] text-amber-800 dark:text-amber-300 list-disc pl-5">
          {draft.reviewReasons.map((reason) => <li key={reason}>{reason}</li>)}
        </ul>
      )}
      {risk?.reason && (
        <p className="text-[11px] text-amber-800 dark:text-amber-300">
          Approval status: {risk.label || "Needs review"} — {risk.reason}
        </p>
      )}
      <Input value={subject} onChange={(e) => setSubject(e.target.value)} className="h-8 text-xs" aria-label="Email subject" />
      <Textarea value={text} onChange={(e) => setText(e.target.value)} rows={7} className="text-xs" aria-label="Email body" />
      <div className="text-[11px] text-muted-foreground space-y-0.5">
        <p>
          Written by {isAiDraft ? "AI from verified research" : "a conservative template"} · research {research.qualityStatus || "none"}
          {research.researchedAt ? ` · researched ${formatDue(research.researchedAt)}` : ""}
        </p>
        {Array.isArray(research.sources) && research.sources.length > 0 && (
          <p className="truncate">
            Sources:{" "}
            {research.sources.map((source, index) => (
              <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                {index ? ", " : ""}{source.title || source.url}
              </a>
            ))}
          </p>
        )}
      </div>
      {(draft.quality_score != null || warnings.length > 0) && (
        <div className="space-y-1.5 pt-1 border-t border-amber-200/70 dark:border-amber-900/50">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="text-[11px] font-semibold text-muted-foreground">Quality score</span>
            <CadenceQualityMeter score={draft.quality_score} band={draft.quality_band} />
          </div>
          {Object.keys(breakdown).length > 0 && (
            <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-muted-foreground">
              {Object.entries(breakdown).map(([key, value]) => (
                <span key={key}>{key.replace(/([A-Z])/g, " $1").trim()}: {value.score}/{value.max}</span>
              ))}
            </div>
          )}
          {warnings.length > 0 && (
            <p className="text-[11px] text-amber-800 dark:text-amber-300">
              Warnings: {warnings.slice(0, 6).join(", ")}
            </p>
          )}
        </div>
      )}
      <div className="flex gap-2 justify-end">
        <Button size="sm" variant="outline" disabled={busy} onClick={() => onReject(step)}>Reject</Button>
        <Button size="sm" disabled={busy || !subject.trim() || !text.trim()} onClick={() => onApprove(step, edited ? { subject, text } : {})}>
          {edited ? "Save & approve" : "Approve & send"}
        </Button>
      </div>
    </div>
  );
}

function ReviewDecision({ step, busy, onDecide }) {
  return (
    <div className="rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/60 dark:bg-amber-950/20 p-3 space-y-2">
      <p className="text-xs font-semibold flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" /> Human review: {step.decision_reason || "Decide how to continue"}</p>
      <div className="flex gap-2 flex-wrap">
        <Button size="sm" disabled={busy} onClick={() => onDecide(step, "CONTINUE")}>Continue cadence</Button>
        <Button size="sm" variant="outline" disabled={busy} onClick={() => onDecide(step, "HANDOFF")}>Hand to rep</Button>
        <Button size="sm" variant="outline" disabled={busy} onClick={() => onDecide(step, "CLOSE")}>Close to nurture</Button>
        <Button size="sm" variant="outline" className="text-red-600" disabled={busy} onClick={() => onDecide(step, "STOP")}>Stop</Button>
      </div>
    </div>
  );
}

export default function LeadCadenceCard({ lead, onUpdated }) {
  const { success, error: toastError } = useToast();
  const [state, setState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [enrollOpen, setEnrollOpen] = useState(false);
  const leadId = Number(lead?.id);

  const load = useCallback(async () => {
    if (!leadId) return;
    try {
      const res = await cadenceApi.getLead(leadId);
      setState(res?.data || null);
    } catch {
      setState(null);
    } finally {
      setLoading(false);
    }
  }, [leadId]);

  useEffect(() => {
    load();
    const timer = setInterval(load, 10000);
    return () => clearInterval(timer);
  }, [load]);

  const run = async (label, fn) => {
    setBusy(true);
    try {
      await fn();
      success(label);
      await load();
      onUpdated?.();
    } catch (err) {
      const issues = err?.payload?.details?.issues;
      toastError("Action failed", Array.isArray(issues) && issues.length ? issues.map((i) => i.message || i.code || i).join("; ") : err.message);
    } finally {
      setBusy(false);
    }
  };

  const enrollment = state?.enrollment;
  const timezone = state?.timezone;
  const steps = state?.steps || [];
  const status = enrollment?.status;
  const meta = ENROLLMENT_META[status];
  const pendingEmails = steps.filter((s) => s.action === "EMAIL" && s.status === "PENDING_APPROVAL");
  const pendingReview = steps.find((s) => s.action === "HUMAN_REVIEW" && s.status === "PENDING_APPROVAL");

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Phone className="w-4 h-4 text-violet-600" /> Smart call cadence
              {meta && <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${meta.tone}`}>{meta.label}</span>}
            </CardTitle>
            <CardDescription className="text-xs mt-1">
              {enrollment
                ? `${humanize(enrollment.stage)} · ${state?.policy?.name || "Default policy"} · lead timezone ${timezone}`
                : "Call first, retry once, then a truthful missed-call email and a Day 3–17 follow-up plan."}
            </CardDescription>
          </div>
          <div className="flex gap-2 flex-wrap">
            {(!enrollment || !state?.open) && (
              <Button size="sm" disabled={busy || !lead?.phone || lead?.do_not_contact} onClick={() => setEnrollOpen(true)}>
                <Play className="w-3.5 h-3.5" /> {enrollment ? "Start new cadence" : "Start cadence"}
              </Button>
            )}
            {state?.open && PAUSABLE.has(status) && (
              <Button size="sm" variant="outline" disabled={busy} onClick={() => run("Cadence paused", () => cadenceApi.pause(leadId, "Paused from lead profile"))}>
                <Pause className="w-3.5 h-3.5" /> Pause
              </Button>
            )}
            {state?.open && RESUMABLE.has(status) && (
              <Button size="sm" variant="outline" disabled={busy} onClick={() => run("Cadence resumed", () => cadenceApi.resume(leadId, "Resumed from lead profile"))}>
                <Play className="w-3.5 h-3.5" /> Resume
              </Button>
            )}
            {state?.open && (
              <Button size="sm" variant="outline" className="text-red-600" disabled={busy} onClick={() => run("Cadence stopped", () => cadenceApi.stop(leadId, "Stopped from lead profile"))}>
                <Square className="w-3.5 h-3.5" /> Stop
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {loading && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}

        {enrollment && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            <Stat label="Next step" value={state?.nextStep ? `${stepLabel(state.nextStep)} · ${formatDue(state.nextStep.due_at, timezone)}` : "None scheduled"} />
            <Stat label="Call attempts" value={String(enrollment.call_attempts ?? 0)} />
            <Stat label="Emails sent" value={String(enrollment.email_attempts ?? 0)} />
            <Stat label="Latest outcome" value={humanize(enrollment.latest_outcome)} />
            <Stat label="Reason" value={enrollment.status_reason} />
          </div>
        )}

        {pendingEmails.map((step) => (
          <EmailApproval
            key={`${step.id}-${step.updated_at}`}
            step={step}
            timezone={timezone}
            busy={busy}
            onApprove={(s, edits) => run("Email approved", () => cadenceApi.approveStep(s.id, edits))}
            onReject={(s) => run("Email rejected", () => cadenceApi.rejectStep(s.id, "Rejected from lead profile"))}
          />
        ))}

        {pendingReview && (
          <ReviewDecision step={pendingReview} busy={busy} onDecide={(s, decision) => run("Review saved", () => cadenceApi.resolveReview(s.id, decision))} />
        )}

        {steps.length > 0 && <CadenceStepCards steps={steps} timezone={timezone} />}
      </CardContent>
      <CadenceEnrollDialog lead={lead} open={enrollOpen} onOpenChange={setEnrollOpen} onEnrolled={() => { load(); onUpdated?.(); }} />
    </Card>
  );
}
