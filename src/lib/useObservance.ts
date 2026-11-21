"use client";

import { useEffect, useState } from "react";
import { resolveObservance, type ObservanceState } from "@/lib/observances";

const DEMO_KEY = "issb-observance-demo";

function readDemo(): string | null {
  let q: string | null = null;
  try {
    q = new URLSearchParams(window.location.search).get("demo");
  } catch {
    q = null;
  }
  try {
    if (q === "off") {
      sessionStorage.removeItem(DEMO_KEY);
      return null;
    }
    if (q) {
      sessionStorage.setItem(DEMO_KEY, q);
      return q;
    }
    return sessionStorage.getItem(DEMO_KEY);
  } catch {
    return q && q !== "off" ? q : null;
  }
}

export function useObservance(): ObservanceState | null {
  const [state, setState] = useState<ObservanceState | null>(null);

  useEffect(() => {
    const tick = () => {
      const next = resolveObservance(new Date(), readDemo());
      setState((prev) => (prev?.key === next?.key ? prev : next));
    };
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return state;
}