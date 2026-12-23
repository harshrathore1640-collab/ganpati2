import type { Metadata } from "next";
import { locations, site, SITE_URL } from "@/data/site";

export const abs = (path: string) => `${SITE_URL}${path}`;

export function pageMeta(p: { title: string; description: string; path: string; image?: string }): Metadata {
  const branded = `${p.title} | Ganpati Sandstone`;
  const image = p.image ?? "/og-ganpati-sandstone.jpg";
  return {
    title: { absolute: p.title.includes("Ganpati") || branded.length > 65 ? p.title : branded },
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: { title: p.title, description: p.description, url: p.path, siteName: site.name, type: "website", locale: "en_IN", images: [image] },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [image] },
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const businessGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: site.name,
      url: SITE_URL,
      logo: abs("/logo.png"),
      description: `${site.intro} Retail, wholesale and customised stonework.`,
      telephone: site.phones.map((p) => p.tel),
      knowsAbout: ["Bijoliya stone", "Bhilwara stone", "Jodhpur sandstone", "Rajasthan Black granite", "P White granite", "Stone chaukhat", "Stone door frames", "CNC stone carving", "Front elevation stonework"],
      location: locations.map((l) => ({ "@id": `${SITE_URL}/#${l.id}` })),
    },
    ...locations.map((l) => ({
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#${l.id}`,
      name: l.name,
      description: l.id === "ganpati-sandstone" ? "Sandstone supply and custom architectural stonework in Parbatsar, Rajasthan." : "Granite supply in Parbatsar, Rajasthan. Associated firm of Ganpati Sandstone.",
      url: SITE_URL,
      image: abs("/og-ganpati-sandstone.jpg"),
      telephone: site.phones[0].tel,
      address: { "@type": "PostalAddress", streetAddress: l.street, addressLocality: "Parbatsar", addressRegion: "Rajasthan", postalCode: "341512", addressCountry: "IN" },
      areaServed: { "@type": "State", name: "Rajasthan" },
    })),
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: site.name, inLanguage: "en-IN", publisher: { "@id": `${SITE_URL}/#organization` } },
  ],
};

export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceSchema = (s: { name: string; description: string; path: string; image?: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  description: s.description,
  url: abs(s.path),
  ...(s.image ? { image: abs(s.image) } : {}),
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "State", name: "Rajasthan" },
});
