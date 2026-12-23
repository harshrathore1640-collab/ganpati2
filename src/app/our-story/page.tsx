import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquireBand } from "@/components/EnquireBand";
import { Photo } from "@/components/Photo";
import { locations } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our Story | Ganpati Sandstone & Ganpati Granite, Parbatsar",
  description: "Meet Ganpati Sandstone and its associated firm Ganpati Granite: some 10–15 years in natural stone, custom stonework, retail and wholesale from Parbatsar.",
  path: "/our-story",
});

const principles = [
  { t: "Sound stone first", d: "No finish hides a crack for long. Blocks and slabs are checked for open bedding, hairlines and weak corners before work goes into them." },
  { t: "Measure, then measure again", d: "Openings are rarely square. We ask for sizes at several points and settle the finished floor level before a frame is cut." },
  { t: "Finish the part you cannot see", d: "Drip grooves, rebates and bearing faces never appear in photographs. They decide how the stone performs in ten years." },
  { t: "Say what stone will not do", d: "If a design is too thin, too long or wrong for its location, we say so early and suggest something that will last." },
];

export default function OurStoryPage() {
  return (
    <>
      <section className="grain bg-linen pt-[4.75rem]">
        <div className="wrap pt-8">
          <Breadcrumbs trail={[{ name: "Our Story", path: "/our-story" }]} />
          <h1 className="t-1 mt-12 max-w-[17ch]">Stone people, from a stone town</h1>
          <p className="lead mt-6 max-w-[56ch] pb-14">Ganpati Sandstone is a natural stone business in Parbatsar, Rajasthan, with about 10 to 15 years of experience. With our associated firm, Ganpati Granite, we supply sandstone and granite and make custom architectural stonework for homes, builders and the trade.</p>
        </div>
      </section>
      <div className="bg-[linear-gradient(to_bottom,var(--color-linen)_50%,var(--color-ivory)_50%)]">
        <div className="wrap"><Photo k="umaid-bhawan-palace-gardens" sizes="(min-width: 86rem) 78rem, 100vw" className="aspect-[4/3] sm:aspect-[21/10]" preload position="50% 60%" /></div>
      </div>

      <section className="section !pt-16">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
          <h2 className="t-2 max-w-[12ch]">Where we come from</h2>
          <div className="prose-stone">
            <p>Parbatsar lies in the middle of Rajasthan&rsquo;s stone country. Makrana&rsquo;s marble is close by, Jodhpur&rsquo;s sandstone comes from the west, Bijoliya&rsquo;s from the south-east, and granite arrives from several belts across the state. Stone passes through here every day.</p>
            <p>That is the setting our business grew up in. Over roughly 10 to 15 years, the work has moved from supplying stone to helping people use it well: reading a drawing, suggesting a thickness, shaping a frame, matching a colour across a whole elevation.</p>
            <p>The photograph above is Umaid Bhawan Palace in Jodhpur. We did not build it, of course. We show it because it is the standard this region set for itself, using stone from its own hills.</p>
          </div>
        </div>
      </section>

      <section className="section on-dark grain bg-umber text-ivory">
        <div className="wrap">
          <h2 className="t-2 max-w-[16ch]">Two firms, one way of working</h2>
          <div className="mt-14 grid gap-x-16 gap-y-14 lg:grid-cols-2">
            <div>
              <Photo k="sandstone-door-frame-in-workshop" sizes="(min-width: 64rem) 40vw, 100vw" className="unveil aspect-[3/2]" label />
              <h3 className="mt-7 text-[2rem]">Ganpati Sandstone</h3>
              <p className="mt-3 max-w-[52ch] text-ivory/90">The main business. It covers Jodhpur sandstone and Bijoliya stone, along with the architectural side of the work: chaukhats, window frames, pillars, gates, mandir parts, carving and front elevations.</p>
              <p className="mt-3 text-ivory/90">{locations[0].street}, Parbatsar</p>
            </div>
            <div className="lg:pt-28">
              <Photo k="stone-slabs-on-racks" sizes="(min-width: 64rem) 40vw, 100vw" className="unveil aspect-[3/2]" />
              <h3 className="mt-7 text-[2rem]">Ganpati Granite</h3>
              <p className="mt-3 max-w-[52ch] text-ivory/90">Our associated firm, for granite. Rajasthan Black and P White are the names most customers know. The work runs from slabs and flooring to counters, steps, plinths and granite door frames.</p>
              <p className="mt-3 text-ivory/90">{locations[1].street}, Parbatsar</p>
            </div>
          </div>
          <p className="lead mt-16 max-w-[60ch] border-t border-ivory/20 pt-8">For a customer this is simply convenient. A sandstone elevation usually needs a granite plinth, and a carved chaukhat often opens onto a granite floor. You can plan both in one conversation.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Photo k="artisan-carving-floral-stone-panel" sizes="(min-width: 64rem) 38vw, 100vw" className="unveil aspect-[4/5] lg:sticky lg:top-32" position="62% 50%" />
          </div>
          <div className="lg:col-span-7">
            <h2 className="t-2">What we believe about craft</h2>
            <div className="prose-stone mt-7">
              <p>Rajasthan&rsquo;s masons worked out most of the answers long ago. A chhajja shades the wall. A jali lets the breeze in and keeps the glare out. A threshold stops the dust. Ornament sat on top of things that already worked.</p>
              <p>We try to keep that order. First the opening should be the right size, the joint in the right place and the water running clear of the wall. Then we talk about flowers and vines.</p>
              <h3 className="t-3 !mt-10">Hand skill and machines</h3>
              <p>Modern cutting gives straight edges and true corners. CNC carving repeats a motif exactly, which matters when a door has two sides. A chisel still does what neither can: it adjusts, softens and decides. The right mix depends on the design, the stone and the budget, and we are happy to explain the difference. <Link href="/art-of-shaping-stone" className="link">See how stone is shaped</Link>.</p>
            </div>
            <dl className="mt-12 grid gap-x-10 gap-y-8 border-t border-umber/20 pt-10 sm:grid-cols-2">
              {principles.map((p) => <div key={p.t}><dt className="text-[1.35rem] leading-tight font-display">{p.t}</dt><dd className="mt-2 text-soft">{p.d}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="section grain bg-linen">
        <div className="wrap">
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.35fr]">
            <h2 className="t-2">Who we work with</h2>
            <p className="lead max-w-[54ch]">We sell retail and wholesale. A single window sill and a full lorry of slabs both get a proper answer.</p>
          </div>
          <div className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-2">
            <div className="border-t border-umber/25 pt-6">
              <h3 className="t-3">Retail and private homes</h3>
              <p className="mt-3 max-w-[54ch]">Most families buy stone once or twice in a lifetime. We explain the options without jargon, help with measurements, and suggest where to spend on carving and where plain stone will look better. You can see and touch samples before deciding.</p>
            </div>
            <div className="border-t border-umber/25 pt-6">
              <h3 className="t-3">Wholesale and trade</h3>
              <p className="mt-3 max-w-[54ch]">Dealers, builders and contractors need clear specifications: thickness, finish, lot, quantity, loading. We work from your size list and plan repeat items such as door frames and steps as a batch. <Link href="/project-enquiries" className="link">Send a trade enquiry</Link>.</p>
            </div>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            <Photo k="jodhpur-sandstone-residence-colonnade" sizes="(min-width: 40rem) 30vw, 100vw" className="aspect-[4/3]" caption="Residential: verandahs, elevations, frames." />
            <Photo k="commercial-sandstone-arcade-detail" sizes="(min-width: 40rem) 30vw, 100vw" className="aspect-[4/3]" caption="Commercial: façades, plinths, lobbies." />
            <Photo k="worker-sorting-stone-pieces" sizes="(min-width: 40rem) 30vw, 100vw" className="aspect-[4/3]" caption="Trade: sorted, counted and loaded." />
          </div>
          <p className="mt-6 text-[0.95rem] text-soft">Images on this page are design references and stock photographs that illustrate the work. They are not pictures of our own premises or completed projects.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="t-2">Find us in Parbatsar</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            {locations.map((l) => (
              <address key={l.id} className="border-t border-umber/25 pt-6 text-lg not-italic">
                <h3 className="t-3">{l.name}</h3>
                <p className="mt-2">{l.street},<br />{l.town}</p>
                <a href={l.directions} target="_blank" rel="noopener" className="link mt-3 inline-block py-1 font-medium">Get directions</a>
              </address>
            ))}
          </div>
        </div>
      </section>

      <EnquireBand title="Tell us what you are building" text="A sketch, a photograph or a few measurements are enough to begin." image="stone-chaukhat-lintel-detail" message="Namaste, I read about Ganpati Sandstone on your website and would like to discuss a project." button="Discuss Your Project" />
    </>
  );
}
