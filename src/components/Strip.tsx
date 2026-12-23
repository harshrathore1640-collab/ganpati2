"use client";

import { useRef, type ReactNode } from "react";
import { NextIcon, PrevIcon } from "./icons";

/** Horizontal scroll strip with buttons. Works with touch, trackpad and keyboard. */
export function Strip({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const go = (d: number) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: d * Math.min(el.clientWidth * 0.8, 900), behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <div>
      <ul ref={ref} tabIndex={0} aria-label={label} className={`strip ${className}`}>{children}</ul>
      <div className="wrap mt-8 flex">
        <button type="button" onClick={() => go(-1)} aria-label="Scroll back" className="grid h-12 w-12 place-items-center border border-current/40 transition-colors hover:bg-ivory hover:text-umber"><PrevIcon /></button>
        <button type="button" onClick={() => go(1)} aria-label="Scroll forward" className="grid h-12 w-12 place-items-center border border-l-0 border-current/40 transition-colors hover:bg-ivory hover:text-umber"><NextIcon /></button>
      </div>
    </div>
  );
}
