import { api } from "../lib/api";

export const onboardingApi = {
  getOnboarding: () => api("/api/onboarding").then((r) => r.data),
  getStatus: () => api("/api/onboarding/status").then((r) => r.data),
  saveOnboarding: (body) => api("/api/onboarding", { method: "POST", body }).then((r) => r.data),
  saveStep: (stepNumber, body) =>
    api(`/api/onboarding/step/${stepNumber}`, { method: "PATCH", body }).then((r) => r.data),
  completeOnboarding: (body = {}) =>
    api("/api/onboarding/complete", { method: "POST", body }).then((r) => r.data),
  analyzeWebsite: (websiteUrl, companyName = "") =>
    api("/api/onboarding/analyze-website", {
      method: "POST",
      body: { website_url: websiteUrl, company_name: companyName },
    }).then((r) => r.data),
};
