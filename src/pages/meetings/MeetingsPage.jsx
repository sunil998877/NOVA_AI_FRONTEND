import { AnimatedNumber } from "../../components/dashboardMotion";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarCheck,
  CalendarClock,
  CalendarX2,
  ChevronRight,
  ExternalLink,
  RefreshCw,
  Search,
  Video,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { useToast } from "../../components/ui/toast";
import { meetingApi } from "../../lib/api";
import {
  formatMeetingTime,
  getMeetingJoinLink,
  MEETING_STATUS_LABELS,
  MEETING_STATUS_STYLES,
  normalizeMeetingStatus,
} from "./meetingHelpers";

const TABS = [
  { id: "ALL", label: "All Meetings" },
  { id: "MEETING_BOOKED", label: "Booked" },
  { id: "PENDING", label: "Pending" },
  { id: "BOOKING_FAILED", label: "Failed" },
  { id: "MEETING_CANCELLED", label: "Cancelled" },
];

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [activeTab, setActiveTab] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const { success, error: toastError } = useToast();

  const loadMeetings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await meetingApi.list();
      const rows = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
      setMeetings(rows);
    } catch (err) {
      toastError("Failed to load meetings", err.message);
    } finally {
      setLoading(false);
    }
  }, [toastError]);

  useEffect(() => {
    loadMeetings();
  }, [loadMeetings]);

  const counts = useMemo(() => {
    const out = { total: meetings.length, booked: 0, pending: 0, failed: 0, cancelled: 0 };
    for (const m of meetings) {
      const st = normalizeMeetingStatus(m.status);
      if (st === "MEETING_BOOKED") out.booked += 1;
      else if (st === "BOOKING_FAILED") out.failed += 1;
      else if (st === "MEETING_CANCELLED") out.cancelled += 1;
      else out.pending += 1;
    }
    return out;
  }, [meetings]);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return meetings.filter((m) => {
      const st = normalizeMeetingStatus(m.status);
      if (activeTab === "MEETING_BOOKED" && st !== "MEETING_BOOKED") return false;
      if (activeTab === "PENDING" && ["MEETING_BOOKED", "BOOKING_FAILED", "MEETING_CANCELLED"].includes(st)) return false;
      if (activeTab === "BOOKING_FAILED" && st !== "BOOKING_FAILED") return false;
      if (activeTab === "MEETING_CANCELLED" && st !== "MEETING_CANCELLED") return false;
      if (!q) return true;
      const haystack = [
        m.title,
        m.lead_name,
        m.lead_email,
        m.lead_company,
        m.preferred_text,
        m.last_error,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [meetings, activeTab, searchTerm]);

  const handleBook = async (meeting) => {
    setBusyId(meeting.id);
    try {
      await meetingApi.book(meeting.id);
      success("Meeting booked", "Calendar invite created successfully.");
      await loadMeetings();
    } catch (err) {
      toastError("Booking failed", err.message);
      await loadMeetings();
    } finally {
      setBusyId(null);
    }
  };

  const handleCancel = async (meeting) => {
    const reason = window.prompt("Reason for cancelling this meeting?", "Cancelled by team");
    if (reason === null) return;
    setBusyId(meeting.id);
    try {
      await meetingApi.cancel(meeting.id, reason);
      success("Meeting cancelled", "The meeting has been cancelled.");
      await loadMeetings();
    } catch (err) {
      toastError("Cancel failed", err.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Meetings</h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            Track booked calls, Zoom/Meet links, pending requests, and failed calendar bookings.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={loadMeetings}
          disabled={loading}
          className="shrink-0"
        >
          <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      <div className="dashboard-summary grid gap-4 md:grid-cols-4">
        <Card
          role="button"
          tabIndex={0}
          onClick={() => setActiveTab("ALL")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActiveTab("ALL"); } }}
          className={`cursor-pointer transition-colors hover:border-primary/50 ${activeTab === "ALL" ? "border-primary ring-1 ring-primary/20" : "border-border"}`}
        >
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-sm font-medium text-muted-foreground">
              Total Meetings
              <CalendarCheck className="h-4 w-4 text-primary" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold"><AnimatedNumber value={counts.total} /></div>
            <p className="mt-1 text-xs text-muted-foreground">All meeting records</p>
          </CardContent>
        </Card>

        <Card
          role="button"
          tabIndex={0}
          onClick={() => setActiveTab("MEETING_BOOKED")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActiveTab("MEETING_BOOKED"); } }}
          className={`cursor-pointer transition-colors hover:border-emerald-400/70 ${activeTab === "MEETING_BOOKED" ? "border-emerald-500 ring-1 ring-emerald-500/20" : "border-border"}`}
        >
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-sm font-medium text-muted-foreground">
              Booked
              <Video className="h-4 w-4 text-emerald-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600"><AnimatedNumber value={counts.booked} /></div>
            <p className="mt-1 text-xs text-muted-foreground">Confirmed on calendar</p>
          </CardContent>
        </Card>

        <Card
          role="button"
          tabIndex={0}
          onClick={() => setActiveTab("PENDING")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActiveTab("PENDING"); } }}
          className={`cursor-pointer transition-colors hover:border-amber-400/70 ${activeTab === "PENDING" ? "border-amber-500 ring-1 ring-amber-500/20" : "border-border"}`}
        >
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-sm font-medium text-muted-foreground">
              Pending
              <CalendarClock className="h-4 w-4 text-amber-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600"><AnimatedNumber value={counts.pending} /></div>
            <p className="mt-1 text-xs text-muted-foreground">Awaiting booking or slot</p>
          </CardContent>
        </Card>

        <Card
          role="button"
          tabIndex={0}
          onClick={() => setActiveTab("BOOKING_FAILED")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActiveTab("BOOKING_FAILED"); } }}
          className={`cursor-pointer transition-colors hover:border-rose-400/70 ${activeTab === "BOOKING_FAILED" ? "border-rose-500 ring-1 ring-rose-500/20" : "border-border"}`}
        >
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-sm font-medium text-muted-foreground">
              Failed / Cancelled
              <CalendarX2 className="h-4 w-4 text-rose-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-rose-600"><AnimatedNumber value={counts.failed + counts.cancelled} /></div>
            <p className="mt-1 text-xs text-muted-foreground">
              {counts.failed} Failed · {counts.cancelled} Cancelled
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {TABS.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </Button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search meetings, leads..."
            className="pl-9"
          />
        </div>
      </div>

      <Card className="min-w-0">
        <CardContent className="p-0">
          <div className="min-w-0 overflow-x-auto">
            <Table className="min-w-[900px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="px-4">Meeting / Lead</TableHead>
                  <TableHead className="px-4">Scheduled Time</TableHead>
                  <TableHead className="px-4">Status</TableHead>
                  <TableHead className="px-4">Join Link</TableHead>
                  <TableHead className="px-4 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                      Loading meetings...
                    </TableCell>
                  </TableRow>
                ) : filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="py-12 text-center text-muted-foreground">
                      No meetings found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((m) => {
                    const st = normalizeMeetingStatus(m.status);
                    const style = MEETING_STATUS_STYLES[st] || MEETING_STATUS_STYLES.MEETING_REQUESTED;
                    const label = MEETING_STATUS_LABELS[st] || st;
                    const join = getMeetingJoinLink(m);
                    const calLink = m.calendar_event_link || m.confirmation?.htmlLink || null;
                    const canBook =
                      ["MEETING_PENDING", "BOOKING_FAILED"].includes(st) && Boolean(m.preferred_start);
                    const canCancel = st !== "MEETING_CANCELLED";
                    const timeVal = m.start_at || m.preferred_start;

                    return (
                      <TableRow key={m.id}>
                        <TableCell className="max-w-[280px] px-4 py-3">
                          <div className="truncate text-sm font-medium">
                            {m.title || `Meeting #${m.id}`}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {m.lead_name || m.lead_email || (m.lead_id ? `Lead #${m.lead_id}` : "—")}
                            {m.lead_company ? ` · ${m.lead_company}` : ""}
                          </div>
                          {m.last_error && st === "BOOKING_FAILED" && (
                            <div className="mt-1 truncate text-[11px] text-rose-600" title={m.last_error}>
                              {m.last_error}
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="whitespace-nowrap px-4 py-3 text-sm">
                          <div>{formatMeetingTime(timeVal, m.timezone)}</div>
                          <div className="text-xs text-muted-foreground">
                            {m.duration_minutes || 30} min · {m.timezone || "Asia/Kolkata"}
                          </div>
                        </TableCell>
                        <TableCell className="px-4 py-3">
                          <Badge variant="outline" className={style}>
                            {label}
                          </Badge>
                        </TableCell>
                        <TableCell className="whitespace-nowrap px-4 py-3 text-xs">
                          <div className="flex items-center gap-2">
                            {join ? (
                              <a
                                href={join.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                              >
                                <Video className="h-3.5 w-3.5" />
                                {join.label}
                              </a>
                            ) : (
                              <span className="text-muted-foreground">—</span>
                            )}
                            {calLink && (
                              <a
                                href={calLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Open in Google Calendar"
                                className="inline-flex items-center text-muted-foreground hover:text-foreground"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1.5">
                            {canBook && (
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={busyId === m.id}
                                onClick={() => handleBook(m)}
                              >
                                {st === "BOOKING_FAILED" ? "Retry" : "Book"}
                              </Button>
                            )}
                            {canCancel && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-destructive hover:bg-destructive/10"
                                disabled={busyId === m.id}
                                onClick={() => handleCancel(m)}
                              >
                                Cancel
                              </Button>
                            )}
                            {m.lead_id && (
                              <Button asChild size="sm" variant="ghost" className="h-8 w-8 p-0">
                                <Link to={`/ase/leads/${m.lead_id}`} title="Open lead">
                                  <ChevronRight className="h-4 w-4" />
                                </Link>
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
