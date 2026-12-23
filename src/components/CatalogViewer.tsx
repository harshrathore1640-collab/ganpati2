"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CatalogPage } from "@/data/catalog";
import type { ImageRecord } from "@/lib/images";
import { locations, site } from "@/data/site";
import { LogoMark } from "./Logo";
import { CloseIcon, ExpandIcon, ListIcon, MinusIcon, NextIcon, PlusIcon, PrevIcon } from "./icons";

const ZOOMS = [1, 1.4, 1.9, 2.5];
const SIZES = "(min-width: 56rem) 45vw, 95vw";

const Pic = ({ img, className }: { img: ImageRecord; className: string }) => (
  <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: img.bg }}>
    <Image src={img.src} alt={img.alt} fill sizes={SIZES} draggable={false} className="object-cover" />
  </div>
);

function Page({ page, number, goTo }: { page: CatalogPage; number: number; goTo: (n: number) => void }) {
  const foot = <p className="mt-auto flex justify-between pt-[1em] text-[.78em] text-soft"><span>Ganpati Sandstone</span><span>{number + 1}</span></p>;
  switch (page.kind) {
    case "cover":
      return (
        <div className="on-dark relative h-full bg-umber text-ivory">
          <Pic img={page.image} className="h-[66%]" />
          <div className="grain absolute inset-x-0 bottom-0 flex h-[34%] flex-col justify-between p-[2em]">
            <div>
              <p className="font-display text-[3em] leading-none">Stone Catalog</p>
              <p className="mt-[.7em] text-ivory/85">Sandstone, granite and architectural stonework</p>
            </div>
            <p className="flex items-center gap-[.7em]"><LogoMark className="h-[2em] w-auto text-gold" /><span className="font-display text-[1.2em]">Ganpati Sandstone</span></p>
          </div>
        </div>
      );
    case "contents":
      return (
        <div className="flex h-full flex-col p-[2.2em]">
          <h3 className="text-[2.2em]">Contents</h3>
          <ul className="mt-[1em]">
            {page.entries.map((e) => (
              <li key={e.label} className="border-t border-umber/15">
                <button type="button" onClick={() => goTo(e.page)} className="flex w-full justify-between gap-4 py-[.3em] text-left leading-[1.3] hover:text-clay"><span>{e.label}</span><span className="tabular-nums">{e.page + 1}</span></button>
              </li>
            ))}
          </ul>
          {foot}
        </div>
      );
    case "material":
      return (
        <div className="flex h-full flex-col">
          <div className="flex h-[42%] gap-[.3em]">
            <Pic img={page.images[0]} className="flex-[2]" />
            {page.images[1] && <Pic img={page.images[1]} className="flex-1" />}
          </div>
          <div className="flex min-h-0 flex-1 flex-col px-[2em] pb-[1.4em] pt-[1.5em]">
            <div className="flex items-baseline justify-between gap-4"><h3 className="text-[1.9em]">{page.name}</h3><span className="shrink-0 text-clay">{page.ref}</span></div>
            <p lang="hi" className="mt-[.2em] text-[1.05em] text-soft">{page.hindi}</p>
            <p className="mt-[.6em] leading-snug">{page.line}</p>
            <dl className="mt-[.9em] grid gap-[.55em] leading-snug">
              <div><dt className="font-semibold">Good for</dt><dd>{page.uses.join(", ")}</dd></div>
              <div><dt className="font-semibold">Finishes</dt><dd>{page.finishes.join(", ")}</dd></div>
            </dl>
            {foot}
          </div>
        </div>
      );
    case "designs":
      return (
        <div className="flex h-full flex-col px-[2em] pb-[1.4em] pt-[1.7em]">
          <h3 className="text-[1.8em]">{page.name}</h3>
          <p className="mt-[.3em] leading-snug text-soft">{page.line}</p>
          <ul className="mt-[1em] grid min-h-0 flex-1 auto-rows-fr grid-cols-2 gap-x-[.9em] gap-y-[.8em]">
            {page.items.map((d, i) => (
              <li key={d.ref} className={`flex min-h-0 flex-col ${page.items.length % 2 === 1 && i === 0 ? "col-span-2" : ""}`}>
                <Pic img={d.img} className="min-h-0 flex-1" />
                <p className="mt-[.35em] text-[.9em] leading-tight"><span className="font-semibold text-clay">{d.ref}</span> {d.title}</p>
              </li>
            ))}
          </ul>
          {foot}
        </div>
      );
    case "finishes":
      return (
        <div className="flex h-full flex-col px-[2em] pb-[1.4em] pt-[1.7em]">
          <h3 className="text-[1.8em]">Granite finishes</h3>
          <p className="mt-[.3em] leading-snug text-soft">Rajasthan Black and P White, simulated. Judge the final look on a sample.</p>
          <ul className="mt-[1em] flex min-h-0 flex-1 flex-col gap-[.6em]">
            {page.rows.map((r) => (
              <li key={r.name} className="flex min-h-0 flex-1 gap-[1em]">
                {[r.dark, r.light].map((s, i) => <div key={s} className="relative h-full w-[24%] overflow-hidden"><Image src={s} alt={`${i ? "P White" : "Rajasthan Black"} granite, ${r.name.toLowerCase()}`} fill sizes="12rem" draggable={false} className="object-cover" /></div>)}
                <div className="flex-1 leading-snug"><p className="font-display text-[1.25em]">{r.name}</p><p className="text-[.92em]">{r.text}</p></div>
              </li>
            ))}
          </ul>
          {foot}
        </div>
      );
    case "order":
      return (
        <div className="flex h-full flex-col p-[2.2em]">
          <h3 className="text-[2.2em]">How to order</h3>
          <ol className="mt-[1.4em] grid gap-[1.1em]">
            {page.steps.map((s, i) => <li key={s.title} className="flex gap-[1em] border-t border-umber/20 pt-[1em]"><span className="font-display text-[1.8em] leading-none text-clay">{i + 1}</span><div><p className="font-display text-[1.3em] leading-tight">{s.title}</p><p className="mt-[.2em] leading-snug">{s.text}</p></div></li>)}
          </ol>
          <p className="mt-[1.6em] text-[.92em] leading-snug text-soft">Natural stone varies in colour and marking. Photographs in this catalog include design and heritage references, and are a guide to style, not a record of completed work.</p>
          {foot}
        </div>
      );
    case "back":
      return (
        <div className="on-dark grain flex h-full flex-col justify-between bg-umber p-[2.4em] text-ivory">
          <LogoMark className="h-[4em] w-auto self-start text-gold" />
          <div className="grid gap-[1.2em]">
            {locations.map((l) => <address key={l.id} className="not-italic leading-snug"><span className="font-display text-[1.4em]">{l.name}</span><br />{l.street},<br />{l.town}</address>)}
            <p>{site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="block font-display text-[1.5em] leading-snug">{p.label}</a>)}</p>
          </div>
        </div>
      );
  }
}

