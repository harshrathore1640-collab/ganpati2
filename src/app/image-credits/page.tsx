import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Image Credits", description: "Photographers, licences and design-reference images used on the Ganpati Sandstone website.", path: "/image-credits" });

export default function CreditsPage() {
  const all = Object.values(images);
  const photos = all.filter((i) => i.kind === "photo");
  const made = all.filter((i) => i.kind !== "photo");
  const grid = "mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5";
  const thumb = (i: (typeof all)[number]) => <span className="relative block aspect-square overflow-hidden" style={{ backgroundColor: i.bg }}><Image src={i.src} alt={i.alt} fill sizes="(min-width: 64rem) 18vw, 50vw" className="object-cover" /></span>;
  return (
    <div className="pt-[4.75rem]">
      <div className="wrap pb-28 pt-8">
        <Breadcrumbs trail={[{ name: "Image credits", path: "/image-credits" }]} />
        <h1 className="t-1 mt-12">Image credits</h1>
        <p className="lead mt-6 max-w-[60ch]">Thank you to the photographers whose work appears here. Images have been resized and cropped. None of them shows our own premises or completed projects.</p>
        <h2 className="t-2 mt-16">Photographs</h2>
        <ul className={grid}>{photos.map((i) => <li key={i.src} className="text-[0.95rem] leading-snug">{thumb(i)}<a href={i.from} target="_blank" rel="noopener" className="link mt-2 block">{i.by}</a><span className="text-soft">{i.lic === "CC BY-SA 4.0" ? <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener" className="link">CC BY-SA 4.0</a> : i.lic}</span></li>)}</ul>
        <h2 className="t-2 mt-20">Design references and generated textures</h2>
        <p className="mt-4 max-w-[60ch]">These images were made with AI image tools to illustrate a style or a stone&rsquo;s typical look. The granite finish swatches are digital simulations.</p>
        <ul className={grid}>{made.map((i) => <li key={i.src} className="text-[0.95rem] leading-snug">{thumb(i)}<span className="mt-2 block">{i.alt}</span></li>)}</ul>
      </div>
    </div>
  );
}
