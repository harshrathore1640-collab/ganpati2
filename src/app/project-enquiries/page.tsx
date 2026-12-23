import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Photo } from "@/components/Photo";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { generalWhatsapp, locations, site } from "@/data/site";
import { JsonLd, pageMeta, serviceSchema } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Project & Trade Enquiries: Retail & Wholesale Stone",
  description: "Request a quote for sandstone, granite, chaukhats, elevations or bulk stone. For homeowners, architects, builders and dealers. Call or WhatsApp Parbatsar.",
  path: "/project-enquiries",
});

const supply = [
  { t: "Retail stone supply", d: "Small quantities for homes and repairs: a sill, a threshold, a kitchen platform, a few steps. Come and choose the piece, or send a size and photograph." },
  { t: "Wholesale stone supply", d: "Sandstone and granite in bulk for dealers, builders and contractors. Tell us stone, thickness, finish, area and delivery point. Rates depend on quantity, selection and loading." },
  { t: "Customised stone requirements", d: "Frames, pillars, gates, carving and jali made to your drawing. We check what is practical, then agree sizes, finish and carving depth before work begins." },
];

const projectTypes = [
  { t: "Residential projects", d: "Bring a floor plan and front elevation if you have them. We can go through frames, steps, flooring and façade together, so colours match and quantities are ordered once." },
  { t: "Commercial projects", d: "For hotels, offices, showrooms and institutions, early planning matters most. Share the façade area, panel size, fixing concept and programme, and we will discuss lots and phasing." },
  { t: "Architectural requirements", d: "Architects and designers can send drawings, sections and a stone schedule. We will comment on joint positions, thickness, edge details and which parts suit CNC or hand work." },
];

const steps = [
  { t: "Send your requirement", d: "Use the form, call or WhatsApp. Approximate sizes are fine to begin with." },
  { t: "Discuss stone and design", d: "We suggest suitable stone, finish and thickness, and point out anything that needs changing." },
  { t: "Receive a quotation", d: "It is based on stone, quantity, finish, carving and transport. Ask us to list these separately if you wish." },
  { t: "Confirm sizes and sample", d: "Final measurements, a sample or slab selection, delivery time and payment terms are agreed." },
  { t: "Production and dispatch", d: "Pieces are made, checked, numbered where needed, and loaded for your site." },
];

const checklist = ["Site location", "Drawing or photograph", "Width, height and wall thickness", "Number of pieces or total area", "Preferred stone and finish", "Date you need it on site"];

export default function EnquiriesPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Retail, wholesale and customised stone supply", description: "Sandstone and granite supply and custom stonework for homeowners, architects, builders, contractors and dealers.", path: "/project-enquiries" })} />
      <section className="pt-[4.75rem]">
        <div className="wrap pb-14 pt-8">
          <Breadcrumbs trail={[{ name: "Project & Trade Enquiries", path: "/project-enquiries" }]} />
          <div className="mt-12 grid gap-x-16 gap-y-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <h1 className="t-1 max-w-[13ch]">Project &amp; Trade Enquiries</h1>
            <div>
              <p className="lead max-w-[46ch]">Tell us what you need in stone, whether it is one door frame or a truckload. The fastest way to reach us is by phone or WhatsApp.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="btn btn-line"><PhoneIcon /> {p.label}</a>)}
                <a href={generalWhatsapp} target="_blank" rel="noopener" className="btn btn-clay"><WhatsAppIcon /> WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="enquiry-form" aria-labelledby="form-title" className="section grain scroll-mt-16 bg-linen">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <h2 id="form-title" className="t-2">Request a quote</h2>
            <p className="mb-9 mt-4 max-w-[56ch]">Fields without &ldquo;optional&rdquo; are needed. If you came from a stone or design page, its reference is already filled in.</p>
            <Suspense fallback={<div className="min-h-[52rem]" />}><EnquiryForm /></Suspense>
          </div>
          <aside className="lg:pt-4">
            <div className="lg:sticky lg:top-28">
              <Photo k="sandstone-door-frame-tools-detail" sizes="(min-width: 64rem) 30vw, 100vw" className="aspect-[4/3]" />
              <h3 className="t-3 mt-7">Good to have ready</h3>
              <ul className="mt-3 border-t border-umber/20">{checklist.map((c) => <li key={c} className="border-b border-umber/20 py-2">{c}</li>)}</ul>
              <p className="mt-4 text-soft">Missing some of these? Send what you have. We can help you measure.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="t-2">How we supply stone</h2>
          <div className="mt-11 grid gap-x-12 gap-y-10 lg:grid-cols-3">
            {supply.map((s) => <div key={s.t} className="border-t border-umber/25 pt-5"><h3 className="t-3">{s.t}</h3><p className="mt-3 text-soft">{s.d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="on-dark grain bg-umber text-ivory">
        <div className="grid lg:grid-cols-[1fr_1.15fr]">
          <Photo k="commercial-sandstone-fins-detail" label sizes="(min-width: 64rem) 46vw, 100vw" className="aspect-[4/3] lg:aspect-auto lg:h-full" />
          <div className="px-[clamp(1.15rem,4.5vw,5rem)] py-[clamp(4rem,8vw,7rem)]">
            <h2 className="t-2">For every kind of project</h2>
            <dl className="mt-9">
              {projectTypes.map((s) => <div key={s.t} className="border-t border-ivory/20 py-6"><dt className="font-display text-2xl">{s.t}</dt><dd className="mt-2 max-w-[58ch] text-ivory/90">{s.d}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="t-2 max-w-[12ch]">From enquiry to delivery</h2>
            <p className="mt-5 max-w-[36ch] text-soft">Production time depends on stone, carving and quantity. We will give you a date for your order when we quote.</p>
          </div>
          <ol className="border-t border-umber/20">
            {steps.map((s, i) => <li key={s.t} className="flex gap-6 border-b border-umber/20 py-6"><span className="w-9 shrink-0 font-display text-[2.2rem] leading-none text-clay">{i + 1}</span><div><h3 className="t-3">{s.t}</h3><p className="mt-1 max-w-[56ch] text-soft">{s.d}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section className="section grain bg-linen">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h2 className="t-2">Help with choosing stone</h2>
            <p className="mt-5 max-w-[56ch]">Tell us three things: where the stone will go, how much sun and water it will get, and what it sits beside. That usually narrows the choice to one or two stones. You can also <Link href="/stone-collection#compare" className="link">compare them side by side</Link>.</p>
          </div>
          <div>
            <h2 className="t-2">Bulk orders</h2>
            <p className="mt-5 max-w-[56ch]">For larger orders, a size-wise list in Excel, PDF or a clear photograph saves days. Mention whether you want all material from one lot, how it should be packed, and whether you will collect or need delivery.</p>
          </div>
          <div className="grid gap-8 border-t border-umber/25 pt-9 sm:grid-cols-2 lg:col-span-2">
            {locations.map((l) => <address key={l.id} className="not-italic"><h3 className="t-3">{l.name}</h3><p className="mt-2">{l.street},<br />{l.town}</p><a href={l.directions} target="_blank" rel="noopener" className="link mt-2 inline-block py-1">Get directions</a></address>)}
          </div>
        </div>
      </section>
    </>
  );
}
