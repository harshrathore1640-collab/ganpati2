import { craftCategories } from "@/data/craft";
import { materials } from "@/data/materials";
import { locations, site } from "@/data/site";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const body = `# Ganpati Sandstone

> ${site.intro} About 10–15 years of experience. Retail, wholesale and customised work.

## Businesses
${locations.map((l) => `- ${l.name}: ${l.street}, ${l.town}, India. ${l.focus}.`).join("\n")}
- Phone and WhatsApp: ${site.phones.map((p) => p.label).join(", ")}
- Ganpati Granite is the associated firm of Ganpati Sandstone.

## Stones
${materials.map((m) => `- [${m.fullName}](${abs(`/stone-collection/${m.slug}`)}): ${m.answer}`).join("\n")}

## Stonework
${craftCategories.map((c) => `- [${c.name}](${abs(`/craftsmanship#${c.id}`)}): ${c.line}`).join("\n")}

## Other pages
- [Our Story](${abs("/our-story")})
- [The Art of Shaping Stone](${abs("/art-of-shaping-stone")}): cutting, CNC, carving, finishing and a worked door-frame example
- [Signature Projects](${abs("/signature-projects")}): design references and heritage studies, labelled as such. They are not claimed as completed work.
- [Project & Trade Enquiries](${abs("/project-enquiries")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
