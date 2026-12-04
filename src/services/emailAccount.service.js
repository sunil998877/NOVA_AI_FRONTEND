import { api } from "../lib/api";

export const emailAccountApi = {
  listProviders: () => api("/api/email-accounts/providers"),
  list: (params = {}) => {
    const query = new URLSearchParams();
    if (params.scope) query.set("scope", params.scope);
    if (params.status) query.set("status", params.status);
    const qs = query.toString();
    return api(`/api/email-accounts${qs ? `?${qs}` : ""}`);
  },
  get: (id) => api(`/api/email-accounts/${id}`),
  create: (body) => api("/api/email-accounts", { method: "POST", body }),
  testConnection: (body) => api("/api/email-accounts/test-connection", { method: "POST", body }),
  verify: (id) => api(`/api/email-accounts/${id}/verify`, { method: "POST" }),
  update: (id, body) => api(`/api/email-accounts/${id}`, { method: "PATCH", body }),
  setDefault: (id) => api(`/api/email-accounts/${id}/set-default`, { method: "POST" }),
  disconnect: (id) => api(`/api/email-accounts/${id}/disconnect`, { method: "POST" }),
  remove: (id) => api(`/api/email-accounts/${id}`, { method: "DELETE" }),
  startOAuth: (provider, { scope = "organization", email = "" } = {}) => {
    const query = new URLSearchParams({ scope });
    if (email) query.set("email", email);
    return api(`/api/email-accounts/oauth/${provider}/start?${query.toString()}`);
  },
  exchangeOAuthCode: (provider, { code, scope = "organization" }) =>
    api(`/api/email-accounts/oauth/${provider}/exchange`, {
      method: "POST",
      body: { code, scope },
    }),
  getOrgPolicy: () => api("/api/email-accounts/organization/policy"),
  updateOrgPolicy: (body) => api("/api/email-accounts/organization/policy", { method: "PUT", body }),
  getSelectedSender: () => api("/api/email-accounts/selected-sender"),
  selectSender: (senderAccountId) =>
    api("/api/email-accounts/select-sender", {
      method: "PUT",
      body: { senderAccountId },
    }),
  assignCampaignSender: (campaignId, senderAccountId) =>
    api(`/api/email-accounts/campaigns/${campaignId}/sender`, {
      method: "PUT",
      body: { senderAccountId },
    }),
};
