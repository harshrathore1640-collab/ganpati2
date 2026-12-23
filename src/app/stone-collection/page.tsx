import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquireBand } from "@/components/EnquireBand";
import { Photo } from "@/components/Photo";
import { comparison, materials } from "@/data/materials";
import { abs, JsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Stone Collection: Sandstone & Granite Compared",
  description: "Compare Bijoliya stone, Jodhpur sandstone, Rajasthan Black and P White granite by colour, strength, carving and use. Supplied from Parbatsar, Rajasthan.",
  path: "/stone-collection",
});

const guide = [
  { need: "A carved main door frame", pick: "Jodhpur sandstone", href: "jodhpur-sandstone" },
  { need: "A kitchen platform that hides stains", pick: "Rajasthan Black Granite", href: "rajasthan-black-granite" },
  { need: "A bright, economical floor", pick: "P White Granite", href: "p-white-granite" },
  { need: "A courtyard with good grip", pick: "Bijoliya stone, natural finish", href: "bijoliya-stone" },
  { need: "A traditional front elevation", pick: "Jodhpur sandstone on a granite plinth", href: "jodhpur-sandstone" },
  { need: "Outdoor steps in heavy use", pick: "Flamed granite", href: "granite" },
];

export default function StoneCollectionPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Stone Collection", itemListElement: materials.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.fullName, url: abs(`/stone-collection/${m.slug}`) })) }} />
      <section className="pt-[4.75rem]">
        <div className="wrap pt-8">
          <Breadcrumbs trail={[{ name: "Stone Collection", path: "/stone-collection" }]} />
          <div className="mt-12 grid gap-6 pb-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <h1 className="t-1 max-w-[14ch]">Choose the stone before the design</h1>
            <p className="lead max-w-[46ch]">We supply five stones: two sandstones, Bijoliya and Jodhpur, and granite, including Rajasthan Black and P White. Sandstone brings warmth and carving. Granite brings hardness and shine.</p>
          </div>
        </div>
        <div className="flex h-[clamp(9rem,24vw,20rem)]" aria-hidden>
          {materials.map((m, i) => <Photo key={m.slug} k={m.texture} alt="" sizes="34vw" preload={i === 0} className="h-full flex-1 [&:nth-child(even)]:flex-[1.6]" />)}
        </div>
      </section>

      <section className="section">
        <div className="wrap space-y-[clamp(4rem,8vw,7rem)]">
          {materials.map((m, i) => (
            <article key={m.slug} className={`grid items-center gap-x-14 gap-y-7 lg:grid-cols-12`}>
              <Link href={`/stone-collection/${m.slug}`} tabIndex={-1} aria-hidden className={i % 2 ? "lg:order-2 lg:col-span-5 lg:col-start-8" : "lg:col-span-7"}>
                <Photo k={m.slug === "granite" ? "coarse-granite-crystals-texture" : m.hero} alt="" sizes="(min-width: 64rem) 52vw, 100vw" className={`unveil ${i % 2 ? "aspect-[4/3] lg:aspect-[4/5]" : "aspect-[4/3]"}`} position="50% 30%" />
              </Link>
              <div className={i % 2 ? "lg:col-span-6 lg:row-start-1" : "lg:col-span-5"}>
                <h2 className="t-2"><Link href={`/stone-collection/${m.slug}`} className="hover:text-clay">{m.fullName}</Link></h2>
                <p lang="hi" className="mt-2 text-xl text-clay">{m.hindi}</p>
                <p className="mt-5 max-w-[52ch]">{m.answer}</p>
                <Link href={`/stone-collection/${m.slug}`} className="btn btn-line mt-7">Read about {m.name}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="compare" className="section grain bg-linen">
        <div className="wrap">
          <h2 className="t-2">Which stone is best for what?</h2>
          <p className="lead mt-5 max-w-[60ch]">In short: use Jodhpur sandstone for carving and elevations, Bijoliya for outdoor floors and plain frames, Rajasthan Black for counters and accents, and P White for large bright floors.</p>
          <div className="table-scroll mt-10" tabIndex={0} role="region" aria-label="Stone comparison table">
            <table className="stone-table min-w-[56rem]">
              <thead><tr>{comparison.head.map((h) => (h ? <th key={h} scope="col">{h}</th> : <td key="blank" />))}</tr></thead>
              <tbody>{comparison.rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mt-4 text-[0.95rem] text-soft">General guidance for each stone type. Individual lots vary, so confirm critical properties for structural or public work.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="t-2 max-w-[12ch]">If you need&hellip;</h2>
          <ul className="border-t border-umber/20">
            {guide.map((g) => (
              <li key={g.need} className="grid gap-1 border-b border-umber/20 py-5 sm:grid-cols-2 sm:gap-6">
                <span className="text-lg">{g.need}</span>
                <Link href={`/stone-collection/${g.href}`} className="link font-display text-xl">{g.pick}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquireBand title="Still deciding between two?" text="Tell us where the stone will go and share a photograph. We will suggest what suits, and what to avoid." image="raw-quarried-stone-blocks" message="Namaste, I need help choosing a stone. It will be used for: " button="Ask for Advice" />
    </>
  );
}
