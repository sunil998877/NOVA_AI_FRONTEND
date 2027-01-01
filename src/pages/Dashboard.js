import { AnimatedNumber, useChartMotion } from "../components/dashboardMotion";
import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Mail,
  Send,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  Building2,
  CheckCircle2,
  CalendarCheck,
  Radar,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Button } from "../components/ui/button";
import { useChartColors } from "../lib/theme";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { CampaignFormDialog } from "../components/CampaignFormDialog";
import { campaignApi, leadApi } from "../lib/api";
import { prospectingService } from "../services/prospecting.service";
import { useAuth } from "../lib/AuthContext";
import AseDashboard from "./ase/AseDashboard";
import { useWorkspaceData } from "../hooks/useWorkspaceData";
import { buildMonthlyData, buildWeeklyPerformance } from "../lib/campaigns";
import { useToast } from "../components/ui/toast";

function StatCard({ stat }) {
  const Icon = stat.icon;
  const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown;

  return (
    <Card className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-0.5 bg-primary" />
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Icon className="size-5" />
        </div>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${stat.trend === "up" ? "bg-primary/15 text-primary" : "bg-destructive/15 text-destructive"
            }`}
        >
          <TrendIcon className="size-3" />
          {stat.change}
        </span>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tabular-nums md:text-3xl">
          <AnimatedNumber value={stat.value} localized />
          {stat.suffix || ""}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
      </CardContent>
    </Card>
  );
}

function EmailMetrics({ stats, period, loading, unavailable, theme }) {
  if (theme !== "dark") {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat) => <StatCard key={stat.label} stat={stat} />)}
      </div>
    );
  }

  return (
    <Card className="email-metrics">
      <CardHeader className="flex-row items-center justify-between gap-2 space-y-0">
        <CardTitle className="flex items-center gap-2">
          <Mail className="size-4 text-primary" /> Email Performance
        </CardTitle>
        <span className="flex items-center gap-3 text-xs text-muted-foreground">
          Last {parseInt(period, 10)} days
          <span className="nova-status" data-unavailable={unavailable}>
            {loading ? "Loading" : unavailable ? "Unavailable" : "Live"}
          </span>
        </span>
      </CardHeader>
      <CardContent>
        <dl className="email-stat-grid">
          {stats.map(({ label, value, icon: Icon, suffix }) => (
            <div key={label}>
              <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                <Icon className="size-4 shrink-0" /> {label}
              </dt>
              <dd className="mt-2 flex items-center gap-3 text-2xl font-semibold tabular-nums">
                {loading || unavailable ? "—" : <span><AnimatedNumber value={value} localized />{suffix}</span>}
                {!loading && !unavailable && suffix === "%" && (
                  <span aria-hidden="true" className="open-rate-ring" style={{ "--rate": `${Math.min(100, Math.max(0, value))}%` }} />
                )}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}

function Calendar({ performanceData = [] }) {
  const todayDate = new Date();
  const formatDateKey = (y, m, d) =>
    `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const [cursor, setCursor] = useState(() => new Date(todayDate.getFullYear(), todayDate.getMonth(), 1));
  const [selectedKey, setSelectedKey] = useState(() =>
    formatDateKey(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate())
  );
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const today =
    todayDate.getMonth() === month && todayDate.getFullYear() === year ? todayDate.getDate() : null;
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const label = cursor.toLocaleString("en-US", { month: "long", year: "numeric" });

  const activityByDate = useMemo(() => {
    const map = new Map();
    for (const item of performanceData) {
      if (item?.date) {
        map.set(String(item.date).slice(0, 10), {
          sent: Number(item.sent || 0),
          opened: Number(item.opened || 0),
        });
      }
    }
    return map;
  }, [performanceData]);

  const selectedEntry = selectedKey ? activityByDate.get(selectedKey) : null;
  const selectedLabel = selectedKey
    ? new Date(`${selectedKey}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base">{label}</CardTitle>
        <div className="flex gap-1">
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={() => setCursor(new Date(year, month - 1, 1))}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={() => setCursor(new Date(year, month + 1, 1))}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-2 grid grid-cols-7 gap-1">
          {weekDays.map((day) => (
            <div key={day} className="py-1 text-center text-xs font-semibold text-muted-foreground">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, index) => {
            const key = day ? formatDateKey(year, month, day) : null;
            const entry = key ? activityByDate.get(key) : null;
            const hasActivity = Boolean(entry && (entry.sent > 0 || entry.opened > 0));
            const isSelected = Boolean(key && key === selectedKey);
            const isToday = day === today;
            const tooltipText = entry
              ? `${key}: Sent ${entry.sent}, Opened ${entry.opened}`
              : key || "";

            return (
              <button
                key={index}
                type="button"
                disabled={!day}
                title={tooltipText}
                onClick={() => key && setSelectedKey(key)}
                className={`relative flex aspect-square flex-col items-center justify-center rounded-md text-sm font-medium transition-colors ${
                  isToday
                    ? "bg-primary text-primary-foreground"
                    : isSelected
                      ? "bg-primary/15 text-primary ring-1 ring-primary/40"
                      : day
                        ? "text-foreground hover:bg-secondary"
                        : "invisible"
                }`}
              >
                <span>{day || ""}</span>
                {hasActivity && (
                  <span
                    className={`mt-0.5 size-1.5 rounded-full ${
                      isToday ? "bg-primary-foreground" : "bg-primary"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
        {selectedKey && (
          <div className="mt-3 flex items-center justify-between rounded-md border bg-muted/40 px-2.5 py-1.5 text-xs">
            <span className="font-medium text-foreground">{selectedLabel}</span>
            <span className="text-muted-foreground">
              {selectedEntry && (selectedEntry.sent > 0 || selectedEntry.opened > 0) ? (
                <>
                  Sent: <strong className="text-foreground">{selectedEntry.sent}</strong> · Opened:{" "}
                  <strong className="text-foreground">{selectedEntry.opened}</strong>
                </>
              ) : (
                "No activity"
              )}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-popover px-3 py-2 text-popover-foreground shadow-md">
        <p className="mb-1 text-sm font-semibold">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: <strong>{entry.value}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
}

function Dashboard({ mode = "ase", theme }) {
  const isSellbird = mode === "sellbird";
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();
  const { campaigns, mails, stats, loading, error, reload } = useWorkspaceData();
  const [showModal, setShowModal] = useState(false);
  const [period, setPeriod] = useState("7D");
  const [activeView, setActiveView] = useState("all");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [prospectingOverview, setProspectingOverview] = useState(null);
  const [meetingsBooked, setMeetingsBooked] = useState(0);
  const [aseEmailPerf, setAseEmailPerf] = useState({
    total: 0,
    delivered: 0,
    opened: 0,
    unopened: 0,
    openRate: 0,
    totalLeads: 0,
    performanceData: [],
    monthlyData: [],
  });
  const [aseLoading, setAseLoading] = useState(true);
  const [emailUnavailable, setEmailUnavailable] = useState(false);
  const chart = useChartColors();
  const chartMotion = useChartMotion();

  useEffect(() => {
    prospectingService.getOverview().then(setProspectingOverview).catch(() => { });
    if (typeof leadApi?.getReports === "function") {
      leadApi
        .getReports()
        .then((res) => setMeetingsBooked(Number(res?.data?.outcomes?.meetings || 0)))
        .catch(() => { });
    }
  }, []);

  useEffect(() => {
    const periodDays = period === "90D" ? 90 : period === "30D" ? 30 : 7;
    let active = true;
    const loadAsePerf = (silent = false) => {
      if (!silent) {
        setAseLoading(true);
        setEmailUnavailable(false);
      }
      leadApi
        .getEmailPerformance(periodDays, isSellbird ? "sellbird" : "ase")
        .then((res) => {
          if (!active) return;
          setEmailUnavailable(false);
          const d = res?.data || res || {};
          setAseEmailPerf({
            total: Number(d.total || 0),
            delivered: Number(d.delivered || 0),
            opened: Number(d.opened || 0),
            unopened: Number(d.unopened || 0),
            openRate: Number(d.openRate || 0),
            totalLeads: Number(d.totalLeads || 0),
            performanceData: Array.isArray(d.performanceData) ? d.performanceData : [],
            monthlyData: Array.isArray(d.monthlyData) ? d.monthlyData : [],
          });
        })
        .catch(() => {
          if (active) setEmailUnavailable(true);
        })
        .finally(() => {
          if (active && !silent) setAseLoading(false);
        });
    };
    loadAsePerf(false);
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") loadAsePerf(true);
    }, 15000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [period, isSellbird]);

  const sent = aseEmailPerf.total;
  const delivered = aseEmailPerf.delivered;
  const opened = aseEmailPerf.opened;
  const unopened = aseEmailPerf.unopened;
  const openRate = aseEmailPerf.openRate;

  const statsCards = [
    { label: "Emails Sent", value: sent, icon: Send, trend: "up", change: aseLoading ? "…" : "Live" },
    { label: "Emails Delivered", value: delivered, icon: ArrowUpRight, trend: "up", change: aseLoading ? "…" : "Live" },
    { label: "Emails Opened", value: opened, icon: Eye, trend: "up", change: aseLoading ? "…" : "Live" },
    { label: "Emails Unopened", value: unopened, icon: EyeOff, trend: unopened > 0 ? "down" : "up", change: aseLoading ? "…" : "Live" },
    { label: "Email Open Rate", value: openRate, suffix: "%", icon: TrendingUp, trend: "up", change: aseLoading ? "…" : "Live" },
  ];

  const monthlyData = aseEmailPerf.monthlyData;
  const emailMetrics = (
    <EmailMetrics stats={statsCards} period={period} loading={aseLoading} unavailable={emailUnavailable} theme={theme} />
  );
  const performanceData = aseEmailPerf.performanceData;
  const todayLabel = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  const handleCreate = async (payload) => {
    setSaving(true);
    setFormError("");
    try {
      await campaignApi.create(payload);
      toast.success("Campaign created", `"${payload.title || "New campaign"}" is ready.`);
      setShowModal(false);
      await reload();
    } catch (err) {
      const msg = err.message || "Could not create campaign";
      setFormError(msg);
      toast.error("Could not create campaign", msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {isSellbird && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Sellbird Dashboard
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Performance analytics and email tracking for Sellbird-discovered companies.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-full border border-border bg-muted/40 p-1">
              {[
                { id: "ase", label: "Nova ASE", path: "/dashboard" },
                { id: "sellbird", label: "Sellbird", path: "/dashboard/sellbird" },
              ].map((tab) => {
                const active = tab.id === "sellbird";
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => navigate(tab.path)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${active
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                      }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <Button variant="outline" onClick={() => navigate("/sellbird")} className="w-full rounded-full sm:w-auto">
              Sellbird Setup
            </Button>
            <Button variant="outline" onClick={() => navigate("/find-leads")} className="w-full rounded-full sm:w-auto">
              <Radar className="mr-1.5 size-4 text-primary" />
              Find Leads
            </Button>
          </div>
        </div>
      )}

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      {isSellbird && (
        <div className="dashboard-summary grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="cursor-pointer transition hover:border-primary/40" onClick={() => navigate("/find-leads")}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">Total Discovered Companies</CardTitle>
              <Building2 className="size-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold tabular-nums">
                <AnimatedNumber value={prospectingOverview?.metrics?.companiesDiscovered ?? 0} />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {prospectingOverview?.metrics?.companiesProfiled ?? 0} profiled · {prospectingOverview?.metrics?.buyingSignalsDetected ?? 0} signals
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer transition hover:border-primary/40" onClick={() => navigate("/find-leads")}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">Qualified Leads</CardTitle>
              <CheckCircle2 className="size-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold tabular-nums">
                <AnimatedNumber value={prospectingOverview?.metrics?.qualifiedProspects ?? 0} />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {prospectingOverview?.metrics?.leadsImported ?? 0} imported to NOVA · {prospectingOverview?.metrics?.emailsVerified ?? 0} verified emails
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer transition hover:border-primary/40" onClick={() => navigate("/ase/reports")}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">Meetings Booked</CardTitle>
              <CalendarCheck className="size-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold tabular-nums"><AnimatedNumber value={meetingsBooked} /></div>
              <p className="mt-1 text-xs text-muted-foreground">
                {prospectingOverview?.metrics?.activeCampaigns ?? 0} active prospecting campaigns
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {!isSellbird && (
        <div className="pb-4 border-b border-border/60">
          <AseDashboard sourceGroup="ase" afterTopCards={emailMetrics} />
        </div>
      )}

      {activeView !== "ase" && (
        <>

          {isSellbird && emailMetrics}

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_360px]">
            <Card className="min-w-0">
              <CardHeader className="flex flex-col gap-3 space-y-0 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="text-base">Performance Over Time</CardTitle>
                  <CardDescription>{todayLabel}</CardDescription>
                </div>
                <div className="flex gap-1">
                  {["7D", "30D", "90D"].map((item) => (
                    <Button
                      key={item}
                      size="sm"
                      variant={period === item ? "default" : "secondary"}
                      onClick={() => setPeriod(item)}
                    >
                      {item}
                    </Button>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[240px] md:h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={performanceData}>
                      <defs>
                        <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={chart.primary} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={chart.primary} stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorOpened" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={chart.dim} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={chart.dim} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                      <XAxis dataKey="day" stroke={chart.muted} fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke={chart.muted} fontSize={12} tickLine={false} axisLine={false} />
                      <RechartsTooltip content={<CustomTooltip />} />
                      <Area {...chartMotion} type="monotone" dataKey="sent" name="Sent" stroke={chart.primary} strokeWidth={2} fillOpacity={1} fill="url(#colorSent)" />
                      <Area {...chartMotion} type="monotone" dataKey="opened" name="Opened" stroke={chart.dim} strokeWidth={2} fillOpacity={1} fill="url(#colorOpened)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Calendar performanceData={performanceData} />
          </div>

          <Card className="min-w-0">
            <CardHeader className="flex flex-col gap-3 space-y-0 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-base">Emails Sent by Month</CardTitle>
                <CardDescription>Monthly email sending trends · {todayLabel}</CardDescription>
              </div>
              <div className="text-left sm:text-right">
                <div className="flex items-center gap-1.5 sm:justify-end">
                  <TrendingUp className="size-4 text-primary" />
                  <span className="text-xl font-bold text-primary">{aseEmailPerf.total}</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {isSellbird ? "Total Sellbird Emails" : "Total ASE Emails"}
                </p>
                <p className="text-sm font-semibold">
                  {aseEmailPerf.totalLeads} {isSellbird ? "Sellbird Leads" : "Imported Leads"}
                </p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[220px] md:h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData} barGap={8}>
                    <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
                    <XAxis dataKey="month" stroke={chart.muted} fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke={chart.muted} fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Bar {...chartMotion} dataKey="emails" name="Sent" fill={chart.primary} radius={[6, 6, 0, 0]} maxBarSize={40} />
                    <Bar {...chartMotion} dataKey="opened" name="Opened" fill={chart.dim} radius={[6, 6, 0, 0]} maxBarSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      <CampaignFormDialog
        open={showModal}
        onOpenChange={setShowModal}
        onSubmit={handleCreate}
        submitting={saving}
        error={formError}
      />
    </div>
  );
}

export default Dashboard;
