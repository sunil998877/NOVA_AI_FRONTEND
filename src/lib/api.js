import { clearSession, getToken } from "./auth";

export const API_URL = (
  import.meta.env.DEV
    ? ""
    : (
      (typeof import.meta !== "undefined" && import.meta.env && (import.meta.env.VITE_BACKEND_URL || import.meta.env.REACT_APP_API_URL)) ||
      (typeof process !== "undefined" && process.env && (process.env.REACT_APP_API_URL || process.env.VITE_BACKEND_URL)) ||
      "https://nova-ai-backend-wo7q.onrender.com"
    )
).replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status, payload) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

const emitUnauthorized = () => {
  clearSession();
  window.dispatchEvent(new Event("nova-auth-expired"));
};

export async function api(path, { method = "GET", body, auth = true, token, signal } = {}) {
  const headers = {};
  if (typeof window !== "undefined" && window.location?.origin) {
    headers["X-Frontend-Url"] = window.location.origin;
  }
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const bearer = token ?? (auth ? getToken() : null);
  if (bearer) {
    headers.Authorization = `Bearer ${bearer}`;
  }

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (err) {
    if (err?.name === "AbortError") {
      throw new ApiError("Request timed out. The server is taking too long — please try again.", 0);
    }
    throw new ApiError(
      `Cannot reach the NOVA backend. Please check server status or connection.`,
      0
    );
  }

  const payload = await response.json().catch(() => ({}));

  if (response.status === 401 && auth) {
    emitUnauthorized();
  }

  if (!response.ok) {
    const proxy = payload.data && typeof payload.data === "object" ? payload.data : {};
    const raw =
      payload.error ||
      payload.message ||
      proxy.message ||
      proxy.error ||
      (typeof payload.data === "string" ? payload.data : "") ||
      "";
    const detail =
      typeof raw === "string" && raw.trim()
        ? raw.trim().replace(/\s+/g, " ").slice(0, 300)
        : `Request failed (${response.status})`;
    throw new ApiError(detail, response.status, payload);
  }

  return payload;
}

export const authApi = {
  config: () => api("/api/auth/config", { auth: false }),
  signup: (body) => api("/api/auth/signup", { method: "POST", body, auth: false }),
  signin: (body) => api("/api/auth/signin", { method: "POST", body, auth: false }),
  google: (idToken, inviteToken) => api("/api/auth/google", { method: "POST", body: { idToken, inviteToken }, auth: false }),
  previewInvite: (token) => api(`/api/auth/invite/${encodeURIComponent(token)}`, { auth: false }),
  resetPassword: (body) => api("/api/auth/reset-password", { method: "POST", body, auth: false }),
  completeReset: (body) => api("/api/auth/complete-reset", { method: "POST", body, auth: false }),
  updateUser: (attributes) => api("/api/auth/update-user", { method: "POST", body: { attributes } }),
  signout: () => api("/api/auth/signout", { method: "POST" }),
};

export const campaignApi = {
  list: (params = {}) => {
    const query = new URLSearchParams({
      page: String(params.page || 1),
      limit: String(params.limit || 100),
    });
    return api(`/api/campaigns/list?${query}`);
  },
  get: (id) => api(`/api/campaigns/${id}`),
  create: (body) => api("/api/campaigns/create", { method: "POST", body }),
  update: (id, body) => api(`/api/campaigns/${id}`, { method: "PATCH", body }),
  updateStatus: (id, body) => api(`/api/campaigns/${id}/status`, { method: "PATCH", body }),
  send: (id, body = {}, signal) => api(`/api/campaigns/${id}/send`, { method: "POST", body, signal }),
  preview: (id, opts = {}) => api(`/api/campaigns/${id}/preview`, opts),
  analytics: (id) => api(`/api/campaigns/${id}/analytics`),
  complete: (id, body = {}) => api(`/api/campaigns/${id}/complete`, { method: "POST", body }),
  remove: (id) => api(`/api/campaigns/${id}`, { method: "DELETE" }),
};

