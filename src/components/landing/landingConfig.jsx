import React, { useEffect, useState } from "react";

export const appUrl = (import.meta.env.VITE_NOVA_APP_URL || "").replace(/\/+$/, "");

export const NOVA_LANDING_SCRIPTS = [
  "jquery.js",
  "webflow.schunk.0dd449af14aea487.js",
  "webflow.schunk.2f8fd4260fe41f39.js",
  "webflow.5fa1ac2c.d37c1519417018dd.js",
  "gsap.min.js",
  "SplitText.min.js",
  "ScrollTrigger.min.js",
  "motion.js",
];

export function Portrait({ person, className }) {
  const x = (person - 1) % 2;
  const y = Math.floor((person - 1) / 2);
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox={`${x * 627 + 4} ${y * 627 + 4} 619 619`}
      preserveAspectRatio="xMidYMid slice"
      style={{ overflow: "hidden", display: "block" }}
    >
      <image href="/nova/people.png" width="1254" height="1254" />
    </svg>
  );
}

