import { AnimatedNumber } from "../components/dashboardMotion";
import React, { useMemo, useState } from "react";
import { Search, Eye, AlertTriangle, MailOpen } from "lucide-react";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { useWorkspaceData } from "../hooks/useWorkspaceData";
import { mailEvent } from "../lib/campaigns";
import { SegmentedPagination } from "../components/ui/pagination";

function eventBadge(event, openCount) {
  if (event === "Opened") return <Badge variant="success">Opened {openCount > 1 ? `(${openCount}x)` : ""}</Badge>;
  if (event === "Clicked") return <Badge>Clicked</Badge>;
  if (event === "Sent") return <Badge variant="outline" className="border-blue-500/40 text-blue-600">Sent</Badge>;
  if (event === "Bounced") return <Badge variant="destructive">Bounced</Badge>;
  return <Badge variant="outline">{event}</Badge>;
}

const PAGE_SIZE = 10;

function EmailTracking() {
  const { campaigns, mails, stats, loading, error } = useWorkspaceData();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);

  const campaignsById = useMemo(
    () => Object.fromEntries(campaigns.map((campaign) => [String(campaign.id), campaign])),
    [campaigns]
  );

  const events = useMemo(
    () => mails.map((mail) => mailEvent(mail, campaignsById)),
    [mails, campaignsById]
  );

  const filtered = events.filter((row) => {
    const matchesQuery =
      row.email.toLowerCase().includes(query.toLowerCase()) ||
      row.campaign.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === "all" || row.event.toLowerCase() === filter;
    return matchesQuery && matchesFilter;
    
  });

  const openedCount = events.filter((row) => row.event === "Opened").length;

  const statsCards = [
    { label: "Opens", value: String(stats.opened || openedCount), icon: Eye },
    { label: "Recipients", value: String(stats.total || events.length), icon: MailOpen },
    { label: "Bounces", value: String(events.filter((row) => row.event === "Bounced").length), icon: AlertTriangle },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Email tracking</h2>
        <p className="text-sm text-muted-foreground md:text-base">
          Opens and delivery events as they come in.
        </p>
      </div>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <div className="dashboard-summary grid grid-cols-1 gap-4 sm:grid-cols-3">
        {statsCards.map((item) => (
          <Card key={item.label}>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{item.label}</CardTitle>
              <item.icon className="size-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold tabular-nums"><AnimatedNumber value={item.value} /></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search email or campaign..." className="pl-8" />
        </div>
        <div className="flex flex-wrap gap-2">
          {["all", "opened", "sent", "queued", "bounced"].map((item) => (
            <Button key={item} size="sm" variant={filter === item ? "default" : "secondary"} onClick={() => setFilter(item)}>
              {item[0].toUpperCase() + item.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {(() => {
        const totalPages = Math.max(2, Math.ceil(filtered.length / PAGE_SIZE));
        const safePage = Math.min(page, totalPages);
        const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
        return (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Recent events</CardTitle>
                <CardDescription>Latest engagement from delivered campaigns</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-10 text-center">#</TableHead>
                      <TableHead>Recipient</TableHead>
                      <TableHead>Campaign</TableHead>
                      <TableHead>Event</TableHead>
                      <TableHead>Opens</TableHead>
                      <TableHead>Device</TableHead>
                      <TableHead>Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paged.map((row, idx) => (
                      <TableRow key={row.id}>
                        <TableCell className="text-center text-muted-foreground text-xs">{(safePage - 1) * PAGE_SIZE + idx + 1}</TableCell>
                        <TableCell className="font-medium">
                          <div>{row.email}</div>
                          {row.name ? <div className="text-xs text-muted-foreground">{row.name}</div> : null}
                        </TableCell>
                        <TableCell>{row.campaign}</TableCell>
                        <TableCell>{eventBadge(row.event, row.openCount)}</TableCell>
                        <TableCell className="tabular-nums font-semibold text-primary">
                          {row.openCount > 0 ? row.openCount : "—"}
                        </TableCell>
                        <TableCell className="text-muted-foreground">{row.device}</TableCell>
                        <TableCell className="text-muted-foreground">{row.time}</TableCell>
                      </TableRow>
                    ))}
                    {filtered.length > 0 && paged.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="py-8 text-center text-sm text-muted-foreground">
                          No additional records on page {safePage}.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
                {filtered.length === 0 ? (
                  <p className="py-8 text-center text-sm text-muted-foreground">
                    {loading ? "Loading events..." : "No tracking events yet. Add recipients to a campaign."}
                  </p>
                ) : null}
              </CardContent>
            </Card>

            <div className="flex flex-col items-center justify-center -mt-3 mb-6 gap-2">
              <SegmentedPagination
                currentPage={safePage}
                totalPages={totalPages}
                onPageChange={(p) => setPage(p)}
              />
              <p className="text-center text-xs text-muted-foreground">
                Page {safePage} of {totalPages} &nbsp;·&nbsp; {filtered.length} event{filtered.length !== 1 ? "s" : ""}
              </p>
            </div>
          </>
        );
      })()}
    </div>
  );
}

export default EmailTracking;
