"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox, type LightboxItem } from "./Lightbox";

/** A set of images that open full screen. `layout` holds one class string per image. */
export function PhotoSet({ items, layout, className, sizes = "(min-width: 64rem) 50vw, 100vw", preloadFirst }: { items: LightboxItem[]; layout: string[]; className: string; sizes?: string; preloadFirst?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <div className={className}>
        {items.map((it, i) => (
          <button key={it.img.src} type="button" onClick={() => setOpen(i)} className={`group relative block w-full overflow-hidden text-left ${layout[i % layout.length]}`} style={{ backgroundColor: it.img.bg }} aria-label={`View full screen: ${it.img.alt}`}>
            <Image src={it.img.src} alt={it.img.alt} fill sizes={sizes} preload={preloadFirst && i === 0} className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
          </button>
        ))}
      </div>
      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
