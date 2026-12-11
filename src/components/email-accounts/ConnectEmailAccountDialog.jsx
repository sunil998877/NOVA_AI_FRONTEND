import React, { useEffect, useState } from "react";
import { Loader2, ShieldCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { emailAccountApi } from "../../services/emailAccount.service";
import { loadGoogleIdentity } from "../../lib/google";

const EMPTY_FORM = {
  scope: "user",
  provider: "gmail",
  name: "",
  email: "",
  replyTo: "",
  host: "smtp.gmail.com",
  port: 465,
  username: "",
  password: "",
  secure: true,
  dailyLimit: 500,
  hourlyLimit: 100,
  isDefault: false,
};

export function ConnectEmailAccountDialog({
  open,
  onOpenChange,
  providers = [],
  canManageOrg = false,
  defaultScope = "user",
  initialAccount = null,
  onCreated,
}) {
  const [form, setForm] = useState({ ...EMPTY_FORM, scope: defaultScope });
  const [showManualSmtp, setShowManualSmtp] = useState(false);
  const [testing, setTesting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    if (initialAccount) {
      setForm({
        ...EMPTY_FORM,
        scope: initialAccount.scope || (canManageOrg ? defaultScope : "user"),
        provider: initialAccount.provider || "gmail",
        name: initialAccount.name || "",
        email: initialAccount.email || "",
        replyTo: initialAccount.reply_to || initialAccount.email || "",
        host: initialAccount.host || "smtp.gmail.com",
        port: Number(initialAccount.port || 465),
        username: initialAccount.username || initialAccount.email || "",
        password: "",
        secure: initialAccount.secure !== undefined ? Boolean(initialAccount.secure) : true,
        dailyLimit: Number(initialAccount.daily_limit || 500),
        hourlyLimit: Number(initialAccount.hourly_limit || 100),
        isDefault: Boolean(initialAccount.is_default),
      });
      setShowManualSmtp(initialAccount.auth_type !== "oauth2");
    } else {
      setForm({ ...EMPTY_FORM, scope: canManageOrg ? defaultScope : "user" });
      setShowManualSmtp(false);
    }
    setStatusMsg("");
    setError("");
  }, [open, defaultScope, canManageOrg, initialAccount]);

  const activePreset = providers.find((p) => p.id === form.provider);

  const handleProviderChange = (providerId) => {
    const preset = providers.find((p) => p.id === providerId);
    setForm((prev) => ({
      ...prev,
      provider: providerId,
      host: preset?.smtp?.host || "",
      port: preset?.smtp?.port || 587,
      secure: preset?.smtp?.secure ?? false,
      dailyLimit: preset?.defaultDailyLimit || 200,
      hourlyLimit: preset?.defaultHourlyLimit || 50,
    }));
    setStatusMsg("");
    setError("");
  };

  const handleTest = async () => {
    setError("");
    setStatusMsg("");
    const resolvedUsername = (form.username || form.email || "").trim();
    if (!form.host.trim() || !resolvedUsername || !form.password) {
      setError("Please enter Email Address, SMTP Host, and SMTP Password / App Password before testing.");
      return;
    }
    setTesting(true);
    try {
      const res = await emailAccountApi.testConnection({
        host: form.host,
        port: Number(form.port),
        username: resolvedUsername,
        email: form.email,
        password: form.password,
        secure: Boolean(form.secure),
      });
      setStatusMsg(res.message || "SMTP connection verified");
    } catch (err) {
      setError(err.message || "SMTP verification failed");
    } finally {
      setTesting(false);
    }
  };

  const handleOAuthConnect = async () => {
    setError("");
    setStatusMsg("");
    try {
      const res = await emailAccountApi.startOAuth(form.provider, {
        scope: form.scope,
        email: form.email,
      });
      const isGoogle = form.provider === "gmail" || form.provider === "google_workspace";
      if (isGoogle && res?.clientId) {
        const google = await loadGoogleIdentity();
        if (google?.accounts?.oauth2?.initCodeClient) {
          const codeClient = google.accounts.oauth2.initCodeClient({
            client_id: res.clientId,
            scope: "https://mail.google.com/ https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile",
            ux_mode: "popup",
            callback: async (response) => {
              if (response?.error) {
                setError(response.error_description || response.error);
                return;
              }
              if (!response?.code) {
                setError("Google did not return an authorization code");
                return;
              }
              setSaving(true);
              try {
                await emailAccountApi.exchangeOAuthCode(form.provider, {
                  code: response.code,
                  scope: form.scope,
                });
                onCreated?.();
                onOpenChange(false);
              } catch (err) {
                setError(err.message || "Failed to connect Google account");
              } finally {
                setSaving(false);
              }
            },
          });
          codeClient.requestCode();
          return;
        }
      }
      if (res?.url) {
        window.location.href = res.url;
      }
    } catch (err) {
      setError(err.message || "OAuth is not configured for this provider");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await emailAccountApi.create({
        ...form,
        port: Number(form.port),
        dailyLimit: Number(form.dailyLimit),
        hourlyLimit: Number(form.hourlyLimit),
        username: form.username || form.email,
      });
      onCreated?.();
      onOpenChange(false);
    } catch (err) {
      setError(err.message || "Failed to save email account");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[687px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Connect Email Account</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {canManageOrg && (
            <div className="space-y-1.5">
              <Label>Account Scope</Label>
              <select
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={form.scope}
                onChange={(e) => setForm((p) => ({ ...p, scope: e.target.value }))}
              >
                <option value="user">Personal (Only Me)</option>
                <option value="organization">Organization (Shared)</option>
              </select>
            </div>
          )}

          <div className="space-y-1.5">
            <Label>Email Provider</Label>
            <select
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={form.provider}
              onChange={(e) => handleProviderChange(e.target.value)}
            >
              {(providers.length ? providers : [
                { id: "gmail", label: "Gmail" },
                { id: "google_workspace", label: "Google Workspace" },
                { id: "outlook", label: "Microsoft Outlook" },
                { id: "microsoft_365", label: "Microsoft 365" },
                { id: "hostinger", label: "Hostinger" },
                { id: "zoho", label: "Zoho Mail" },
                { id: "custom", label: "Custom SMTP" },
              ]).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {activePreset?.oauthConfigured && (
            <div className="space-y-2 rounded-lg border border-border bg-muted/30 p-3">
              <Button
                type="button"
                className="w-full"
                onClick={handleOAuthConnect}
              >
                Connect {activePreset.label} with OAuth2
              </Button>
              <button
                type="button"
                className="w-full text-center text-xs text-muted-foreground underline hover:text-foreground"
                onClick={() => setShowManualSmtp((prev) => !prev)}
              >
                {showManualSmtp ? "Hide manual SMTP settings" : "Or connect manually with SMTP / App Password"}
              </button>
            </div>
          )}

          {(!activePreset?.oauthConfigured || showManualSmtp) && (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Sender Name</Label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g. Sales Team"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Email Address</Label>
                  <Input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="space-y-1.5 sm:col-span-2">
                  <Label>SMTP Host</Label>
                  <Input
                    required
                    value={form.host}
                    onChange={(e) => setForm((p) => ({ ...p, host: e.target.value }))}
                    placeholder="smtp.hostinger.com"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Port</Label>
                  <Input
                    type="number"
                    required
                    value={form.port}
                    onChange={(e) => {
                      const nextPort = Number(e.target.value);
                      setForm((p) => ({ ...p, port: nextPort, secure: nextPort === 465 }));
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>SMTP Username</Label>
                  <Input
                    value={form.username}
                    onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))}
                    placeholder="Defaults to email"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>SMTP Password / App Password</Label>
                  <Input
                    type="password"
                    required
                    value={form.password}
                    onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                    placeholder="16-char App Password"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Daily Limit</Label>
                  <Input
                    type="number"
                    value={form.dailyLimit}
                    onChange={(e) => setForm((p) => ({ ...p, dailyLimit: Number(e.target.value) }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Hourly Limit</Label>
                  <Input
                    type="number"
                    value={form.hourlyLimit}
                    onChange={(e) => setForm((p) => ({ ...p, hourlyLimit: Number(e.target.value) }))}
                  />
                </div>
              </div>

              {activePreset?.dnsGuidance && (
                <div className="rounded-lg border border-border bg-muted/40 p-3 text-xs space-y-1 text-muted-foreground">
                  <div className="font-medium text-foreground flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Deliverability Guidance (SPF / DKIM / DMARC)
                  </div>
                  <div>SPF: <code>{activePreset.dnsGuidance.spf}</code></div>
                  <div>DKIM: {activePreset.dnsGuidance.dkim}</div>
                  <div>DMARC: <code>{activePreset.dnsGuidance.dmarc}</code></div>
                </div>
              )}

              {statusMsg && <div className="text-xs text-emerald-400">{statusMsg}</div>}
              {error && <div className="text-xs text-rose-400">{error}</div>}

              <DialogFooter className="gap-2">
                <Button type="button" variant="outline" onClick={handleTest} disabled={testing}>
                  {testing && <Loader2 className="w-3.5 h-3.5 mr-1 animate-spin" />}
                  Test Connection
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving && <Loader2 className="w-3.5 h-3.5 mr-1 animate-spin" />}
                  Save Account
                </Button>
              </DialogFooter>
            </>
          )}
          {activePreset?.oauthConfigured && !showManualSmtp && error && (
            <div className="text-xs text-rose-400">{error}</div>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
