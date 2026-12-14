import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ExternalLink, Send } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { useToast } from "../../components/ui/toast";
import { prospectingService } from "../../services/prospecting.service";

function PageShell({ title, subtitle, actions, loading, empty, children }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {actions}
      </div>
      {loading ? (
        <div className="text-sm text-muted-foreground">Loading...</div>
      ) : empty ? (
        <Card>
          <CardContent className="p-6 text-sm text-muted-foreground">{empty}</CardContent>
        </Card>
      ) : (
        children
      )}
    </div>
  );
}

export function DiscoveredCompanies() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  const load = (queryText = q) => {
    setLoading(true);
    prospectingService
      .listCompanies({ q: queryText })
      .then((res) => setItems(res?.data || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load("");
  }, []);

  return (
    <PageShell
      title="Discovered Companies"
      subtitle="Deduplicated businesses found across configured discovery providers."
      actions={
        <div className="flex gap-2">
          <Input
            placeholder="Search name, domain, industry..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-64"
          />
          <Button variant="outline" onClick={() => load(q)}>
            Search
          </Button>
        </div>
      }
      loading={loading}
      empty={items.length === 0 ? "No companies discovered yet." : null}
    >
      <div className="grid gap-3">
        {items.map((c) => (
          <Card key={c.id}>
            <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{c.name}</span>
                  {c.domain && <Badge variant="outline">{c.domain}</Badge>}
                  <Badge variant="secondary">{c.profile_status}</Badge>
                </div>
                <div className="text-xs text-muted-foreground">
                  {[c.industry, c.city, c.country].filter(Boolean).join(" · ") || "No location/industry"} · Source: {c.source}
                </div>
              </div>
              {c.source_url && (
                <a href={c.source_url} target="_blank" rel="noreferrer" className="text-xs text-primary flex items-center gap-1">
                  Source <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}

export function CompanyProfiles() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    prospectingService
      .listCompanies({ profileStatus: "PROFILED" })
      .then((res) => setItems(res?.data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageShell
      title="Company Profiles"
      subtitle="Structured website analysis, detected tech stack, and ATS boards."
      loading={loading}
      empty={items.length === 0 ? "No profiled companies yet." : null}
    >
      <div className="grid gap-4">
        {items.map((c) => {
          const prof = c.profile_data || {};
          return (
            <Card key={c.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{c.name}</CardTitle>
                  <Badge variant="outline">{c.domain || c.website}</Badge>
                </div>
                <CardDescription>{prof.summary || "Website profiled."}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                <div className="flex flex-wrap gap-1">
                  {(prof.technologies || []).map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>
                <div className="text-muted-foreground">
                  Pages inspected: {(prof.pages || []).length} · Sitemap URLs: {prof.sitemap_page_count ?? 0}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </PageShell>
  );
}

export function BuyingSignals() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    prospectingService
      .listSignals()
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageShell
      title="Buying Signals"
      subtitle="Observed hiring, launch, expansion, and technology signals with evidence URLs."
      loading={loading}
      empty={items.length === 0 ? "No buying signals detected yet." : null}
    >
      <div className="grid gap-3">
        {items.map((s) => (
          <Card key={s.id}>
            <CardContent className="space-y-2 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">{s.company_name || `Company #${s.company_id}`}</span>
                  <Badge variant="outline">{s.signal_type}</Badge>
                  <Badge variant={s.verification_status === "VERIFIED" ? "default" : "secondary"}>
                    {s.verification_status}
                  </Badge>
                </div>
                <span className="text-xs text-muted-foreground">Confidence: {Math.round((s.confidence || 0) * 100)}%</span>
              </div>
              <div className="text-sm font-medium">{s.title}</div>
              <p className="text-xs text-muted-foreground">{s.evidence}</p>
              {s.source_url && (
                <a href={s.source_url} target="_blank" rel="noreferrer" className="text-xs text-primary inline-flex items-center gap-1">
                  Verify source <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}

export function DecisionMakers() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    prospectingService
      .listContacts()
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageShell
      title="Decision Makers"
      subtitle="Extracted contacts with real source attribution and honest email verification statuses."
      loading={loading}
      empty={items.length === 0 ? "No decision makers discovered yet." : null}
    >
      <div className="grid gap-3">
        {items.map((p) => (
          <Card key={p.id}>
            <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{p.full_name || "Unnamed"}</span>
                  <Badge variant="outline">{p.job_title || "Role unknown"}</Badge>
                  <Badge variant={p.email_verification_status === "verified" ? "default" : "secondary"}>
                    {p.email_verification_status}
                  </Badge>
                </div>
                <div className="text-xs text-muted-foreground">
                  {p.company_name} · {p.email || "No email"} · Source: {p.source}
                </div>
              </div>
              {p.source_url && (
                <a href={p.source_url} target="_blank" rel="noreferrer" className="text-xs text-primary inline-flex items-center gap-1">
                  Source <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}

export function QualifiedLeads() {
  const { success, error: toastError } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const load = () => {
    setLoading(true);
    prospectingService
      .listQualifications()
      .then(setItems)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleImport = async (id) => {
    try {
      setBusyId(id);
      const res = await prospectingService.importQualification(id, { consentEmail: false });
      success("Transferred to NOVA", `Lead #${res.leadId} (${res.status})`);
      load();
    } catch (err) {
      toastError("Transfer failed", err.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <PageShell
      title="Qualified Prospects"
      subtitle="Scored against your ICP with transparent factor breakdowns and NOVA import controls."
      loading={loading}
      empty={items.length === 0 ? "No qualified prospects scored yet." : null}
    >
      <div className="grid gap-4">
        {items.map((q) => (
          <Card key={q.id}>
            <CardContent className="flex flex-wrap items-start justify-between gap-4 p-4">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{q.company_name}</span>
                  {q.contact_name && <span className="text-sm text-muted-foreground">· {q.contact_name} ({q.contact_title})</span>}
                  <Badge variant={q.status === "QUALIFIED" || q.status === "IMPORTED" ? "default" : "secondary"}>
                    Score {q.score}/100 · {q.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{q.explanation}</p>
                {q.missing_info?.length > 0 && (
                  <div className="text-xs text-amber-600">Missing: {q.missing_info.join(", ")}</div>
                )}
              </div>
              <div className="flex items-center gap-2">
                {q.nova_lead_id ? (
                  <Badge variant="outline">NOVA Lead #{q.nova_lead_id}</Badge>
                ) : (
                  <Button
                    size="sm"
                    disabled={busyId === q.id || !q.contact_email}
                    onClick={() => handleImport(q.id)}
                  >
                    <Send className="mr-1 h-3 w-3" /> Import to NOVA
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}

export function ImportHistory() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    prospectingService
      .listImports()
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageShell
      title="Import History"
      subtitle="Authenticated Python-to-NOVA lead handoffs with idempotency tracking."
      loading={loading}
      empty={items.length === 0 ? "No prospect imports recorded yet." : null}
    >
      <div className="grid gap-3">
        {items.map((log) => (
          <Card key={log.id}>
            <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">{log.company_name || "Prospect"}</span>
                  <span className="text-xs text-muted-foreground">{log.contact_email}</span>
                  <Badge variant={log.status === "FAILED" ? "destructive" : "default"}>{log.status}</Badge>
                </div>
                <div className="text-xs text-muted-foreground">Key: {log.idempotency_key}</div>
                {log.error_message && <div className="text-xs text-destructive">{log.error_message}</div>}
              </div>
              {log.nova_lead_id && (
                <Button size="sm" variant="outline" onClick={() => navigate(`/ase/leads/${log.nova_lead_id}`)}>
                  Open Lead #{log.nova_lead_id}
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}

export function ProspectingSettings() {
  const { success, error: toastError } = useToast();
  const [providers, setProviders] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    prospectingService
      .listProviders()
      .then(setProviders)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const saveProvider = async (provider) => {
    const patch = drafts[provider.provider_key] || {};
    try {
      await prospectingService.saveProvider(provider.provider_key, {
        category: provider.category,
        enabled: patch.enabled !== undefined ? patch.enabled : provider.enabled,
        secrets: patch.secrets || undefined,
      });
      success("Provider saved", `${provider.label} updated securely.`);
      load();
    } catch (err) {
      toastError("Save failed", err.message);
    }
  };

  return (
    <PageShell
      title="Prospecting Settings"
      subtitle="Configure modular discovery, enrichment, and email verification providers. API secrets are encrypted at rest."
      loading={loading}
      empty={providers.length === 0 ? "No providers found." : null}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {providers.map((p) => {
          const patch = drafts[p.provider_key] || {};
          const enabled = patch.enabled !== undefined ? patch.enabled : p.enabled;
          return (
            <Card key={p.provider_key}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{p.label}</CardTitle>
                  <Badge variant="outline">{p.category}</Badge>
                </div>
                <CardDescription>
                  {p.configured_secret_keys?.length
                    ? `Configured: ${p.configured_secret_keys.join(", ")}`
                    : p.requires_secret
                      ? "API key required"
                      : "No API key required"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={enabled}
                    onChange={(e) =>
                      setDrafts({
                        ...drafts,
                        [p.provider_key]: { ...patch, enabled: e.target.checked },
                      })
                    }
                  />
                  Enabled
                </label>
                {(p.secret_fields || []).map((field) => (
                  <div key={field} className="space-y-1">
                    <Label className="text-xs capitalize">{field}</Label>
                    <Input
                      type="password"
                      placeholder={p.masked_secrets?.[field] || `Enter ${field}`}
                      value={patch.secrets?.[field] || ""}
                      onChange={(e) =>
                        setDrafts({
                          ...drafts,
                          [p.provider_key]: {
                            ...patch,
                            secrets: { ...(patch.secrets || {}), [field]: e.target.value },
                          },
                        })
                      }
                    />
                  </div>
                ))}
                <Button size="sm" onClick={() => saveProvider(p)}>
                  Save Provider
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </PageShell>
  );
}
