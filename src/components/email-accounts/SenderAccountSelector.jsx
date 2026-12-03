import React, { useEffect, useState } from "react";
import { Label } from "../ui/label";
import { emailAccountApi } from "../../services/emailAccount.service";

export function SenderAccountSelector({ value, onChange, disabled = false }) {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    emailAccountApi
      .list({ status: "active" })
      .then((res) => {
        if (mounted) {
          setAccounts(Array.isArray(res?.data) ? res.data : []);
        }
      })
      .catch(() => {
        if (mounted) setAccounts([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const personal = accounts.filter((a) => a.scope === "user");
  const org = accounts.filter((a) => a.scope !== "user");

  return (
    <div className="space-y-1.5">
      <Label>Sender Email Account</Label>
      <select
        disabled={disabled || loading}
        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        value={value || ""}
        onChange={(e) => onChange?.(e.target.value ? Number(e.target.value) : null)}
      >
        <option value="">Default (Organization Policy / Global Fallback)</option>
        {personal.length > 0 && (
          <optgroup label="Personal Accounts">
            {personal.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} ({a.email}){a.is_default ? " ★" : ""}
              </option>
            ))}
          </optgroup>
        )}
        {org.length > 0 && (
          <optgroup label="Organization Accounts">
            {org.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} ({a.email}){a.is_default ? " ★" : ""}
              </option>
            ))}
          </optgroup>
        )}
      </select>
    </div>
  );
}