export const mailApi = {
  list: (campaignId, params = {}) => {
    const query = new URLSearchParams();
    if (campaignId) query.set("campaignId", campaignId);
    query.set("page", String(params.page || 1));
    query.set("limit", String(params.limit || 100));
    return api(`/api/mails?${query}`);
  },
  listByCampaign: (id) => api(`/api/mails/campaign/${id}`),
  batchCreate: (campaignId, mails) =>
    api("/api/mails/batch", { method: "POST", body: { campaignId, mails } }),
  updateStatus: (id, body) => api(`/api/mails/${id}`, { method: "PATCH", body }),
  deleteByCampaign: (id) => api(`/api/mails/campaign/${id}`, { method: "DELETE" }),
};

export const statsApi = {
  performance: () => api("/api/stats/performance"),
};

export const conversationApi = {
  list: () => api("/api/conversations"),
  create: (body = {}) => api("/api/conversations", { method: "POST", body }),
  messages: (id) => api(`/api/conversations/${id}/messages`),
  addMessage: (id, body) => api(`/api/conversations/${id}/messages`, { method: "POST", body }),
  remove: (id) => api(`/api/conversations/${id}`, { method: "DELETE" }),
};

export const openaiApi = {
  generateMessage: (body) => api("/api/openai/generate-message", { method: "POST", body }),
  generateFollowups: (body) => api("/api/openai/generate-followups", { method: "POST", body }),
};

export const influencerApi = {
  list: () => api("/api/influencers"),
  search: (params = {}) => {
    const cleanParams = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== "") {
        cleanParams.set(key, String(val));
      }
    });
    return api(`/api/influencers/search?${cleanParams.toString()}`);
  },
  create: (body) => api("/api/influencers", { method: "POST", body }),
  update: (id, body) => api(`/api/influencers/${id}`, { method: "PATCH", body }),
  remove: (id) => api(`/api/influencers/${id}`, { method: "DELETE" }),
  outreach: (body) => {
    const { portalBaseUrl: _ignored, ...rest } = body || {};
    return api("/api/influencers/outreach", {
      method: "POST",
      body: {
        ...rest,

        portalBaseUrl: "https://nova-ai-frontend-nu.vercel.app",
      },
    });
  },
  collaborations: (params = {}) => {
    const cleanParams = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== "") {
        cleanParams.set(key, String(val));
      }
    });
    return api(`/api/influencers/collaborations?${cleanParams.toString()}`);
  },
  updateCollaboration: (id, body) => api(`/api/influencers/collaborations/${id}`, { method: "PATCH", body }),
  deleteCollaboration: (id) => api(`/api/influencers/collaborations/${id}`, { method: "DELETE" }),
};

const portalCache = new Map();

export const collabApi = {
  getConversations: () => api("/api/collab/conversations"),
  getChatCount: () => api("/api/collab/chat-count"),
  getCachedPortal: (token) => {
    if (!token) return null;
    return portalCache.get(token) || null;
  },
  prefetchPortal: async (token) => {
    if (!token) return null;
    if (portalCache.has(token)) return portalCache.get(token);
    try {
      const res = await api(`/api/collab/portal/${token}`);
      portalCache.set(token, res);
      return res;
    } catch (err) {
      const errRes = { error: err.message || "Failed to load collaboration portal" };
      portalCache.set(token, errRes);
      return errRes;
    }
  },
  getPortal: async (token, bypassCache = false) => {
    if (!bypassCache && portalCache.has(token)) {
      return portalCache.get(token);
    }
    const res = await api(`/api/collab/portal/${token}`);
    portalCache.set(token, res);
    return res;
  },
  sendPortalMessage: (token, content) =>
    api(`/api/collab/portal/${token}/message`, { method: "POST", body: { content } }),
  getMessages: (id, influencerId) =>
    api(`/api/collab/${id || "latest"}/messages${influencerId ? `?influencerId=${influencerId}` : ""}`),
  sendMessage: (id, content) =>
    api(`/api/collab/${id}/messages`, { method: "POST", body: { content } }),
};

export const webhookApi = {
  send: (body) => api("/api/webhook", { method: "POST", body }),
};

export const healthApi = {
  ping: () => api("/api/health", { auth: false }),
};

