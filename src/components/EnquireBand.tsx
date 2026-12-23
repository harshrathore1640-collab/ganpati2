import Link from "next/link";
import { enquiryLink, site, whatsappLink } from "@/data/site";
import { Photo } from "./Photo";
import { PhoneIcon, WhatsAppIcon } from "./icons";
import type { ImageKey } from "@/lib/images";

/** Closing call to action with the page's stone or design already filled in. */
export function EnquireBand({ title, text, image, params = {}, message, button = "Request a Quote" }: { title: string; text: string; image: ImageKey; params?: Parameters<typeof enquiryLink>[0]; message: string; button?: string }) {
  return (
    <section className="on-dark grain bg-umber text-ivory">
      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="px-[clamp(1.15rem,4.5vw,4rem)] py-[clamp(4rem,8vw,7rem)] lg:pl-[max(4rem,calc((100vw-86rem)/2+4rem))]">
          <h2 className="t-2 max-w-[18ch]">{title}</h2>
          <p className="lead mt-5 max-w-[48ch] text-ivory/90">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={enquiryLink(params)} className="btn btn-light">{button}</Link>
            <a href={whatsappLink(message)} target="_blank" rel="noopener" className="btn btn-line"><WhatsAppIcon /> WhatsApp</a>
            <a href={`tel:${site.phones[0].tel}`} className="btn btn-line"><PhoneIcon /> Call</a>
          </div>
        </div>
        <Photo k={image} sizes="(min-width: 64rem) 46vw, 100vw" className="drift aspect-[4/3] lg:aspect-auto lg:h-full" />
      </div>
    </section>
  );
}
