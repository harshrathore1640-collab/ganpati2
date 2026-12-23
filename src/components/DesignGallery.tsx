"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Lightbox, type LightboxItem } from "./Lightbox";

export type GalleryItem = LightboxItem & { ref: string; cat: string };
const EVENT = "ganpati:filter";

export function FilterLink({ cat, children }: { cat: string; children: React.ReactNode }) {
  return (
    <a href="#designs" className="link inline-block py-1 font-medium" onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: cat }))}>
      {children}
    </a>
  );
}

export function DesignGallery({ items, categories }: { items: GalleryItem[]; categories: { id: string; name: string }[] }) {
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const shown = useMemo(() => (cat === "all" ? items : items.filter((i) => i.cat === cat)), [cat, items]);

  useEffect(() => {
    const on = (e: Event) => setCat((e as CustomEvent<string>).detail);
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);

  return (
    <div>
      <div role="group" aria-label="Filter designs by category" className="strip -mx-[clamp(1.15rem,4.5vw,4rem)] !gap-2 px-[clamp(1.15rem,4.5vw,4rem)] lg:mx-0 lg:flex-wrap lg:px-0">
        {[{ id: "all", name: "All designs" }, ...categories].map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className="min-h-11 whitespace-nowrap border border-umber/30 px-4 py-2 transition-colors hover:border-umber aria-pressed:border-umber aria-pressed:bg-umber aria-pressed:text-ivory">
            {c.name}
          </button>
        ))}
      </div>
      <p className="mt-5 text-soft" aria-live="polite">Showing {shown.length} designs. Select one to view it full screen.</p>
      <ul className="mt-6 columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">
        {shown.map((it, i) => (
          <li key={it.ref} className="mb-6 break-inside-avoid">
            <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left">
              <span className="block overflow-hidden" style={{ backgroundColor: it.img.bg }}>
                <Image src={it.img.src} alt={it.img.alt} width={it.img.w} height={it.img.h} sizes="(min-width: 80rem) 21rem, (min-width: 48rem) 33vw, 50vw" className="h-auto w-full transition-transform duration-1000 group-hover:scale-[1.04]" />
              </span>
              <span className="mt-2.5 block font-display text-[1.1rem] leading-snug group-hover:text-clay">{it.title}</span>
              <span className="mt-0.5 block text-[0.95rem] text-soft">{it.ref}</span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={shown} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}