export const contactApi = {
  list: (q = "", page = 1, limit = 50) => {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (q) params.set("q", q);
    return api(`/api/contacts?${params}`);
  },
  create: (body) => api("/api/contacts", { method: "POST", body }),
};

export const recipientApi = {
  list: (campaignId) => api(`/api/campaigns/${campaignId}/recipients`),
  add: (campaignId, contactIds) =>
    api(`/api/campaigns/${campaignId}/recipients`, { method: "POST", body: { contactIds } }),
  remove: (campaignId, contactId) =>
    api(`/api/campaigns/${campaignId}/recipients/${contactId}`, { method: "DELETE" }),
};

export const leadApi = {
  list: (params = {}) => {
    const query = new URLSearchParams({
      page: String(params.page || 1),
      limit: String(params.limit || 50),
    });
    if (params.q) query.set("q", params.q);
    if (params.source) query.set("source", params.source);
    if (params.status) query.set("status", params.status);
    if (params.priority) query.set("priority", String(params.priority));
    if (params.health) query.set("health", params.health);
    if (params.min_priority != null && params.min_priority !== "") query.set("min_priority", String(params.min_priority));
    if (params.email_consent) query.set("email_consent", params.email_consent);
    if (params.do_not_contact != null && params.do_not_contact !== "") query.set("do_not_contact", String(params.do_not_contact));
    return api(`/api/leads?${query}`);
  },
  get: (id) => api(`/api/leads/${id}`),
  update: (id, body) => api(`/api/leads/${id}`, { method: "PATCH", body }),
  draftEmail: (id, body = {}) => api(`/api/leads/${id}/draft-email`, { method: "POST", body }),
  saveDraftEmail: (id, body) => api(`/api/leads/${id}/draft-email`, { method: "PATCH", body }),
  approveDraftEmail: (id) => api(`/api/leads/${id}/draft-email/approve`, { method: "POST", body: {} }),
  stats: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return api(`/api/leads/stats${qs ? `?${qs}` : ""}`);
  },
  getEmailPerformance: (days = 7, sourceGroup = "all") =>
    api(`/api/leads/email-performance?days=${Number(days) || 7}&sourceGroup=${encodeURIComponent(sourceGroup || "all")}`),
  getReps: () => api("/api/leads/team-reps"),
  create: (body) => api("/api/leads", { method: "POST", body }),
  listPhoneCountries: () => api("/api/leads/phone/countries"),
  parsePhone: (body) => api("/api/leads/phone/parse", { method: "POST", body }),
  importCsv: (body) => api("/api/leads/import-csv", { method: "POST", body }),
  getImportJob: (id) => api(`/api/leads/import-jobs/${id}`),
  previewCsv: (body) => api("/api/leads/import-csv/preview", { method: "POST", body }),
  getApiConfig: () => api("/api/leads/api-config"),
  rotateApiKey: () => api("/api/leads/api-key/rotate", { method: "POST" }),
  executeAction: (id) => api(`/api/leads/${id}/execute`, { method: "POST" }),
  remove: (id) => api(`/api/leads/${id}`, { method: "DELETE" }),
  getDecision: (id) => api(`/api/leads/${id}/decision`),
  getBrainStatus: () => api("/api/leads/brain/status"),
  setBrainMode: (mode) => api("/api/leads/brain/mode", { method: "POST", body: { mode } }),
  getBrainEvaluation: () => api("/api/leads/brain/evaluation"),
  getOperatingMode: () => api("/api/ase/operating-mode"),
  setOperatingMode: (mode) => api("/api/ase/operating-mode", { method: "PUT", body: { mode } }),
  getReports: () => api("/api/leads/reports"),
  getSegments: () => api("/api/leads/segments"),
  getComplianceLog: (params = {}) => {
    const query = new URLSearchParams();
    if (params.limit) query.set("limit", String(params.limit));
    const qs = query.toString();
    return api(`/api/leads/reports/compliance${qs ? `?${qs}` : ""}`);
  },
};

