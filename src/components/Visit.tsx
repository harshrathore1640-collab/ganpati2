import { generalWhatsapp, locations, site } from "@/data/site";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

export function LocationCards() {
  return (
    <div className="grid gap-x-10 gap-y-14 lg:grid-cols-2">
      {locations.map((l) => (
        <article key={l.id} className="flex flex-col">
          <div className="relative aspect-[4/3] bg-sand sm:aspect-[16/10]">
            <iframe src={l.embed} title={`Map of RIICO Industrial Area, Parbatsar, where ${l.name} is located`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0 sepia-[.12]" />
          </div>
          <h3 className="mt-7 text-[2rem] leading-tight">{l.name}</h3>
          <p className="mt-1 text-soft">{l.focus}</p>
          <address className="mt-4 text-lg not-italic leading-relaxed">{l.street},<br />{l.town}</address>
          <div className="mt-6">
            <a href={l.directions} target="_blank" rel="noopener" className="btn btn-line" aria-label={`Get directions to ${l.name}`}><PinIcon /> Get Directions</a>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ContactBar() {
  return (
    <div className="mt-14 flex flex-col gap-6 border-t border-umber/20 pt-8 lg:flex-row lg:items-center lg:justify-between">
      <p className="max-w-[46ch]">The maps show the industrial area, not the exact plot. Please call before you visit. We will guide you to the gate and have samples ready.</p>
      <div className="flex flex-wrap gap-3">
        {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="btn btn-line"><PhoneIcon /> {p.label}</a>)}
        <a href={generalWhatsapp} target="_blank" rel="noopener" className="btn btn-clay"><WhatsAppIcon /> WhatsApp us</a>
      </div>
    </div>
  );
}
