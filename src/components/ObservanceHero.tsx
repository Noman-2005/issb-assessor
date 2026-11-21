"use client";

import { useObservance } from "@/lib/useObservance";
import { Bands } from "@/components/ObservanceLayer";

export default function ObservanceHero() {
  const s = useObservance();
  if (!s) return null;

  const o = s.observance;
  const mourn = o.tone === "remembrance";

  return (
    <div
      className="rise mb-2 w-full max-w-md overflow-hidden rounded-xl text-left text-white shadow-[0_18px_40px_-24px_rgba(0,0,0,.6)] ring-1 ring-black/10"
      style={{ background: o.panel }}
    >
      <Bands o={o} h={4} />
      <div className="px-5 py-4">
        <p className="text-[9.5px] font-bold uppercase tracking-[.3em] text-white/65">
          {mourn ? "Solemn Remembrance" : `Today · ${o.dateLabel}`}
        </p>
        <p className="mt-1.5 font-serif text-[19px] font-extrabold leading-tight">
          {o.name}
        </p>
        <p className="mt-1.5 text-[12px] leading-snug text-white/75">
          {o.heroText}
        </p>
      </div>
    </div>
  );
}