import React from "react";
import { AlertTriangle, ArrowLeft, CheckCircle2, Loader2, Mail, MessageSquare, PhoneCall } from "lucide-react";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";

const CHANNEL_CARDS = [
  {
    key: "email",
    title: "Email",
    icon: Mail,
    bullets: [
      "Personalized email campaigns.",
      "Automated email follow-ups.",
      "Existing NOVA email infrastructure.",
    ],
  },
  {
    key: "voice",
    title: "Voice Bot",
    icon: PhoneCall,
    bullets: [
      "AI-powered calling.",
      "Existing Plivo integration.",
      "Automated call workflows subject to compliance rules.",
    ],
  },
  {
    key: "whatsapp",
    title: "WhatsApp",
    icon: MessageSquare,
    bullets: [
      "Business messaging.",
      "WhatsApp Business API integration.",
      "Requires valid Business API credentials.",
    ],
  },
];

export default function OutreachConfigurationStep({
  companyInfo,
  icpConfig,
  signalsConfig,
  data,
  onChange,
  readiness = {},
  saving,
  onBack,
  onComplete,
}) {
  const channels = data.channels || {
    email: { enabled: false },
    voice: { enabled: false },
    whatsapp: { enabled: false },
  };

  const toggleChannel = (key) => {
    const info = readiness[key] || { configured: false };
    if (!info.configured) return;
    onChange({
      ...data,
      channels: {
        ...channels,
        [key]: {
          ...(channels[key] || {}),
          enabled: !channels[key]?.enabled,
        },
      },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onComplete();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Configure Your Outreach Channels
        </h2>
        <p className="text-sm text-muted-foreground">
          Choose how NOVA should connect with qualified prospects.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {CHANNEL_CARDS.map((card) => {
          const Icon = card.icon;
          const status = readiness[card.key] || { configured: false, missing: [] };
          const isConnected = Boolean(status.configured);
          const isSelected = isConnected && Boolean(channels[card.key]?.enabled);

          return (
            <button
              key={card.key}
              type="button"
              disabled={!isConnected}
              onClick={() => toggleChannel(card.key)}
              className={`flex flex-col justify-between rounded-xl border p-4 text-left transition ${
                isSelected
                  ? "border-primary bg-primary/10 shadow-sm"
                  : isConnected
                    ? "border-border bg-card hover:border-primary/40"
                    : "border-border/70 bg-muted/40 opacity-75 cursor-not-allowed"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className={`flex size-8 items-center justify-center rounded-lg ${isSelected ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}>
                      <Icon className="size-4" />
                    </div>
                    <span className="font-semibold text-sm">{card.title}</span>
                  </div>
                  <Badge variant={isConnected ? "default" : "secondary"} className="text-[10px]">
                    {isConnected ? "Connected" : "Not Connected"}
                  </Badge>
                </div>

                <ul className="space-y-1 text-xs text-muted-foreground">
                  {card.bullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 pt-2 border-t border-border/60 text-[11px]">
                {isConnected ? (
                  <span className={isSelected ? "font-semibold text-primary" : "text-muted-foreground"}>
                    {isSelected ? "Selected for outreach" : "Click to enable"}
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-amber-600">
                    <AlertTriangle className="size-3 shrink-0" />
                    Configure {status.missing?.[0] || "credentials"} first
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="campaign_goal">Campaign Goal</Label>
          <select
            id="campaign_goal"
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
            value={data.campaign_goal || "book_meeting"}
            onChange={(e) => onChange({ ...data, campaign_goal: e.target.value })}
          >
            <option value="book_meeting">Book a Meeting</option>
            <option value="get_reply">Generate Replies</option>
            <option value="start_free_trial">Promote Free Trial</option>
            <option value="generate_qualified_leads">Generate Qualified Leads</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="daily_limit">Daily Sending Limit</Label>
          <Input
            id="daily_limit"
            type="number"
            min={1}
            max={500}
            value={data.daily_sending_limits?.email ?? 30}
            onChange={(e) =>
              onChange({
                ...data,
                daily_sending_limits: {
                  ...(data.daily_sending_limits || {}),
                  email: Math.max(1, Math.min(500, Number(e.target.value) || 30)),
                },
              })
            }
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="sending_timezone">Preferred Timezone</Label>
          <Input
            id="sending_timezone"
            value={data.sending_timezone || "UTC"}
            onChange={(e) => onChange({ ...data, sending_timezone: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1.5">
            <Label htmlFor="work_start">Hours Start</Label>
            <Input
              id="work_start"
              type="time"
              value={data.outreach_working_hours?.start || "09:00"}
              onChange={(e) =>
                onChange({
                  ...data,
                  outreach_working_hours: { ...(data.outreach_working_hours || {}), start: e.target.value },
                })
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="work_end">Hours End</Label>
            <Input
              id="work_end"
              type="time"
              value={data.outreach_working_hours?.end || "18:00"}
              onChange={(e) =>
                onChange({
                  ...data,
                  outreach_working_hours: { ...(data.outreach_working_hours || {}), end: e.target.value },
                })
              }
            />
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex items-center gap-2 rounded-lg border bg-card p-3 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={data.approval_required_first_outreach !== false}
            onChange={(e) => onChange({ ...data, approval_required_first_outreach: e.target.checked })}
          />
          Require Approval Before First Outreach
        </label>

        <label className="flex items-center gap-2 rounded-lg border bg-card p-3 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={data.follow_up_preferences?.enabled !== false}
            onChange={(e) =>
              onChange({
                ...data,
                follow_up_preferences: { ...(data.follow_up_preferences || {}), enabled: e.target.checked },
              })
            }
          />
          Enable Automated Follow-ups
        </label>
      </div>

      <div className="rounded-xl border bg-secondary/40 p-4 space-y-2 text-xs">
        <div className="font-semibold text-foreground">Configuration Summary</div>
        <div className="grid gap-1.5 text-muted-foreground sm:grid-cols-2">
          <div>
            <strong className="text-foreground">Company / Product:</strong> {companyInfo.company_name || "—"} ·{" "}
            {companyInfo.product_name || "—"}
          </div>
          <div>
            <strong className="text-foreground">Target Industries:</strong>{" "}
            {(icpConfig.target_industries || []).join(", ") || "—"}
          </div>
          <div>
            <strong className="text-foreground">Decision Makers:</strong>{" "}
            {(icpConfig.target_titles || []).slice(0, 4).join(", ") || "—"}
          </div>
          <div>
            <strong className="text-foreground">Signals & Min Score:</strong>{" "}
            {(signalsConfig.buying_signals || []).length} signals · Score ≥ {signalsConfig.min_qualification_score ?? 60}
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-2">
        <Button type="button" variant="outline" onClick={onBack} className="rounded-full px-5">
          <ArrowLeft className="mr-2 size-4" />
          Back
        </Button>
        <Button type="submit" disabled={saving} className="rounded-full px-7 shadow-md shadow-primary/25">
          {saving ? <Loader2 className="mr-2 size-4 animate-spin" /> : <CheckCircle2 className="mr-2 size-4" />}
          Complete Setup
        </Button>
      </div>
    </form>
  );
}
