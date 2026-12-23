import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="grid min-h-[90svh] pt-[4.75rem] lg:grid-cols-2">
      <div className="flex flex-col justify-center px-[clamp(1.15rem,4.5vw,4rem)] py-20 lg:pl-[max(4rem,calc((100vw-86rem)/2+4rem))]">
        <h1 className="t-1">This doorway leads nowhere</h1>
        <p className="lead mt-5 max-w-[42ch]">The page you asked for has moved or never existed. These will take you somewhere useful.</p>
        <ul className="mt-8 space-y-2 font-display text-2xl">
          <li><Link className="link" href="/">Home</Link></li>
          <li><Link className="link" href="/stone-collection">Stone Collection</Link></li>
          <li><Link className="link" href="/craftsmanship">Craftsmanship</Link></li>
          <li><Link className="link" href="/project-enquiries">Project &amp; Trade Enquiries</Link></li>
        </ul>
      </div>
      <Photo k="jodhpur-carved-stone-doorway" sizes="(min-width: 64rem) 50vw, 100vw" preload className="aspect-[4/3] lg:aspect-auto lg:h-full" />
    </section>
  );
}
