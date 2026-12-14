import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ClipboardCheck,
  Mail,
  PauseCircle,
  Phone,
  RotateCw,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { useToast } from "../../components/ui/toast";
import { aseOperatingApi } from "../../lib/api";

const TABS = [
  { id: "pending", label: "Pending review", status: "PENDING" },
  { id: "auto", label: "Auto-approved", status: "AUTO_APPROVED" },
  { id: "held", label: "Held", status: "HELD" },
  { id: "approved", label: "Approved", status: "APPROVED" },
  { id: "blocked", label: "Blocked", status: "BLOCKED" },
  { id: "rejected", label: "Rejected", status: "REJECTED" },
];

const STATUS_STYLE = {
  PENDING: "border-amber-300 bg-amber-50 text-amber-900",
  HELD: "border-slate-300 bg-slate-50 text-slate-700",
  APPROVED: "border-emerald-300 bg-emerald-50 text-emerald-800",
  AUTO_APPROVED: "border-sky-300 bg-sky-50 text-sky-900",
  REJECTED: "border-rose-300 bg-rose-50 text-rose-800",
  BLOCKED: "border-rose-400 bg-rose-50 text-rose-900",
  EXPIRED: "border-slate-300 bg-slate-50 text-slate-600",
};

const LABEL_STYLE = {
  "AUTO-APPROVED": "border-sky-300 bg-sky-50 text-sky-900",
  "NEEDS HUMAN APPROVAL": "border-amber-300 bg-amber-50 text-amber-900",
  BLOCKED: "border-rose-400 bg-rose-50 text-rose-900",
  SENT: "border-emerald-300 bg-emerald-50 text-emerald-800",
};

const label = (value) => String(value || "").replace(/_/g, " ");

function formatWhen(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString();
}

function DecisionBadge({ item }) {
  const risk = item.risk || {};
  const text = risk.label
    || (item.status === "AUTO_APPROVED" ? "AUTO-APPROVED"
      : item.status === "BLOCKED" ? "BLOCKED"
        : item.status === "PENDING" || item.status === "HELD" ? "NEEDS HUMAN APPROVAL"
          : item.status === "APPROVED" ? "APPROVED"
            : label(item.status));
  return (
    <Badge variant="outline" className={LABEL_STYLE[text] || STATUS_STYLE[item.status] || ""}>
      {text}
    </Badge>
  );
}

function ScoreRow({ risk, draft }) {
  const score = risk?.score ?? draft?.quality_score;
  const quality = draft?.quality_score;
  const research = draft?.research_confidence ?? risk?.research_confidence;
  if (score == null && quality == null && research == null) return null;
  return (
    <div className="grid grid-cols-3 gap-2 text-xs">
      <div className="rounded-md border px-2 py-1.5">
        <div className="text-muted-foreground">Risk</div>
        <div className="font-semibold text-foreground">{score != null ? `${score}/100` : "—"}</div>
        {risk?.tier ? <div className="text-[10px] text-muted-foreground">{label(risk.tier)}</div> : null}
      </div>
      <div className="rounded-md border px-2 py-1.5">
        <div className="text-muted-foreground">Quality</div>
        <div className="font-semibold text-foreground">{quality != null ? `${quality}/100` : "—"}</div>
      </div>
      <div className="rounded-md border px-2 py-1.5">
        <div className="text-muted-foreground">Research</div>
        <div className="font-semibold text-foreground">{research != null ? `${research}/100` : "—"}</div>
      </div>
    </div>
  );
}

