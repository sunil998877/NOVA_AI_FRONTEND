import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, CheckCircle2, MailCheck, Radar, Send, Sparkles, UserCheck, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { prospectingService } from "../../services/prospecting.service";

export default function ProspectingOverview() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    prospectingService
      .getOverview()
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  const m = data?.metrics || {};
  const readiness = data?.channelReadiness || {};
  const campaigns = data?.recentCampaigns || [];

  const statCards = [
    { label: "Companies Discovered", value: m.companiesDiscovered ?? 0, icon: Building2, path: "/prospecting/companies" },
    { label: "Companies Profiled", value: m.companiesProfiled ?? 0, icon: Sparkles, path: "/prospecting/profiles" },
    { label: "Buying Signals Detected", value: m.buyingSignalsDetected ?? 0, icon: Radar, path: "/prospecting/signals" },
    { label: "Decision-Makers Found", value: m.decisionMakersFound ?? 0, icon: UserCheck, path: "/prospecting/contacts" },
    { label: "Emails Verified", value: m.emailsVerified ?? 0, icon: MailCheck, path: "/prospecting/contacts" },
    { label: "Qualified Prospects", value: m.qualifiedProspects ?? 0, icon: CheckCircle2, path: "/prospecting/qualified" },
    { label: "Leads Imported to NOVA", value: m.leadsImported ?? 0, icon: Send, path: "/prospecting/imports" },
    { label: "Failed Imports", value: m.failedImports ?? 0, icon: AlertCircle, path: "/prospecting/imports" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Prospecting Overview</h1>
          <p className="text-sm text-muted-foreground">
            Discover companies, verify decision-makers, qualify ICP fit, and hand off leads to NOVA ASE.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate("/prospecting/setup")}>
            Setup Wizard
          </Button>
          <Button onClick={() => navigate("/prospecting/campaigns")}>Manage Campaigns</Button>
        </div>
      </div>

      {loading ? (
        <div className="text-sm text-muted-foreground">Loading prospecting metrics...</div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statCards.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.label}
                  className="cursor-pointer transition hover:border-primary/50"
                  onClick={() => navigate(item.path)}
                >
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">{item.label}</CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{item.value}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Outreach Channel Readiness</CardTitle>
                <CardDescription>Channels connected to NOVA ASE for post-import execution.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {["email", "voice", "whatsapp"].map((key) => {
                  const info = readiness[key] || { configured: false, status: "NOT_CONFIGURED" };
                  return (
                    <div key={key} className="flex items-center justify-between rounded-md border p-3">
                      <span className="text-sm font-medium capitalize">{key}</span>
                      <Badge variant={info.configured ? "default" : "secondary"}>{info.status}</Badge>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Prospecting Campaigns</CardTitle>
                <CardDescription>Latest discovery and qualification runs.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {campaigns.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No prospecting campaigns yet.</p>
                ) : (
                  campaigns.slice(0, 5).map((c) => (
                    <div key={c.id} className="flex items-center justify-between rounded-md border p-3">
                      <div>
                        <div className="text-sm font-medium">{c.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {c.dry_run ? "Dry Run" : "Live Transfer"} · Target {c.target_count}
                        </div>
                      </div>
                      <Badge variant={c.status === "COMPLETED" ? "default" : "secondary"}>{c.status}</Badge>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
