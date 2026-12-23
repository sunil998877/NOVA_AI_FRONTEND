import React, { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, XCircle, Plus } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Badge } from "../../components/ui/badge";
import { useToast } from "../../components/ui/toast";
import { prospectingService } from "../../services/prospecting.service";

export default function ProspectingCampaigns() {
  const { success, error: toastError } = useToast();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    name: "",
    target_count: 10,
    min_qualification_score: 60,
    dry_run: true,
    auto_import: false,
    discovery_providers: ["osm"],
  });

  const load = () => {
    setLoading(true);
    prospectingService
      .listCampaigns()
      .then(setCampaigns)
      .catch((err) => toastError("Load failed", err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (!campaigns.some((c) => c.status === "RUNNING")) return undefined;
    const timer = setInterval(() => {
      prospectingService.listCampaigns().then(setCampaigns).catch(() => {});
    }, 4000);
    return () => clearInterval(timer);
  }, [campaigns]);

  const createCampaign = async (andStart) => {
    if (!String(form.name || "").trim()) {
      toastError("Campaign name required", "Enter a name for this prospecting campaign.");
      return;
    }
    try {
      setCreating(true);
      const created = await prospectingService.createCampaign(form);
      if (andStart && created?.id) {
        await prospectingService.startCampaign(created.id);
        success("Campaign started", "Discovery pipeline is running.");
      } else {
        success("Campaign created", "Click Start when ready to run discovery.");
      }
      setForm({ ...form, name: "" });
      load();
    } catch (err) {
      toastError(andStart ? "Start failed" : "Create failed", err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    await createCampaign(true);
  };

  const handleAction = async (id, action) => {
    try {
      if (action === "start") await prospectingService.startCampaign(id);
      if (action === "pause") await prospectingService.pauseCampaign(id);
      if (action === "resume") await prospectingService.resumeCampaign(id);
      if (action === "cancel") await prospectingService.cancelCampaign(id);
      success("Campaign updated", `Action '${action}' applied.`);
      load();
    } catch (err) {
      toastError("Action failed", err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Prospecting Campaigns</h1>
        <p className="text-sm text-muted-foreground">
          Launch controlled discovery runs (dry-run by default), pause, resume, or cancel jobs.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New Prospecting Campaign</CardTitle>
          <CardDescription>Uses your saved ICP and signal settings from the Setup Wizard.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="grid gap-4 md:grid-cols-4 items-end">
            <div className="space-y-1 md:col-span-2">
              <Label>Campaign Name</Label>
              <Input
                required
                placeholder="e.g. Q1 Austin SaaS Dry Run"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Target Companies</Label>
              <Input
                type="number"
                min={1}
                max={200}
                value={form.target_count}
                onChange={(e) => setForm({ ...form, target_count: Number(e.target.value) || 10 })}
              />
            </div>
            <div className="space-y-1">
              <Label>Min Score</Label>
              <Input
                type="number"
                min={0}
                max={100}
                value={form.min_qualification_score}
                onChange={(e) => setForm({ ...form, min_qualification_score: Number(e.target.value) || 60 })}
              />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.dry_run}
                onChange={(e) => setForm({ ...form, dry_run: e.target.checked, auto_import: e.target.checked ? false : form.auto_import })}
              />
              Dry-run mode (no NOVA lead import)
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                disabled={form.dry_run}
                checked={!form.dry_run && form.auto_import}
                onChange={(e) => setForm({ ...form, auto_import: e.target.checked })}
              />
              Auto-import qualified leads
            </label>
            <div className="md:col-span-2 flex flex-wrap justify-end gap-2">
              <Button type="button" variant="outline" disabled={creating} onClick={() => createCampaign(false)}>
                <Plus className="mr-2 h-4 w-4" /> Save Draft
              </Button>
              <Button type="submit" disabled={creating}>
                <Play className="mr-2 h-4 w-4" /> Create & Start
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Campaigns</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {loading ? (
            <p className="text-sm text-muted-foreground">Loading...</p>
          ) : campaigns.length === 0 ? (
            <p className="text-sm text-muted-foreground">No campaigns created yet.</p>
          ) : (
            campaigns.map((c) => (
              <div key={c.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{c.name}</span>
                    <Badge variant={c.status === "COMPLETED" ? "default" : "secondary"}>{c.status}</Badge>
                    <Badge variant="outline">{c.dry_run ? "Dry Run" : "Live Import"}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Discovered: {c.stats?.companies_discovered ?? 0} · Profiled: {c.stats?.companies_profiled ?? 0} · Signals:{" "}
                    {c.stats?.signals_detected ?? 0} · Qualified: {c.stats?.qualified_count ?? 0}
                  </div>
                  {c.last_error && <div className="text-xs text-destructive">{c.last_error}</div>}
                </div>
                <div className="flex gap-2">
                  {c.status === "DRAFT" && (
                    <Button size="sm" onClick={() => handleAction(c.id, "start")}>
                      <Play className="mr-1 h-3 w-3" /> Start
                    </Button>
                  )}
                  {c.status === "RUNNING" && (
                    <Button size="sm" variant="outline" onClick={() => handleAction(c.id, "pause")}>
                      <Pause className="mr-1 h-3 w-3" /> Pause
                    </Button>
                  )}
                  {(c.status === "PAUSED" || c.status === "FAILED") && (
                    <Button size="sm" onClick={() => handleAction(c.id, "resume")}>
                      <RotateCcw className="mr-1 h-3 w-3" /> Resume
                    </Button>
                  )}
                  {c.status !== "CANCELLED" && c.status !== "COMPLETED" && (
                    <Button size="sm" variant="destructive" onClick={() => handleAction(c.id, "cancel")}>
                      <XCircle className="mr-1 h-3 w-3" /> Cancel
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