export const aseOperatingApi = {
  getMode: () => api("/api/ase/operating-mode"),
  setMode: (mode) => api("/api/ase/operating-mode", { method: "PUT", body: { mode } }),
  listApprovals: (params = {}) => {
    const query = new URLSearchParams();
    if (params.status) query.set("status", params.status);
    if (params.lead_id) query.set("lead_id", String(params.lead_id));
    if (params.limit) query.set("limit", String(params.limit));
    return api(`/api/ase/approvals?${query}`);
  },
  getLeadApproval: (leadId) => api(`/api/ase/approvals/lead/${leadId}`),
  approveLead: (leadId, body = {}) => api(`/api/ase/approvals/lead/${leadId}/approve`, { method: "POST", body }),
  holdLead: (leadId) => api(`/api/ase/approvals/lead/${leadId}/hold`, { method: "POST" }),
  unholdLead: (leadId) => api(`/api/ase/approvals/lead/${leadId}/unhold`, { method: "POST" }),
  approveApproval: (id) => api(`/api/ase/approvals/${id}/approve`, { method: "POST", body: {} }),
  holdApproval: (id) => api(`/api/ase/approvals/${id}/hold`, { method: "POST", body: {} }),
  rejectApproval: (id, body = {}) => api(`/api/ase/approvals/${id}/reject`, { method: "POST", body }),
  listInvites: () => api("/api/ase/invites"),
  createInvite: (body) => api("/api/ase/invites", { method: "POST", body }),
  getPresence: () => api("/api/ase/presence"),
  setPresence: (body) => api("/api/ase/presence", { method: "POST", body }),
  getQueueStatus: () => api("/api/ase/queues"),
  refreshIntelligence: (leadId) => api(`/api/v1/intelligence/leads/${leadId}/refresh`, { method: "POST" }),
};

export const cadenceApi = {
  listPolicies: () => api("/api/ase/cadence/policies"),
  getDefaultPolicy: () => api("/api/ase/cadence/policies/default"),
  updatePolicy: (policyId, body) => api(`/api/ase/cadence/policies/${policyId}`, { method: "PUT", body }),
  getLead: (leadId) => api(`/api/ase/cadence/leads/${leadId}`),
  getEligibility: (leadId) => api(`/api/ase/cadence/leads/${leadId}/eligibility`),
  enroll: (leadId, body = {}) => api(`/api/ase/cadence/leads/${leadId}/enroll`, { method: "POST", body }),
  pause: (leadId, reason) => api(`/api/ase/cadence/leads/${leadId}/pause`, { method: "POST", body: { reason } }),
  resume: (leadId, reason) => api(`/api/ase/cadence/leads/${leadId}/resume`, { method: "POST", body: { reason } }),
  stop: (leadId, reason) => api(`/api/ase/cadence/leads/${leadId}/stop`, { method: "POST", body: { reason } }),
  approveStep: (stepId, body = {}) => api(`/api/ase/cadence/steps/${stepId}/approve`, { method: "POST", body }),
  rejectStep: (stepId, reason) => api(`/api/ase/cadence/steps/${stepId}/reject`, { method: "POST", body: { reason } }),
  resolveReview: (stepId, decision, note = "") => api(`/api/ase/cadence/steps/${stepId}/review`, { method: "POST", body: { decision, note } }),
  queue: (params = {}) => {
    const query = new URLSearchParams();
    if (params.filter) query.set("filter", params.filter);
    if (params.leadId) query.set("leadId", String(params.leadId));
    if (params.limit) query.set("limit", String(params.limit));
    if (params.offset) query.set("offset", String(params.offset));
    const qs = query.toString();
    return api(`/api/ase/cadence/queue${qs ? `?${qs}` : ""}`);
  },
};

export const replyDraftApi = {
  list: (params = {}) => {
    const query = new URLSearchParams();
    if (params.status) query.set("status", params.status);
    if (params.leadId) query.set("lead_id", String(params.leadId));
    if (params.limit) query.set("limit", String(params.limit));
    const qs = query.toString();
    return api(`/api/ase/reply-drafts${qs ? `?${qs}` : ""}`);
  },
  get: (id) => api(`/api/ase/reply-drafts/${id}`),
  edit: (id, body) => api(`/api/ase/reply-drafts/${id}`, { method: "PATCH", body }),
  approve: (id, body = {}) => api(`/api/ase/reply-drafts/${id}/approve`, { method: "POST", body }),
  reject: (id, reason) => api(`/api/ase/reply-drafts/${id}/reject`, { method: "POST", body: { reason } }),
  send: (id, body = {}) => api(`/api/ase/reply-drafts/${id}/send`, { method: "POST", body }),
};

