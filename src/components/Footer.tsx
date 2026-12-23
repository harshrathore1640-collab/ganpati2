import Link from "next/link";
import { nav, stoneLinks } from "@/data/nav";
import { craftCategories } from "@/data/craft";
import { generalWhatsapp, locations, site } from "@/data/site";
import { Logo } from "./Logo";
import { PhoneIcon, WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="on-dark relative bg-char text-ivory/85">
      <div className="jali absolute inset-x-0 top-0 h-[36px] opacity-40" aria-hidden />
      <div className="wrap pb-10 pt-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.5fr_repeat(3,1fr)] lg:gap-x-10">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" aria-label="Ganpati Sandstone, home" className="inline-block text-ivory">
              <Logo large />
            </Link>
            <p className="mt-6 max-w-[38ch]">
              Natural stone and custom architectural stonework from Parbatsar, Rajasthan. Sandstone, granite, chaukhats, elevations and carving, for homes and for trade.
            </p>
            <ul className="mt-6 space-y-2">
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="link inline-flex items-center gap-2.5 py-1 text-ivory">
                    <PhoneIcon width={18} height={18} /> {p.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={generalWhatsapp} target="_blank" rel="noopener" className="link inline-flex items-center gap-2.5 py-1 text-ivory">
                  <WhatsAppIcon width={18} height={18} /> Message us on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xl text-sand">Explore</h2>
            <ul className="mt-4 space-y-1">
              {nav.map((n) => (
                <li key={n.label}><Link href={n.href} className="inline-block py-1 hover:text-ivory hover:underline">{n.label}</Link></li>
              ))}
              <li><Link href="/art-of-shaping-stone" className="inline-block py-1 hover:text-ivory hover:underline">The Art of Shaping Stone</Link></li>
              <li><Link href="/project-enquiries" className="inline-block py-1 hover:text-ivory hover:underline">Project &amp; Trade Enquiries</Link></li>
            </ul>
          </nav>

          <nav aria-label="Stonework">
            <h2 className="text-xl text-sand">Stonework</h2>
            <ul className="mt-4 space-y-1">
              {craftCategories.map((c) => (
                <li key={c.id}><Link href={`/craftsmanship#${c.id}`} className="inline-block py-1 hover:text-ivory hover:underline">{c.name}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <nav aria-label="Stones">
              <h2 className="text-xl text-sand">Stones</h2>
              <ul className="mt-4 space-y-1">
                {stoneLinks.map((s) => (
                  <li key={s.href}><Link href={s.href} className="inline-block py-1 hover:text-ivory hover:underline">{s.label}</Link></li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-ivory/15 pt-10 sm:grid-cols-2">
          {locations.map((l) => (
            <address key={l.id} className="not-italic">
              <strong className="font-display text-xl font-normal text-ivory">{l.name}</strong>
              <br />{l.street},<br />{l.town}<br />
              <a href={l.directions} target="_blank" rel="noopener" className="link mt-1 inline-block py-1 text-ivory">Get directions</a>
            </address>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-[0.95rem] text-ivory/75 lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} Ganpati Sandstone. All rights reserved.</p>
          <p className="flex gap-6">
            <Link href="/privacy-policy" className="py-1 hover:text-ivory hover:underline">Privacy Policy</Link>
            <Link href="/image-credits" className="py-1 hover:text-ivory hover:underline">Image credits</Link>
          </p>
          <p>Designed &amp; Developed by Marwar Infotech.</p>
        </div>
      </div>
    </footer>
  );
}