export default function CatalogViewer({ pages, onClose }: { pages: CatalogPage[]; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; l: number; t: number; touch: boolean } | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [current, setCurrent] = useState(0);
  const [zoom, setZoom] = useState(0);

  const single = size.w < 900 || size.w < size.h;
  const lead = single ? current : current === 0 ? 0 : current % 2 === 1 ? current : current - 1;
  const visible = single || lead === 0 ? [lead] : [lead, lead + 1].filter((n) => n < pages.length);
  const last = visible[visible.length - 1];

  const goTo = useCallback((n: number) => {
    setCurrent(Math.max(0, Math.min(pages.length - 1, n)));
    setZoom(0);
    stage.current?.scrollTo(0, 0);
  }, [pages.length]);
  const next = () => last < pages.length - 1 && goTo(last + 1);
  const prev = () => lead > 0 && goTo(lead - 1);

  useEffect(() => {
    const d = dialog.current;
    const s = stage.current;
    d?.showModal();
    s?.focus();
    document.documentElement.style.overflow = "hidden";
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    if (s) ro.observe(s);
    return () => {
      ro.disconnect();
      document.documentElement.style.overflow = "";
      if (document.fullscreenElement) void document.exitFullscreen();
      d?.close();
    };
  }, []);

  const ratio = single ? 0.57 : 0.75;
  const z = ZOOMS[zoom];
  const pageH = Math.min(size.h, size.w / (single ? 1 : 2) / ratio) * z;
  const pageW = pageH * ratio;
  const near = pages.map((_, i) => i).filter((i) => i >= lead - 2 && i <= last + 2);
  const fullscreen = () => (document.fullscreenElement ? document.exitFullscreen() : dialog.current?.requestFullscreen?.())?.catch(() => undefined);
  const ctl = "grid h-12 w-11 place-items-center hover:bg-ivory/15 disabled:opacity-35 sm:w-12";

  return (
    <dialog
      ref={dialog}
      aria-label="Stone catalog"
      className="full on-dark bg-char text-ivory"
      onClose={onClose}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" && zoom === 0) next();
        if (e.key === "ArrowLeft" && zoom === 0) prev();
        if (e.key === "+" || e.key === "=") setZoom((n) => Math.min(ZOOMS.length - 1, n + 1));
        if (e.key === "-") setZoom((n) => Math.max(0, n - 1));
        if (e.key === "Home") goTo(0);
        if (e.key === "End") goTo(pages.length - 1);
      }}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between pl-4 pr-1 sm:pl-6">
          <p className="hidden font-display text-xl sm:block">Stone Catalog</p>
          <div className="flex w-full justify-between sm:w-auto">
            <button type="button" className={ctl} onClick={() => goTo(1)} aria-label="Go to contents"><ListIcon /></button>
            <button type="button" className={ctl} onClick={() => setZoom((n) => n - 1)} disabled={zoom === 0} aria-label="Zoom out"><MinusIcon /></button>
            <button type="button" className={ctl} onClick={() => setZoom((n) => n + 1)} disabled={zoom === ZOOMS.length - 1} aria-label="Zoom in"><PlusIcon /></button>
            <button type="button" className={ctl} onClick={fullscreen} aria-label="Toggle full screen"><ExpandIcon /></button>
            <button type="button" className={ctl} onClick={onClose} aria-label="Close catalog"><CloseIcon width={24} height={24} /></button>
          </div>
        </div>

        <div
          ref={stage}
          tabIndex={-1}
          className={`mx-2 min-h-0 flex-1 select-none outline-none sm:mx-6 ${zoom ? "cursor-grab overflow-auto active:cursor-grabbing" : "touch-pan-y overflow-hidden"}`}
          onDoubleClick={() => setZoom((n) => (n ? 0 : 2))}
          onPointerDown={(e) => {
            const s = stage.current!;
            drag.current = { x: e.clientX, y: e.clientY, l: s.scrollLeft, t: s.scrollTop, touch: e.pointerType === "touch" };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d || !zoom || d.touch) return;
            stage.current!.scrollTo(d.l - (e.clientX - d.x), d.t - (e.clientY - d.y));
          }}
          onPointerLeave={() => { drag.current = null; }}
          onPointerUp={(e) => {
            const d = drag.current;
            drag.current = null;
            if (!d || zoom) return;
            const dx = e.clientX - d.x;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - d.y)) (dx < 0 ? next : prev)();
          }}
        >
          <div className="flex min-h-full w-max min-w-full items-center justify-center">
            {size.w > 0 && near.map((i) => {
              const on = visible.includes(i);
              return (
                <div key={i} aria-hidden={!on} inert={!on} className={on ? "relative" : "invisible absolute -left-[200vw]"} style={{ width: pageW, height: pageH, containerType: "size" }}>
                  <div className={`h-full bg-[#fdf9f1] text-umber ${on ? "hero-text" : ""}`} style={{ fontSize: `calc(100cqw / ${single ? 27 : 37})`, lineHeight: 1.5 }}>
                    <div className="h-full"><Page page={pages[i]} number={i} goTo={goTo} /></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 py-1.5">
          <button type="button" className={ctl} onClick={prev} disabled={lead === 0} aria-label="Previous page"><PrevIcon /></button>
          <p className="min-w-32 text-center tabular-nums" aria-live="polite">{visible.length > 1 ? `Pages ${lead + 1}–${last + 1}` : `Page ${lead + 1}`} of {pages.length}</p>
          <button type="button" className={ctl} onClick={next} disabled={last === pages.length - 1} aria-label="Next page"><NextIcon /></button>
        </div>
      </div>
    </dialog>
  );
}
