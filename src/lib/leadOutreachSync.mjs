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

