import { AnimatedNumber } from "../../components/dashboardMotion";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Flame,
  Clock,
  CheckCircle,
  TrendingUp,
  Activity,
  ArrowUpRight,
  Phone,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { aseService } from "../../services/ase.service";
import { getSocket } from "../../services/socket";

function withTimeout(promise, ms = 3000, fallback = null) {
  return Promise.race([
    promise,
    new Promise((resolve) => setTimeout(() => resolve(fallback), ms)),
  ]);
}

const defaultDashboardMetrics = {
  totalLeads: 0,
  newLeads: 0,
  contacted: 0,
  engaged: 0,
  interested: 0,
  callbacksRequired: 0,
  overdueCallbacks: 0,
  won: 0,
  lost: 0,
  dnc: 0,
  conversionRate: "0%",
};

export default function AseDashboard({ compact = false, sourceGroup = "all", afterTopCards = null }) {
  const [metrics, setMetrics] = useState(defaultDashboardMetrics);
  const [callbacks, setCallbacks] = useState([]);
  const [leads, setLeads] = useState([]);
  const [queueStatus, setQueueStatus] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      setRefreshing(true);
      try {
        const statsParams = sourceGroup && sourceGroup !== "all" ? { sourceGroup } : {};
        const leadsParams = { limit: 50, ...(sourceGroup && sourceGroup !== "all" ? { sourceGroup } : {}) };
        const [m, cb, l] = await Promise.all([
          withTimeout(aseService.getDashboardMetrics(statsParams).catch(() => null), 4000, null),
          withTimeout(aseService.getCallbacks({ overdue: true }).catch(() => ({ items: [] })), 3000, { items: [] }),
          withTimeout(aseService.getLeads(leadsParams).catch(() => ({ items: [] })), 3500, { items: [] }),
        ]);

        if (!isMounted) return;

        if (m) setMetrics(m);
        if (cb?.items) setCallbacks(cb.items);
        if (l?.items) {
          setLeads(
            [...l.items]
              .sort((a, b) => Number(b.priority || 0) - Number(a.priority || 0))
              .slice(0, 5)
          );
        }

        withTimeout(aseService.getQueueStatus().catch(() => null), 2500, null)
          .then((q) => {
            if (isMounted && q) setQueueStatus(q);
          })
          .catch(() => { });
      } catch (err) {

      } finally {
        if (isMounted) setRefreshing(false);
      }
    }

    loadData();

    let socket = null;
    let onQueueEvent = null;
    try {
      socket = getSocket();
      onQueueEvent = () => {
        withTimeout(aseService.getQueueStatus().catch(() => null), 2500, null)
          .then((q) => {
            if (isMounted && q) setQueueStatus(q);
          })
          .catch(() => { });
      };
      socket?.on("lead_import_progress", onQueueEvent);
      socket?.on("lead_import_completed", onQueueEvent);
      socket?.on("company_research_completed", onQueueEvent);
      socket?.on("email_personalization_completed", onQueueEvent);
    } catch {

    }

    return () => {
      isMounted = false;
      if (socket && onQueueEvent) {
        socket.off("lead_import_progress", onQueueEvent);
        socket.off("lead_import_completed", onQueueEvent);
        socket.off("company_research_completed", onQueueEvent);
        socket.off("email_personalization_completed", onQueueEvent);
      }
    };
  }, [sourceGroup]);

  const pipelineStages = [
    { label: "New", count: metrics.newLeads, color: "bg-blue-500" },
    { label: "Contacted", count: metrics.contacted, color: "bg-cyan-500" },
    { label: "Engaged", count: metrics.engaged, color: "bg-indigo-500" },
    { label: "Interested", count: metrics.interested, color: "bg-emerald-500" },
    { label: "Callback", count: metrics.callbacksRequired, color: "bg-amber-500" },
    { label: "Won", count: metrics.won, color: "bg-green-600" },
    { label: "Lost", count: metrics.lost, color: "bg-slate-400" },
  ];

  // Callback counts can overlap lead statuses. Compare counts on one scale, not as shares of a total.
  const largestStage = Math.max(1, ...pipelineStages.map((stage) => stage.count));

  return (
    <div className="sales-overview flex flex-col gap-6 w-full min-w-0">
      {!compact && (<div className="sales-heading flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight">Sales Operations Dashboard</h1>
            <Badge variant="outline" className="nova-status text-xs bg-emerald-50 text-emerald-700 border-emerald-300">
              Autonomous Engine 24/7
            </Badge>
          </div>
          <p className="text-muted-foreground mt-1">
            Real-time pipeline health, SLA callback adherence, and multi-channel conversion.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline">
            <Link to="/ase/callbacks">
              <Clock className="w-4 h-4 mr-2" /> Callbacks Queue
            </Link>
          </Button>
          <Button asChild>
            <Link to="/ase/team-console">
              <Activity className="w-4 h-4 mr-2" /> Team Console
            </Link>
          </Button>
        </div>
      </div>

      )}{" "}

      <div className="sales-metrics grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Ingested Leads</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold"><AnimatedNumber value={metrics.totalLeads} /></div>
            <p className="text-xs text-muted-foreground mt-1">
              Active across CSV / Excel & API Webhook Intake
            </p>
          </CardContent>
        </Card>

        <Card className={metrics.overdueCallbacks > 0 ? "sla-overdue border-rose-400 bg-rose-50/15" : ""}>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Hot Callbacks Required</CardTitle>
            <Flame className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-amber-600"><AnimatedNumber value={metrics.callbacksRequired} /></span>
              {metrics.overdueCallbacks > 0 && (
                <span className="sla-count text-xs font-semibold text-rose-600">
                  ({metrics.overdueCallbacks} SLA Breached)
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Target human response: ≤ 30m</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pipeline Conversion</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-600"><AnimatedNumber value={metrics.conversionRate} /></div>
            <p className="text-xs text-muted-foreground mt-1">
              {metrics.won} Closed Won Deals
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Voice Connection Rate</CardTitle>
            <Phone className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold"><AnimatedNumber value={metrics.callConnectionRate || "—"} /></div>
            <p className="text-xs text-muted-foreground mt-1">Autonomous First Calls</p>
          </CardContent>
        </Card>
      </div>
      {afterTopCards}
      {!compact && (
        <Card className="pipeline-panel">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Autonomous Pipeline Funnel</CardTitle>
                <CardDescription>Live distribution of active leads across lifecycle states</CardDescription>
              </div>
              <Button asChild variant="ghost" size="sm">
                <Link to="/ase/pipeline">
                  Open Sales Pipeline <ArrowUpRight className="ml-1 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="pipeline-stages grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {pipelineStages.map((stage) => (
                <div key={stage.label} className="p-3 border rounded-lg bg-card text-card-foreground">
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className={`w-2 h-2 rounded-full ${stage.color}`} />
                    <span className="text-xs font-medium text-muted-foreground">{stage.label}</span>
                  </div>
                  <div className="text-2xl font-bold"><AnimatedNumber value={stage.count} /></div>
                  <div className="stage-track hidden" aria-hidden="true">
                    <div className={`h-full rounded-full ${stage.color}`} style={{ width: `${100 * stage.count / largestStage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {!compact && queueStatus && (
        <Card>
          <CardHeader>
            <CardTitle>Background Jobs</CardTitle>
            <CardDescription>
              Redis {queueStatus.redis?.ok ? "connected" : queueStatus.redis?.mode || "disabled"}.
              Cache hit rate {Math.round((queueStatus.cache?.hitRate || 0) * 100)}%.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {(queueStatus.queues || []).map((queue) => (
                <div key={queue.name} className="p-3 border rounded-lg">
                  <div className="text-xs text-muted-foreground truncate">{queue.name.replace("nova-", "")}</div>
                  <div className="text-lg font-semibold">{queue.counts?.wait || 0} waiting</div>
                  <div className="text-xs text-muted-foreground">
                    {queue.counts?.active || 0} active · {queue.counts?.failed || 0} failed
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card className={callbacks.length > 0 ? "border-amber-300 dark:border-amber-800" : ""}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500" />
                <CardTitle className="text-base">Hot Callback Action Queue</CardTitle>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to="/ase/callbacks">View All</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {callbacks.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">
                <CheckCircle className="w-8 h-8 mx-auto text-emerald-500 mb-2" />
                All callbacks are within SLA deadlines.
              </div>
            ) : (
              <div className="space-y-3">
                {callbacks.slice(0, 4).map((cb) => (
                  <div key={cb.id} className="flex items-start justify-between p-3 rounded-lg border bg-muted/30">
                    <div>
                      <div className="font-semibold text-sm">{cb.lead_name}</div>
                      <div className="text-xs text-muted-foreground">{cb.lead_company} • {cb.lead_phone}</div>
                      <div className="text-xs text-rose-600 font-semibold mt-1">
                        Overdue: {new Date(cb.due_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </div>
                    </div>
                    <Button asChild size="sm">
                      <Link to={`/ase/leads/${cb.lead_id}`}>Call Now</Link>
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">High-Priority Leads In Flight</CardTitle>
              <Button asChild variant="outline" size="sm">
                <Link to="/ase/leads">Lead Store</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {leads.map((lead) => (
                <Link
                  key={lead.id}
                  to={`/ase/leads/${lead.id}`}
                  className="flex items-center justify-between p-2.5 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div>
                    <div className="font-medium text-sm flex items-center gap-2">
                      {lead.name}
                      <Badge variant="outline" className="text-[10px] px-1 py-0">
                        P-{lead.priority}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">{lead.company} • {lead.email}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {lead.status}
                    </Badge>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
