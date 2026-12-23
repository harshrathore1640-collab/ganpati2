import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquireBand } from "@/components/EnquireBand";
import { FaqList } from "@/components/Faq";
import { FinishViewer } from "@/components/FinishViewer";
import { Photo } from "@/components/Photo";
import { PhotoSet } from "@/components/PhotoSet";
import { WhatsAppIcon } from "@/components/icons";
import { getMaterial, materials } from "@/data/materials";
import { enquiryLink, whatsappLink } from "@/data/site";
import { getImage } from "@/lib/images";
import { faqSchema, JsonLd, pageMeta, serviceSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => materials.map((m) => ({ slug: m.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = getMaterial((await params).slug);
  if (!m) return {};
  return pageMeta({ title: m.seoTitle, description: m.seoDescription, path: `/stone-collection/${m.slug}`, image: getImage(m.texture).src });
}

const textureLayout: Record<number, { cls: string; items: string[] }> = {
  2: { cls: "grid gap-3 sm:grid-cols-[1.6fr_1fr]", items: ["aspect-square sm:aspect-auto sm:h-[34rem]", "aspect-square sm:aspect-auto sm:h-[34rem]"] },
  3: { cls: "grid gap-3 sm:grid-cols-[1.5fr_1fr] sm:grid-rows-2 sm:h-[40rem]", items: ["aspect-[4/3] sm:aspect-auto sm:row-span-2 sm:h-full", "aspect-[4/3] sm:aspect-auto sm:h-full", "aspect-[4/3] sm:aspect-auto sm:h-full"] },
  4: { cls: "grid grid-cols-2 gap-3 lg:grid-cols-4", items: ["aspect-[3/4]"] },
};

export default async function MaterialPage({ params }: Props) {
  const m = getMaterial((await params).slug);
  if (!m) notFound();
  const enquire = enquiryLink({ stone: m.fullName, ref: `${m.ref} ${m.name}` });
  const message = `Namaste Ganpati Sandstone, I would like a quote for ${m.fullName} (${m.ref}).\nUse: \nQuantity: \nSite location: `;
  const tex = textureLayout[m.textures.length];
  const name = m.name.replace("P White", "P\u00a0White");
  const heading = m.name.endsWith("Stone") || m.name.endsWith("Sandstone") || m.name.endsWith("Granite") ? name : `${name} stone`;

  return (
    <>
      <JsonLd data={faqSchema(m.faqs)} />
      <JsonLd data={serviceSchema({ name: `${m.fullName} supply`, description: m.answer, path: `/stone-collection/${m.slug}`, image: getImage(m.texture).src })} />

      <section className="grid pt-[4.75rem] lg:min-h-[min(52rem,100svh)] lg:grid-cols-2">
        <div className="flex flex-col px-[clamp(1.15rem,4.5vw,4rem)] pb-14 pt-8 lg:pl-[max(4rem,calc((100vw-86rem)/2+4rem))]">
          <Breadcrumbs trail={[{ name: "Stone Collection", path: "/stone-collection" }, { name: m.name, path: `/stone-collection/${m.slug}` }]} />
          <div className="my-auto pt-12">
            <h1 className="t-1">{m.fullName.replace("P White", "P\u00a0White")}</h1>
            <p lang="hi" className="mt-3 text-2xl text-clay">{m.hindi}</p>
            <p className="lead mt-6 max-w-[50ch]">{m.answer}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={enquire} className="btn btn-clay">Enquire about this stone</Link>
              <a href={whatsappLink(message)} target="_blank" rel="noopener" className="btn btn-line"><WhatsAppIcon /> WhatsApp</a>
            </div>
            <p className="mt-6 text-soft">Reference {m.ref}</p>
          </div>
        </div>
        <Photo k={m.hero} sizes="(min-width: 64rem) 50vw, 100vw" preload className="aspect-[4/3] lg:aspect-auto lg:h-full" />
      </section>

      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h2 className="t-2">What is {heading}?</h2>
            <div className="prose-stone lead mt-7">{m.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
          </div>
          <div className="lg:pt-3">
            <table className="stone-table">
              <caption className="mb-2 text-left font-display text-2xl">Material properties</caption>
              <tbody>{m.properties.map(([k, v]) => <tr key={k}><th scope="row" className="w-[42%]">{k}</th><td>{v}</td></tr>)}</tbody>
            </table>
            <p className="mt-3 text-[0.95rem] text-soft">Typical values for this kind of stone, not test results for a specific lot.</p>
          </div>
        </div>
      </section>

      <section className="section grain bg-linen">
        <div className="wrap">
          <h2 className="t-2">Colour and texture</h2>
          <dl className="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {m.look.map((l) => <div key={l.title}><dt className="font-display text-[1.35rem]">{l.title}</dt><dd className="mt-1 text-soft">{l.text}</dd></div>)}
          </dl>
          <div className="mt-12">
            <PhotoSet items={m.textures.map((t) => ({ img: getImage(t), title: getImage(t).alt, meta: "Natural stone varies. Ask for photographs of the current lot." }))} layout={tex.items} className={tex.cls} sizes="(min-width: 64rem) 50vw, 100vw" />
          </div>
          <p className="mt-4 text-[0.95rem] text-soft">Images show the character of the stone. Shade and grain differ between lots.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.35fr]">
          <h2 className="t-2 max-w-[14ch]">{m.geology.title}</h2>
          <div className="prose-stone">{m.geology.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
        </div>
      </section>

      <section className="pb-[clamp(4.5rem,9vw,8.5rem)]">
        <div className="wrap">
          <h2 className="t-2">Where to use {name}</h2>
          <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {[["At home", m.residential], ["In commercial buildings", m.commercial]].map(([t, list]) => (
              <div key={t as string}>
                <h3 className="t-3 border-b border-umber pb-3">{t as string}</h3>
                <ul>{(list as string[]).map((x) => <li key={x} className="border-b border-umber/15 py-2.5">{x}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-[64ch] border-l-4 border-gold bg-linen px-5 py-4"><strong className="font-semibold">Where we would hold back.</strong> {m.caution}</p>
          <div className={`mt-14 grid gap-5 ${m.applications.length === 3 ? "lg:grid-cols-[1.5fr_1fr_1fr]" : "lg:grid-cols-[1.6fr_1fr]"}`}>
            {m.applications.map((a) => <Photo key={a.image} k={a.image} caption={a.text} label sizes="(min-width: 64rem) 50vw, 100vw" className="unveil aspect-[4/3] lg:aspect-auto lg:h-[30rem]" />)}
          </div>
        </div>
      </section>

      <section className="section on-dark grain bg-umber text-ivory">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="t-2">Stonework it suits</h2>
            <p className="mt-5 max-w-[36ch] text-ivory/85">Each links to a full guide with design references you can enquire about.</p>
          </div>
          <ul className="border-t border-ivory/20">
            {m.stonework.map((s) => (
              <li key={s.id} className="border-b border-ivory/20"><Link href={`/craftsmanship#${s.id}`} className="group grid gap-1 py-5 sm:grid-cols-2 sm:gap-8"><span className="font-display text-2xl underline-offset-8 group-hover:underline">{s.label}</span><span className="text-ivory/85">{s.why}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="t-2">Finishes for {name}</h2>
          <p className="mb-10 mt-4 max-w-[60ch]">These are the finishes commonly used in the industry for this stone. Tell us which you prefer and we will confirm what is practical for your sizes and quantity.</p>
          {m.finishSet ? (
            <FinishViewer set={m.finishSet} stone={m.name} finishes={m.finishes} />
          ) : (
            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {m.finishes.map((f) => <div key={f.name} className="border-t border-umber/25 pt-4"><dt className="font-display text-[1.45rem]">{f.name}</dt><dd className="mt-1 text-soft">{f.text}</dd></div>)}
            </dl>
          )}
        </div>
      </section>

      <section className="section grain bg-linen">
        <div className="wrap grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <h2 className="t-2">How to choose</h2>
            <ul className="mt-7 list-disc space-y-3 pl-5 marker:text-clay">{m.choose.map((c) => <li key={c} className="max-w-[56ch] pl-1">{c}</li>)}</ul>
          </div>
          <div>
            <h2 className="t-2">How to look after it</h2>
            <ul className="mt-7 list-disc space-y-3 pl-5 marker:text-clay">{m.care.map((c) => <li key={c} className="max-w-[56ch] pl-1">{c}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
          <h2 className="t-2 max-w-[12ch]">Questions about {name}</h2>
          <FaqList items={m.faqs} name="material-faq" />
        </div>
      </section>

      <section className="pb-[clamp(4.5rem,9vw,8.5rem)]">
        <div className="wrap">
          <h2 className="t-3">Related stones</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {m.related.map((r) => getMaterial(r)!).map((r) => (
              <Link key={r.slug} href={`/stone-collection/${r.slug}`} className="group block">
                <Photo k={r.texture} alt="" sizes="(min-width: 64rem) 28vw, 50vw" className="aspect-[5/3]" />
                <span className="mt-3 block font-display text-xl group-hover:text-clay">{r.fullName}</span>
                <span className="block text-soft">{r.line}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EnquireBand title={`Ask about ${name}`} text="Share the use, area or sizes, and your location. We will come back with suitable options and a quotation." image={m.applications[0].image} params={{ stone: m.fullName, ref: `${m.ref} ${m.name}` }} message={message} />
    </>
  );
}
