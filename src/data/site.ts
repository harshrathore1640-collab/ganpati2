const envUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_URL = envUrl.replace(/\/$/, "");

export const site = {
  name: "Ganpati Sandstone",
  associate: "Ganpati Granite",
  intro:
    "Ganpati Sandstone and its associated firm Ganpati Granite supply natural stone and custom architectural stonework from Parbatsar, Rajasthan.",
  whatsapp: "917014470989",
  phones: [
    { label: "+91 70144 70989", tel: "+917014470989" },
    { label: "+91 94689 14181", tel: "+919468914181" },
  ],
} as const;

/**
 * Google Maps cannot find either plot by its full address, and a longer query sends
 * visitors to the wrong village. The industrial area does resolve correctly, so maps and
 * directions lead there. When each firm has a Google listing, set `mapsQuery` to its name.
 */
const industrialArea = "RIICO Industrial Area, Parbatsar, Rajasthan 341512";
const areaCentre = "26.8889,74.7465";

export const locations = [
  {
    id: "ganpati-sandstone",
    name: "Ganpati Sandstone",
    street: "Plot No. H1 28–29, RIICO Industrial Area",
    town: "Parbatsar, Rajasthan – 341512",
    focus: "Sandstone, chaukhats, elevations and carved work",
  },
  {
    id: "ganpati-granite",
    name: "Ganpati Granite",
    street: "F-3, RIICO Industrial Area",
    town: "Parbatsar, Rajasthan – 341512",
    focus: "Rajasthan Black, P White and other granite",
  },
].map((l: { id: string; name: string; street: string; town: string; focus: string; mapsQuery?: string }) => ({
  ...l,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(l.mapsQuery ?? industrialArea)}`,
  embed: l.mapsQuery
    ? `https://www.google.com/maps?q=${encodeURIComponent(l.mapsQuery)}&z=16&output=embed`
    : `https://www.google.com/maps?ll=${areaCentre}&z=15&output=embed`,
}));

export const googleReviewsUrl =
  process.env.GOOGLE_REVIEWS_URL ??
  "https://www.google.com/search?q=Ganpati+Sandstone+Parbatsar+reviews";

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const generalWhatsapp = whatsappLink(
  "Namaste Ganpati Sandstone, I would like to ask about stone for my project.",
);

/** Link to the enquiry form with the stone, stonework or design reference already filled in. */
export function enquiryLink(p: { stone?: string; work?: string; ref?: string }) {
  const q = new URLSearchParams();
  if (p.stone) q.set("stone", p.stone);
  if (p.work) q.set("work", p.work);
  if (p.ref) q.set("ref", p.ref);
  const s = q.toString();
  return `/project-enquiries${s ? `?${s}` : ""}#enquiry-form`;
}
