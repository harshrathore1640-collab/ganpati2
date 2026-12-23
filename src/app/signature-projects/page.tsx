import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquireBand } from "@/components/EnquireBand";
import { ProjectGrid } from "@/components/ProjectGrid";
import { projectCategories, projects, statusLabel } from "@/data/projects";
import { getImage } from "@/lib/images";
import { abs, JsonLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Signature Projects: Stone Elevations, Gates & Mandirs",
  description: "Design references and heritage studies in Rajasthan stone: houses, commercial façades, gates, chaukhats and mandirs, with materials and craft details.",
  path: "/signature-projects",
});

export default function ProjectsPage() {
  const hasCompleted = projects.some((p) => p.status === "completed");
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Signature Projects", url: abs("/signature-projects"), hasPart: projects.map((p) => ({ "@type": "CreativeWork", name: p.title, url: abs(`/signature-projects/${p.slug}`), genre: statusLabel[p.status] })) }} />
      <section className="pt-[4.75rem]">
        <div className="wrap pt-8">
          <Breadcrumbs trail={[{ name: "Signature Projects", path: "/signature-projects" }]} />
          <div className="mt-12 grid gap-x-16 gap-y-8 lg:grid-cols-[1.25fr_1fr] lg:items-end">
            <h1 className="t-1 max-w-[13ch]">Buildings worth learning from</h1>
            <dl className="grid gap-5 border-l-2 border-gold pl-6">
              {hasCompleted && <div><dt className="font-display text-xl">Completed projects</dt><dd className="text-soft">Finished work by our firms.</dd></div>}
              <div><dt className="font-display text-xl">Design references</dt><dd className="max-w-[46ch] text-soft">Concepts created to show what is possible in our stones. They have not been built, and can be adapted for you.</dd></div>
              <div><dt className="font-display text-xl">Heritage references</dt><dd className="max-w-[46ch] text-soft">Historic buildings we study and admire. They are not our work.</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section className="pb-[clamp(4.5rem,9vw,8.5rem)] pt-14">
        <div className="wrap">
          <h2 className="sr-only">All projects</h2>
          <ProjectGrid
            categories={projectCategories}
            items={projects.map((p) => ({ slug: p.slug, title: p.title, category: p.category, status: p.status, statusLabel: statusLabel[p.status], place: p.place, summary: p.summary, img: getImage(p.images[0]), count: p.images.length }))}
          />
        </div>
      </section>
      <EnquireBand title="Would something like this suit your site?" text="Tell us which reference you like and send your plot or elevation drawing. For photographs of our finished work, please ask us directly." image="sandstone-window-chhajja-detail" message="Namaste, I saw your Signature Projects page and would like to discuss something similar. The one I like is: " button="Discuss Your Project" />
    </>
  );
}
