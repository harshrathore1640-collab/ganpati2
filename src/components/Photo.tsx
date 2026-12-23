import Image from "next/image";
import { getImage, type ImageKey } from "@/lib/images";

type Props = {
  k: ImageKey;
  sizes: string;
  /** Classes for the frame. Give it a height or an aspect ratio. */
  className?: string;
  caption?: string;
  /** Show the "Design reference" label on generated concept images. */
  label?: boolean;
  preload?: boolean;
  position?: string;
  alt?: string;
};

export function Photo({ k, sizes, className = "aspect-[4/3]", caption, label, preload, position, alt }: Props) {
  const img = getImage(k);
  const frame = (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: img.bg }}>
      <Image src={img.src} alt={alt ?? img.alt} fill sizes={sizes} preload={preload} fetchPriority={preload ? "high" : undefined} className="object-cover" style={position ? { objectPosition: position } : undefined} />
      {label && img.kind === "concept" && <span className="absolute bottom-0 left-0 bg-char/80 px-3 py-1 text-sm text-ivory">Design reference</span>}
    </div>
  );
  if (!caption) return frame;
  return (
    <figure>
      {frame}
      <figcaption className="mt-3 max-w-[56ch] text-[0.95rem] leading-relaxed text-soft">{caption}</figcaption>
    </figure>
  );
}
