export const MEETING_STATUS_STYLES = {
  MEETING_BOOKED:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300",
  BOOKED:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300",
  MEETING_PENDING:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300",
  MEETING_REQUESTED:
    "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300",
  REQUESTED:
    "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300",
  BOOKING_IN_PROGRESS:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300",
  BOOKING_FAILED:
    "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300",
  MEETING_CANCELLED:
    "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-300",
  CANCELLED:
    "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-300",
};

export const MEETING_STATUS_LABELS = {
  MEETING_BOOKED: "Booked",
  BOOKED: "Booked",
  MEETING_PENDING: "Pending",
  MEETING_REQUESTED: "Requested",
  REQUESTED: "Requested",
  BOOKING_IN_PROGRESS: "Booking...",
  BOOKING_FAILED: "Booking Failed",
  MEETING_CANCELLED: "Cancelled",
  CANCELLED: "Cancelled",
};

export function normalizeMeetingStatus(status) {
  const st = String(status || "MEETING_REQUESTED").toUpperCase();
  if (st === "BOOKED") return "MEETING_BOOKED";
  if (st === "REQUESTED") return "MEETING_REQUESTED";
  if (st === "CANCELLED") return "MEETING_CANCELLED";
  return st;
}

export function formatMeetingTime(isoString, timezone = "Asia/Kolkata") {
  if (!isoString) return "Not scheduled";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return String(isoString);
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: timezone || "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  } catch {
    return date.toLocaleString();
  }
}

export function getMeetingJoinLink(meeting) {
  const link =
    meeting?.confirmation?.meetLink ||
    meeting?.confirmation?.zoomUrl ||
    meeting?.meet_link ||
    null;
  if (!link) return null;
  const isZoom = /zoom\.us/i.test(String(link));
  return {
    url: String(link),
    label: isZoom ? "Join Zoom" : "Join Meet",
    isZoom,
  };
}