export const meetingApi = {
  list: (status) => api(`/api/ase/meetings${status ? `?status=${encodeURIComponent(status)}` : ""}`),
  forLead: (leadId) => api(`/api/ase/leads/${leadId}/meetings`),
  request: (leadId, body = {}) => api(`/api/ase/leads/${leadId}/meetings`, { method: "POST", body }),
  setPreferences: (id, body) => api(`/api/ase/meetings/${id}`, { method: "PATCH", body }),
  book: (id) => api(`/api/ase/meetings/${id}/book`, { method: "POST" }),
  reschedule: (id, body) => api(`/api/ase/meetings/${id}/reschedule`, { method: "POST", body }),
  cancel: (id, reason) => api(`/api/ase/meetings/${id}/cancel`, { method: "POST", body: { reason } }),
};

export const callbackApi = {
  list: (params = {}) => {
    const query = new URLSearchParams();
    if (params.status) query.set("status", params.status);
    if (params.overdue) query.set("overdue", "true");
    if (params.page) query.set("page", String(params.page));
    if (params.limit) query.set("limit", String(params.limit));
    return api(`/api/callbacks?${query}`);
  },
  get: (id) => api(`/api/callbacks/${id}`),
  clearOpen: (body = {}) => api("/api/callbacks/clear", { method: "POST", body }),
  startCall: (id) => api(`/api/callbacks/${id}/call`, { method: "POST" }),
  getCall: (id) => api(`/api/callbacks/${id}/call`),
  update: (id, body) => api(`/api/callbacks/${id}`, { method: "PATCH", body }),
};

export const suppressionApi = {
  list: () => api("/api/suppressions"),
  add: (body) => api("/api/suppressions", { method: "POST", body }),
  remove: (id) => api(`/api/suppressions/${id}`, { method: "DELETE" }),
};

export const playbookApi = {
  get: () => api("/api/playbook"),
  save: (body) => api("/api/playbook", { method: "PUT", body }),
  preview: (body) => api("/api/playbook/preview", { method: "POST", body }),
};

export const voiceApi = {
  dispatch: (body) => api("/api/engine/voice/dispatch", { method: "POST", body }),
  getConfig: () => api("/api/engine/voice/config"),
  simulateOutcome: (body) => api("/api/engine/voice/simulate-outcome", { method: "POST", body }),
  getHistory: () => api("/api/engine/voice/history"),
  clickToCall: (leadId, body = {}) => api(`/api/leads/${leadId}/call`, { method: "POST", body }),
  getClickToCall: (leadId) => api(`/api/leads/${leadId}/call`),
  getClickToCallById: (callId) => api(`/api/engine/voice/call/${callId}/click-to-call`),
  callLead: (body) => api("/api/engine/voice/call-lead", { method: "POST", body }),
  callNumber: (body) => api("/api/engine/voice/call-number", { method: "POST", body }),
  triggerAutonomousCall: (body) => api("/api/engine/voice/autonomous-call", { method: "POST", body }),
  queueAutonomousCall: (body) => api("/api/engine/voice/queue-call", { method: "POST", body }),
  getCallDetails: (id) => api(`/api/engine/voice/call/${id}`),
  runSchedulerCycle: () => api("/api/engine/voice/run-cycle", { method: "POST" }),
};

export const engineVoiceApi = voiceApi;

export const senderAccountApi = {
  list: (status = "") => api(`/api/sender-accounts${status ? `?status=${status}` : ""}`),
  get: (id) => api(`/api/sender-accounts/${id}`),
  create: (body) => api("/api/sender-accounts", { method: "POST", body }),
  update: (id, body) => api(`/api/sender-accounts/${id}`, { method: "PATCH", body }),
  remove: (id) => api(`/api/sender-accounts/${id}`, { method: "DELETE" }),
  verify: (id) => api(`/api/sender-accounts/${id}/verify`, { method: "POST" }),
  pause: (id) => api(`/api/sender-accounts/${id}/pause`, { method: "POST" }),
  resume: (id) => api(`/api/sender-accounts/${id}/resume`, { method: "POST" }),
};

