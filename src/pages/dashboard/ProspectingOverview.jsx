import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, CalendarCheck, CheckCircle2, Radar } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { leadApi } from "../../lib/api";
import { prospectingService } from "../../services/prospecting.service";

export function ProspectingOverview({
  prospectingOverview: propOverview = null,
  meetingsBooked: propMeetingsBooked = null,
  standalone = true,
}) {
  const navigate = useNavigate();
  const [localOverview, setLocalOverview] = useState(null);
  const [localMeetings, setLocalMeetings] = useState(0);

  useEffect(() => {
    if (propOverview === null) {
      prospectingService.getOverview().then(setLocalOverview).catch(() => { });
    }
    if (propMeetingsBooked === null && typeof leadApi?.getReports === "function") {
      leadApi
        .getReports()
        .then((res) => setLocalMeetings(Number(res?.data?.outcomes?.meetings || 0)))
        .catch(() => { });
    }
  }, [propOverview, propMeetingsBooked]);

  const overview = propOverview ?? localOverview;
  const meetingsBooked = propMeetingsBooked ?? localMeetings;

  return (
    <div className={standalone ? "space-y-6" : "space-y-3"}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className={standalone ? "text-2xl font-bold tracking-tight md:text-3xl" : "text-xl font-bold tracking-tight md:text-2xl"}>
              Prospecting &amp; Outreach Overview
            </h2>
            <Badge variant="outline" className="border-amber-300 bg-amber-50 text-xs text-amber-700">
              Find Leads
            </Badge>
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Company discovery, qualified leads, and meetings booked at a glance.
          </p>
        </div>
        {standalone ? (
          <Button variant="outline" onClick={() => navigate("/find-leads")} className="w-full rounded-full sm:w-auto">
            <Radar className="mr-1.5 size-4 text-primary" />
            Find Leads
          </Button>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="cursor-pointer transition hover:border-primary/40" onClick={() => navigate("/find-leads")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Total Discovered Companies</CardTitle>
            <Building2 className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums">
              {overview?.metrics?.companiesDiscovered ?? 0}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {overview?.metrics?.companiesProfiled ?? 0} profiled · {overview?.metrics?.buyingSignalsDetected ?? 0} signals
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
              {overview?.metrics?.qualifiedProspects ?? 0}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {overview?.metrics?.leadsImported ?? 0} imported to NOVA · {overview?.metrics?.emailsVerified ?? 0} verified emails
            </p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer transition hover:border-primary/40" onClick={() => navigate("/meetings")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Meetings Booked</CardTitle>
            <CalendarCheck className="size-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tabular-nums">{meetingsBooked}</div>
            <p className="mt-1 text-xs text-muted-foreground">
              {overview?.metrics?.activeCampaigns ?? 0} active prospecting campaigns
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default ProspectingOverview;