function ApprovalCard({ item, onChanged }) {
  const { success, error: toastError } = useToast();
  const [busy, setBusy] = useState(null);
  const lead = item.lead || {};
  const draft = item.draft || null;
  const risk = item.risk || {};
  const actionable = item.status === "PENDING";
  const reasons = draft?.validation_warnings || item.payload?.reasons || [];

  const run = async (action, fn, okTitle) => {
    setBusy(action);
    try {
      await fn();
      success(okTitle);
      onChanged();
    } catch (err) {
      toastError("Action failed", err.message);
    } finally {
      setBusy(null);
    }
  };

  const approve = () => {
    const action = label(item.action_type);
    if (!window.confirm(`Approve and run ${action} for ${lead.name || lead.email || `lead #${item.lead_id}`}?`)) {
      return;
    }
    run("approve", () => aseOperatingApi.approveApproval(item.id), `${action} approved`);
  };

  const hold = () =>
    run("hold", () => aseOperatingApi.holdApproval(item.id), "Action held — outreach paused");

  const reject = () => {
    const reason = window.prompt("Reason for rejecting this action?", "");
    if (reason === null) return;
    run("reject", () => aseOperatingApi.rejectApproval(item.id, { reason }), "Action rejected");
  };

  return (
    <div className="rounded-xl border bg-card p-4 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            to={`/ase/leads/${item.lead_id}`}
            className="font-semibold text-foreground hover:underline"
          >
            {lead.name || lead.email || `Lead ${item.lead_id}`}
          </Link>
          <div className="text-xs text-muted-foreground truncate">
            {[lead.email, lead.company, lead.phone].filter(Boolean).join(" · ") || `Lead #${item.lead_id}`}
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <DecisionBadge item={item} />
          <Badge variant="outline" className={STATUS_STYLE[item.status] || ""}>
            {label(item.status)}
          </Badge>
          <Badge variant="secondary" className="gap-1">
            {item.action_type === "CALL" ? <Phone className="w-3 h-3" /> : <Mail className="w-3 h-3" />}
            {label(item.action_type)}
          </Badge>
          {lead.priority != null ? (
            <Badge variant="outline">P{lead.priority}</Badge>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted-foreground">
        <div>
          <span className="font-medium text-foreground">Requested</span>
          <div>{formatWhen(item.requested_at)}</div>
        </div>
        <div>
          <span className="font-medium text-foreground">Lead state</span>
          <div>
            {label(lead.status) || "—"}
            {lead.next_action ? ` · next ${label(lead.next_action)}` : ""}
          </div>
        </div>
      </div>

      {item.action_type === "EMAIL" ? <ScoreRow risk={risk} draft={draft} /> : null}

      {item.action_type === "EMAIL" && draft?.subject ? (
        <div className="rounded-lg bg-muted/50 p-3 text-sm space-y-1">
          <div className="text-xs font-medium text-muted-foreground">Generated email</div>
          <div className="font-medium">{draft.subject}</div>
          {draft.preview ? (
            <p className="text-xs text-muted-foreground whitespace-pre-wrap line-clamp-4">{draft.preview}</p>
          ) : null}
        </div>
      ) : null}

      {(risk.reason || item.payload?.approval_reason || item.payload?.reason || item.payload?.reject_reason) ? (
        <div className="text-xs text-muted-foreground flex gap-1.5 items-start">
          <ShieldAlert className="w-3.5 h-3.5 mt-0.5 shrink-0" />
          <span>
            {item.payload?.reject_reason
              ? `Reject reason: ${item.payload.reject_reason}`
              : risk.reason || item.payload?.approval_reason || item.payload?.reason
                ? `Decision reason: ${risk.reason || item.payload?.approval_reason || item.payload?.reason}`
                : null}
          </span>
        </div>
      ) : null}

      {Array.isArray(reasons) && reasons.length > 0 ? (
        <div className="flex flex-wrap gap-1">
          {reasons.slice(0, 8).map((code) => (
            <Badge key={code} variant="outline" className="text-[10px] font-normal">
              {label(code)}
            </Badge>
          ))}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        {actionable ? (
          <>
            <Button size="sm" onClick={approve} disabled={busy !== null}>
              <CheckCircle2 className="w-4 h-4 mr-1" />
              {busy === "approve" ? "Approving..." : "Approve & Send"}
            </Button>
            {item.status === "PENDING" ? (
              <Button size="sm" variant="outline" onClick={hold} disabled={busy !== null}>
                <PauseCircle className="w-4 h-4 mr-1" />
                {busy === "hold" ? "Holding..." : "Hold"}
              </Button>
            ) : null}
            <Button
              size="sm"
              variant="ghost"
              className="text-rose-700"
              onClick={reject}
              disabled={busy !== null}
            >
              <XCircle className="w-4 h-4 mr-1" />
              {busy === "reject" ? "Rejecting..." : "Reject"}
            </Button>
          </>
        ) : null}
        <Button size="sm" variant="outline" asChild>
          <Link to={`/ase/leads/${item.lead_id}`}>Open lead / research</Link>
        </Button>
      </div>
    </div>
  );
}

export default function AseApprovals() {
  const [tab, setTab] = useState(TABS[0]);
  const [items, setItems] = useState([]);
  const [counts, setCounts] = useState({});
  const [mode, setMode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deskMode, setDeskMode] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { success, error: toastError } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [approvalsRes, modeRes] = await Promise.all([
        aseOperatingApi.listApprovals({ status: tab.status, limit: 100 }),
        aseOperatingApi.getMode().catch(() => null),
      ]);
      const payload = approvalsRes?.data && typeof approvalsRes.data === "object" ? approvalsRes.data : approvalsRes;
      const list = Array.isArray(payload?.items)
        ? payload.items
        : Array.isArray(payload)
          ? payload
          : [];
      setItems(list);
      setSelectedIndex((prev) => (list.length ? Math.min(prev, list.length - 1) : 0));
      setCounts(payload?.counts && typeof payload.counts === "object" ? payload.counts : {});
      setMode(modeRes?.mode || modeRes?.data?.mode || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    load();
  }, [load]);

  const selectedItem = items[selectedIndex] || null;

  useEffect(() => {
    if (!deskMode || !items.length) return undefined;
    const onKeyDown = async (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "j" || e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(items.length - 1, i + 1));
      } else if (key === "k" || e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(0, i - 1));
      } else if (selectedItem && (selectedItem.status === "PENDING" || selectedItem.status === "HELD")) {
        if (key === "a") {
          e.preventDefault();
          try {
            await aseOperatingApi.approveApproval(selectedItem.id);
            success("Approved", "Action approved and dispatched");
            load();
          } catch (err) {
            toastError("Approve failed", err.message);
          }
        } else if (key === "r") {
          e.preventDefault();
          try {
            await aseOperatingApi.rejectApproval(selectedItem.id, { reason: "Rejected via keyboard shortcut" });
            success("Rejected", "Draft rejected");
            load();
          } catch (err) {
            toastError("Reject failed", err.message);
          }
        } else if (key === "h" && selectedItem.status === "PENDING") {
          e.preventDefault();
          try {
            await aseOperatingApi.holdApproval(selectedItem.id);
            success("Held", "Action placed on hold");
            load();
          } catch (err) {
            toastError("Hold failed", err.message);
          }
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [deskMode, items, selectedItem, load, success, toastError]);

  return (
    <div className="flex flex-col gap-6 w-full min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <ClipboardCheck className="w-7 h-7 text-primary" /> Action Approvals & Outbox Desk
          </h1>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            Risk-based outreach review: flagged emails or sensitive items are marked <strong>HELD</strong> and excluded from Approve All.
          </p>
          {mode ? (
            <p className="text-xs text-muted-foreground mt-2">
              Current operating mode: <span className="font-semibold text-foreground">{label(mode)}</span>
              {" "}({String(mode).toUpperCase() === "FULLY_AUTOMATED" ? "Fully Autonomous"
                : String(mode).toUpperCase() === "AI_RECOMMENDED" ? "Semi-Autonomous"
                  : "Manual / Human Escalation"})
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setDeskMode((v) => !v)}>
            {deskMode ? "Grid View" : "Decisions Desk"}
          </Button>
          <Button variant="outline" size="sm" onClick={load} disabled={loading}>
            <RotateCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <Button
              key={t.id}
              size="sm"
              variant={t.id === tab.id ? "default" : "outline"}
              onClick={() => setTab(t)}
            >
              {t.label}
              <span className="ml-2 rounded-full bg-background/30 px-1.5 text-xs">
                {Number(counts[t.status] || 0)}
              </span>
            </Button>
          ))}
        </div>
        {deskMode && items.length > 0 && (
          <div className="text-xs text-muted-foreground">
            Keys: <kbd className="px-1.5 py-0.5 border rounded">A</kbd> Approve · <kbd className="px-1.5 py-0.5 border rounded">R</kbd> Reject · <kbd className="px-1.5 py-0.5 border rounded">H</kbd> Hold · <kbd className="px-1.5 py-0.5 border rounded">J</kbd>/<kbd className="px-1.5 py-0.5 border rounded">K</kbd> Move
          </div>
        )}
      </div>

      {error ? (
        <div className="rounded-xl border border-rose-300 bg-rose-50/60 p-6 text-center text-sm text-rose-800">
          {error}
        </div>
      ) : loading ? (
        <div className="text-sm text-muted-foreground">Loading approvals...</div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
          <ClipboardCheck className="w-8 h-8 mx-auto mb-2 opacity-60" />
          No {tab.label.toLowerCase()} approvals right now.
        </div>
      ) : deskMode ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-4 rounded-xl border bg-card divide-y max-h-[650px] overflow-y-auto">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`w-full text-left p-3 transition-colors ${
                  idx === selectedIndex ? "bg-primary/10 border-l-4 border-l-primary" : "hover:bg-muted/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm truncate">
                    {item.lead?.name || item.lead?.email || `Lead #${item.lead_id}`}
                  </span>
                  <Badge variant="outline" className={`text-[10px] ${STATUS_STYLE[item.status] || ""}`}>
                    {label(item.status)}
                  </Badge>
                </div>
                <div className="text-xs text-muted-foreground truncate mt-0.5">
                  {item.draft?.subject || item.lead?.company || item.action_type}
                </div>
              </button>
            ))}
          </div>
          <div className="lg:col-span-8">
            {selectedItem && (
              <ApprovalCard
                key={`${selectedItem.id}-${selectedItem.status}-${selectedItem.updated_at || selectedItem.reviewed_at || ""}`}
                item={selectedItem}
                onChanged={load}
              />
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {items.map((item) => (
            <ApprovalCard
              key={`${item.id}-${item.status}-${item.updated_at || item.reviewed_at || ""}`}
              item={item}
              onChanged={load}
            />
          ))}
        </div>
      )}
    </div>
  );
}
