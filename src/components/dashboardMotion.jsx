import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { Outlet, useLocation } from "react-router-dom";
import "../styles/dashboardMotion.css";

const preference = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");
const reduced = () => Boolean(preference?.matches);

function subscribe(listener) {
  preference?.addEventListener("change", listener);
  return () => preference?.removeEventListener("change", listener);
}

function useReducedMotion() {
  return useSyncExternalStore(subscribe, reduced, () => true);
}

export function DashboardContent() {
  const { pathname } = useLocation();
  const content = useRef(null);
  const reduceMotion = useReducedMotion();

  // Replay on navigation without remounting forms or restarting data requests.
  useLayoutEffect(() => {
    if (reduceMotion) return;
    const fade = content.current.animate?.([{ opacity: 0.3 }, { opacity: 1 }], {
      duration: 240,
      easing: "ease-out",
    });
    return () => fade?.cancel();
  }, [pathname, reduceMotion]);

  return (
    <div ref={content} className="nova-dashboard-page flex min-h-0 flex-1 min-w-0 flex-col gap-4 p-4 pt-4 md:p-6 lg:p-8 overflow-x-hidden">
      <Outlet />
    </div>
  );
}

export function useChartMotion() {
  return { isAnimationActive: !useReducedMotion(), animationBegin: 100, animationDuration: 700 };
}

// Keep the original precision, suffix and placeholders when metrics arrive asynchronously.
export function AnimatedNumber({ value, localized = false }) {
  const reduceMotion = useReducedMotion();
  const match = String(value).match(/^(-?\d+(?:\.(\d+))?)(%| min)?$/);
  const target = match ? Number(match[1]) : null;
  const [current, setCurrent] = useState(0);
  const last = useRef(0);

  useLayoutEffect(() => {
    const from = last.current;
    if (reduceMotion || target === null || from === target) {
      last.current = target ?? 0;
      setCurrent(last.current);
      return;
    }

    let frame;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, Math.max(0, (now - start) / 650));
      last.current = target - (target - from) * (1 - progress) ** 3;
      setCurrent(last.current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, reduceMotion]);

  if (!match) return value;
  const finalValue = localized ? target.toLocaleString() + (match[3] || "") : value;
  if (reduceMotion || current === target) return finalValue;

  const digits = Math.min(match[2]?.length ?? 0, 20);
  const number = current.toFixed(digits);
  return (
    <>
      <span className="sr-only">{finalValue}</span>
      <span aria-hidden="true">{localized ? Number(number).toLocaleString() : number}{match[3]}</span>
    </>
  );
}
