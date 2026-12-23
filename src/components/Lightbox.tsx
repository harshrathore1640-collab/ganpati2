"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import type { ImageRecord } from "@/lib/images";
import { CloseIcon, NextIcon, PrevIcon, WhatsAppIcon } from "./icons";

export type LightboxItem = { img: ImageRecord; title: string; meta?: string; enquire?: string; whatsapp?: string };

export function Lightbox({ items, index, onIndex, onClose }: { items: LightboxItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const item = items[index];
  const step = useCallback((d: number) => onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    const el = ref.current;
    el?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      el?.close();
    };
  }, []);

  if (!item) return null;
  return (
    <dialog
      ref={ref}
      aria-label={`${item.title}, image ${index + 1} of ${items.length}`}
      className="full on-dark bg-char text-ivory"
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between py-2 pl-5 pr-2">
          <span className="tabular-nums">{index + 1} of {items.length}</span>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-12 w-12 place-items-center"><CloseIcon width={26} height={26} /></button>
        </div>
        <div
          className="relative mx-2 min-h-0 flex-1 touch-pan-y sm:mx-16"
          onPointerDown={(e) => { startX.current = e.clientX; }}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
          }}
        >
          <Image key={item.img.src} src={item.img.src} alt={item.img.alt} fill sizes="100vw" className="select-none object-contain" draggable={false} />
        </div>
        <div className="flex flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between">
          <div aria-live="polite">
            <p className="font-display text-xl leading-tight">{item.title}</p>
            {item.meta && <p className="mt-1 text-ivory/80">{item.meta}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {item.enquire && <Link href={item.enquire} className="btn btn-light !min-h-11 !px-4 !py-2">Enquire about this design</Link>}
            {item.whatsapp && <a href={item.whatsapp} target="_blank" rel="noopener" className="btn btn-line !min-h-11 !px-4 !py-2"><WhatsAppIcon /> WhatsApp</a>}
            {items.length > 1 && (
              <span className="ml-auto flex">
                <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="grid h-12 w-12 place-items-center border border-ivory/40 hover:bg-ivory hover:text-char"><PrevIcon /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next image" className="grid h-12 w-12 place-items-center border border-l-0 border-ivory/40 hover:bg-ivory hover:text-char"><NextIcon /></button>
              </span>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
