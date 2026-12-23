import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CatalogButton } from "@/components/CatalogButton";
import { FaqList } from "@/components/Faq";
import { PhoneIcon } from "@/components/icons";
import { LogoMark } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { Reviews } from "@/components/Reviews";
import { Strip } from "@/components/Strip";
import { ContactBar, LocationCards } from "@/components/Visit";
import { buildCatalog } from "@/data/catalog";
import { craftCategories } from "@/data/craft";
import { faqs } from "@/data/faqs";
import { materials } from "@/data/materials";
import { journey } from "@/data/process";
import { getProject, statusLabel } from "@/data/projects";
import { site } from "@/data/site";
import { getImage, type ImageKey } from "@/lib/images";
import { faqSchema, JsonLd, pageMeta } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = pageMeta({
  title: "Ganpati Sandstone | Sandstone & Granite Supplier in Parbatsar",
  description: "Jodhpur sandstone, Bijoliya stone, Rajasthan Black and P White granite, with custom chaukhats, elevations and carving. Retail and wholesale from Parbatsar.",
  path: "/",
});

const audience = [
  { who: "Homeowners", need: "Choosing a stone, planning a chaukhat or front elevation, and buying only the quantity you need." },
  { who: "Architects and interior designers", need: "Samples, finish options and practical feedback on drawings, joints and carving detail." },
  { who: "Builders and contractors", need: "Repeat door and window frames, steps and flooring cut to a size list and delivery plan." },
  { who: "Commercial developers", need: "Façade stone, plinths and lobby floors planned in lots for consistent colour." },
  { who: "Stone dealers and wholesale buyers", need: "Bulk supply of sandstone and granite with clear thickness, finish and loading details." },
];

const slabPosition: Record<string, string> = { "bijoliya-stone": "60% 40%", "jodhpur-sandstone": "30% 50%" };

