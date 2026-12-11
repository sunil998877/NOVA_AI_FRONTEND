export const LEAD_DETAIL_TAB_IDS = Object.freeze([
  "overview",
  "timeline",
  "sequence",
  "cadence",
  "email",
  "meeting",
  "insights",
]);

export const EXTRA_LEAD_DETAIL_TAB_IDS = Object.freeze([
  "notes",
  "tasks",
  "meetings",
  "files",
]);

const TAB_ALIASES = new Map([
  ["followup", "sequence"],
  ["follow-up", "sequence"],
  ["outreach", "email"],
]);

const KNOWN_TAB_IDS = new Set([
  ...LEAD_DETAIL_TAB_IDS,
  ...EXTRA_LEAD_DETAIL_TAB_IDS,
]);

export function normalizeLeadDetailTab(tabId) {
  const normalized = String(tabId || "").trim().toLowerCase();
  if (!normalized) return "overview";
  const aliased = TAB_ALIASES.get(normalized) || normalized;
  if (KNOWN_TAB_IDS.has(aliased)) return aliased;
  return "overview";
}

export function extractEnvelopeLeadId(envelope) {
  return (
    envelope?.lead_id ??
    envelope?.leadId ??
    envelope?.payload?.lead_id ??
    envelope?.payload?.leadId ??
    null
  );
}

export function shouldRefreshLeadOutreach(envelope, currentLeadId) {
  if (!envelope || currentLeadId == null || currentLeadId === "") return false;
  const leadId = extractEnvelopeLeadId(envelope);
  if (leadId != null) {
    return String(leadId) === String(currentLeadId);
  }
  const type = String(envelope?.event_type || envelope?.eventType || "").toUpperCase();
  const channel = String(envelope?.channel || "").toUpperCase();
  return (
    channel === "CADENCE" ||
    channel === "FOLLOWUP" ||
    type.includes("CADENCE") ||
    type.includes("FOLLOWUP")
  );
}

export function shouldRefreshFollowUpPause(payload, currentLeadId) {
  if (currentLeadId == null || currentLeadId === "") return false;
  const leadId = payload?.leadId ?? payload?.lead_id ?? null;
  return leadId == null ? true : String(leadId) === String(currentLeadId);
}

const CADENCE_PURPOSE_LABELS = {
  FIRST_CALL: "First AI call",
  RETRY_CALL: "Retry call",
  FIRST_TOUCH_EMAIL: "First outreach email",
  MISSED_CALL: "Missed-call email",
  MISSED_CALL_FOLLOWUP: "Missed-call email",
  VALUE: "Value email",
  FOLLOW_UP_CALL: "Follow-up call",
  INSIGHT: "Insight email",
  REVIEW: "Human review",
  CLOSE: "Close / nurture",
};

const DEFAULT_CADENCE_FOLLOW_UP_STEPS = [
  { key: "day3_email", day: 3, action: "EMAIL", purpose: "VALUE" },
  { key: "day5_call", day: 5, action: "CALL", purpose: "FOLLOW_UP_CALL" },
  { key: "day8_email", day: 8, action: "EMAIL", purpose: "INSIGHT" },
  { key: "day12_review", day: 12, action: "HUMAN_REVIEW", purpose: "REVIEW" },
  { key: "day17_close", day: 17, action: "CLOSE", purpose: "CLOSE" },
];

function humanizeToken(value) {
  return String(value || "")
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/^\w/, (c) => c.toUpperCase());
}

function cadenceStepTitle(step) {
  if (!step) return "";
  return CADENCE_PURPOSE_LABELS[step.purpose] || humanizeToken(step.purpose || step.action);
}

function addDaysIso(baseDate, days) {
  if (!baseDate || !Number.isFinite(Number(days))) return null;
  const d = new Date(baseDate);
  if (Number.isNaN(d.getTime())) return null;
  d.setUTCDate(d.getUTCDate() + Number(days));
  return d.toISOString();
}

