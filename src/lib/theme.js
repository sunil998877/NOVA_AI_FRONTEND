import { useEffect, useState } from "react";

const THEME_KEY = "nova-theme";

export function getTheme() {
  return "light";
}

export function applyTheme(_theme) {
  const root = document.documentElement;
  root.classList.remove("dark");
  try { window.localStorage.setItem(THEME_KEY, "light"); } catch { }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", "#f7f5f0");
}

export function setTheme(_theme) {
  applyTheme("light");
}

export function toggleTheme() {
  applyTheme("light");
  return "light";
}

export function readChartColors() {
  return {
    primary: "hsl(var(--chart-1))",
    dim: "hsl(var(--chart-2))",
    accent: "hsl(var(--chart-3))",
    muted: "hsl(var(--muted-foreground))",
    grid: "hsl(var(--border))",
    tooltipBg: "hsl(var(--popover))",
    tooltipBorder: "hsl(var(--border))",
  };
}

export function useChartColors() {
  const [colors, setColors] = useState(readChartColors);
  useEffect(() => {
    const update = () => setColors(readChartColors());
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return colors;
}
