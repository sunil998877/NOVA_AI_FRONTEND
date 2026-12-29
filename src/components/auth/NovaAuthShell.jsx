import React from "react";
import { Link } from "react-router-dom";

const NOVA_AUTH_CSS = `
@font-face {
  font-family: "NovaAuthArchivo";
  src: url("/nova/6b2d56f2a052a6d59facdfbb-Archivo-Variable.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "NovaAuthGrotesk";
  src: url("/nova/6b2d56f2da69a34ee800a64c-SchibstedGrotesk-Variable.woff2") format("woff2");
  font-weight: 400 900;
  font-style: normal;
  font-display: swap;
}
.nova-auth-root {
  background-color: #0d0d0b;
  background-image: radial-gradient(rgba(242, 238, 230, 0.11) 1px, transparent 1px);
  background-size: 28px 28px;
  color: #f2eee6;
  font-family: "NovaAuthGrotesk", "Inter", Arial, sans-serif;
}
.nova-auth-display {
  font-family: "NovaAuthArchivo", "Arial Black", sans-serif;
  letter-spacing: -0.04em;
  line-height: 0.92;
}
.nova-auth-card input:not([type="checkbox"]) {
  background-color: #0d0d0b !important;
  border-color: rgba(242, 238, 230, 0.16) !important;
  color: #f2eee6 !important;
}
.nova-auth-card input:not([type="checkbox"])::placeholder {
  color: rgba(242, 238, 230, 0.36) !important;
}
.nova-auth-card input:not([type="checkbox"]):focus,
.nova-auth-card input:not([type="checkbox"]):focus-visible {
  border-color: #d6ff3a !important;
  box-shadow: 0 0 0 2px rgba(214, 255, 58, 0.2) !important;
  outline: none !important;
}
.nova-auth-card label {
  color: rgba(242, 238, 230, 0.82) !important;
  font-size: 13px;
  font-weight: 500;
}
`;

export function NovaStarMark({ className = "size-5" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M50 0L55.36 37.07L75.46 24.54L62.93 44.64L100 50L62.93 55.36L75.46 75.46L55.36 62.93L50 100L44.64 62.93L24.54 75.46L37.07 55.36L0 50L37.07 44.64L24.54 24.54L44.64 37.07Z"
      />
    </svg>
  );
}

export default function NovaAuthShell({
  eyebrow = "AUTONOMOUS SALES ENGINE",
  titleTop = "LOG",
  titleAccent = "IN",
  subtitle = "Autonomous lead discovery, personalized outreach, and booked meetings — NOVA AI runs your entire sales pipeline.",
  topActionLabel = "Get started",
  topActionTo = "/signup",
  cardTitle,
  cardDescription,
  busy = false,
  children,
}) {
  return (
    <div className="nova-auth-root relative min-h-svh w-full overflow-x-hidden flex flex-col">
      <style>{NOVA_AUTH_CSS}</style>

      {/* Main Centered Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-5 py-10 sm:px-8">
        {/* Auth Card */}
        <div className="mx-auto w-full max-w-md">
          <div className="nova-auth-card relative overflow-hidden rounded-2xl border border-[#f2eee6]/14 bg-[#161614] shadow-2xl shadow-black/50">
            <div
              className={`h-0.5 w-full transition-opacity duration-300 ${
                busy
                  ? "bg-gradient-to-r from-transparent via-[#d6ff3a] to-transparent animate-pulse opacity-100"
                  : "bg-[#d6ff3a]/80 opacity-100"
              }`}
            />

            <div className="px-6 pt-7 pb-6 sm:px-8">
              <div className="mb-6 space-y-1.5 text-center">
                <div className="mb-3 flex items-center justify-center gap-2">
                  <span className="h-0.5 w-6 bg-[#d6ff3a]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d6ff3a]">
                    {eyebrow}
                  </span>
                  <span className="h-0.5 w-6 bg-[#d6ff3a]" />
                </div>
                <h2 className="nova-auth-display text-2xl font-black tracking-tight text-[#f2eee6] sm:text-3xl">
                  {cardTitle}
                </h2>
                {cardDescription && (
                  <p className="text-sm text-[#f2eee6]/62">{cardDescription}</p>
                )}
              </div>

              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
