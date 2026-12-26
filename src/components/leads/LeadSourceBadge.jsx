import React from "react";
import { getLeadSourceMeta } from "../../lib/leadSource";

export function LeadSourceBadge({ lead, source, className = "" }) {
  const meta = getLeadSourceMeta(lead || source);

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap px-2 py-0.5 rounded text-xs ${meta.pillClass} ${className}`.trim()}
    >
      {meta.label}
    </span>
  );
}

export default LeadSourceBadge;

