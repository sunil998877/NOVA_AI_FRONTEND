import React, { useCallback, useEffect, useState } from "react";
import { Plus, Mail } from "lucide-react";
import { Button } from "../components/ui/button";
import { emailAccountApi } from "../services/emailAccount.service";
import { useAuth } from "../lib/AuthContext";
import { EmailAccountList } from "../components/email-accounts/EmailAccountList";
import { ConnectEmailAccountDialog } from "../components/email-accounts/ConnectEmailAccountDialog";

export default function EmailAccounts({ currentUser: propUser = null }) {
  const { user: authUser } = useAuth();
  const currentUser = propUser || authUser;
  const [accounts, setAccounts] = useState([]);
  const [providers, setProviders] = useState([]);
  const [policy, setPolicy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [error, setError] = useState("");

  const role = String(currentUser?.role || "").toUpperCase();
  const canManageOrg = ["SUPER_ADMIN", "ORG_ADMIN", "SALES_MANAGER", "CAMPAIGN_OPERATOR"].includes(role);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [accRes, provRes, polRes] = await Promise.all([
        emailAccountApi.list(),
        emailAccountApi.listProviders(),
        emailAccountApi.getOrgPolicy().catch(() => null),
      ]);
      setAccounts(Array.isArray(accRes?.data) ? accRes.data : []);
      setProviders(Array.isArray(provRes?.data) ? provRes.data : []);
      setPolicy(polRes?.data || null);
    } catch (err) {
      setError(err.message || "Failed to load email accounts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const runAction = async (id, fn) => {
    setBusyId(id);
    setError("");
    try {
      await fn();
      await loadAll();
    } catch (err) {
      setError(err.message || "Action failed");
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleGlobalFallback = async () => {
    if (!policy) return;
    try {
      const res = await emailAccountApi.updateOrgPolicy({
        allowGlobalSmtpFallback: !policy.allowGlobalSmtpFallback,
      });
      setPolicy(res?.data || null);
    } catch (err) {
      setError(err.message || "Failed to update organization policy");
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold flex items-center gap-2">
            <Mail className="w-6 h-6" />
            Email Accounts
          </h1>
          <p className="text-sm text-muted-foreground">
            Connect personal or organization mailboxes via OAuth2 or SMTP for campaigns and outreach.
          </p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4 mr-1" />
          Connect Email Account
        </Button>
      </div>

      {canManageOrg && policy && (
        <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="font-medium text-sm">Global SMTP Fallback</div>
            <div className="text-xs text-muted-foreground">
              Allow campaigns without a selected sender to fall back to platform global SMTP when no org/user default is active.
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleToggleGlobalFallback}>
            {policy.allowGlobalSmtpFallback ? "Enabled" : "Disabled"}
          </Button>
        </div>
      )}

      {error && <div className="text-sm text-rose-400">{error}</div>}

      {loading ? (
        <div className="text-sm text-muted-foreground">Loading email accounts...</div>
      ) : (
        <EmailAccountList
          accounts={accounts}
          canManageOrg={canManageOrg}
          currentUserId={currentUser?.id}
          busyId={busyId}
          onVerify={(id) => runAction(id, () => emailAccountApi.verify(id))}
          onSetDefault={(id) => runAction(id, () => emailAccountApi.setDefault(id))}
          onDisconnect={(id) => runAction(id, () => emailAccountApi.disconnect(id))}
          onDelete={(id) => runAction(id, () => emailAccountApi.remove(id))}
        />
      )}

      <ConnectEmailAccountDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        providers={providers}
        canManageOrg={canManageOrg}
        defaultScope={canManageOrg ? "organization" : "user"}
        onCreated={loadAll}
      />
    </div>
  );
}