export function buildFollowUpDisplayState({ lead, journey, cadence } = {}) {
  const standardEnrollments = Array.isArray(journey?.enrollments) ? journey.enrollments : [];
  const standardTasks = Array.isArray(journey?.tasks) ? journey.tasks : [];
  const hasPhone = Boolean(String(lead?.phone || lead?.phone_e164 || "").trim());
  const hasCadenceEnrollment = Boolean(cadence?.enrollment);
  const hasStandardEnrollment = standardEnrollments.length > 0;

  if (!hasCadenceEnrollment && (!hasPhone || hasStandardEnrollment)) {
    return {
      mode: "standard",
      enrollments: standardEnrollments,
      tasks: standardTasks,
    };
  }

  const enrollment = cadence?.enrollment || null;
  const actualSteps = Array.isArray(cadence?.steps) ? cadence.steps : [];
  const configuredFollowUps = Array.isArray(cadence?.policy?.settings?.followUpSteps)
    ? cadence.policy.settings.followUpSteps
    : DEFAULT_CADENCE_FOLLOW_UP_STEPS;

  const followUpByKey = new Map(configuredFollowUps.map((f) => [f.key, f]));
  const actualByKey = new Map(actualSteps.map((s) => [s.step_key, s]));
  const initialSteps = actualSteps.filter((s) => !followUpByKey.has(s.step_key));

  const items = [];
  for (const step of initialSteps) {
    items.push({
      id: `step-${step.id || step.step_key}`,
      stepKey: step.step_key,
      day: null,
      title: cadenceStepTitle(step),
      description: step.decision_reason || (step.action === "CALL" ? "Smart call cadence" : "Automated cadence email"),
      action: step.action,
      purpose: step.purpose,
      status: step.status,
      channelState: step.channel_state || null,
      dueAt: step.due_at || null,
      completedAt: step.completed_at || null,
      draft: step.draft || null,
      rawStep: step,
      isPlanned: false,
    });
  }

  const policySettings = cadence?.policy?.settings || {};
  const firstAction = String(policySettings.firstAction || "CALL").toUpperCase();
  const enrollmentStatus = String(enrollment?.status || "").toUpperCase();
  const hasAnyFollowUpStep = configuredFollowUps.some((cfg) => actualByKey.has(cfg.key));
  const terminalOrAnswered = new Set(["HANDOFF", "CALLBACK", "REPLIED", "COMPLETED", "STOPPED"]);
  const shouldShowPlannedMissedCallEmail = (
    firstAction === "CALL"
    && !actualByKey.has("email:missed_call")
    && !actualByKey.has("email:first")
    && !hasAnyFollowUpStep
    && !terminalOrAnswered.has(enrollmentStatus)
  );
  if (shouldShowPlannedMissedCallEmail) {
    const delayMinutes = Number.isFinite(Number(policySettings.emailAfterRetryDelayMinutes))
      ? Number(policySettings.emailAfterRetryDelayMinutes)
      : 30;
    const latestCallStep = [...initialSteps].reverse().find((s) => s.action === "CALL");
    const baseTime = latestCallStep?.completed_at || latestCallStep?.due_at || enrollment?.started_at || null;
    let estDueAt = null;
    if (baseTime) {
      const parsed = new Date(baseTime);
      if (!Number.isNaN(parsed.getTime())) {
        estDueAt = new Date(parsed.getTime() + delayMinutes * 60 * 1000).toISOString();
      }
    }
    items.push({
      id: "planned-email:missed_call",
      stepKey: "email:missed_call",
      day: null,
      title: "Missed-call email",
      description: delayMinutes === 0
        ? "Sends immediately if initial calls go unanswered"
        : `Sends ${delayMinutes} min after unanswered call attempts`,
      action: "EMAIL",
      purpose: "MISSED_CALL",
      status: "PLANNED",
      channelState: null,
      dueAt: estDueAt,
      completedAt: null,
      draft: null,
      rawStep: null,
      isPlanned: true,
    });
  }

  for (const cfg of configuredFollowUps) {
    const existing = actualByKey.get(cfg.key);
    if (existing) {
      items.push({
        id: `step-${existing.id || existing.step_key}`,
        stepKey: existing.step_key,
        day: cfg.day,
        title: `Day ${cfg.day}: ${cadenceStepTitle(existing)}`,
        description: existing.decision_reason || `Scheduled cadence follow-up on Day ${cfg.day}`,
        action: existing.action,
        purpose: existing.purpose,
        status: existing.status,
        channelState: existing.channel_state || null,
        dueAt: existing.due_at || null,
        completedAt: existing.completed_at || null,
        draft: existing.draft || null,
        rawStep: existing,
        isPlanned: false,
      });
    } else {
      items.push({
        id: `planned-${cfg.key}`,
        stepKey: cfg.key,
        day: cfg.day,
        title: `Day ${cfg.day}: ${cadenceStepTitle(cfg)}`,
        description: `Planned cadence ${String(cfg.action || "").toLowerCase().replace(/_/g, " ")} on Day ${cfg.day}`,
        action: cfg.action,
        purpose: cfg.purpose,
        status: "PLANNED",
        channelState: null,
        dueAt: enrollment?.started_at ? addDaysIso(enrollment.started_at, cfg.day) : null,
        completedAt: null,
        draft: null,
        rawStep: null,
        isPlanned: true,
      });
    }
  }

  const doneCount = items.filter((item) => item.status === "DONE").length;
  const openStatuses = new Set(["SCHEDULED", "PENDING_APPROVAL", "EXECUTING", "AWAITING_OUTCOME", "PLANNED"]);
  const remainingCount = items.filter((item) => openStatuses.has(item.status)).length;
  const totalCount = items.length;
  const currentStepNumber = totalCount === 0
    ? 0
    : (enrollment?.status === "COMPLETED" ? totalCount : Math.min(doneCount + 1, totalCount));
  const nextItem = items.find((item) => ["SCHEDULED", "PENDING_APPROVAL", "EXECUTING", "AWAITING_OUTCOME"].includes(item.status)) || null;
  const lastDoneItem = [...items]
    .filter((item) => item.status === "DONE" && item.completedAt)
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))[0] || null;

  return {
    mode: "cadence",
    enrollment,
    open: Boolean(cadence?.open),
    timezone: cadence?.timezone || null,
    policyName: cadence?.policy?.name || "Default smart cadence",
    items,
    totalCount,
    doneCount,
    remainingCount,
    currentStepNumber,
    nextItem,
    lastDoneItem,
  };
}

