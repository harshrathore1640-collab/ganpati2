import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquireBand } from "@/components/EnquireBand";
import { Photo } from "@/components/Photo";
import { PhotoSet } from "@/components/PhotoSet";
import { categoryName } from "@/data/craft";
import { getMaterial } from "@/data/materials";
import { getProject, projects, statusLabel } from "@/data/projects";
import { enquiryLink } from "@/data/site";
import { getImage } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: `${p.summary} ${statusLabel[p.status]} in ${p.materials.split(/[;.,]/)[0]}.`, path: `/signature-projects/${p.slug}`, image: getImage(p.images[0]).src });
}

const layouts: Record<number, string[]> = {
  2: ["aspect-[3/2] md:col-span-4", "aspect-[4/3] md:aspect-auto md:h-full md:col-span-2"],
  3: ["aspect-[4/3] md:aspect-[16/8] md:col-span-6", "aspect-[4/3] md:col-span-3", "aspect-[4/3] md:col-span-3"],
  4: ["aspect-[4/3] md:aspect-[16/8] md:col-span-6", "aspect-[4/3] md:aspect-[4/5] md:col-span-2"],
  5: ["aspect-[4/3] md:aspect-auto md:h-full md:col-span-4 md:row-span-2", "aspect-[4/3] md:aspect-square md:col-span-2", "aspect-[4/3] md:aspect-square md:col-span-2", "aspect-[4/3] md:col-span-3"],
};
const portraitFirst: Record<number, string[]> = {
  3: ["aspect-[4/5] md:aspect-auto md:h-[52rem] md:col-span-3 md:row-span-2", "aspect-[4/3] md:aspect-auto md:h-full md:col-span-3"],
  4: ["aspect-[4/5] md:aspect-auto md:h-[56rem] md:col-span-3 md:row-span-3", "aspect-[4/3] md:aspect-auto md:h-full md:col-span-3"],
};

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const imgs = p.images.map(getImage);
  const portrait = imgs[0].h > imgs[0].w && imgs.length in portraitFirst;
  const layout = portrait ? portraitFirst[imgs.length] : layouts[imgs.length];
  const full = layout.length < imgs.length ? [...layout, ...Array(imgs.length - layout.length).fill(layout[layout.length - 1])] : layout;
  const others = projects.filter((x) => x.slug !== p.slug);
  const close = others.filter((x) => x.category === p.category || x.craftIds.some((c) => p.craftIds.includes(c)));
  const related = [...close, ...others.filter((x) => !close.includes(x))].slice(0, 2);
  const message = `Namaste Ganpati Sandstone, I would like something similar to ${p.ref} (${p.title}).\nMy site location: \nApproximate size: `;

  return (
    <>
      <section className="pt-[4.75rem]">
        <div className="wrap pt-8">
          <Breadcrumbs trail={[{ name: "Signature Projects", path: "/signature-projects" }, { name: p.title, path: `/signature-projects/${p.slug}` }]} />
          <div className="mt-12 grid gap-x-16 gap-y-6 pb-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h1 className="t-1 max-w-[16ch]">{p.title}</h1>
            <p className="lead max-w-[44ch]">{p.summary}</p>
          </div>
        </div>
      </section>
      <div className="wrap">
        <PhotoSet
          items={imgs.map((img) => ({ img, title: p.title, meta: `${img.alt}. ${statusLabel[p.status]}.`, enquire: enquiryLink({ ref: `${p.ref} ${p.title}` }) }))}
          layout={full}
          className="grid gap-3 md:grid-cols-6 md:gap-4"
          sizes="(min-width: 48rem) 70vw, 100vw"
          preloadFirst
        />
      </div>
      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="t-2">The idea</h2>
            <div className="prose-stone lead mt-6">{p.description.map((d) => <p key={d.slice(0, 20)}>{d}</p>)}</div>
            <h2 className="t-3 mt-12">How it is made</h2>
            <p className="mt-3 max-w-[64ch]">{p.craft}</p>
            <p className="mt-4">Read more: {p.craftIds.map((c, n) => <span key={c}>{n > 0 && ", "}<Link href={`/craftsmanship#${c}`} className="link">{categoryName(c)}</Link></span>)}</p>
          </div>
          <aside className="self-start border-t-2 border-gold bg-linen p-7 sm:p-9">
            <dl className="space-y-5">
              <div><dt className="font-semibold">Status</dt><dd>{statusLabel[p.status]}. {p.status === "concept" ? "Created to show a possibility; not a built project." : p.status === "heritage" ? "Historic or existing architecture; not our work." : "Built by our firms."}</dd></div>
              <div><dt className="font-semibold">Category</dt><dd>{p.category}</dd></div>
              <div><dt className="font-semibold">Place</dt><dd>{p.place}</dd></div>
              <div><dt className="font-semibold">Material</dt><dd>{p.materials}</dd></div>
              <div><dt className="font-semibold">Architectural features</dt><dd><ul className="mt-1 list-disc pl-5 marker:text-clay">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></dd></div>
              <div><dt className="font-semibold">Stones to explore</dt><dd>{p.materialLinks.map((m, n) => <span key={m}>{n > 0 && ", "}<Link className="link" href={`/stone-collection/${m}`}>{getMaterial(m)?.name}</Link></span>)}</dd></div>
              <div><dt className="font-semibold">Reference</dt><dd>{p.ref}</dd></div>
            </dl>
            <Link href={enquiryLink({ ref: `${p.ref} ${p.title}` })} className="btn btn-clay mt-8 w-full">Enquire about this design</Link>
          </aside>
        </div>
      </section>
      <section className="section grain bg-linen">
        <div className="wrap">
          <h2 className="t-2">Related projects</h2>
          <div className="mt-9 grid gap-x-6 gap-y-10 md:grid-cols-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/signature-projects/${r.slug}`} className="group block">
                <Photo k={r.images[0]} alt="" sizes="(min-width: 48rem) 45vw, 100vw" className="aspect-[3/2]" />
                <span className="t-3 mt-4 block font-display group-hover:text-clay">{r.title}</span>
                <span className="block text-soft">{r.category}. {statusLabel[r.status]}.</span>
              </Link>
            ))}
          </div>
          <nav aria-label="More projects" className="mt-14 flex flex-col justify-between gap-6 border-t border-umber/25 pt-7 sm:flex-row">
            <Link href={`/signature-projects/${prev.slug}`} className="group"><span className="block text-soft">Previous</span><span className="font-display text-xl group-hover:text-clay">{prev.title}</span></Link>
            <Link href={`/signature-projects/${next.slug}`} className="group sm:text-right"><span className="block text-soft">Next</span><span className="font-display text-xl group-hover:text-clay">{next.title}</span></Link>
          </nav>
        </div>
      </section>
      <EnquireBand title="Adapt this for your site" text="Send your measurements or drawing. We will suggest what to keep, what to simplify and which stone to use." image={p.images[p.images.length - 1]} params={{ ref: `${p.ref} ${p.title}` }} message={message} />
    </>
  );
}
