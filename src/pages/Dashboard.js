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
import { Badge } from "../components/ui/badge";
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

function AnimatedNumber({ value, duration = 1500 }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = Number(value) || 0;
    if (end === 0) {
      setDisplayValue(0);
      return undefined;
    }
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{displayValue.toLocaleString()}</span>;
}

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
          <AnimatedNumber value={stat.value} />
          {stat.suffix || ""}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
      </CardContent>
    </Card>
  );
}

function Calendar() {
  const todayDate = new Date();
  const [cursor, setCursor] = useState(() => new Date(todayDate.getFullYear(), todayDate.getMonth(), 1));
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
          {days.map((day, index) => (
            <button
              key={index}
              disabled={!day}
              className={`aspect-square rounded-md text-sm font-medium transition-colors ${day === today
                  ? "bg-primary text-primary-foreground"
                  : day
                    ? "text-foreground hover:bg-secondary"
                    : "invisible"
                }`}
            >
              {day || ""}
            </button>
          ))}
        </div>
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

function Dashboard() {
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
  const chart = useChartColors();

  useEffect(() => {
    prospectingService.getOverview().then(setProspectingOverview).catch(() => {});
    if (typeof leadApi?.getReports === "function") {
      leadApi
        .getReports()
        .then((res) => setMeetingsBooked(Number(res?.data?.outcomes?.meetings || 0)))
        .catch(() => {});
    }
  }, []);

  const sent = Number(stats.total || 0);
  const delivered = Number(stats.delivered || 0);
  const opened = Number(stats.opened || 0);
  const unopened = stats.unopened !== undefined ? Number(stats.unopened) : Math.max(delivered - opened, 0);
  const openRate = stats.openRate !== undefined ? Number(stats.openRate) : (delivered > 0 ? Number(((opened / delivered) * 100).toFixed(1)) : 0);

  const statsCards = [
    { label: "Emails Sent", value: sent, icon: Send, trend: "up", change: loading ? "…" : "Live" },
    { label: "Emails Delivered", value: delivered, icon: ArrowUpRight, trend: "up", change: loading ? "…" : "Live" },
    { label: "Emails Opened", value: opened, icon: Eye, trend: "up", change: loading ? "…" : "Live" },
    { label: "Emails Unopened", value: unopened, icon: EyeOff, trend: unopened > 0 ? "down" : "up", change: loading ? "…" : "Live" },
    { label: "Email Open Rate", value: openRate, suffix: "%", icon: TrendingUp, trend: "up", change: loading ? "…" : "Live" },
  ];

  const monthlyData = useMemo(() => buildMonthlyData(campaigns, mails), [campaigns, mails]);
  const performanceData = useMemo(() => buildWeeklyPerformance(mails), [mails]);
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Dashboard</h2>
          <p className="text-sm text-muted-foreground md:text-base">
            Welcome{user?.fullName ? `, ${user.fullName.split(" ")[0]}` : ""} — your campaigns and tracking from NOVA.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-border bg-muted/40 p-1">
            {[
              { id: "all", label: "All" },
              { id: "campaigns", label: "Email Campaigns" },
              { id: "ase", label: "ASE Dashboard" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveView(tab.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  activeView === tab.id
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <Button variant="outline" onClick={() => navigate("/prospecting/campaigns")} className="w-full rounded-full sm:w-auto">
            <Radar className="mr-1.5 size-4 text-primary" />
            New Campaign
          </Button>
          <Button onClick={() => setShowModal(true)} className="w-full rounded-full sm:w-auto">
            <Plus />
            Add Email Campaign
          </Button>
        </div>
      </div>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="cursor-pointer transition hover:border-primary/40" onClick={() => navigate("/prospecting/companies")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Total Discovered Companies</CardTitle>
            <Building2 className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums">
              {prospectingOverview?.metrics?.companiesDiscovered ?? 0}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {prospectingOverview?.metrics?.companiesProfiled ?? 0} profiled · {prospectingOverview?.metrics?.buyingSignalsDetected ?? 0} signals
            </p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer transition hover:border-primary/40" onClick={() => navigate("/prospecting/qualified")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Qualified Leads</CardTitle>
            <CheckCircle2 className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums">
              {prospectingOverview?.metrics?.qualifiedProspects ?? 0}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {prospectingOverview?.metrics?.leadsImported ?? 0} imported to NOVA · {prospectingOverview?.metrics?.emailsVerified ?? 0} verified emails
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Emails Sent</CardTitle>
            <Send className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums">{sent}</div>
            <p className="mt-1 text-xs text-muted-foreground">{openRate}% open rate · {delivered} delivered</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer transition hover:border-primary/40" onClick={() => navigate("/ase/reports")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Meetings Booked</CardTitle>
            <CalendarCheck className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums">{meetingsBooked}</div>
            <p className="mt-1 text-xs text-muted-foreground">
              {prospectingOverview?.metrics?.activeCampaigns ?? 0} active prospecting campaigns
            </p>
          </CardContent>
        </Card>
      </div>

      {(prospectingOverview?.recentCampaigns || []).length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Recent Prospecting Activity</CardTitle>
              <CardDescription>Campaign status and discovery runs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {prospectingOverview.recentCampaigns.slice(0, 4).map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-lg border px-3 py-2 text-xs">
                  <div>
                    <div className="font-semibold text-foreground">{c.name}</div>
                    <div className="text-muted-foreground">
                      Discovered {c.stats?.companies_discovered ?? 0} · Qualified {c.stats?.qualified_count ?? 0}
                    </div>
                  </div>
                  <Badge variant={c.status === "COMPLETED" ? "default" : "secondary"}>{c.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Lead Qualification Summary</CardTitle>
              <CardDescription>Prospecting funnel into NOVA Lead Operations</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border p-3">
                <div className="text-muted-foreground">Decision-Makers</div>
                <div className="mt-1 text-lg font-bold">{prospectingOverview?.metrics?.decisionMakersFound ?? 0}</div>
              </div>
              <div className="rounded-lg border p-3">
                <div className="text-muted-foreground">Verified Emails</div>
                <div className="mt-1 text-lg font-bold">{prospectingOverview?.metrics?.emailsVerified ?? 0}</div>
              </div>
              <div className="rounded-lg border p-3">
                <div className="text-muted-foreground">Qualified</div>
                <div className="mt-1 text-lg font-bold">{prospectingOverview?.metrics?.qualifiedProspects ?? 0}</div>
              </div>
              <div className="rounded-lg border p-3">
                <div className="text-muted-foreground">Imported to ASE</div>
                <div className="mt-1 text-lg font-bold">{prospectingOverview?.metrics?.leadsImported ?? 0}</div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeView !== "ase" && (
        <>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {statsCards.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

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
                  <Area type="monotone" dataKey="sent" name="Sent" stroke={chart.primary} strokeWidth={2} fillOpacity={1} fill="url(#colorSent)" />
                  <Area type="monotone" dataKey="opened" name="Opened" stroke={chart.dim} strokeWidth={2} fillOpacity={1} fill="url(#colorOpened)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        <Calendar />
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
              <span className="text-xl font-bold text-primary">{stats.total || 0}</span>
            </div>
            <p className="text-xs text-muted-foreground">Total Emails</p>
            <p className="text-sm font-semibold">{stats.campaigns || 0} Campaigns</p>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[220px] md:h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
                <XAxis dataKey="month" stroke={chart.muted} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={chart.muted} fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Bar dataKey="emails" name="Emails" fill={chart.primary} radius={[6, 6, 0, 0]} maxBarSize={40} />
                <Bar dataKey="campaigns" name="Campaigns" fill={chart.dim} radius={[6, 6, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
        </>
      )}

      {activeView !== "campaigns" && (
        <div className={activeView === "all" ? "pt-4 border-t border-border/60" : ""}>
          <AseDashboard />
        </div>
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