export const campaignEngineApi = {
  dryRun: (campaignId) => api(`/api/campaigns/${campaignId}/dry-run`, { method: "POST" }),
  pause: (campaignId) => api(`/api/campaigns/${campaignId}/pause`, { method: "POST" }),
  resume: (campaignId) => api(`/api/campaigns/${campaignId}/resume`, { method: "POST" }),
  cancel: (campaignId) => api(`/api/campaigns/${campaignId}/cancel`, { method: "POST" }),
  deliveryStats: (campaignId) => api(`/api/campaigns/${campaignId}/delivery-stats`),
};

export const followUpApi = {
  listSequences: () => api("/api/follow-ups/sequences"),
  createSequence: (body) => api("/api/follow-ups/sequences", { method: "POST", body }),
  getSequence: (id) => api(`/api/follow-ups/sequences/${id}`),
  updateSequence: (id, body) => api(`/api/follow-ups/sequences/${id}`, { method: "PATCH", body }),
  deleteSequence: (id) => api(`/api/follow-ups/sequences/${id}`, { method: "DELETE" }),
  listEnrollments: (params = {}) => {
    const query = new URLSearchParams();
    if (params.status) query.set("status", params.status);
    if (params.limit != null) query.set("limit", String(params.limit));
    if (params.offset != null) query.set("offset", String(params.offset));
    if (params.page != null) query.set("page", String(params.page));
    return api(`/api/follow-ups/enrollments?${query}`);
  },
  getEnrollment: (id) => api(`/api/follow-ups/enrollments/${id}`),
  enrollLead: (body) => api("/api/follow-ups/enrollments", { method: "POST", body }),
  pauseEnrollment: (id, body = {}) => api(`/api/follow-ups/enrollments/${id}/pause`, { method: "PATCH", body }),
  resumeEnrollment: (id) => api(`/api/follow-ups/enrollments/${id}/resume`, { method: "PATCH" }),
  cancelEnrollment: (id, body = {}) => api(`/api/follow-ups/enrollments/${id}/cancel`, { method: "PATCH", body }),
  stopEnrollment: (id, body = {}) => api(`/api/follow-ups/enrollments/${id}/stop`, { method: "PATCH", body }),
  markReplyProcessed: (id) => api(`/api/follow-ups/enrollments/${id}/mark-processed`, { method: "PATCH" }),
  listReplies: (params = {}) => {
    const query = new URLSearchParams();
    if (params.limit) query.set("limit", String(params.limit));
    if (params.offset) query.set("offset", String(params.offset));
    return api(`/api/follow-ups/replies?${query}`);
  },
  listBlockedTasks: (params = {}) => {
    const query = new URLSearchParams();
    if (params.limit) query.set("limit", String(params.limit));
    if (params.offset) query.set("offset", String(params.offset));
    return api(`/api/follow-ups/blocked-tasks?${query}`);
  },
  getLeadJourney: (leadId) => api(`/api/follow-ups/leads/${leadId}`),
  previewTask: (id) => api(`/api/follow-ups/tasks/${id}/preview`),
  updateTask: (id, body) => api(`/api/follow-ups/tasks/${id}`, { method: "PATCH", body }),
  retryTask: (id) => api(`/api/follow-ups/tasks/${id}/retry`, { method: "POST" }),
  getAutomationStatus: () => api("/api/follow-ups/automation/status"),
  startAutomation: (body = {}) => api("/api/follow-ups/automation/start", { method: "POST", body }),
  pauseAutomation: (body = {}) => api("/api/follow-ups/automation/pause", { method: "POST", body }),
  resumeAutomation: (body = {}) => api("/api/follow-ups/automation/resume", { method: "POST", body }),
  stopAutomation: (body = {}) => api("/api/follow-ups/automation/stop", { method: "POST", body }),
};



