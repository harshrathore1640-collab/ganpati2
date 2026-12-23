import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquireBand } from "@/components/EnquireBand";
import { Photo } from "@/components/Photo";
import { chapters, doorFrame, journey } from "@/data/process";
import { getImage } from "@/lib/images";
import { JsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "How Stone Is Cut, CNC Carved & Finished",
  description: "How natural stone is cut, CNC carved, hand finished and checked, with a step-by-step example of a block becoming a stone door frame. Parbatsar, Rajasthan.",
  path: "/art-of-shaping-stone",
});

const compare = [
  ["Best for", "Repeats, symmetry, lettering, jali", "Focal pieces, undercuts, figures"],
  ["Accuracy", "Identical from piece to piece", "Slight, natural variation"],
  ["Surface", "Even, with fine tool lines until finished", "Lively, with visible chisel character"],
  ["Preparation", "Digital drawing and tool path", "Template or full-size drawing"],
  ["Usually combined?", "Yes, with hand finishing", "Yes, with machine-cut blanks"],
];

export default function ProcessPage() {
  const hero = getImage("stonemason-chiselling-red-stone");
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "HowTo", name: "How a stone block becomes a door frame", step: doorFrame.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })) }} />
      <section className="on-dark relative flex min-h-[min(50rem,94svh)] flex-col overflow-hidden bg-char pt-[4.75rem] text-ivory">
        <Image src={hero.src} alt={hero.alt} fill preload fetchPriority="high" sizes="100vw" className="object-cover object-[52%_40%]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(28_21_18/.7),transparent_26%,rgb(28_21_18/.2)_48%,rgb(28_21_18/.92))]" />
        <div className="wrap relative pt-8"><Breadcrumbs trail={[{ name: "The Art of Shaping Stone", path: "/art-of-shaping-stone" }]} /></div>
        <div className="wrap relative mt-auto grid gap-x-14 gap-y-5 pb-14 pt-56 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h1 className="t-1 max-w-[14ch]">How a block becomes a building</h1>
          <p className="lead max-w-[48ch]">Stone is selected, measured, cut, shaped, carved, finished and checked. Machines handle the straight and the repeated. Craftsmen handle everything that needs an eye.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <h2 className="t-2">Ten stages, in order</h2>
            <p className="mt-5 max-w-[36ch] text-soft">Not every piece goes through all ten. A plain cladding slab may skip carving; a jali may never be polished.</p>
          </div>
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {journey.map((s, i) => (
              <li key={s.title} className="flex gap-4 border-t border-umber/20 py-5"><span className="w-8 shrink-0 font-display text-[1.7rem] leading-none text-clay">{i + 1}</span><div><h3 className="text-xl">{s.title}</h3><p className="mt-1 text-soft">{s.text}</p></div></li>
            ))}
          </ol>
        </div>
        <p className="wrap mt-10 text-[0.95rem] text-soft">This page explains methods used across the stone industry, with illustrative photographs. The exact method for your order depends on the stone and design, so ask us which would apply.</p>
      </section>

      {chapters.map((ch, i) => {
        const dark = i === 1;
        return (
          <section key={ch.id} id={ch.id} aria-labelledby={`h-${ch.id}`} className={`section ${dark ? "on-dark grain bg-umber text-ivory" : i === 2 ? "" : "grain bg-linen"}`}>
            <div className="wrap">
              <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.2fr_1fr] lg:items-end">
                <h2 id={`h-${ch.id}`} className="t-2">{ch.title}</h2>
                <p className="lead max-w-[46ch]">{ch.lead}</p>
              </div>
              <div className={`mt-12 grid gap-4 ${i % 2 ? "md:grid-cols-[1fr_1.7fr]" : "md:grid-cols-[1.7fr_1fr]"}`}>
                <Photo k={i % 2 ? ch.second : ch.image} label sizes="(min-width: 48rem) 60vw, 100vw" className="unveil aspect-[4/3] md:aspect-auto md:h-[clamp(20rem,42vw,34rem)]" />
                <Photo k={i % 2 ? ch.image : ch.second} label sizes="(min-width: 48rem) 60vw, 100vw" className="unveil aspect-[4/3] md:aspect-auto md:h-[clamp(20rem,42vw,34rem)]" position="60% 50%" />
              </div>
              <div className={`mt-12 grid gap-x-12 gap-y-10 ${ch.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}>
                {ch.items.map((p) => (
                  <article key={p.id} id={p.id} className={`border-t pt-5 ${dark ? "border-ivory/25" : "border-umber/25"}`}>
                    <h3 className="t-3">{p.name}</h3>
                    <p className={`mt-3 ${dark ? "text-ivory/90" : ""}`}>{p.text}</p>
                    <p className={`mt-3 ${dark ? "text-ivory/80" : "text-soft"}`}><strong className="font-semibold">Suits:</strong> {p.suits}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="section">
        <div className="wrap">
          <h2 className="t-2 max-w-[18ch]">Machine carving or hand carving?</h2>
          <p className="lead mt-5 max-w-[62ch]">Most good stonework uses both. CNC gives even repetition, and hand work gives depth and character.</p>
          <div className="table-scroll mt-9" tabIndex={0} role="region" aria-label="CNC and hand carving compared">
            <table className="stone-table min-w-[40rem]">
              <thead><tr><td /><th scope="col">CNC carving</th><th scope="col">Hand carving</th></tr></thead>
              <tbody>{compare.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="door-frame" className="section grain bg-linen">
        <div className="wrap">
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 className="t-2 max-w-[16ch]">One block, one doorway</h2>
            <p className="lead max-w-[48ch]">A worked example: how a sandstone block becomes a carved पत्थर की चौखट for a main entrance.</p>
          </div>
          <ol className="mt-14 space-y-6 lg:space-y-0">
            {doorFrame.map((s, i) => (
              <li key={s.title} className={`grid items-center gap-x-12 gap-y-5 pb-8 md:grid-cols-2 lg:pb-14 ${i === doorFrame.length - 1 ? "!pb-0" : ""}`}>
                <Photo k={s.image} sizes="(min-width: 48rem) 45vw, 100vw" className={`unveil aspect-[4/3] ${i % 2 ? "md:order-2" : ""}`} position={i === 7 ? "50% 40%" : undefined} />
                <div className={`flex gap-5 ${i % 2 ? "md:order-1" : ""}`}>
                  <span className="font-display text-[clamp(3rem,6vw,5rem)] leading-[.85] text-rose">{i + 1}</span>
                  <div><h3 className="text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight">{s.title}</h3><p className="mt-3 max-w-[44ch]">{s.text}</p></div>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-14 max-w-[64ch] border-t border-umber/25 pt-6">Planning a frame? Our <Link href="/#faqs" className="link">FAQs</Link> explain how to measure an opening, and the <Link href="/craftsmanship#stone-chaukhat" className="link">chaukhat guide</Link> covers styles and options.</p>
        </div>
      </section>

      <EnquireBand title="Want to know how yours would be made?" text="Share the design and we will explain the method, the stone and where hand work is worth paying for." image="hand-carving-fine-stone-detail" message="Namaste, I would like to know how my stone design would be made." button="Ask About Your Design" />
    </>
  );
}
