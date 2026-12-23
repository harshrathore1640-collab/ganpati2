import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DesignGallery, FilterLink } from "@/components/DesignGallery";
import { EnquireBand } from "@/components/EnquireBand";
import { Photo } from "@/components/Photo";
import { categoryName, craftCategories, designs } from "@/data/craft";
import { enquiryLink, whatsappLink } from "@/data/site";
import { getImage } from "@/lib/images";
import { JsonLd, pageMeta, serviceSchema } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Stone Chaukhat, Gates, Pillars & Elevations",
  description: "Custom stone chaukhats, door and window frames, elevations, gates, pillars, mandirs and CNC carving, with 45 design references. Parbatsar, Rajasthan.",
  path: "/craftsmanship",
});

export default function CraftsmanshipPage() {
  const items = designs.map((d) => {
    const img = getImage(d.image);
    return {
      ref: d.ref, cat: d.cat, title: d.title, img,
      meta: `${d.ref}. ${categoryName(d.cat)}. Suggested stone: ${d.stone}. ${img.kind === "concept" ? "Design reference." : "Architectural reference photograph."}`,
      enquire: enquiryLink({ work: categoryName(d.cat), ref: `${d.ref} ${d.title}` }),
      whatsapp: whatsappLink(`Namaste Ganpati Sandstone, I am interested in design ${d.ref} (${d.title}, ${categoryName(d.cat)}).\nMy size: \nMy location: `),
    };
  });

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": craftCategories.map((c) => ({ ...serviceSchema({ name: c.name, description: c.description[0], path: `/craftsmanship#${c.id}`, image: getImage(c.image).src }), "@context": undefined })) }} />

      <section className="on-dark grain overflow-hidden bg-umber pt-[4.75rem] text-ivory">
        <div className="wrap grid gap-x-14 gap-y-12 pb-16 pt-8 lg:grid-cols-[1.1fr_1fr] lg:pb-0">
          <div className="lg:pb-20">
            <Breadcrumbs trail={[{ name: "Craftsmanship", path: "/craftsmanship" }]} />
            <h1 className="t-1 mt-12 max-w-[13ch] lg:mt-24">Every opening, every edge, in stone</h1>
            <p className="lead mt-6 max-w-[48ch] text-ivory/90">We make and supply architectural stonework in eleven categories, from a plain पत्थर की चौखट to a complete front elevation. All of it is cut to your sizes. Browse the designs, then send us the reference number of the one you like.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#designs" className="btn btn-light">Browse designs</a>
              <a href="#guide" className="btn btn-line">Read the guide</a>
            </div>
          </div>
          <div className="grid grid-cols-[1.25fr_1fr] gap-3 sm:gap-4">
            <Photo k="stone-chaukhat-carved-jodhpur-sandstone" sizes="(min-width: 64rem) 26vw, 55vw" preload className="aspect-[3/5] lg:aspect-auto lg:h-full" />
            <div className="grid gap-3 sm:gap-4">
              <Photo k="mehrangarh-latticed-wall" sizes="(min-width: 64rem) 20vw, 45vw" className="h-full min-h-40" />
              <Photo k="sandstone-gate-chhatri-detail" sizes="(min-width: 64rem) 20vw, 45vw" className="h-full min-h-40" position="20% 50%" />
              <Photo k="cnc-carved-sandstone-relief-detail" sizes="(min-width: 64rem) 20vw, 45vw" className="h-full min-h-40" />
            </div>
          </div>
        </div>
      </section>

      <section id="designs" className="section !pb-16">
        <div className="wrap">
          <h2 className="t-2">Design references</h2>
          <p className="mb-9 mt-5 max-w-[64ch]">These images show styles we can work towards. They include design references made for this site and photographs of heritage architecture, not our completed projects. Any design can be resized, simplified or combined with another.</p>
          <DesignGallery items={items} categories={craftCategories.map(({ id, name }) => ({ id, name }))} />
        </div>
      </section>

      <section id="guide" className="section grain bg-linen">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[17rem_1fr]">
          <nav aria-label="Stonework guide" className="hidden lg:block">
            <div className="sticky top-28">
              <h2 className="t-3">Stonework guide</h2>
              <ul className="mt-4 border-l border-umber/25">
                {craftCategories.map((c) => <li key={c.id}><a href={`#${c.id}`} className="block py-1.5 pl-4 leading-snug hover:text-clay hover:underline">{c.name}</a></li>)}
              </ul>
            </div>
          </nav>
          <div className="space-y-[clamp(4.5rem,8vw,7.5rem)]">
            {craftCategories.map((c, i) => {
              const n = designs.filter((d) => d.cat === c.id).length;
              const portrait = getImage(c.image).h > getImage(c.image).w;
              return (
                <article key={c.id} id={c.id} className="scroll-mt-28">
                  <div className={portrait ? "grid gap-x-10 gap-y-7 md:grid-cols-[1fr_1.15fr]" : ""}>
                    <Photo k={c.image} sizes={portrait ? "(min-width: 48rem) 30vw, 100vw" : "(min-width: 64rem) 62vw, 100vw"} className={portrait ? "unveil aspect-[4/5]" : "unveil aspect-[4/3] sm:aspect-[16/8.5]"} />
                    <div className={portrait ? "" : "mt-8 grid gap-x-10 gap-y-4 md:grid-cols-[1fr_1.4fr]"}>
                      <div>
                        <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">{c.name}</h3>
                        {c.hindi && <p lang="hi" className="mt-1 text-xl text-clay">{c.hindi}</p>}
                      </div>
                      <div className={portrait ? "mt-5 space-y-4" : "space-y-4"}>{c.description.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
                    </div>
                  </div>
                  <dl className="mt-8 grid gap-x-10 border-t border-umber/20 sm:grid-cols-2">
                    {([["Suitable stone", c.materials], ["Used for", c.applications], ["Design possibilities", c.possibilities], ["What you can customise", c.options], ["Worth knowing before it is made", c.making]] as const).map(([k, v], x) => (
                      <div key={k} className={`border-b border-umber/20 py-4 ${x === 4 ? "sm:col-span-2" : ""}`}><dt className="font-semibold">{k}</dt><dd className="mt-0.5 text-soft">{v}</dd></div>
                    ))}
                  </dl>
                  <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-2">
                    <Link href={enquiryLink({ work: c.name })} className="btn btn-clay">Enquire about {i === 0 ? "a chaukhat" : c.name.toLowerCase().replace("cnc", "CNC")}</Link>
                    <FilterLink cat={c.id}>See {n} designs</FilterLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
          <Photo k="mehrangarh-hanging-balconies" sizes="(min-width: 64rem) 45vw, 100vw" className="unveil aspect-[4/5]" position="50% 25%" />
          <div>
            <h2 className="t-2">Traditional or contemporary?</h2>
            <div className="prose-stone mt-6">
              <p>It need not be one or the other. Traditional Rajasthani work layers brackets, arches and borders across the whole surface. Contemporary work keeps the stone plain and lets one carved piece stand alone.</p>
              <p>A useful rule: the busier the building around it, the simpler the stone should be. If your elevation has large windows and strong lines, one good chaukhat or jali wall is usually enough. If the house is simple in form, it can carry richer carving.</p>
              <p>For how these pieces are actually cut, carved and checked, see <Link href="/art-of-shaping-stone" className="link">the art of shaping stone</Link>. For complete compositions, look through our <Link href="/signature-projects" className="link">signature projects</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      <EnquireBand title="Have a design of your own?" text="Send us an architect's drawing, a photograph from your travels or a pencil sketch. We will tell you how it can be made in stone." image="stone-chaukhat-jamb-carving" params={{ work: "Custom Architectural Stonework" }} message="Namaste, I have my own design for stonework and would like to share it with you." />
    </>
  );
}