export default function HomePage() {
  const hero = getImage("jodhpur-sandstone-residence");
  const [big, tall, wide, ...rest] = ["mehrangarh-fort-stonework", "carved-sandstone-entrance-gate", "sandstone-commercial-elevation", "jaisalmer-haveli-facades", "sandstone-mandir-architecture", "carved-stone-chaukhat"].map((s) => getProject(s)!);

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />

      {/* 01 Hero */}
      <section aria-labelledby="hero" className="on-dark relative flex min-h-[max(38rem,100svh)] items-end overflow-hidden bg-char text-ivory">
        <Image src={hero.src} alt={hero.alt} fill preload fetchPriority="high" sizes="(max-aspect-ratio: 16/9) 178vh, 100vw" className="hero-img object-cover object-[38%_40%]" />
        <div aria-hidden className="absolute inset-0 max-lg:bg-[linear-gradient(to_bottom,rgb(28_21_18/.62),rgb(28_21_18/.15)_16%,rgb(28_21_18/.5)_38%,rgb(28_21_18/.82)_62%,rgb(28_21_18/.95))] lg:bg-[linear-gradient(to_bottom,rgb(28_21_18/.62),rgb(28_21_18/.12)_20%,transparent_34%,rgb(28_21_18/.55)_66%,rgb(28_21_18/.93))]" />
        <div className="wrap relative pb-10 pt-40 sm:pb-14">
          <div className="hero-text grid gap-x-14 gap-y-6 lg:grid-cols-[1.35fr_1fr] lg:items-end">
            <h1 id="hero" className="t-hero max-w-[13ch]">Sandstone &amp; Granite, Crafted in Parbatsar</h1>
            <div>
              <p className="lead max-w-[44ch]">Ganpati Sandstone, with its associated firm Ganpati Granite, supplies Rajasthan&rsquo;s natural stone and shapes it into doorways, elevations, pillars and carved detail.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="#stone-collection" className="btn btn-light">Explore Collection</Link>
                <Link href="/project-enquiries#enquiry-form" className="btn btn-line">Send an Enquiry</Link>
              </div>
            </div>
          </div>
          <p className="mt-8 pr-16 text-[0.95rem] text-ivory/75">Pictured: a design reference in Jodhpur sandstone.</p>
        </div>
      </section>

      {/* 02 Our Story in Stone */}
      <section aria-labelledby="story" className="section">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="story" className="t-2 lift">Our Story in Stone</h2>
            <p className="lift mt-8 max-w-[24ch] font-display text-[clamp(1.6rem,2.9vw,2.5rem)] leading-[1.22] text-clay">Between Jodhpur&rsquo;s sandstone and Makrana&rsquo;s marble sits Parbatsar, where we have worked with stone for some 10 to 15 years.</p>
            <div className="prose-stone mt-8">
              <p>Ganpati Sandstone works with the stones this region knows best: Jodhpur sandstone for carving and elevations, Bijoliya for floors and frames. Our associated firm, Ganpati Granite, looks after granite a short distance away in the same industrial area.</p>
              <p>We sell a single door frame to a family building its first house, and lorry loads to the trade. In both cases the work is the same: listen, measure properly, choose sound stone, and finish it as if it were going into our own home. Hand skills and modern stone processing both have their place in that.</p>
            </div>
            <Link href="/our-story" className="btn btn-line mt-9">Discover Our Story</Link>
          </div>
          <div className="relative lg:col-span-5">
            <Photo k="stonemason-chiselling-red-stone" sizes="(min-width: 64rem) 38vw, 100vw" className="unveil aspect-[4/5]" position="45% 50%" />
            <div className="absolute -bottom-10 -left-20 hidden w-52 border-8 border-ivory lg:block">
              <Photo k="jodhpur-stone-jali-window" sizes="13rem" className="aspect-[4/5]" />
            </div>
          </div>
        </div>
      </section>

      {/* 03 The Stone Collection */}
      <section id="stone-collection" aria-labelledby="collection" className="section bg-linen grain">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 id="collection" className="t-2">The Stone Collection</h2>
            <p className="lead max-w-[46ch]">Two sandstones and a family of granites cover most of what a building needs. Open any slab to see its colour, properties and best uses.</p>
          </div>
          <ul className="slabs mt-12">
            {materials.map((m) => (
              <li key={m.slug}>
                <Link href={`/stone-collection/${m.slug}`} className="slab on-dark">
                  <Image src={getImage(m.texture).src} alt={getImage(m.texture).alt} fill sizes="(min-width: 64rem) 40vw, 100vw" className="object-cover" style={{ objectPosition: slabPosition[m.slug] }} />
                  <div className="slab-body">
                    <h3 className="text-[1.55rem] leading-tight">{m.fullName}</h3>
                    <span className="slab-text mt-2 block">{m.line} <span className="link mt-2 block w-fit">See this stone</span></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8">Not sure which to choose? <Link href="/stone-collection#compare" className="link font-medium">Compare all the stones side by side</Link>.</p>
        </div>
      </section>

      {/* 04 Explore Our Craftsmanship */}
      <section aria-labelledby="craft" className="section">
        <div className="wrap">
          <div className="max-w-3xl">
            <h2 id="craft" className="t-2">Explore Our Craftsmanship</h2>
            <p className="lead mt-5 max-w-[54ch]">From a plain bathroom frame to a carved gateway, this is the stonework we are asked for most. Every piece can be sized, simplified or decorated to suit you.</p>
          </div>
          <ul className="craft mt-12">
            {craftCategories.map((c) => (
              <li key={c.id}>
                <Link href={`/craftsmanship#${c.id}`} className="group block">
                  <span className="craft-pic block"><Image src={getImage(c.image).src} alt="" fill sizes="(min-width: 64rem) 43vw, 50vw" className="object-cover" /></span>
                  <span className="craft-name">{c.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/craftsmanship" className="btn btn-clay mt-12">Explore Our Craftsmanship</Link>
        </div>
      </section>

      {/* 05 The Art of Shaping Stone */}
      <section aria-labelledby="process" className="section on-dark grain overflow-hidden bg-umber text-ivory">
        <div className="wrap grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="process" className="t-2">The Art of Shaping Stone</h2>
          <div>
            <p className="lead max-w-[48ch] text-ivory/90">A block becomes a doorway in ten stages. Machines bring accuracy. Hands bring judgement. Good stonework needs both.</p>
            <Link href="/art-of-shaping-stone" className="btn btn-line mt-6">Discover the Process</Link>
          </div>
        </div>
        <div className="mt-14">
          <Strip label="Ten stages from raw stone to finished piece" className="!gap-5 px-[clamp(1.15rem,4.5vw,4rem)]">
            {journey.map((s, i) => (
              <li key={s.title} className={i % 3 === 0 ? "w-[min(34rem,82vw)]" : "w-[min(21rem,72vw)]"}>
                <Photo k={s.image} sizes="(min-width: 64rem) 34rem, 82vw" className="h-[clamp(17rem,42vw,27rem)]" />
                <h3 className="mt-5 text-[1.45rem]"><span className="text-gold">{i + 1}.</span> {s.title}</h3>
                <p className="mt-2 max-w-[40ch] text-ivory/85">{s.text}</p>
              </li>
            ))}
          </Strip>
        </div>
      </section>

      {/* 06 Signature Projects */}
      <section aria-labelledby="projects" className="section">
        <div className="wrap">
          <h2 id="projects" className="t-2">Signature Projects</h2>
          <p className="lead mt-5 max-w-[58ch]">A portfolio of ideas in stone. It brings together design references we can build from and the heritage architecture that taught us how. Each one is labelled, so you always know which is which.</p>
          <div className="mt-12 grid gap-x-6 gap-y-12 lg:grid-cols-12">
            <ProjectTile p={big} image="mehrangarh-fort-palace-front" className="lg:col-span-7" ratio="aspect-[4/3] lg:aspect-[5/5.4]" sizes="(min-width: 64rem) 55vw, 100vw" position="50% 40%" />
            <div className="grid content-between gap-12 lg:col-span-5 lg:pt-24">
              <ProjectTile p={tall} image={tall.images[0]} ratio="aspect-[4/3]" sizes="(min-width: 64rem) 38vw, 100vw" />
              <ProjectTile p={wide} image={wide.images[0]} ratio="aspect-[4/3]" sizes="(min-width: 64rem) 38vw, 100vw" />
            </div>
            {rest.map((p) => <ProjectTile key={p.slug} p={p} image={p.images[0]} className="lg:col-span-4" ratio="aspect-[4/3] lg:aspect-[4/5]" sizes="(min-width: 64rem) 30vw, 100vw" />)}
          </div>
          <Link href="/signature-projects" className="btn btn-clay mt-14">Explore Signature Projects</Link>
        </div>
      </section>

      {/* 07 Stone for Your Project */}
      <section aria-labelledby="project" className="grain bg-linen">
        <div className="grid lg:grid-cols-2">
          <Photo k="stone-slab-warehouse" sizes="(min-width: 64rem) 50vw, 100vw" className="drift aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[44rem]" />
          <div className="px-[clamp(1.15rem,4.5vw,5rem)] py-[clamp(4rem,8vw,7rem)]">
            <h2 id="project" className="t-2">Stone for Your Project</h2>
            <p className="mt-3 font-display text-xl text-clay">Project &amp; Trade Enquiries</p>
            <p className="mt-6 max-w-[52ch]">One doorway or a full elevation, a few slabs or a bulk order. Tell us what you are building and we will help you choose the stone and work out the details.</p>
            <dl className="mt-8 border-t border-umber/20">
              {audience.map((a) => (
                <div key={a.who} className="border-b border-umber/20 py-4">
                  <dt className="font-display text-xl">{a.who}</dt>
                  <dd className="mt-1 max-w-[52ch] text-soft">{a.need}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/project-enquiries" className="btn btn-clay">Discuss Your Project</Link>
              <a href={`tel:${site.phones[0].tel}`} className="btn btn-line"><PhoneIcon /> {site.phones[0].label}</a>
            </div>
          </div>
        </div>
      </section>

      {/* 08 Customer Reviews */}
      <Reviews />

      {/* 09 Stonework FAQs */}
      <section aria-labelledby="faqs" className="section grain bg-linen">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="faqs" className="t-2">Stonework FAQs</h2>
            <p className="mt-5 max-w-[38ch]">Straight answers to what customers ask us about stone, sizes and ordering. If yours is not here, call or message us.</p>
            <Photo k="stone-chaukhat-jamb-carving" sizes="22rem" className="mt-10 hidden aspect-[4/5] max-w-[19rem] lg:block" />
          </div>
          <FaqList items={faqs} name="home-faq" />
        </div>
      </section>

      {/* 10 Stone Catalog */}
      <section id="stone-catalog" aria-labelledby="catalog" className="section on-dark relative overflow-hidden bg-umber text-ivory">
        <div aria-hidden className="jali absolute inset-0 opacity-[.13]" />
        <div className="wrap relative grid items-center gap-x-20 gap-y-14 lg:grid-cols-2">
          <div aria-hidden className="mx-auto w-[min(21rem,74vw)] [perspective:1600px]">
            <div className="relative aspect-[3/4] shadow-[-28px_34px_60px_-18px_rgb(0_0_0/.65)] [transform-style:preserve-3d] [transform:rotateY(22deg)_rotateX(4deg)]">
              <div className="absolute inset-y-[1.2%] right-0 w-9 origin-right bg-[repeating-linear-gradient(to_right,#efe5d3_0_1px,#cdbda3_1px_2px)] [transform:translateX(0)_rotateY(-90deg)]" />
              <div className="absolute inset-0 flex flex-col bg-clay">
                <div className="relative h-[64%]"><Image src={getImage("mehrangarh-carved-window-bay").src} alt="" fill sizes="21rem" className="object-cover" /></div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <span className="font-display text-[2.4rem] leading-none">Stone Catalog</span>
                  <span className="flex items-center gap-3 font-display text-lg"><LogoMark className="h-7 w-auto" /> Ganpati Sandstone</span>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h2 id="catalog" className="t-2">Stone Catalog</h2>
            <p className="lead mt-6 max-w-[42ch] text-ivory/90">Five stones and more than forty design references, from chaukhats to mandirs, in one book. Turn the pages here, and note the reference number of anything you like.</p>
            <div className="mt-9"><CatalogButton pages={buildCatalog()} /></div>
          </div>
        </div>
      </section>

      {/* 11 Visit Us in Parbatsar */}
      <section id="visit-us" aria-labelledby="visit" className="section">
        <div className="wrap">
          <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 id="visit" className="t-2">Visit Us in Parbatsar</h2>
            <p className="lead max-w-[46ch]">Stone is best chosen in daylight, with your hand on it. Both our premises are in the RIICO Industrial Area.</p>
          </div>
          <LocationCards />
          <ContactBar />
        </div>
      </section>
    </>
  );
}

function ProjectTile({ p, image, ratio, sizes, className = "", position }: { p: NonNullable<ReturnType<typeof getProject>>; image: ImageKey; ratio: string; sizes: string; className?: string; position?: string }) {
  return (
    <Link href={`/signature-projects/${p.slug}`} className={`group block ${className}`}>
      <Photo k={image} sizes={sizes} className={`unveil ${ratio} [&_img]:transition-transform [&_img]:duration-1000 group-hover:[&_img]:scale-[1.03]`} position={position} />
      <h3 className="t-3 mt-4 group-hover:text-clay">{p.title}</h3>
      <p className="mt-1 text-soft">{p.category}. {statusLabel[p.status]}.</p>
    </Link>
  );
}
