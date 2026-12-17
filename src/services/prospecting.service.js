import { api } from "../lib/api";

export const prospectingService = {
  getOverview: () => api("/api/prospecting/overview").then((r) => r.data),
  runAutoDiscovery: (body = {}) => api("/api/prospecting/auto-run", { method: "POST", body }).then((r) => r.data),
  getOnboarding: () => api("/api/prospecting/onboarding").then((r) => r.data),
  saveOnboarding: (body) => api("/api/prospecting/onboarding", { method: "PUT", body }).then((r) => r.data),
  analyzeWebsite: (websiteUrl, companyName = "") =>
    api("/api/prospecting/onboarding/analyze-website", {
      method: "POST",
      body: { website_url: websiteUrl, company_name: companyName },
    }).then((r) => r.data),

  listCampaigns: (params = {}) => {
    const q = new URLSearchParams();
    if (params.status) q.set("status", params.status);
    if (params.limit) q.set("limit", String(params.limit));
    const qs = q.toString();
    return api(`/api/prospecting/campaigns${qs ? `?${qs}` : ""}`).then((r) => r.data || []);
  },
  createCampaign: (body) => api("/api/prospecting/campaigns", { method: "POST", body }).then((r) => r.data),
  getCampaignDetail: (id) => api(`/api/prospecting/campaigns/${id}`).then((r) => r.data),
  startCampaign: (id) => api(`/api/prospecting/campaigns/${id}/start`, { method: "POST" }).then((r) => r.data),
  pauseCampaign: (id) => api(`/api/prospecting/campaigns/${id}/pause`, { method: "POST" }).then((r) => r.data),
  resumeCampaign: (id) => api(`/api/prospecting/campaigns/${id}/resume`, { method: "POST" }).then((r) => r.data),
  cancelCampaign: (id) => api(`/api/prospecting/campaigns/${id}/cancel`, { method: "POST" }).then((r) => r.data),

  listCompanies: (params = {}) => {
    const q = new URLSearchParams();
    if (params.campaignId) q.set("campaignId", String(params.campaignId));
    if (params.profileStatus) q.set("profileStatus", params.profileStatus);
    if (params.q) q.set("q", params.q);
    if (params.limit) q.set("limit", String(params.limit));
    const qs = q.toString();
    return api(`/api/prospecting/companies${qs ? `?${qs}` : ""}`);
  },
  listSignals: (params = {}) => {
    const q = new URLSearchParams();
    if (params.campaignId) q.set("campaignId", String(params.campaignId));
    if (params.signalType) q.set("signalType", params.signalType);
    const qs = q.toString();
    return api(`/api/prospecting/signals${qs ? `?${qs}` : ""}`).then((r) => r.data || []);
  },
  listContacts: (params = {}) => {
    const q = new URLSearchParams();
    if (params.campaignId) q.set("campaignId", String(params.campaignId));
    if (params.verificationStatus) q.set("verificationStatus", params.verificationStatus);
    const qs = q.toString();
    return api(`/api/prospecting/contacts${qs ? `?${qs}` : ""}`).then((r) => r.data || []);
  },
  listQualifications: (params = {}) => {
    const q = new URLSearchParams();
    if (params.campaignId) q.set("campaignId", String(params.campaignId));
    if (params.status) q.set("status", params.status);
    const qs = q.toString();
    return api(`/api/prospecting/qualifications${qs ? `?${qs}` : ""}`).then((r) => r.data || []);
  },
  importQualification: (id, body = {}) =>
    api(`/api/prospecting/qualifications/${id}/import`, { method: "POST", body }).then((r) => r.data),
  listImports: (params = {}) => {
    const q = new URLSearchParams();
    if (params.campaignId) q.set("campaignId", String(params.campaignId));
    if (params.status) q.set("status", params.status);
    const qs = q.toString();
    return api(`/api/prospecting/imports${qs ? `?${qs}` : ""}`).then((r) => r.data || []);
  },
  listProviders: () => api("/api/prospecting/providers").then((r) => r.data || []),
  saveProvider: (providerKey, body) =>
    api(`/api/prospecting/providers/${encodeURIComponent(providerKey)}`, { method: "PUT", body }).then((r) => r.data),
};
