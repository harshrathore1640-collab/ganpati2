import Link from "next/link";
import { abs, JsonLd } from "@/lib/seo";

export function Breadcrumbs({ trail, className = "" }: { trail: { name: string; path: string }[]; className?: string }) {
  const all = [{ name: "Home", path: "/" }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className={`text-[0.95rem] ${className}`}>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })) }} />
      <ol className="flex flex-wrap gap-x-2">
        {all.map((t, i) => (
          <li key={t.path} className="flex gap-2">
            {i > 0 && <span aria-hidden className="opacity-50">/</span>}
            {i < all.length - 1 ? <Link href={t.path} className="underline-offset-4 hover:underline">{t.name}</Link> : <span aria-current="page" className="opacity-75">{t.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
