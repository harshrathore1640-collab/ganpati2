import type { MetadataRoute } from "next";
import { materials } from "@/data/materials";
import { projects } from "@/data/projects";
import { getImage, type ImageKey } from "@/lib/images";
import { abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pics = (keys: ImageKey[]) => keys.map((k) => abs(getImage(k).src));
  return [
    { url: abs("/"), priority: 1, images: pics(["jodhpur-sandstone-residence"]) },
    { url: abs("/our-story"), priority: 0.7 },
    { url: abs("/stone-collection"), priority: 0.9 },
    ...materials.map((m) => ({ url: abs(`/stone-collection/${m.slug}`), priority: 0.9, images: pics(m.textures) })),
    { url: abs("/craftsmanship"), priority: 0.9, images: pics(["stone-chaukhat-carved-jodhpur-sandstone", "sandstone-window-frame-with-chhajja", "carved-sandstone-entrance-gate"]) },
    { url: abs("/art-of-shaping-stone"), priority: 0.7, images: pics(["cnc-carving-sandstone-relief"]) },
    { url: abs("/signature-projects"), priority: 0.8 },
    ...projects.map((p) => ({ url: abs(`/signature-projects/${p.slug}`), priority: 0.6, images: pics(p.images) })),
    { url: abs("/project-enquiries"), priority: 0.8 },
    { url: abs("/privacy-policy"), priority: 0.2 },
    { url: abs("/image-credits"), priority: 0.1 },
  ];
}
