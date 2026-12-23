import { getImage, type ImageRecord } from "@/lib/images";
import { craftCategories, designs } from "./craft";
import { materials } from "./materials";

export type CatalogPage =
  | { kind: "cover"; image: ImageRecord }
  | { kind: "contents"; entries: { label: string; page: number }[] }
  | { kind: "material"; name: string; hindi: string; ref: string; line: string; images: ImageRecord[]; uses: string[]; finishes: string[] }
  | { kind: "designs"; name: string; line: string; items: { img: ImageRecord; title: string; ref: string; stone: string }[] }
  | { kind: "finishes"; rows: { name: string; text: string; dark: string; light: string }[] }
  | { kind: "order"; steps: { title: string; text: string }[] }
  | { kind: "back" };

export function buildCatalog(): CatalogPage[] {
  const mats: CatalogPage[] = materials.map((m) => ({
    kind: "material", name: m.name, hindi: m.hindi, ref: m.ref, line: m.line,
    images: m.textures.slice(0, 2).map(getImage), uses: m.residential.slice(0, 5), finishes: m.finishes.map((f) => f.name),
  }));
  const crafts: CatalogPage[] = craftCategories.map((c) => ({
    kind: "designs", name: c.name, line: c.line,
    items: designs.filter((d) => d.cat === c.id).map((d) => ({ img: getImage(d.image), title: d.title, ref: d.ref, stone: d.stone })),
  }));
  const swatch = (n: string) => n.toLowerCase().replace(/\s+/g, "-");
  const granite = materials.find((m) => m.slug === "granite")!;
  const tail: CatalogPage[] = [
    { kind: "finishes", rows: granite.finishes.map((f) => ({ name: f.name, text: f.text, dark: `/images/rajasthan-black-granite-finish-${swatch(f.name)}.webp`, light: `/images/p-white-granite-finish-${swatch(f.name)}.webp` })) },
    { kind: "order", steps: [
      { title: "Note the reference", text: "Every stone and design here has its own number, such as GS-M05 or GS-CH-01." },
      { title: "Send your sizes", text: "Share measurements, quantity and site location. A photograph or drawing helps." },
      { title: "Confirm the details", text: "We discuss stone, finish and design with you, then prepare a quotation." },
      { title: "Approve and begin", text: "Work starts once final sizes, sample and terms are agreed." },
    ] },
    { kind: "back" },
  ];
  const body = [...mats, ...crafts, ...tail];
  const entries = body.flatMap((p, i) => ("name" in p ? [{ label: p.name, page: i + 2 }] : p.kind === "finishes" ? [{ label: "Granite finishes", page: i + 2 }] : p.kind === "order" ? [{ label: "How to order", page: i + 2 }] : []));
  return [{ kind: "cover", image: getImage("mehrangarh-carved-window-bay") }, { kind: "contents", entries }, ...body];
}
