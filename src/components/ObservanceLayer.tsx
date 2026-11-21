"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useObservance } from "@/lib/useObservance";
import type { Observance } from "@/lib/observances";

export function Bands({ o, h = 4 }: { o: Observance; h?: number }) {
  return (
    <div aria-hidden="true" className="flex w-full" style={{ height: h }}>
      {o.bands.map((c, i) => (
        <span key={i} className="flex-1" style={{ background: c }} />
      ))}
    </div>
  );
}

function Banner({ o }: { o: Observance }) {
  return (
    <div
      role="status"
      className="w-full text-white"
      style={{ background: o.panel }}
    >
      <Bands o={o} h={3} />
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-3 px-4 py-2 text-center">
        <span className="text-[10px] font-bold uppercase tracking-[.26em] sm:text-[11px] sm:tracking-[.3em]">
          {o.name}
        </span>
        <span aria-hidden="true" className="hidden h-3 w-px bg-white/30 sm:block" />
        <span className="hidden text-[11px] tracking-wide text-white/75 sm:inline">
          {o.bannerText}
        </span>
      </div>
    </div>
  );
}

function Modal({ o, onClose }: { o: Observance; onClose: () => void }) {
  const mourn = o.tone === "remembrance";
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    btn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="obs-fade fixed inset-0 z-[100] grid place-items-center bg-black/60 p-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="obs-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm overflow-hidden rounded-xl text-white shadow-[0_30px_70px_-30px_rgba(0,0,0,.85)] ring-1 ring-white/10"
        style={{ background: o.panel }}
      >
        <Bands o={o} h={6} />
        <div className="max-h-[85dvh] overflow-y-auto px-7 pb-7 pt-8 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[.32em] text-white/65">
            {mourn ? "Solemn Remembrance" : `Today · ${o.dateLabel}`}
          </p>

          <h2
            id="obs-title"
            className="mt-3 font-serif text-[26px] font-extrabold leading-tight"
          >
            {o.name}
          </h2>

          <div aria-hidden="true" className="mx-auto mt-4 h-px w-16 bg-white/40" />

          <p className="mt-5 text-sm font-semibold tracking-wide">{o.greeting}</p>
          <p className="mt-2.5 text-[13px] leading-relaxed text-white/75">{o.body}</p>
                    {o.extra && (
            <p className="mt-3 text-[12.5px] leading-relaxed text-white/70">
              {o.extra}
            </p>
          )}
          {o.closing && (
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[.18em] text-white/85">
              {o.closing}
            </p>
          )}

          <button
            ref={btn}
            onClick={onClose}
            className="mt-7 w-full rounded-md bg-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-[.22em] text-neutral-900 transition hover:bg-white/90 active:scale-95"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ObservanceLayer() {
  const s = useObservance();
  const o = s?.observance;
  const key = s?.key;
  const demo = s?.demo;
  const tone = o?.tone;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!key) {
      setOpen(false);
      return;
    }
    if (demo) {
      setOpen(true);
      return;
    }
    try {
      if (localStorage.getItem(`issb-obs-seen:${key}`)) return;
    } catch {
      // storage blocked: show once per page load
    }
    setOpen(true);
  }, [key, demo]);

  useEffect(() => {
    if (tone !== "remembrance") return;
    const el = document.documentElement;
    const prev = el.style.filter;
    el.style.filter = "grayscale(1)";
    return () => {
      el.style.filter = prev;
    };
  }, [tone]);

  const close = useCallback(() => {
    setOpen(false);
    if (key && !demo) {
      try {
        localStorage.setItem(`issb-obs-seen:${key}`, "1");
      } catch {
        // ignore
      }
    }
  }, [key, demo]);

  if (!o) return null;

  return (
    <>
      <Banner o={o} />
      {open && <Modal o={o} onClose={close} />}
    </>
  );
}