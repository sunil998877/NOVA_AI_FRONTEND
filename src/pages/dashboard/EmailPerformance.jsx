import React, { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Send,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { useChartColors } from "../../lib/theme";
import { leadApi } from "../../lib/api";

const PERIOD_DAYS = { "7D": 7, "30D": 30, "90D": 90 };

function AnimatedNumber({ value, duration = 900 }) {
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
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
            stat.trend === "up" ? "bg-primary/15 text-primary" : "bg-destructive/15 text-destructive"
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

function MiniCalendar() {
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
          <Button variant="outline" size="icon" className="size-8" onClick={() => setCursor(new Date(year, month - 1, 1))}>
            <ChevronLeft className="size-4" />
          </Button>
          <Button variant="outline" size="icon" className="size-8" onClick={() => setCursor(new Date(year, month + 1, 1))}>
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
              type="button"
              disabled={!day}
              className={`aspect-square rounded-md text-sm font-medium transition-colors ${
                day === today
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

export function EmailPerformance() {
  const [period, setPeriod] = useState("7D");
  const [perf, setPerf] = useState({
    total: 0,
    delivered: 0,
    opened: 0,
    unopened: 0,
    openRate: 0,
    totalLeads: 0,
    performanceData: [],
    monthlyData: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const chart = useChartColors();

  const loadPerformance = useCallback(async (silent = false) => {
    if (!silent) {
      setLoading(true);
      setError("");
    }
    try {
      const res = await leadApi.getEmailPerformance(PERIOD_DAYS[period] || 7);
      const data = res?.data || res || {};
      setPerf({
        total: Number(data.total || 0),
        delivered: Number(data.delivered || 0),
        opened: Number(data.opened || 0),
        unopened: Number(data.unopened || 0),
        openRate: Number(data.openRate || 0),
        totalLeads: Number(data.totalLeads || 0),
        performanceData: Array.isArray(data.performanceData) ? data.performanceData : [],
        monthlyData: Array.isArray(data.monthlyData) ? data.monthlyData : [],
      });
    } catch (err) {
      if (!silent) {
        setError(err?.message || "Failed to load ASE email performance");
      }
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  }, [period]);

  useEffect(() => {
    loadPerformance(false);
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        loadPerformance(true);
      }
    }, 15000);
    return () => clearInterval(interval);
  }, [loadPerformance]);

  const statsCards = [
    { label: "Emails Sent", value: perf.total, icon: Send, trend: "up", change: loading ? "…" : "Live" },
    { label: "Emails Delivered", value: perf.delivered, icon: ArrowUpRight, trend: "up", change: loading ? "…" : "Live" },
    { label: "Emails Opened", value: perf.opened, icon: Eye, trend: "up", change: loading ? "…" : "Live" },
    { label: "Emails Unopened", value: perf.unopened, icon: EyeOff, trend: perf.unopened > 0 ? "down" : "up", change: loading ? "…" : "Live" },
    { label: "Email Open Rate", value: perf.openRate, suffix: "%", icon: TrendingUp, trend: "up", change: loading ? "…" : "Live" },
  ];

  const todayLabel = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Email Campaign Performance</h2>
          <Badge variant="outline" className="border-emerald-300 bg-emerald-50 text-xs text-emerald-700">
            Live · ASE Leads
          </Badge>
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Real-time outreach email delivery, opens, and engagement across imported ASE leads.
        </p>
      </div>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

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
              <CardDescription>{todayLabel} · ASE outreach emails</CardDescription>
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
                <AreaChart data={perf.performanceData}>
                  <defs>
                    <linearGradient id="colorSentPerf" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chart.primary} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={chart.primary} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorOpenedPerf" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chart.dim} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={chart.dim} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="day" stroke={chart.muted} fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke={chart.muted} fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="sent" name="Sent" stroke={chart.primary} strokeWidth={2} fillOpacity={1} fill="url(#colorSentPerf)" />
                  <Area type="monotone" dataKey="opened" name="Opened" stroke={chart.dim} strokeWidth={2} fillOpacity={1} fill="url(#colorOpenedPerf)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        <MiniCalendar />
      </div>

      <Card className="min-w-0">
        <CardHeader className="flex flex-col gap-3 space-y-0 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-base">Emails Sent by Month</CardTitle>
            <CardDescription>Monthly ASE email sending &amp; open trends · {todayLabel}</CardDescription>
          </div>
          <div className="text-left sm:text-right">
            <div className="flex items-center gap-1.5 sm:justify-end">
              <TrendingUp className="size-4 text-primary" />
              <span className="text-xl font-bold text-primary">{perf.total}</span>
            </div>
            <p className="text-xs text-muted-foreground">Total ASE Emails</p>
            <p className="text-sm font-semibold">{perf.totalLeads} Imported Leads</p>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[220px] md:h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={perf.monthlyData} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} vertical={false} />
                <XAxis dataKey="month" stroke={chart.muted} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={chart.muted} fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Bar dataKey="emails" name="Sent" fill={chart.primary} radius={[6, 6, 0, 0]} maxBarSize={40} />
                <Bar dataKey="opened" name="Opened" fill={chart.dim} radius={[6, 6, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default EmailPerformance;

