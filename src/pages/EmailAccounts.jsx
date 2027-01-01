import React, { useCallback, useEffect, useState } from "react";
import { Plus, Mail, AlertTriangle } from "lucide-react";
import { Button } from "../components/ui/button";
import { useToast } from "../components/ui/toast";
import { emailAccountApi } from "../services/emailAccount.service";
import { useAuth } from "../lib/AuthContext";
import { EmailAccountList } from "../components/email-accounts/EmailAccountList";
import { ConnectEmailAccountDialog } from "../components/email-accounts/ConnectEmailAccountDialog";

export default function EmailAccounts({ currentUser: propUser = null }) {
  const { user: authUser } = useAuth();
  const currentUser = propUser || authUser;
  const { success, error: toastError } = useToast();
  const [accounts, setAccounts] = useState([]);
  const [providers, setProviders] = useState([]);
  const [policy, setPolicy] = useState(null);
  const [selectedSenderId, setSelectedSenderId] = useState(null);
  const [selectedSenderError, setSelectedSenderError] = useState("");
  const [selectingSenderId, setSelectingSenderId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [reconnectAccount, setReconnectAccount] = useState(null);
  const [error, setError] = useState("");

  const role = String(currentUser?.role || "").toUpperCase();
  const canManageOrg = ["SUPER_ADMIN", "ORG_ADMIN", "SALES_MANAGER", "CAMPAIGN_OPERATOR"].includes(role);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [accRes, provRes, polRes, selRes] = await Promise.all([
        emailAccountApi.list(),
        emailAccountApi.listProviders(),
        emailAccountApi.getOrgPolicy().catch(() => null),
        emailAccountApi.getSelectedSender().catch(() => null),
      ]);
      setAccounts(Array.isArray(accRes?.data) ? accRes.data : []);
      setProviders(Array.isArray(provRes?.data) ? provRes.data : []);
      setPolicy(polRes?.data || null);
      const selData = selRes?.data || null;
      if (selData?.available && selData?.selectedSenderAccountId) {
        setSelectedSenderId(selData.selectedSenderAccountId);
        setSelectedSenderError("");
      } else {
        setSelectedSenderId(null);
        setSelectedSenderError(selData?.error || "");
      }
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

  const handleSelectSender = async (accountId) => {
    const previousId = selectedSenderId;
    setSelectingSenderId(accountId === null ? "global" : accountId);
    setSelectedSenderError("");
    setError("");
    try {
      const res = await emailAccountApi.selectSender(accountId);
      const chosen = res?.data?.account;
      setSelectedSenderId(res?.data?.selectedSenderAccountId || null);
      if (accountId === null) {
        success("Platform Default Active", "Sender selection cleared. Outgoing emails will use the Platform Default Sender.");
      } else {
        success("Sender Selected", chosen ? `${chosen.name || chosen.email} (${chosen.email}) is now selected for sending.` : "Email account selected for sending.");
      }
    } catch (err) {
      setSelectedSenderId(previousId);
      const msg = err.message || "Failed to select email account";
      setSelectedSenderError(msg);
      toastError("Selection Failed", msg);
    } finally {
      setSelectingSenderId(null);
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
    <div className="email-accounts-page w-full min-w-0 space-y-6 p-6">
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
        <Button onClick={() => { setReconnectAccount(null); setDialogOpen(true); }}>
          <Plus className="w-4 h-4 mr-1" />
          Connect Email Account
        </Button>
      </div>

      {canManageOrg && policy && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <div className="font-medium text-sm">Platform Default Sender</div>
            <div className="text-xs text-muted-foreground">
              Use the platform&apos;s built-in mail server when no personal or organization account is active.
            </div>
          </div>
          <div className="flex items-center gap-2">
            {policy.allowGlobalSmtpFallback && (selectedSenderId || selectedSenderError) && (
              <Button
                variant="outline"
                size="sm"
                disabled={selectingSenderId === "global"}
                onClick={() => handleSelectSender(null)}
              >
                {selectingSenderId === "global" ? "Switching..." : "Use Platform Default"}
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={handleToggleGlobalFallback}>
              {policy.allowGlobalSmtpFallback ? "Enabled" : "Disabled"}
            </Button>
          </div>
        </div>
      )}

      {selectedSenderError && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-amber-500/50 bg-amber-500/15 p-3 text-sm font-medium text-amber-900 dark:text-amber-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-300" />
            <span>{selectedSenderError}</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            disabled={selectingSenderId === "global"}
            onClick={() => handleSelectSender(null)}
          >
            {selectingSenderId === "global" ? "Clearing..." : "Use Platform Default"}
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
          selectedSenderId={selectedSenderId}
          selectingSenderId={selectingSenderId}
          onSelectSender={handleSelectSender}
          onVerify={(id) => runAction(id, () => emailAccountApi.verify(id))}
          onSetDefault={(id) => runAction(id, () => emailAccountApi.setDefault(id))}
          onConnect={(acc) => { setReconnectAccount(acc); setDialogOpen(true); }}
          onDisconnect={(id) => runAction(id, () => emailAccountApi.disconnect(id))}
          onDelete={(id) => runAction(id, () => emailAccountApi.remove(id))}
        />
      )}

      <ConnectEmailAccountDialog
        open={dialogOpen}
        onOpenChange={(open) => { setDialogOpen(open); if (!open) setReconnectAccount(null); }}
        providers={providers}
        canManageOrg={canManageOrg}
        defaultScope={canManageOrg ? "organization" : "user"}
        initialAccount={reconnectAccount}
        onCreated={() => { setReconnectAccount(null); loadAll(); }}
      />
    </div>
  );
}
