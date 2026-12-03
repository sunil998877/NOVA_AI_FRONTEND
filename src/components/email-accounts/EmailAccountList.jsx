import React from "react";
import { CheckCircle2, AlertCircle, PauseCircle, Unplug, Plug, Star, Trash2, RefreshCw, Send, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

function statusBadge(status) {
  switch (String(status || "").toLowerCase()) {
    case "active":
      return (
        <Badge className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
          <CheckCircle2 className="w-3 h-3 mr-1" />
          Active
        </Badge>
      );
    case "paused":
      return (
        <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30">
          <PauseCircle className="w-3 h-3 mr-1" />
          Paused
        </Badge>
      );
    case "disconnected":
      return (
        <Badge className="bg-slate-500/15 text-slate-400 border-slate-500/30">
          <Unplug className="w-3 h-3 mr-1" />
          Disconnected
        </Badge>
      );
    default:
      return (
        <Badge className="bg-rose-500/15 text-rose-400 border-rose-500/30">
          <AlertCircle className="w-3 h-3 mr-1" />
          Error
        </Badge>
      );
  }
}

export function EmailAccountList({
  accounts = [],
  canManageOrg = false,
  currentUserId = null,
  busyId = null,
  selectedSenderId = null,
  selectingSenderId = null,
  onSelectSender,
  onVerify,
  onSetDefault,
  onConnect,
  onDisconnect,
  onDelete,
}) {
  if (!accounts.length) {
    return (
      <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
        No email accounts connected yet. Add an SMTP or OAuth mailbox to start sending.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {accounts.map((acc) => {
        const isUserScope = acc.scope === "user";
        const canManage = isUserScope
          ? Number(acc.user_id) === Number(currentUserId)
          : canManageOrg;
        const isBusy = busyId === acc.id;
        const isActive = String(acc.status || "").toLowerCase() === "active";
        const isSelected = Number(selectedSenderId) === Number(acc.id);
        const isSelecting = Number(selectingSenderId) === Number(acc.id);

        return (
          <div
            key={acc.id}
            className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between transition-colors ${
              isSelected
                ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                : "border-border bg-card"
            }`}
          >
            <div className="flex items-start gap-3">
              <label
                className={`mt-1 flex items-center ${isActive && selectingSenderId == null ? "cursor-pointer" : "cursor-not-allowed opacity-50"}`}
                title={isActive ? "Select this account for sending" : "Only active accounts can be selected"}
              >
                <input
                  type="radio"
                  name="selectedSenderAccount"
                  checked={isSelected}
                  disabled={!isActive || selectingSenderId != null || isBusy}
                  onChange={() => onSelectSender?.(acc.id)}
                  aria-label={`Select ${acc.name || acc.email} for sending`}
                  className="h-4 w-4 accent-primary cursor-pointer disabled:cursor-not-allowed"
                />
              </label>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-foreground">{acc.name || acc.email}</span>
                  {isSelected && (
                    <Badge className="bg-primary/15 text-primary border-primary/30 text-xs">
                      <Send className="w-3 h-3 mr-1" />
                      Selected for Sending
                    </Badge>
                  )}
                  {isSelecting && (
                    <Badge variant="outline" className="text-xs text-muted-foreground">
                      <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                      Saving...
                    </Badge>
                  )}
                  <Badge variant="outline" className="text-xs capitalize">
                    {acc.scope === "user" ? "Personal" : "Organization"}
                  </Badge>
                  <Badge variant="secondary" className="text-xs uppercase">
                    {acc.provider || "custom"} · {acc.auth_type || "smtp"}
                  </Badge>
                  {Boolean(acc.is_default) && (
                    <Badge className="bg-blue-500/15 text-blue-400 border-blue-500/30 text-xs">
                      <Star className="w-3 h-3 mr-1" />
                      Default
                    </Badge>
                  )}
                  {statusBadge(acc.status)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {acc.email} · {acc.host}:{acc.port} · Daily: {acc.current_day_sends || 0}/{acc.daily_limit || 200} · Hourly: {acc.current_hour_sends || 0}/{acc.hourly_limit || 50}
                </div>
                {acc.last_error && (
                  <div className="text-xs text-rose-400">{acc.last_error}</div>
                )}
              </div>
            </div>

            {canManage && (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={isBusy || acc.status === "disconnected"}
                  onClick={() => onVerify?.(acc.id)}
                >
                  <RefreshCw className="w-3.5 h-3.5 mr-1" />
                  Test
                </Button>
                {!acc.is_default && acc.status === "active" && (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={isBusy}
                    onClick={() => onSetDefault?.(acc.id)}
                  >
                    <Star className="w-3.5 h-3.5 mr-1" />
                    Set Default
                  </Button>
                )}
                {acc.status !== "disconnected" ? (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={isBusy}
                    onClick={() => onDisconnect?.(acc.id)}
                  >
                    <Unplug className="w-3.5 h-3.5 mr-1" />
                    Disconnect
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={isBusy}
                    onClick={() => onConnect?.(acc)}
                  >
                    <Plug className="w-3.5 h-3.5 mr-1" />
                    Connect
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-rose-400 hover:text-rose-300"
                  disabled={isBusy}
                  onClick={() => onDelete?.(acc.id)}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
