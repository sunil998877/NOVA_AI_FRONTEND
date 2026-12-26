function safeParseObject(val) {
  if (!val) return null;
  if (typeof val === "object") return val;
  if (typeof val === "string") {
    try {
      const parsed = JSON.parse(val);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch {
      return null;
    }
  }
  return null;
}

function safeParseArray(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  if (typeof val === "string") {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return val.split(",").map((s) => s.trim()).filter(Boolean);
    }
  }
  return [];
}

export function extractRawLeadSource(input) {
  if (!input) return "";
  if (typeof input === "string") return input.trim();
  const nestedLead = input.lead && typeof input.lead === "object" ? input.lead : null;
  return String(
    input.source ||
      input.lead_source ||
      input.leadSource ||
      nestedLead?.source ||
      nestedLead?.lead_source ||
      ""
  ).trim();
}

export function isSellbirdLead(input) {
  if (!input) return false;
  const rawSource = extractRawLeadSource(input).toUpperCase();
  if (rawSource === "SELLBIRD_PROSPECTING" || rawSource.includes("SELLBIRD")) {
    return true;
  }
  if (typeof input === "object") {
    const nestedLead = input.lead && typeof input.lead === "object" ? input.lead : null;
    const meta = safeParseObject(input.metadata) || safeParseObject(nestedLead?.metadata);
    if (meta?.prospecting_source) {
      return true;
    }
    const tags = [
      ...safeParseArray(input.tags),
      ...safeParseArray(nestedLead?.tags),
    ];
    if (tags.some((t) => String(t || "").toLowerCase().includes("sellbird"))) {
      return true;
    }
  }
  return false;
}

export function getLeadSourceMeta(input) {
  if (isSellbirdLead(input)) {
    return {
      kind: "sellbird",
      isSellbird: true,
      isManual: false,
      label: "SELLBIRD",
      pillClass:
        "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",
    };
  }

  return {
    kind: "manual",
    isSellbird: false,
    isManual: true,
    label: "MANUAL",
    pillClass:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  };
}

