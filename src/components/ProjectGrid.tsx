"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ImageRecord } from "@/lib/images";

type Item = { slug: string; title: string; category: string; status: string; statusLabel: string; place: string; summary: string; img: ImageRecord; count: number };

export function ProjectGrid({ items, categories }: { items: Item[]; categories: string[] }) {
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? items : items.filter((i) => i.category === cat);
  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-x-6 gap-y-1">
        {["All", ...categories].map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className="min-h-11 border-b-2 border-transparent text-lg hover:text-clay aria-pressed:border-clay aria-pressed:text-clay">{c}</button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>
      <ul className="mt-10 grid gap-x-6 gap-y-14 lg:grid-cols-6">
        {shown.map((p, i) => {
          const alone = i === shown.length - 1 && (i % 5 === 1 || i % 5 === 3);
          const wide = shown.length > 2 && (i % 5 === 0 || alone);
          const half = i % 5 === 1 || i % 5 === 2 || shown.length <= 2;
          return (
            <li key={p.slug} className={wide ? "lg:col-span-6" : "lg:col-span-3"}>
              <Link href={`/signature-projects/${p.slug}`} className={`group ${wide ? "grid gap-x-10 gap-y-5 lg:grid-cols-[1.9fr_1fr] lg:items-end" : "block"}`}>
                <span className={`relative block overflow-hidden ${wide ? "aspect-[4/3] lg:aspect-[16/10]" : half ? "aspect-[4/3]" : "aspect-[4/3] lg:aspect-[5/4]"}`} style={{ backgroundColor: p.img.bg }}>
                  <Image src={p.img.src} alt={p.img.alt} fill sizes={wide ? "(min-width: 64rem) 60vw, 100vw" : "(min-width: 64rem) 45vw, 100vw"} preload={i === 0} className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
                </span>
                <span className={`block ${wide ? "" : "mt-5"}`}>
                  <span className="block font-display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-tight group-hover:text-clay">{p.title}</span>
                  <span className="mt-2 block text-clay">{p.statusLabel}. {p.place}.</span>
                  <span className="mt-2 block max-w-[52ch]">{p.summary}</span>
                  <span className="link mt-3 inline-block font-medium">See all {p.count} images</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
